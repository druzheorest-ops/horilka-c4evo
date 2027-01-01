// MC5000 updater core: message format, file checks and the update sequence.
// No Bluetooth and no page code here. It talks to a "link":
//   { write(Uint8Array): Promise, onData: fn(Uint8Array), onClose: fn() }
(function (root) {
  "use strict";
  const CHUNK = 196;               // firmware bytes per data packet
  const BASE = 0xC000;             // the firmware's address in the charger
  const LIMIT = 0x78000;           // calibration and settings live from here up; never write them
  const MODEL = "100214";
  // Per hardware revision: where the file keeps its ID block and our version name,
  // and the SkyRC version our builds are based on. File offset = address - BASE.
  const REVS = {
    1: { id: 0x42641 - BASE, name: 0x22174 - BASE, base: "1.83" },
    2: { id: 0x43841 - BASE, name: 0x2247C - BASE, base: "2.02" },
  };
  // The charger sends 1.83 as bytes 01 53, so read the bytes as plain decimal, not hex.
  const verText = (major, minor) => major + "." + String(minor).padStart(2, "0");

  const T = { reply: 3000, boot: 5000, kick: 5000, ack: 2000, finish: 10000, restart: 3000, lead: 1000, settle: 3300 };
  const MAX_RETRY = 6;
  // SkyRC's app does not check the sum on these replies, so a wrong one is accepted and noted.
  const LOOSE = new Set([0x57, 0x60, 0x61, 0x62, 0x66]);

  const byteSum = (u8) => { let s = 0; for (const b of u8) s += b; return s >>> 0; };
  const toHex = (u8) => Array.from(u8, (b) => b.toString(16).padStart(2, "0")).join(" ");
  async function sha256(u8) {
    return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", u8))).replace(/ /g, "");
  }

  // 0F, length, command, data, sum. Length counts command + data + sum.
  function frame(cmd, data = []) {
    const f = new Uint8Array(data.length + 4);
    f[0] = 0x0F; f[1] = data.length + 2; f[2] = cmd; f.set(data, 3);
    f[f.length - 1] = byteSum(f.subarray(2, f.length - 1)) & 0xFF;
    return f;
  }

  // Bytes in, checked messages out. Bluetooth may split or join messages.
  class Parser {
    constructor() { this.buf = []; }
    feed(bytes) {
      const out = [];
      for (const b of bytes) this.buf.push(b);
      while (this.buf.length >= 2) {
        if (this.buf[0] !== 0x0F || this.buf[1] < 2) { this.buf.shift(); continue; }
        const n = this.buf[1] + 2;
        if (this.buf.length < n) break;
        const f = Uint8Array.from(this.buf.slice(0, n));
        if ((byteSum(f.subarray(2, n - 1)) & 0xFF) === f[n - 1]) { this.buf.splice(0, n); out.push(f); }
        else if (LOOSE.has(f[2]) && n <= 48) { this.buf.splice(0, n); f.badSum = true; out.push(f); }
        else this.buf.shift();
      }
      return out;
    }
  }

  function packet(img, i) {        // i counts from 1; 0 is the empty opening packet
    const d = new Uint8Array(CHUNK + 4);
    d[0] = i >> 8; d[1] = i & 0xFF;
    if (i > 0) d.set(img.subarray((i - 1) * CHUNK, i * CHUNK), 4);
    return frame(0x61, d);
  }
  // Our own builds carry their full name at a per-revision place; SkyRC's files have code there.
  function nameInFile(img, rev) {
    const t = String.fromCharCode(...img.subarray(rev.name, rev.name + 24)).split("\0")[0];
    return /^\d\.\d\d-Horilka-[SP]\d\d(-RC\d+)?$/.test(t) ? t : "";
  }
  // Which hardware revision a file is built for, found by where its MC5000 ID block sits.
  function detectRev(img) {
    for (const r of [2, 1]) {
      const c = REVS[r];
      if (img.length >= c.id + 16 && String.fromCharCode(...img.subarray(c.id, c.id + 6)) === MODEL)
        return { r, c, id: img.subarray(c.id, c.id + 16) };
    }
    return null;
  }
  // The firmware (.bin) out of a release zip. Anything else in there is ignored.
  async function binFromZip(zip) {
    const dv = new DataView(zip.buffer, zip.byteOffset, zip.length);
    let end = zip.length - 22;
    while (end >= 0 && dv.getUint32(end, true) !== 0x06054b50) end--;
    if (end < 0) throw new Error("The zip file is damaged.");
    let at = dv.getUint32(end + 16, true);
    for (let n = dv.getUint16(end + 10, true); n > 0; n--) {
      if (dv.getUint32(at, true) !== 0x02014b50) throw new Error("The zip file is damaged.");
      const method = dv.getUint16(at + 10, true), packed = dv.getUint32(at + 20, true), size = dv.getUint32(at + 24, true);
      const nameLen = dv.getUint16(at + 28, true), local = dv.getUint32(at + 42, true);
      const name = new TextDecoder().decode(zip.subarray(at + 46, at + 46 + nameLen));
      at += 46 + nameLen + dv.getUint16(at + 30, true) + dv.getUint16(at + 32, true);
      if (!/\.bin$/i.test(name)) continue;
      const from = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
      const data = zip.slice(from, from + packed);
      const out = method === 0 ? data
        : new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
      if (out.length !== size) throw new Error("The zip file is damaged.");
      return { name, bytes: out };
    }
    throw new Error("There is no MC5000 firmware (.bin) inside this zip.");
  }

  const packetCount = (img) => Math.ceil(img.length / CHUNK);

  async function inspectImage(img) {
    const errors = [], sha = await sha256(img);
    let hw = null, version = "", name = "", base = "";
    if (img.length < 0x1000 || BASE + Math.ceil(img.length / CHUNK) * CHUNK > LIMIT) errors.push("The file size is wrong for an MC5000.");
    const d = detectRev(img);
    if (!d) errors.push("This is not MC5000 firmware: no MC5000 ID block was found in it.");
    else {
      const dv = new DataView(img.buffer, img.byteOffset, img.byteLength);
      const sp = dv.getUint32(0, true), reset = dv.getUint32(4, true);
      if ((sp >>> 16) < 0x1FFF || (sp >>> 16) > 0x2003 || !(reset & 1) || reset < BASE || reset >= BASE + img.length)
        errors.push("The file does not start like MC5000 firmware.");
      version = verText(d.id[11], d.id[12]);
      hw = d.id[13] & 15;                 // the revision the file is built for
      base = d.c.base;
      name = nameInFile(img, d.c);
    }
    // No allow-list: any valid MC5000 image can load. The charger-to-file revision match is enforced at flash time.
    return { ok: errors.length === 0, errors, sha, version, name, base, hw, sum: byteSum(img), size: img.length };
  }

  // stuck = the charger is (or may be) waiting on its update screen
  class UpdateError extends Error {
    constructor(message, stuck = false) { super(message); this.name = "UpdateError"; this.stuck = stuck; }
  }

  class Session {
    constructor(link, opts = {}) {
      this.link = link; this.speed = opts.speed || 1; this.queue = []; this.waiter = null; this.closed = false; this.badSums = 0;
      const parser = this.parser = new Parser();
      link.onData = (b) => { this.queue.push(...parser.feed(b)); this._wake(); };
      link.onClose = () => { this.closed = true; this._wake(); };
    }
    _wake() { const w = this.waiter; this.waiter = null; if (w) w(); }
    _check() { if (this.closed) throw new UpdateError("The connection to the charger dropped."); }
    async send(f) {
      this._check();
      this.parser.buf.length = 0;
      this.queue.length = 0;                       // old replies must not answer a new request
      try { await this.link.write(f); }
      catch (e) { this._check(); throw new UpdateError("Could not send to the charger: " + e.message); }
    }
    async wait(cmd, ms, accept = () => true) {     // null on timeout
      const end = Date.now() + ms * this.speed;
      for (;;) {
        while (this.queue.length) { const f = this.queue.shift(); if (f[2] === cmd && accept(f)) { if (f.badSum) this.badSums++; return f; } }
        this._check();
        const left = end - Date.now();
        if (left <= 0) return null;
        await new Promise((done) => {
          const t = setTimeout(() => { this.waiter = null; done(); }, left);
          this.waiter = () => { clearTimeout(t); done(); };
        });
      }
    }
    async pause(ms) {
      await new Promise((r) => setTimeout(r, ms * this.speed));
      this._check();
    }
  }

  // Read-only: asks the charger what it is. The "N" asks our own firmware to add its full name
  // after the normal answer. SkyRC's firmware ignores it, and SkyRC's app never sends it.
  const ASK = new Uint8Array(17); ASK[1] = 0x4E;
  const nameIn = (f) => (f.length > 21 ? String.fromCharCode(...f.subarray(20, f.length - 1)).replace(/[^ -~]/g, "") : "");
  async function identify(s, tries = 3) {
    for (let t = 0; t < tries; t++) {
      await s.send(frame(0x57, ASK));
      const f = await s.wait(0x57, T.reply, (f) => f.length >= 21);
      if (f) return {
        name: nameIn(f),
        model: String.fromCharCode(...f.subarray(4, 10)),
        version: verText(f[15], f[16]),
        hw: f[17] & 15,
      };
    }
    return null;
  }
  const fullVersion = (id) => id.name || id.version;

  async function update(s, img, opts = {}) {
    const say = opts.say || (() => {}), progress = opts.progress || (() => {});
    const info = await inspectImage(img);
    if (!info.ok) throw new UpdateError("File refused. " + info.errors.join(" "));
    let stuck = !!opts.resume;
    try {
      if (opts.resume) {
        say("Resuming: the charger is already on its update screen.");
        if (opts.resumeHw == null) throw new UpdateError("Resume does not know this charger's hardware revision. Reconnect the charger normally, or confirm the revision first. Nothing was sent.");
        if (opts.resumeHw !== info.hw) throw new UpdateError(`Resume is set for hardware revision ${opts.resumeHw}, but the loaded file is for revision ${info.hw}. Nothing was sent.`);
      }
      else {
        const id = await identify(s);
        if (!id) throw new UpdateError("The charger did not say what it is, so nothing was sent.");
        if (id.model !== MODEL) throw new UpdateError(`This is model ${id.model}, not an MC5000. Nothing was sent.`);
        if (id.hw !== info.hw) throw new UpdateError(`This charger reports hardware revision ${id.hw}; the file is for revision ${info.hw}. Nothing was sent.`);
        say(`MC5000 found: firmware ${fullVersion(id)}, hardware ${id.hw}.`);

        let r = null;
        for (let t = 0; t < 3 && !r; t++) {
          await s.send(frame(0x66, [0]));
          await s.wait(0x66, T.reply / 3);         // 2.02 may answer with something else; not needed
          stuck = true;                            // from here on the charger may have restarted
          await s.send(frame(0x60));
          r = await s.wait(0x60, T.reply);
        }
        if (!r) throw new UpdateError("The charger did not start the update. Stop every slot, press Read info and try again. If it shows the update screen, use Resume.");
        if (r[3] !== 1) { stuck = false; throw new UpdateError("The charger refused to start the update."); }
        say("The charger is restarting into update mode.");
        await s.pause(T.boot);
      }

      const total = packetCount(img), took = [], wrote = [];   // ms per packet, from sending to confirmation
      let begun = 0, resent = 0;
      for (let i = 0; i <= total; i++) {
        let acked = false;
        for (let t = 0; t <= MAX_RETRY && !acked; t++) {
          if (i >= 1 && i <= 3 && !t) await s.pause(T.lead);   // SkyRC's app starts slowly too
          if (t) resent++;
          if (t) say(`Packet ${i}: no confirmation, sending it again (${t}).`);
          const t0 = Date.now(); if (i && !begun) begun = t0;
          await s.send(packet(img, i));
          const t1 = Date.now();
          const a = await s.wait(0x61, i ? T.ack : T.kick, (f) => f.length >= 7 && ((f[4] << 8) | f[5]) >= i &&
            (f[3] === 1 || (i === 0 && f[3] === 0 && !f[4] && !f[5])));   // a refusal counts as no answer
          if (!a) continue;
          if (((a[4] << 8) | a[5]) > i) throw new UpdateError(`The charger confirmed a packet that was not sent yet (after ${i}).`);
          acked = true;
          if (i && !t) { wrote.push(t1 - t0); took.push(Date.now() - t0); }
        }
        if (!acked) throw new UpdateError(i ? `Packet ${i} was never confirmed.` : "The charger did not accept the opening packet.");
        if (i) progress(i, total, (Date.now() - begun) / i * (total - i));
      }
      const mid = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
      const secs = Math.round((Date.now() - begun) / 1000);
      if (took.length) say(`Speed: ${total} packets in ${Math.floor(secs / 60)} min ${secs % 60} s, usually ${mid(took)} ms each (${mid(wrote)} ms of it sending), ${resent} sent again.`);

      say("All data sent. Asking the charger to check it.");
      await s.pause(T.settle);
      const n = info.sum;
      await s.send(frame(0x62, [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, n >>> 24]));
      const e = await s.wait(0x62, T.finish);
      if (!e) throw new UpdateError("The charger did not answer the final check. If it shows the update screen, use Resume.");
      if (e[3] !== 1) throw new UpdateError("The charger rejected the data in its final check.");
      stuck = false;
      say("The charger accepted the update.");
      if (s.badSums) say(`${s.badSums} replies had a wrong check value and were accepted, as SkyRC's app does.`);
    } catch (e) {
      if (e instanceof UpdateError) e.stuck = stuck;
      throw e;
    }
    // The update is done; reading the version back is a bonus and never turns it into a failure.
    try {
      await s.pause(T.restart);
      const id = await identify(s, 2);
      say(id ? `The charger is running again: firmware ${fullVersion(id)}.` : "Could not read the version back. Check the charger's screen.");
      return { verified: !!id && id.version === info.version && id.name === info.name, id };
    } catch (e) {
      say("The connection closed after the update. Check the charger's screen.");
      return { verified: false, id: null };
    }
  }

  root.MC5000 = { CHUNK, BASE, MODEL, REVS, detectRev, T, frame, Parser, packet, packetCount, nameInFile, binFromZip, byteSum, sha256, toHex, inspectImage, Session, UpdateError, identify, fullVersion, update };
})(typeof window !== "undefined" ? window : globalThis);
