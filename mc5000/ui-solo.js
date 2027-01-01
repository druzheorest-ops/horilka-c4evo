// The MC5000 side of the page. Uses $ from the page's first script.
"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const M = window.MC5000;
  const Ble = window.MC5000Ble;
  const PASSED = "mc5000-runs-202";   // set once a charger with 2.02 on it was connected; needed again after a cut-off update
  let session = null, ident = null, image = null, info = null, busy = false, stuck = false, lock = null;
  let device = null, noAnswer = false, memPassed = false, online = null;
  const LIST = "https://api.github.com/repos/druzheorest-ops/horilka-c4evo/contents/downloads?ref=main";

  const logEl = $("m_log");
  function say(t, cls) {
    const d = document.createElement("div"); if (cls) d.className = cls;
    d.textContent = t; logEl.appendChild(d); logEl.scrollTop = logEl.scrollHeight;
  }
  const passed = () => { try { return memPassed || localStorage.getItem(PASSED) === "yes"; } catch (e) { return memPassed; } };
  const setPassed = () => { memPassed = true; try { localStorage.setItem(PASSED, "yes"); } catch (e) {} };
  const mismatch = () => !!(ident && ident.model === M.MODEL && info && info.hw !== null && ident.hw !== info.hw);
  const overridden = () => $("m_override").checked && $("m_overtext").value.trim() === "OVERRIDE";

  function refresh() {
    const on = !!(session && !session.closed);
    $("m_dot").className = "dot" + (on ? " on" : "");
    $("m_lbl").textContent = !on ? "Not connected"
      : ident ? `MC5000: model ${ident.model}, firmware ${M.fullVersion(ident)}`
      : stuck ? "MC5000: waiting on its update screen" : "MC5000: connected, but it did not say what it is";
    $("m_hwc").textContent = ident ? "revision " + ident.hw : "unknown";
    $("m_hwf").textContent = info && info.hw !== null ? "revision " + info.hw : "unknown";
    const r = $("m_hwr");
    if (!ident || !info || info.hw === null) { r.textContent = "waiting for charger and file"; r.style.color = "var(--muted)"; }
    else if (ident.model !== M.MODEL) { r.textContent = "not an MC5000, blocked"; r.style.color = "var(--danger)"; }
    else if (!mismatch()) { r.textContent = "match"; r.style.color = "var(--ok)"; }
    else { r.textContent = overridden() ? "DIFFERENT, overridden by you" : "DIFFERENT, blocked"; r.style.color = "var(--danger)"; }
    $("m_overbox").style.display = mismatch() ? "block" : "none";

    const checks = [...document.querySelectorAll(".m_check")].every((c) => c.checked);
    const file = !!(info && info.ok);
    const early = file && !info.known.official && !(ident ? ident.version === "2.02" : passed());   // our files only go over 2.02
    $("m_order").style.display = early ? "block" : "none";
    const canResume = stuck || (on && !ident && noAnswer);
    $("m_connect").textContent = on ? "Disconnect" : "Connect charger";
    $("m_connect").disabled = busy || !Ble.supported();
    $("m_noble").style.display = !Ble.supported() ? "block" : "none";
    $("m_info").disabled = busy || !on;
    $("m_flash").disabled = busy || !on || !file || !checks || early || stuck || !ident || ident.model !== M.MODEL || (mismatch() && !overridden());
    $("m_resume").style.display = canResume ? "" : "none";
    $("m_resume").disabled = busy || !on || !file || !checks || early || !$("m_screen").checked;
    $("m_resumehint").style.display = canResume ? "block" : "none";
    for (const id of ["m_file", "m_versions", "m_override", "m_overtext", "m_screen"]) $(id).disabled = busy;
    $("m_fetch").disabled = busy || !(online && online.length);
    document.querySelectorAll(".m_check").forEach((c) => { c.disabled = busy; });
  }

  function clearOverride() { $("m_override").checked = false; $("m_overtext").value = ""; }

  function open(link) {
    session = new M.Session(link);
    const s = session, close = link.onClose;
    link.onClose = () => { close(); if (s === session) { ident = null; noAnswer = false; clearOverride(); say("The connection closed.", "warn"); refresh(); } };
  }
  async function readInfo() {
    busy = true; refresh();
    noAnswer = false;
    try {
      ident = await M.identify(session);
      if (ident) {
        stuck = false;
        if (ident.model === M.MODEL && ident.version === "2.02") setPassed();
        say(`Charger: model ${ident.model}, firmware ${M.fullVersion(ident)}, hardware revision ${ident.hw}.`, "ok");
        if (ident.model !== M.MODEL) say("This is not an MC5000. Updating is blocked, and this cannot be overridden.", "err");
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
    clearOverride(); open(link); say("Connected.", "ok");
    await readInfo();
  }
  $("m_info").onclick = readInfo;

  async function load(bytes, source) {
    image = null; info = null; clearOverride(); refresh();
    for (const id of ["m_src", "m_name", "m_size", "m_sha"]) $(id).textContent = "—";
    $("m_src").textContent = source; $("m_warn").style.display = "none";
    if (bytes[0] === 0x50 && bytes[1] === 0x4B) {
      say("Unzipping.", "dim");
      try { bytes = (await M.binFromZip(bytes)).bytes; }
      catch (e) { $("m_warn").textContent = "! " + e.message; $("m_warn").style.display = "block"; say("File refused. " + e.message, "err"); return; }
    }
    const got = await M.inspectImage(bytes);
    image = bytes; info = got;
    $("m_name").textContent = info.name || (info.known ? info.known.name : (info.version || "unknown") + ", not a checked file");
    $("m_size").textContent = info.size.toLocaleString("en-US") + " bytes";
    $("m_sha").textContent = info.sha;
    const w = $("m_warn");
    w.textContent = info.errors.map((x) => "! " + x).join("\n");
    w.style.display = info.errors.length ? "block" : "none";
    say(info.ok ? `Loaded ${info.name || info.known.name}. All file checks passed.` : "File refused. " + info.errors.join(" "), info.ok ? "ok" : "err");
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
        .map((f) => ({ url: f.download_url, m: /^Horilka_MC5000_(\d\.\d\d-([SP])(\d\d))\.zip$/.exec(f.name) })).filter((f) => f.m)
        .map((f) => ({ url: f.url, label: f.m[1], file: f.m[0], rank: (f.m[2] === "S" ? 1000 : 0) + +f.m[3] })).sort((a, b) => b.rank - a.rank);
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
      if (info && info.ok && info.name !== v.label.replace("-", "-Horilka-")) {
        info = null; image = null; $("m_warn").textContent = "! The download holds a different version than its name says."; $("m_warn").style.display = "block";
        say("Download refused: it holds a different version than its name says.", "err");
      }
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
        resume, hwOverride: overridden(),
        say: (t) => { say(t, t.startsWith("HARDWARE") ? "warn" : "dim"); if (!/^(Packet|Speed)/.test(t)) $("m_stage").textContent = t; },
        progress: (i, n, left) => { const p = Math.floor(i * 100 / n); $("m_bar").value = p; $("m_stage").textContent = `Writing: ${p}%` + (i < 20 ? "" : left > 90000 ? `, about ${Math.round(left / 60000)} min left` : `, about ${Math.ceil(left / 10000) * 10} s left`); },
      });
      stuck = false; ident = r.id; noAnswer = !r.id; $("m_screen").checked = false;
      $("m_stage").textContent = r.verified ? "Done" : "Sent, but the version could not be read back";
      say(r.verified ? "Update finished." : "The charger accepted the update, but the version was not read back. Check its screen, then press Connect or Read info.", r.verified ? "ok" : "warn");
    } catch (e) {
      stuck = !!e.stuck; if (stuck) ident = null;
      $("m_stage").textContent = "Stopped"; say(e.message, "err");
    }
    if (lock) { lock.release().catch(() => {}); lock = null; }
    clearOverride(); busy = false; refresh();
  }
  $("m_flash").onclick = () => flash(false);
  $("m_resume").onclick = () => flash(true);
  $("m_screen").onchange = $("m_override").onchange = $("m_overtext").oninput = refresh;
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
