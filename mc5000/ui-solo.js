// The MC5000 side of the page. Uses $ from the page's first script.
"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const M = window.MC5000;
  const Ble = window.MC5000Ble;
  const REVKEY = "mc5000-last-rev";    // hardware revision of the last charger identified in this browser — keeps Resume safe
  let session = null, ident = null, image = null, info = null, busy = false, stuck = false, lock = null;
  let device = null, noAnswer = false, lastRev = null, online = null;
  const LIST = "https://api.github.com/repos/druzheorest-ops/horilka-c4evo/contents/downloads?ref=main";

  const logEl = $("m_log");
  function say(t, cls) {
    const d = document.createElement("div"); if (cls) d.className = cls;
    d.textContent = t; logEl.appendChild(d); logEl.scrollTop = logEl.scrollHeight;
  }
  const savedRev = () => { try { const v = localStorage.getItem(REVKEY); return v == null ? lastRev : +v; } catch (e) { return lastRev; } };
  const saveRev = (hw) => { lastRev = hw; try { localStorage.setItem(REVKEY, String(hw)); } catch (e) {} };
  // a file is loaded and the connected charger is a different hardware revision than the file
  const mismatch = () => !!(ident && ident.model === M.MODEL && info && info.hw !== null && ident.hw !== info.hw);

  function refresh() {
    const on = !!(session && !session.closed);
    $("m_dot").className = "dot" + (on ? " on" : "");
    $("m_lbl").textContent = !on ? "Not connected"
      : ident ? `MC5000: model ${ident.model}, firmware ${M.fullVersion(ident)}`
      : stuck ? "MC5000: waiting on its update screen" : "MC5000 connected — press ‘Read info’ to identify it";
    $("m_hwc").textContent = ident ? "revision " + ident.hw : "unknown";
    $("m_hwf").textContent = info && info.hw !== null ? "revision " + info.hw : "unknown";
    const r = $("m_hwr");
    if (!ident || !info || info.hw === null) { r.textContent = "waiting for charger and file"; r.style.color = "var(--muted)"; }
    else if (ident.model !== M.MODEL) { r.textContent = "not an MC5000, blocked"; r.style.color = "var(--danger)"; }
    else if (!mismatch()) { r.textContent = "match"; r.style.color = "var(--ok)"; }
    else { r.textContent = `DIFFERENT — file is revision ${info.hw}, charger is revision ${ident.hw} · blocked`; r.style.color = "var(--danger)"; }

    const checks = [...document.querySelectorAll(".m_check")].every((c) => c.checked);
    const file = !!(info && info.ok);
    const canResume = stuck || (on && !ident && noAnswer);
    $("m_connect").textContent = on ? "Disconnect" : "Connect charger";
    $("m_connect").disabled = busy || !Ble.supported();
    $("m_noble").style.display = !Ble.supported() ? "block" : "none";
    $("m_info").disabled = busy || !on;
    $("m_flash").disabled = busy || !on || !file || !checks || stuck || !ident || ident.model !== M.MODEL || mismatch();
    $("m_resume").style.display = canResume ? "" : "none";
    // Resume skips the charger's ID, so it is allowed only for the revision of the last charger flashed in this browser, matching the loaded file.
    $("m_resume").disabled = busy || !on || !file || !checks || !$("m_screen").checked || savedRev() == null || savedRev() !== info.hw;
    $("m_resumehint").style.display = canResume ? "block" : "none";
    for (const id of ["m_file", "m_versions", "m_screen"]) $(id).disabled = busy;
    $("m_fetch").disabled = busy || !(online && online.length);
    document.querySelectorAll(".m_check").forEach((c) => { c.disabled = busy; });
  }

  function open(link) {
    session = new M.Session(link);
    const s = session, close = link.onClose;
    link.onClose = () => { close(); if (s === session) { ident = null; noAnswer = false; say("The connection closed.", "warn"); refresh(); } };
  }
  async function readInfo() {
    busy = true; refresh();
    noAnswer = false;
    try {
      ident = await M.identify(session);
      if (ident) {
        stuck = false;
        if (ident.model === M.MODEL) saveRev(ident.hw);
        say(`Charger: model ${ident.model}, firmware ${M.fullVersion(ident)}, hardware revision ${ident.hw}.`, "ok");
        if (ident.model !== M.MODEL) say("This is not an MC5000. Updating is blocked.", "err");
      } else { noAnswer = true; say(stuck ? "No answer. That is normal while the charger waits on its update screen." : "The charger did not answer.", "warn"); }
    } catch (e) { ident = null; say(e.message, "err"); }
    busy = false; refresh();
  }

  $("m_connect").onclick = async () => {
    if (session && !session.closed) { session.link.close(); return; }
    await connectReal();
  };
  async function connectReal() {
    busy = true; refresh();
    let link = null;
    try {
      if (!device || !stuck) device = await Ble.choose();      // after a drop, go straight back to the same charger
      say("Connecting over Bluetooth.", "dim");
      link = await Ble.connect(device);
    } catch (e) {
      if (e.name === "NotFoundError" && !/adapter/i.test(e.message)) say("No charger was chosen.", "warn");
      else if (/adapter/i.test(e.message)) say("Bluetooth is off or missing on this device. Turn it on and try again.", "err");
      else say("Could not connect: " + e.message + " Close the SkyRC app on your phone and try again.", "err");
      device = null;
    }
    busy = false;
    if (!link) { refresh(); return; }
    open(link); say("Connected.", "ok");
    await readInfo();
  }
  $("m_info").onclick = readInfo;

  async function load(bytes, source) {
    image = null; info = null; refresh();
    for (const id of ["m_src", "m_name", "m_size", "m_sha"]) $(id).textContent = "—";
    $("m_src").textContent = source; $("m_warn").style.display = "none";
    if (bytes[0] === 0x50 && bytes[1] === 0x4B) {
      say("Unzipping.", "dim");
      try { bytes = (await M.binFromZip(bytes)).bytes; }
      catch (e) { $("m_warn").textContent = "! " + e.message; $("m_warn").style.display = "block"; say("File refused. " + e.message, "err"); return; }
    }
    const got = await M.inspectImage(bytes);
    image = bytes; info = got;
    $("m_name").textContent = info.name || (info.version ? "version " + info.version : "unknown");
    $("m_size").textContent = info.size.toLocaleString("en-US") + " bytes";
    $("m_sha").textContent = info.sha;
    const w = $("m_warn");
    w.textContent = info.errors.map((x) => "! " + x).join("\n");
    w.style.display = info.errors.length ? "block" : "none";
    say(info.ok ? `Loaded ${info.name || ("version " + info.version)} — valid MC5000 firmware for hardware revision ${info.hw}.` : "File refused. " + info.errors.join(" "), info.ok ? "ok" : "err");
    refresh();
  }
  $("m_file").onchange = async (e) => {
    const file = e.target.files[0]; if (!file || busy) return;
    busy = true; refresh();
    try { await load(new Uint8Array(await file.arrayBuffer()), "file: " + file.name); } catch (x) { say("Could not read the file: " + x.message, "err"); }
    e.target.value = "";         // so the same file can be picked again
    busy = false; refresh();
  };

  // ---------- online versions: only this charger's zips from the site's downloads folder ----------
  async function listOnline() {
    if (online) return;
    online = [];
    const sel = $("m_versions");
    try {
      const r = await fetch(LIST, { headers: { Accept: "application/vnd.github+json" } });
      if (!r.ok) throw new Error("GitHub answered " + r.status);
      online = (await r.json()).filter((f) => f.type === "file")
        .map((f) => ({ url: f.download_url, file: f.name, m: /^Horilka_MC5000_(.+)\.zip$/.exec(f.name) })).filter((f) => f.m)
        .map((f) => { const v = /^(\d\.\d\d)-([SP])(\d\d)(?:-RC(\d+))?$/.exec(f.m[1]);
          const rank = v ? (v[2] === "S" ? 1000 : 0) + (+v[3]) * 10 - (v[4] ? 1 : 0) : 0;
          return { url: f.url, label: f.m[1], file: f.file, rank }; }).sort((a, b) => b.rank - a.rank);
      sel.replaceChildren(...online.map((v, i) => new Option(v.label, i)));
      if (!online.length) throw new Error("none published yet");
      say(online.length + (online.length === 1 ? " firmware version" : " firmware versions") + " available to download.", "ok");
    } catch (e) {
      sel.replaceChildren(new Option("none", ""));
      say("Online list unavailable: " + e.message + ". You can still open a file.", "warn");
      if (!online.length) online = null;         // try again next time this side is opened
    }
    refresh();
  }
  $("m_fetch").onclick = async () => {
    const v = online && online[+$("m_versions").value]; if (!v || busy) return;
    busy = true; refresh();
    say("Downloading " + v.file + ".", "dim");
    try {
      const r = await fetch(v.url);
      if (!r.ok) throw new Error("GitHub answered " + r.status);
      await load(new Uint8Array(await r.arrayBuffer()), "online: " + v.label);
    } catch (e) { say("Download failed: " + e.message, "err"); }
    busy = false; refresh();
  };

  async function flash(resume) {
    if (busy || !info || !info.ok) return;
    busy = true; refresh();
    $("m_bar").value = 0; $("m_stage").textContent = resume ? "Resuming" : "Starting";
    try { lock = await navigator.wakeLock.request("screen"); } catch (e) { lock = null; }
    try {
      const r = await M.update(session, image, {
        resume, resumeHw: resume ? savedRev() : undefined,
        say: (t) => { say(t, t.startsWith("HARDWARE") ? "warn" : "dim"); if (!/^(Packet|Speed)/.test(t)) $("m_stage").textContent = t; },
        progress: (i, n, left) => { const p = Math.floor(i * 100 / n); $("m_bar").value = p; $("m_stage").textContent = `Writing: ${p}%` + (i < 20 ? "" : left > 90000 ? `, about ${Math.round(left / 60000)} min left` : `, about ${Math.ceil(left / 10000) * 10} s left`); },
      });
      stuck = false; ident = r.id; noAnswer = !r.id; $("m_screen").checked = false; if (r.id && r.id.model === M.MODEL) saveRev(r.id.hw);
      $("m_stage").textContent = r.verified ? "Done" : "Sent, but the version could not be read back";
      say(r.verified ? "Update finished." : "The charger accepted the update, but the version was not read back. Check its screen, then press Connect or Read info.", r.verified ? "ok" : "warn");
    } catch (e) {
      stuck = !!e.stuck; if (stuck) ident = null;
      $("m_stage").textContent = "Stopped"; say(e.message, "err");
    }
    if (lock) { lock.release().catch(() => {}); lock = null; }
    busy = false; refresh();
  }
  $("m_flash").onclick = () => flash(false);
  $("m_resume").onclick = () => flash(true);
  $("m_screen").onchange = refresh;
  document.querySelectorAll(".m_check").forEach((c) => { c.onchange = refresh; });
  $("m_logtoggle").onclick = () => {
    const hidden = logEl.style.display === "none";
    logEl.style.display = hidden ? "" : "none"; $("m_logtoggle").textContent = hidden ? "Hide" : "Show";
  };

  // ---------- MC5000-only page ----------
  document.title = "Horilka MC5000 Flasher (Web)";
  addEventListener("beforeunload", (e) => { if (busy) { e.preventDefault(); e.returnValue = ""; } });
  listOnline();
  refresh();
})();
