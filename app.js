(function () {
'use strict';
const { h, Fragment, render, Component: PComponent } = window.preact;
const C4FLASH = `<div class="flasher">
<div id="isdt">
  <h1>Horilka C4 Evo Updater ver <span class="flver"></span></h1>
  <div class="sub">ISDT C4 Evo / Kyosho Evo · WebHID (Chrome / Edge)</div>

  <div class="nowebhid panel" id="nowebhid">
    This browser doesn't expose WebHID. Open this page in <b>Chrome</b> or <b>Edge</b> on desktop.
  </div>

  <div class="panel">
    <h2>1 · Charger</h2>
    <div class="row">
      <button id="btnConnect">Connect charger</button>
      <button id="btnInfo" disabled>Read info (safe)</button>
      <span><span class="dot" id="devDot">●</span> <span id="devLbl">Not connected</span></span>
    </div>
    <div class="hint" style="margin-top:8px">
      "Read info" only queries the model/version — it never erases or writes. Use it first to
      confirm the connection works.
    </div>
  </div>

  <div class="panel">
    <h2>2 · Firmware</h2>
    <div class="row">
      <input type="file" id="file" accept=".fwd">
      <span class="hint">or online:</span>
      <select id="versions"><option value="">(load list)</option></select>
      <button id="btnFetch">Load</button>
    </div>
    <div class="kv" id="fwInfo">
      <div class="k">Source</div><div class="v" id="f_src">—</div>
      <div class="k">Version</div><div class="v" id="f_ver">—</div>
      <div class="k">Device</div><div class="v" id="f_dev">—</div>
      <div class="k">Checksum</div><div class="v" id="f_chk">—</div>
      <div class="k">Image SHA-256</div><div class="v" id="f_sha">—</div>
    </div>
    <div class="warnbox" id="fwWarn"></div>
  </div>

  <div class="panel">
    <h2>3 · Flash</h2>
    <div class="row">
      <button id="btnFlash" class="accent" disabled>Flash charger</button>
      <span class="hint">Do not unplug or power off while flashing.</span>
    </div>
    <div id="stage"></div>
    <progress id="bar" value="0" max="100"></progress>
  </div>

  <div class="panel">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
      <h2 style="margin:0">Activity</h2>
      <span style="flex:1"></span>
      <button id="logToggle">Hide</button>
    </div>
    <div id="log"></div>
  </div>

  </div>
</div>`;
function renderTemplate(v) {
  return h(Fragment, null, h("div", {"style": "font-family: Inter, system-ui, sans-serif; color: var(--ink); background: var(--bg); font-size: 16px; line-height: 1.55; " + (v.themeVars ?? "")}, h("header", {"style": "border-bottom: 1px solid var(--line); background: var(--surface)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 14px 24px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between"}, h("a", {"href": "#top", "style": "display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink)"}, h("svg", {"width": "28", "height": "28", "viewBox": "0 0 28 28", "aria-hidden": "true"}, h("rect", {"x": "7", "y": "3", "width": "14", "height": "23", "rx": "3", "fill": "none", "stroke": "currentColor", "stroke-width": "2.4"}), h("rect", {"x": "11", "y": "1", "width": "6", "height": "3", "rx": "1", "fill": "currentColor"}), h("path", {"d": "M15 9l-4 6h4l-2 5", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), h("span", {"style": "font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 22px; letter-spacing: -0.01em"}, "Horilka Custom Firmware"), h("span", {"style": "font-size: 13px; color: var(--muted); border: 1px solid var(--line); border-radius: 999px; padding: 2px 10px"}, "for ISDT C4 EVO")), h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px"}, h("nav", {"aria-label": "Main", "style": "display: flex; flex-wrap: wrap; gap: 4px 20px; font-size: 15px; font-weight: 500"}, h("a", {"href": "#flash", "style": "text-decoration: none; padding: 10px 0"}, "Flash online"), h("a", {"href": "#release", "style": "text-decoration: none; padding: 10px 0"}, "Release notes"), h("a", {"href": "#roadmap", "style": "text-decoration: none; padding: 10px 0"}, "Roadmap"), h("a", {"href": "#download", "style": "text-decoration: none; padding: 10px 0"}, "Downloads"), h("a", {"href": "#faq", "style": "text-decoration: none; padding: 10px 0"}, "FAQ"), h("a", {"href": "#contact", "style": "text-decoration: none; padding: 10px 0"}, "Contact")), h("button", {"type": "button", "onClick": v.toggleTheme, "aria-label": v.themeLabel, "style": "width: 44px; height: 44px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface2); color: var(--ink); cursor: pointer; display: inline-flex; align-items: center; justify-content: center"}, (v.isDark ? h(Fragment, null, h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("circle", {"cx": "12", "cy": "12", "r": "4.5", "fill": "none", "stroke": "currentColor", "stroke-width": "2"}), h("path", {"d": "M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round"}))) : null), (v.isLight ? h(Fragment, null, h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linejoin": "round"}))) : null))))), h("section", {"id": "top", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px 56px; display: flex; flex-wrap: wrap; gap: 48px; align-items: center"}, h("div", {"style": "flex: 999 1 540px; min-width: 0"}, h("p", {"style": "margin: 0 0 16px; font-size: 14px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent)"}, "Free, unofficial custom firmware · 2.0.0.106 out now"), h("h1", {"style": "margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 60px; line-height: 1.04; letter-spacing: -0.025em; font-weight: 700"}, "Your ISDT C4 EVO, with the rough edges filed off."), h("p", {"style": "margin: 24px 0 0; font-size: 19px; color: var(--muted)"}, "Horilka custom firmware is a careful, thought-through update to ISDT's 2.0.0.6. It fixes three ways stock can mistreat a cell: 1.5V Li-ion cells were driven at up to 6.2V, above their limit, and now charge at a safe 5.0V; a worn NiMH could be misread as Li-ion and pushed at dangerous voltage, and now stays NiMH; and the fixed 60 °C slot cut-off can trip too late, so you can set a lower one. Beyond safety, it also adds new features and sharpens existing ones. The same hardware is also sold under other names \u2014 the Kyosho EVO (full name: Speed House Multicell Charger EVO 72012) and the Limeta R4EVO \u2014 and this firmware works on those too."), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px"}, h("a", {"href": "#flash", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 24px; background: var(--accent); color: var(--accentInk); border-radius: 10px; text-decoration: none; font-weight: 600"}, h("svg", {"width": "18", "height": "18", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M13 2L4 14h6l-1 8 9-12h-6z", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linejoin": "round"})), "Flash online"), h("a", {"href": "#download", "style": "display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; background: transparent; color: var(--ink); border: 1px solid var(--line2); border-radius: 10px; text-decoration: none; font-weight: 600"}, "Download 2.0.0.106"), h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 20px; background: transparent; color: var(--ink); border: 1px solid var(--line2); border-radius: 10px; text-decoration: none; font-weight: 600"}, h("svg", {"width": "18", "height": "18", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Support me on Ko-fi")), h("p", {"style": "margin: 16px 0 0; font-size: 15px; color: var(--muted)"}, h("strong", {"style": "color: var(--accent)"}, "Free."), " No price, no account, no credits, no sign-up.")), h("aside", {"aria-label": "Selected firmware", "style": "flex: 1 1 340px; background: #070A0C; color: #E6ECE9; border: 1px solid #263036; border-radius: 16px; padding: 24px; font-family: 'JetBrains Mono', monospace; font-size: 14px"}, h("div", {"style": "color: #5EE0B8; font-size: 13px; margin-bottom: 8px"}, "SYSTEM INFO"), h("div", {"style": "font-size: 19px; color: #FFFFFF; margin-bottom: 18px"}, v.V?.os), h("div", {"style": "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px"}, h("div", null, h("div", {"style": "color: #9AA5A0"}, "Firmware"), h("div", null, v.V?.name)), h("div", null, h("div", {"style": "color: #9AA5A0"}, "Status"), h("div", null, v.V?.status)), h("div", null, h("div", {"style": "color: #9AA5A0"}, "Released"), h("div", null, v.V?.date)), h("div", null, h("div", {"style": "color: #9AA5A0"}, "Based on"), h("div", null, "ISDT 2.0.0.6")), h("div", null, h("div", {"style": "color: #9AA5A0"}, "File"), h("div", {"style": "font-size: 12px; word-break: break-all"}, v.V?.file))))), h("section", {"id": "flash", "aria-labelledby": "flash-h", "style": "background: var(--surface2); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "flash-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Flash online"), h("p", {"style": "margin: 0 0 24px; color: var(--muted); max-width: 820px"}, "Flash the firmware straight from your browser over USB — no software to install. Connect the charger, pick a version (or load your own .fwd) and flash. The flasher runs right here on the page and shows which firmware your charger has now."), h("div", {"id": "c4flashwrap", "dangerouslySetInnerHTML": {"__html": C4FLASH}}), h("p", {"style": "margin: 20px 0 0; font-size: 15px; color: var(--muted)"}, h("strong", {"style": "color: var(--ink)"}, "Needs Chrome or Edge on a desktop"), " — the USB access it uses isn't in Safari, Firefox or on phones. You can't brick it this way: an interrupted flash just leaves the charger in update mode, ready to flash again. Prefer to flash by hand? ", h("a", {"href": "#download", "style": "color: var(--accent); font-weight: 600; text-decoration: none"}, "Download the firmware"), " and use the ISDT updater."))), h("section", {"id": "release", "aria-labelledby": "release-h", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "release-h", "style": "margin: 0 0 28px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Release notes"), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px"}, h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel106 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--accent); letter-spacing: 0.06em; text-transform: uppercase"}, "Current release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.106"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-30"), h("p", {"style": "margin: 0 0 14px; color: var(--muted)"}, "Better NiMH charging, correct discharged mWh and new icons."), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Safety: wrong cell refused in slots 5–6."), " Li-ion cells were accepted in slots 5–6 when Chemistry was set to NiMH or NiZn, and could be discharged too deeply. They are now refused."), h("li", null, h("strong", null, "Fix, NiMH charge ended too early."), " The cell could be only partly charged. The charge now ends after 30min without a voltage rise (was 16min), and a short reading above 1.55V no longer ends it."), h("li", null, h("strong", null, "Fix, discharged mWh."), " It was about 8% too low at 1A."), h("li", null, h("strong", null, "Fix, \"Charge -dV\" setting."), " It could go back to the default by itself, and Factory reset did not reset it."), h("li", null, h("strong", null, "Fixes for 1.5V Li-ion."), " After Stop, the cell could be shown as removed for a moment. Analyse could start again as Charge when the cell was empty."), h("li", null, h("strong", null, "\"Charge -dV\" for more tasks."), " It now also works in Cycle, Analyse and Activate. The new default is 3mV (was 5mV). A value saved before the update stays: to get 3mV, set it in the menu or do a Factory reset. Auto still uses 5mV."), h("li", null, h("strong", null, "NiMH voltage."), " The voltage shown during a charge is more exact and reads slightly lower than before."), h("li", null, h("strong", null, "1.5V Li-ion charge."), " More exact 5V charge and a steady voltage on the screen. Use a 12V supply, a 5V supply can't deliver the full 5V."), h("li", null, h("strong", null, "New icons"), " for menus and tasks. \"Restore\" is now \"Factory reset\"."), h("li", null, "Everything else from 2.0.0.105."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel105 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "Release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.105"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-24"), h("p", {"style": "margin: 0 0 14px; color: var(--muted)"}, "Fixes several safety and end-of-charge problems and makes the menus clearer."), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Safety: Li-ion cell refused as NiMH or NiZn."), " With Chemistry manually set to NiMH or NiZn, a normal Li-ion cell was accepted and could be discharged far below its safe voltage. In slots 1–4 it's now refused at Start with \"Battery chemistry wrong!\". Slots 5–6 don't have this check (added in 2.0.0.106)."), h("li", null, h("strong", null, "Safety: task started again by itself."), " After an error or a stop, the charger could take the same cell for a new one and start the task again. Fixed."), h("li", null, h("strong", null, "Fix, slot stayed occupied."), " After a stop or an error, an empty slot could still show the old cell. It now clears by itself when you take the cell out."), h("li", null, h("strong", null, "Fix, worn NiMH cells."), " A discharge could go on without ending. It now ends as Completed."), h("li", null, h("strong", null, "Fix, NiMH charge ended too early."), " One wrong voltage reading was enough. The voltage drop must now be seen three times in a row."), h("li", null, h("strong", null, "1.5V Li-ion: charged mWh is measured again."), " The number is about 40% higher than in 2.0.0.104, and the same Storage setting puts about 28% less charge into the cell. The Storage default is now 2750mWh. Please check your setting."), h("li", null, h("strong", null, "Back to the menu after a wrong cell."), " A short press of the middle button opens the task menu of that slot."), h("li", null, h("strong", null, "Clearer screens."), " Auto shows \"Detect\" while it finds out the cell type, and finished tasks show a green check mark. The slot selection goes around, and the 1.5V Li-ion voltage graph has a fixed scale (0.8–1.6V)."), h("li", null, h("strong", null, "Clearer menus."), " \"Condition\" now says what it sets, for example \"Discharge cut-off\". Volume, Theme, Language and other display settings moved to System Settings > Interface."), h("li", null, h("strong", null, "Known issue:"), " discharged mWh reads too low at higher current, about 8% at 1A with 1.5V Li-ion. The mAh is correct. Fixed in 2.0.0.106."), h("li", null, "Everything else from 2.0.0.104."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel104 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "Release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.104"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-17"), h("p", {"style": "margin: 0 0 14px; color: var(--muted)"}, "Mostly about 1.5V Li-ion cells, plus a safety fix for ordinary Li-ion."), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Safety: Li-ion discharged at twice the set current."), " A stock ISDT bug — in slots 1–4, Li-ion, LiHv and LiFe cells were discharged at up to double the current you set (and mAh/mWh read about half). Now it discharges at the set current, with correct mAh/mWh."), h("li", null, h("strong", null, "Safety: ordinary Li-ion refused in 1.5V mode."), " With Chemistry set to 1.5V Li-ion, inserting a normal Li-ion cell no longer starts a charge — it's refused with \"Battery chemistry wrong!\""), h("li", null, h("strong", null, "Safety: 1.5V Li-ion only in slots 1–4."), " The menu no longer offers it on slots 5–6, where the 5 V these cells need can't be held."), h("li", null, h("strong", null, "New tasks for 1.5V Li-ion (slots 1–4):"), " Discharge (0.1–1 A), Analyse (C→D→C, real mAh/mWh), Cycle (1–30), Storage (500–4,500 mWh); Dispose now finishes as Completed."), h("li", null, h("strong", null, "1.5V Li-ion fixes:"), " no longer flips to NiMH mid-charge; no false \"Completed\" after 13 s in Auto; the bottom bar shows the real measured voltage."), h("li", null, h("strong", null, "Charged mWh corrected."), " For 1.5V Li-ion it's now figured at 3.6 V (the cell's real voltage, as XTAR does) instead of the charger's 5 V — so it matches the figure on the cell."), h("li", null, h("strong", null, "Alarm stops on removal."), " After an error the beep stops when you take the cell out, unless another slot still has an error."), h("li", null, h("strong", null, "Idle screen"), " now shows input voltage and charger temperature, both live (temperature green, yellow from 50 °C, red from 60 °C)."), h("li", null, h("strong", null, "Better graphs."), " 1.5V Li-ion graphs energy in and out (or voltage in Discharge/Dispose); every graph now shows its unit, V or mWh."), h("li", null, "\"Disposal\" renamed \"Dispose\". Everything else from 2.0.0.103."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel103 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "Release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.103"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-14"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Slot temp. limit."), " Set your own slot temperature cut-off, 30–60 °C in steps of 5 (default 60 °C, same as stock). The per-slot reading can run cooler than the cell's real temperature, so the stock 60 °C cut-off may trip later than it should; a lower limit is a precaution until the reading itself is fixed."), h("li", null, h("strong", null, "Fan starts at."), " Shift the whole fan curve, 30–50 °C in steps of 5 (default 50 °C). Lets the fan kick in earlier if you want it to."), h("li", null, "Everything from 2.0.0.102."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel102 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "Release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.102"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-09"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Fix, NiMH read as Li-ion."), " A worn NiMH cell could be misread as Li-ion mid-charge and then driven at Li-ion voltage and current — dangerously high for a NiMH cell. Fixed: a worn NiMH stays NiMH."), h("li", null, h("strong", null, "Energy next to capacity, every chemistry."), " ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "+58mAh / +215mWh"), " for every chemistry, not just 1.5V Li-ion. The mWh figure is real power at the contacts, added up over time."), h("li", null, h("strong", null, "Internal resistance for more chemistries."), " A plain number up to 99.9 Ω for NiMH, Li-ion, LiHv, LiFe and NiZn (was NiMH only, capped at 1 Ω). 1.5V Li-ion is left out: that mode measures the regulator, not the cell."), h("li", null, h("strong", null, "Better resistance on fast cells."), " Small, quick-charging cells (e.g. 14500) sometimes finished before enough readings were taken, leaving a blank. The charger now waits for a few readings first."), h("li", null, "Everything from 2.0.0.101."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel101 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "Release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.101"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-06"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Fix, 1.5V Li-ion charging voltage too high."), " On a 12V supply the charger drove the cell with 6.2V, above the 5.5V maximum cell makers specify, which can damage the cell. It now regulates to 5.0V. On a 5V supply it reaches about 4.8V, the supply limit."), h("li", null, h("strong", null, "1.5V Li-ion: the real charging voltage on screen."), " The first row reads ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "1.5V / 4.80V / 0.44A"), ": cell type, real voltage, current. Stock showed a fixed 1.5 V."), h("li", null, h("strong", null, "1.5V Li-ion: energy next to capacity."), " ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "+6mAh / +13mWh"), " while charging. The charger adds up real power (voltage × current) all the time, measured at the contacts; it is not mAh multiplied by an assumed 3.7 V."), h("li", null, "Everything from 2.0.0.100."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel100 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "First release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.100"), h("p", {"style": "margin: -8px 0 14px; font-size: 13px; color: var(--muted)"}, "Released 2026-12-06"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Cycles 1 to 30 in steps of 1."), " Was 5 to 30 in steps of 5."), h("li", null, h("strong", null, "Fix, autostart."), " Insert a cell and change nothing: after the beeps the program starts. A key press during the beeps still lets you change settings."), h("li", null, h("strong", null, "Clearer menu names:"), " NiMH Predischarge (was Activation Charge, all languages): when on, the charger discharges the cell first when Charge is selected. Disposal (was Destroy, English and Japanese)."))))), h("section", {"id": "roadmap", "aria-labelledby": "roadmap-h", "style": "background: var(--surface); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "roadmap-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Roadmap"), h("p", {"style": "margin: 0 0 28px; color: var(--muted); max-width: 720px"}, "Ideas being looked at. ", h("strong", {"style": "color: var(--ink)"}, "None of these are in any build yet"), ", and some may never ship."), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px"}, (v.roadmap || []).map((s_m, s_Dindex) => h(Fragment, null, h("div", {"style": "border: 1px dashed var(--line2); border-radius: 12px; padding: 18px 20px; display: flex; gap: 14px; align-items: flex-start"}, h("span", {"style": "flex: none; font-size: 12px; font-weight: 600; color: var(--chipInk); background: var(--chip); border-radius: 6px; padding: 2px 8px; margin-top: 2px"}, "Planned"), h("span", {"style": "color: var(--muted)"}, s_m))))))), h("section", {"id": "download", "aria-labelledby": "download-h", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "download-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Downloads"), h("p", {"style": "margin: 0 0 28px; color: var(--muted); max-width: 760px"}, "All versions are free. Each download is a zip with the firmware and its release notes. The easiest way is ", h("a", {"href": "#flash", "style": "color: var(--accent); font-weight: 600; text-decoration: none"}, "Flash online"), ". For the legacy ISDT updater, unzip the file, rename the ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, ".fwd"), " file to ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "Firmware.fwd"), ", and flash that. To go back, flash the original ISDT 2.0.0.6 file. Flash at your own risk."), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px"}, (v.dl || []).map((s_d, s_Dindex) => h(Fragment, null, h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 24px; display: flex; flex-direction: column; gap: 12px; " + (s_d?.style ?? "")}, h("div", {"style": "display: flex; justify-content: space-between; align-items: center; gap: 8px"}, h("h3", {"style": "margin: 0; font-size: 20px; font-family: 'Space Grotesk', sans-serif"}, s_d?.name), h("span", {"style": "font-size: 12px; font-weight: 600; border-radius: 6px; padding: 2px 8px; " + (s_d?.badgeStyle ?? "")}, s_d?.badge)), h("p", {"style": "margin: 0; color: var(--muted); font-size: 15px; flex: 1"}, s_d?.note), h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--muted); word-break: break-all"}, s_d?.file), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 8px"}, (s_d?.hasDl ? h(Fragment, null, h("a", {"href": s_d?.href, "download": "", "style": "display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 10px; text-decoration: none; font-weight: 600; " + (s_d?.btnStyle ?? "")}, s_d?.btn), h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 14px; border-radius: 10px; border: 1px solid var(--line2); color: var(--ink); text-decoration: none; font-weight: 600"}, h("svg", {"width": "16", "height": "16", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Ko-fi")) : null))))))), h("section", {"id": "faq", "aria-labelledby": "faq-h", "style": "max-width: 1160px; margin: 0 auto; padding: 0 24px 72px"}, h("h2", {"id": "faq-h", "style": "margin: 0 0 20px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "FAQ and troubleshooting"), h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 14px"}, h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "Is this an official ISDT update?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "No. It is an independent modification of ISDT's 2.0.0.6 firmware and is not supported by ISDT.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "Can I go back to stock?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "Yes. Flash the original ISDT 2.0.0.6 file with the ISDT updater.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "Does it cost anything?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "No. The firmware is free: no price, no account, no credits. If it saved your cells and you want to say thanks, you can ", h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener"}, "buy me a coffee on Ko-fi"), ". Entirely optional.")), h("details", {"style": "padding: 18px 24px"}, h("summary", {"style": "font-weight: 600"}, "How do I report a bug or become a tester?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "Post in the C4 EVO thread on BudgetLightForum. See ", h("a", {"href": "#contact"}, "Contact"), " below.")))), h("section", {"id": "contact", "aria-labelledby": "contact-h", "style": "max-width: 1160px; margin: 0 auto; padding: 0 24px 72px"}, h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 32px; display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between"}, h("div", {"style": "flex: 1 1 480px"}, h("h2", {"id": "contact-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 28px"}, "Contact"), h("p", {"style": "margin: 0; color: var(--muted)"}, "Questions, bug reports and tester sign-ups all go to the C4 EVO thread on BudgetLightForum."), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "The firmware is free. If you like it, you can buy me a coffee on Ko-fi. Entirely optional.")), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 10px"}, h("a", {"href": "https://budgetlightforum.com/t/new-isdt-c4-evo-custom-firmware-lets-fix-the-bugs/236646/", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 22px; background: var(--accent); color: var(--accentInk); border-radius: 10px; text-decoration: none; font-weight: 600"}, "Open the BLF thread ", h("svg", {"width": "16", "height": "16", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"}))), h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 22px; background: transparent; color: var(--ink); border: 1px solid var(--line2); border-radius: 10px; text-decoration: none; font-weight: 600"}, h("svg", {"width": "18", "height": "18", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Support me on Ko-fi")))), h("footer", {"style": "background: #070A0C; color: #B7C1BC; font-size: 14px; border-top: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 32px 24px; display: flex; flex-wrap: wrap; gap: 12px 32px; justify-content: space-between"}, h("span", null, h("strong", {"style": "color: #FFFFFF; font-family: 'Space Grotesk', sans-serif"}, "Horilka Custom Firmware"), " · unofficial firmware for the ISDT C4 EVO. Use at your own risk."), h("span", null, "Free to use · ", h("a", {"href": "https://budgetlightforum.com/t/new-isdt-c4-evo-custom-firmware-lets-fix-the-bugs/236646/", "target": "_blank", "rel": "noopener", "style": "color: #8FE9CC"}, "Contact on BudgetLightForum"), " · ", h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "color: #8FE9CC"}, "Support me on Ko-fi"))))));
}

class DCLogic extends PComponent {
  render() { return renderTemplate(this.renderVals()); }
}

const CELLS = [
  { kind: 'v', label: 'NiMH AA', short: 'NiMH 2000', chem: 'NiMH', cap: 2000, rest: 1.32, top: 1.48, cut: 1.0, body: '#2E7D4F' },
  { kind: 'v', label: '1.5V Li-ion AA', short: '1.5V Li-ion', chem: '1.5V LiIon', cap: 700, body: '#2F62A8' },
  { kind: 'v', label: 'LiFe 14500', short: 'LiFe 14500', chem: 'LiFe', cap: 600, rest: 3.25, top: 3.6, cut: 2.5, body: '#7A4FA6' },
  { kind: 'v', label: 'NiZn AA', short: 'NiZn AA', chem: 'NiZn', cap: 1500, rest: 1.7, top: 1.9, cut: 1.3, body: '#A87A2C' },
  { kind: 'v', label: 'Li-ion 14500', short: 'Li-ion 14500', chem: 'LiIon', cap: 800, rest: 3.7, top: 4.2, cut: 3.0, body: '#B3412F' },
  { kind: 'h', label: '18650 Li-ion', short: '18650 Li-ion 3.7V', chem: 'LiIon', cap: 3000, rest: 3.7, top: 4.2, cut: 3.0, body: '#2A8F84', len: 65, dia: 18 },
  { kind: 'h', label: '21700 Li-ion', short: '21700 Li-ion 3.7V', chem: 'LiIon', cap: 4500, rest: 3.7, top: 4.2, cut: 3.0, body: '#3E6FB0', len: 70, dia: 21 },
  { kind: 'h', label: '26700 LiFe', short: '26700 Li-Fe 3.2V', chem: 'LiFe', cap: 3800, rest: 3.25, top: 3.6, cut: 2.5, body: '#8E5BC4', len: 70, dia: 26 }
];
const GROUP = { v: [0, 1, 2, 3], h: [4, 5] };
function layOf(st) { return st.slots[4].status !== 'empty' || st.slots[5].status !== 'empty' ? 'h' : 'v'; }
const VERS = {
  stock: { id: 'stock', num: '2.0.0.6', date: '—', tag: 'ISDT stock', label: 'Stock 2.0.0.6', name: 'ISDT 2.0.0.6', os: 'OS-2.0.0.6', status: 'Original, rollback target', file: 'Firmware_ISDT_2_0_0_6.fwd', cycles: 5, autostart: false, destroy: 'Destroy', act: 'Activation Charge', loop: false, energy: false, energyAll: false, resAll: false, tempFan: false, logo: 'V2.0' },
  '100': { id: '100', num: '2.0.0.100', date: '2026-12-06', tag: 'Horilka', label: 'Horilka 2.0.0.100', name: 'Horilka 2.0.0.100', os: 'OS-2.0.0.100-Horilka', status: 'Earlier release', file: 'Horilka_2.0.0.100.zip', cycles: 1, autostart: true, destroy: 'Disposal', act: 'NiMH Predischarge', loop: false, energy: false, energyAll: false, resAll: false, tempFan: false, logo: 'Horilka' },
  '101': { id: '101', num: '2.0.0.101', date: '2026-12-06', tag: 'Horilka', label: 'Horilka 2.0.0.101', name: 'Horilka 2.0.0.101', os: 'OS-2.0.0.101-Horilka', status: 'Earlier release', file: 'Horilka_2.0.0.101.zip', cycles: 1, autostart: true, destroy: 'Disposal', act: 'NiMH Predischarge', loop: true, energy: true, energyAll: false, resAll: false, tempFan: false, logo: 'Horilka' },
  '102': { id: '102', num: '2.0.0.102', date: '2026-12-09', tag: 'Horilka', label: 'Horilka 2.0.0.102', name: 'Horilka 2.0.0.102', os: 'OS-2.0.0.102-Horilka', status: 'Earlier release', file: 'Horilka_2.0.0.102.zip', cycles: 1, autostart: true, destroy: 'Disposal', act: 'NiMH Predischarge', loop: true, energy: true, energyAll: true, resAll: true, tempFan: false, logo: 'Horilka' },
  '103': { id: '103', num: '2.0.0.103', date: '2026-12-14', tag: 'Horilka', label: 'Horilka 2.0.0.103', name: 'Horilka 2.0.0.103', os: 'OS-2.0.0.103-Horilka', status: 'Earlier release', file: 'Horilka_2.0.0.103.zip', cycles: 1, autostart: true, destroy: 'Disposal', act: 'NiMH Predischarge', loop: true, energy: true, energyAll: true, resAll: true, tempFan: true, logo: 'Horilka' },
  '104': { id: '104', num: '2.0.0.104', date: '2026-12-17', tag: 'Horilka', label: 'Horilka 2.0.0.104', name: 'Horilka 2.0.0.104', os: 'OS-2.0.0.104-Horilka', status: 'Previous release', file: 'Horilka_2.0.0.104.zip', cycles: 1, autostart: true, destroy: 'Dispose', act: 'NiMH Predischarge', loop: true, energy: true, energyAll: true, resAll: true, tempFan: true, logo: 'Horilka' },
  '105': { id: '105', num: '2.0.0.105', date: '2026-12-24', tag: 'Horilka', label: 'Horilka 2.0.0.105', name: 'Horilka 2.0.0.105', os: 'OS-2.0.0.105-Horilka', status: 'Previous release', file: 'Horilka_2.0.0.105.zip', cycles: 1, autostart: true, destroy: 'Dispose', act: 'NiMH Predischarge', loop: true, energy: true, energyAll: true, resAll: true, tempFan: true, logo: 'Horilka' },
  '106': { id: '106', num: '2.0.0.106', date: '2026-12-30', tag: 'Horilka · latest', label: 'Horilka 2.0.0.106', name: 'Horilka 2.0.0.106', os: 'OS-2.0.0.106-Horilka', status: 'Current release', file: 'Horilka_2.0.0.106.zip', cycles: 1, autostart: true, destroy: 'Dispose', act: 'NiMH Predischarge', loop: true, energy: true, energyAll: true, resAll: true, tempFan: true, logo: 'Horilka' }
};
const VER_ORDER = ['stock', '100', '101', '102', '103', '104', '105', '106'];
const CHEMS = ['Auto', 'NiMH', 'NiZn', 'LiIon', 'LiFe', 'LiHv', '1.5V LiIon'];
const RATED = { LiIon: '3.7V', NiMH: '1.2V', NiZn: '1.5V', LiFe: '3.2V', LiHv: '3.8V', '1.5V LiIon': '1.5V' };
const COND = { LiIon: '4.20V', NiMH: '-Δ10mV', NiZn: '1.90V', LiFe: '3.65V', LiHv: '4.35V', '1.5V LiIon': 'Auto', Auto: 'Auto' };
const RES = { NiMH: '0.03Ω', LiIon: '0.09Ω', LiFe: '0.07Ω', NiZn: '0.05Ω', LiHv: '0.09Ω' };
const TEMP_OPTS = ['30°C', '35°C', '40°C', '45°C', '50°C', '55°C', '60°C'];
const FAN_OPTS = ['30°C', '35°C', '40°C', '45°C', '50°C'];
const ALL_TASKS = ['Charge', 'Discharge', 'Storage', 'Cycle', 'Analyse', 'Activate', 'Destroy'];
const TASK_COL = { Charge: '#F26B2A', Storage: '#4D5FB3', Discharge: '#E8457C', Analyse: '#7A54B0', Activate: '#1FA38A', Destroy: '#E5484D', Cycle: '#29A9D6' };
const LANGS = ['简体中文', 'English', '繁體中文', 'Français', 'Deutsch', 'Italiano', '日本語', 'Español'];
const P = {
  battery: 'M2 5h11v7H2z M13 7.5h1.5v2H13',
  clip: 'M4 3h8v11H4z M6 2h4v2H6z M6 9l1.5 1.5L10.5 7',
  gauge: 'M8 2.5a5.5 5.5 0 1 0 .01 0 M8 8l3-2.5',
  flag: 'M4 14V2 M4 2.5h8l-2 3 2 3H4',
  play: 'M4 2.5l9 5.5-9 5.5z',
  stop: 'M3.5 3.5h9v9h-9z',
  repeat: 'M3 6a5 5 0 0 1 9-1 M13 10a5 5 0 0 1-9 1 M12 2v3h-3 M4 14v-3h3',
  volume: 'M2 6h3l4-3v10l-4-3H2z M11 5.5a3.5 3.5 0 0 1 0 5',
  sun: 'M8 4.5a3.5 3.5 0 1 0 .01 0 M8 1v1.5 M8 13.5V15 M1 8h1.5 M13.5 8H15',
  brush: 'M10 2l4 4-6 6-4-4z M4 8l-2 6 6-2',
  caplim: 'M2 5h11v7H2z M13 7.5h1.5v2H13 M5 8.5h5',
  predis: 'M2 5h11v7H2z M13 7.5h1.5v2H13 M8.5 6l-2 2.5h2.5l-2 2.5',
  globe: 'M8 2a6 6 0 1 0 .01 0 M2 8h12 M8 2c-3 3-3 9 0 12 M8 2c3 3 3 9 0 12',
  bell: 'M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3z M6.5 14h3',
  moon: 'M13 10A6 6 0 0 1 6 3a6 6 0 1 0 7 7z',
  loop: 'M2 8a6 6 0 0 1 11-3 M14 8a6 6 0 0 1-11 3 M13 2v3h-3 M3 14v-3h3',
  info: 'M8 2a6 6 0 1 0 .01 0 M8 7v4.5 M8 4.5v.5',
  restore: 'M3 8a5 5 0 1 0 1.5-3.5 M3 2v3h3',
  back: 'M10 3L5 8l5 5',
  gear: 'M8 5.5a2.5 2.5 0 1 0 .01 0 M8 1v2 M8 13v2 M1 8h2 M13 8h2 M3 3l1.4 1.4 M11.6 11.6L13 13 M3 13l1.4-1.4 M11.6 4.4L13 3',
  link: 'M6.5 9.5l-2 2a2 2 0 0 1-3-3l2-2 M9.5 6.5l2-2a2 2 0 0 1 3 3l-2 2 M5 5L3 3 M11 11l2 2',
  warn: 'M8 2l6.5 12h-13z M8 6.5v3.5 M8 12v.3',
  bolt: 'M9.5 1L3 9h4l-1 6 6.5-8h-4z',
  minus: 'M3 7h10v2H3z',
  wave: 'M3 11l3-4 3 3 4-6',
  ring: 'M8 3.5a4.5 4.5 0 1 0 .01 0',
  clock: 'M8 3a5 5 0 1 0 .01 0 M8 5.5V8l2 1.5',
  bars: 'M5 4v8 M8 4v8 M11 4v8',
  bubble: 'M3 4h10v6H7l-3 2.5V10H3z',
  thermo: 'M6.5 9.3V4a1.5 1.5 0 0 1 3 0v5.3a3 3 0 1 1-3 0z M8 6.5v3',
  fan: 'M8 8c0-2 .6-3.6 2-3.6S11.4 6 10 7 M8 8c2 0 3.6 .6 3.6 2S10 11.4 9 10 M8 8c0 2-.6 3.6-2 3.6S4.6 10 6 9 M8 8c-2 0-3.6-.6-3.6-2S6 4.6 7 6'
};
const SYS = [
  { key: 'volume', label: 'Volume', icon: P.volume, opts: ['Off', 'Low', 'Middle', 'High'] },
  { key: 'tone', label: 'Completion Tone', icon: P.bell, opts: ['Single', 'Repeat'] },
  { key: 'backlight', label: 'Backlight', icon: P.sun, opts: ['Low', 'Middle', 'High'] },
  { key: 'theme', label: 'Theme', icon: P.brush, opts: ['Dark', 'Bright'] },
  { key: 'caplim', label: 'Capacity limitation', icon: P.caplim, opts: ['Off', 'On'] },
  { key: 'pre', label: 'ACT', icon: P.predis, opts: ['Off', 'On'] },
  { key: 'cycdisp', label: 'Cycle display', icon: P.loop, opts: ['Off', '15S', '30S'] },
  { key: 'saver', label: 'Screensaver', icon: P.moon, opts: ['On', 'Off'] },
  { key: 'lang', label: 'Language', icon: P.globe, opts: LANGS }
];
const SYS_DEFAULT = { volume: 'Middle', tone: 'Single', backlight: 'High', theme: 'Dark', caplim: 'Off', slottemp: '60°C', fanstart: '50°C', pre: 'Off', cycdisp: 'Off', saver: 'On', lang: 'English' };
const DIS = { Discharge: 1, Destroy: 1 };
const COUNTS = { Analyse: 1, Activate: 3 };

const DARK = '--bg: #0D1113; --surface: #151B1E; --surface2: #11171A; --ink: #E8EDEA; --muted: #A9B4AF; --line: #262F33; --line2: #3A454A; --accent: #5EE0B8; --accentInk: #06231B; --accentSoft: #12302A; --chip: #E8A15A; --chipInk: #241302; --warnBg: #221B12; --warnLine: #4F3D22';
const LIGHT = '--bg: #F3F4F1; --surface: #FFFFFF; --surface2: #E9ECE7; --ink: #14181B; --muted: #4A5258; --line: #D9DDD8; --line2: #C2C8C1; --accent: #0B6E6A; --accentInk: #FFFFFF; --accentSoft: #E2F3EF; --chip: #9A4A07; --chipInk: #FFFFFF; --warnBg: #FFF8EE; --warnLine: #EBD3B0';
function scheme(name, bg, tx, dim, line, head, bar, track, graph, hi, hitx, sel, selsoft) {
  return { name, bg, tx, hi, sel, head, vars: '--sbg: ' + bg + '; --stx: ' + tx + '; --sdim: ' + dim + '; --sline: ' + line + '; --shead: ' + head + '; --sbar: ' + bar + '; --strack: ' + track + '; --sgraph: ' + graph + '; --sgrey: ' + dim + '; --shi: ' + hi + '; --shitx: ' + hitx + '; --ssel: ' + sel + '; --sselsoft: ' + selsoft };
}
const DARK_SCHEMES = [
  scheme('Graphite', '#0E0F10', '#F1F1F1', '#A0A0A0', '#26292B', '#1B1D1F', '#222527', '#2C2F32', '#4A2A1A', '#2E6DB4', '#FFFFFF', '#A48BF0', '#463C66'),
  scheme('Midnight', '#0B1220', '#E6EEF8', '#8FA3BF', '#1C2A40', '#13203A', '#172540', '#22324D', '#3A2A1F', '#2563EB', '#FFFFFF', '#60A5FA', '#1E3A66'),
  scheme('Terminal', '#000000', '#D7FFE4', '#6FAF86', '#0F2A1A', '#07170E', '#0B1F13', '#13301F', '#173B22', '#3DDC84', '#00140A', '#3DDC84', '#174D2C'),
  scheme('Ember', '#17110E', '#F5E9E1', '#B49C8C', '#2E221B', '#231A15', '#2A1F19', '#36291F', '#4A2A1A', '#C2410C', '#FFFFFF', '#FB923C', '#5A3216'),
  scheme('Aurora', '#0F1117', '#ECEAF6', '#A29FB8', '#24233A', '#1A1930', '#1F1E36', '#2A2944', '#3B2A40', '#7C3AED', '#FFFFFF', '#2DD4BF', '#174A45')
];
const LIGHT_SCHEMES = [
  scheme('Paper', '#FFFFFF', '#1A1A1A', '#6B6B6B', '#E3E3E3', '#F1F1F1', '#D9D9D9', '#E3E3E3', '#FBD3BC', '#2E6DB4', '#FFFFFF', '#7B5FC7', '#CBBEF0'),
  scheme('Ice', '#F4F8FC', '#0F1E33', '#5B6B80', '#DCE5EF', '#E8EFF7', '#D3DEEA', '#DCE5EF', '#FBD3BC', '#1D4ED8', '#FFFFFF', '#0284C7', '#BAE0F5'),
  scheme('Sand', '#FAF6EF', '#2A2118', '#7A6A58', '#E9DFD0', '#F2EADD', '#E3D7C4', '#E9DFD0', '#F7CFB2', '#B45309', '#FFFFFF', '#9A3412', '#F0C9A8'),
  scheme('Mint', '#F2FAF6', '#0F2A1F', '#557466', '#D5EBDF', '#E4F3EB', '#CDE5D8', '#D5EBDF', '#FBD3BC', '#047857', '#FFFFFF', '#0D9488', '#B5E3DC'),
  scheme('Lavender', '#F7F5FC', '#221B3A', '#6B6488', '#E4DFF3', '#EEEAF9', '#DCD5F0', '#E4DFF3', '#FBD3BC', '#6D28D9', '#FFFFFF', '#DB2777', '#F5C2DA')
];

function newSlot() {
  return { cell: null, soc: 0, status: 'empty', chem: 'Auto', task: 'Charge', cur: 1.0, dcur: 0.5, cycles: 5, cd: 0, paused: false, idle: 0, t: 0, mah: 0, mwh: 0, v: 0, a: 0, phase: 'chg', cyc: 1, hist: [] };
}
function tasksFor(chem) {
  if (chem === 'Auto' || chem === '1.5V LiIon') return ['Charge', 'Destroy'];
  if (chem === 'NiMH') return ALL_TASKS.filter((t) => t !== 'Storage');
  return ALL_TASKS;
}
function shift(list, val, dir) { const i = list.indexOf(val); return list[Math.max(0, Math.min(list.length - 1, i + dir))]; }
function num(val, dir, step, lo, hi) { return Math.round(Math.max(lo, Math.min(hi, val + dir * step)) * 100) / 100; }
function clock(t) {
  const s = t * 90; const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const x = s % 60;
  return [h, m, x].map((n) => String(n).padStart(2, '0')).join(':');
}
function isLi15(s) { return s.cell !== null && CELLS[s.cell].chem === '1.5V LiIon'; }
function chemOf(s) { return s.cell === null ? '' : (s.chem === 'Auto' ? CELLS[s.cell].chem : s.chem); }
function prog(s) { return s.cell === null ? 0 : Math.min(1, s.mah / CELLS[s.cell].cap); }

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      light: !!props.startLight, darkScheme: 0, lightScheme: 0, cellPick: 0, socPick: 0.3, layout: 'v', notice: '', okHeld: false, ver: '106',
      screen: 'standby', sel: 0, cursor: 0, editing: false, sysCursor: 0,
      slots: [newSlot(), newSlot(), newSlot(), newSlot(), newSlot(), newSlot()],
      sys: { ...SYS_DEFAULT }
    };
  }
  componentDidMount() { this.timer = setInterval(() => this.tick(), 500); }
  componentWillUnmount() { clearInterval(this.timer); clearTimeout(this.holdTimer); }

  tick() {
    this.setState((st) => {
      const before = st.slots[st.sel].status;
      const slots = st.slots.map((s) => this.step(s));
      const after = slots[st.sel].status;
      let screen = st.screen;
      if (screen === 'task' && before === 'countdown' && after === 'running') screen = 'overview';
      if (screen === 'task' && before === 'countdown' && after === 'error') screen = 'error';
      return { slots, screen, editing: screen === st.screen ? st.editing : false };
    });
  }
  begin(s) {
    const cell = CELLS[s.cell];
    if (s.chem !== 'Auto' && s.chem !== cell.chem) return { ...s, status: 'error' };
    const phase = DIS[s.task] || (s.task === 'Storage' && s.soc > 0.5) ? 'dis' : 'chg';
    return { ...s, status: 'running', t: 0, mah: 0, mwh: 0, v: 0, a: 0, phase, cyc: 1, hist: [] };
  }
  step(s) {
    if (s.status === 'countdown') {
      if (s.paused) { const idle = s.idle + 1; return idle >= 30 ? { ...s, paused: false, idle: 0, cd: 0 } : { ...s, idle }; }
      const cd = s.cd + 1;
      if (cd < 10) return { ...s, cd };
      return VERS[this.state.ver].autostart ? this.begin(s) : { ...s, cd: 10 };
    }
    if (s.status !== 'running') return s;
    const cell = CELLS[s.cell];
    const dt = 90 / 3600; const t = s.t + 1;
    const soc = s.soc; const dis = s.phase === 'dis';
    let a, v;
    if (cell.chem === '1.5V LiIon') { a = Math.max(0.02, 0.95 * Math.pow(1 - soc, 1.6)); v = VERS[this.state.ver].loop ? 4.98 + ((t % 5) - 2) * 0.015 : 6.2 - soc * 0.3; }
    else if (dis) { a = s.dcur; v = cell.cut + (cell.rest - cell.cut) * Math.pow(soc, 0.3); }
    else { a = cell.chem === 'NiMH' && s.t < 3 ? 0.59 : s.cur; v = cell.rest + (cell.top - cell.rest) * soc; }
    const soc2 = Math.max(0, Math.min(1, soc + (dis ? -1 : 1) * a * 1000 * dt / cell.cap));
    const mah = s.mah + a * 1000 * dt; const mwh = s.mwh + v * a * 1000 * dt;
    const hist = s.hist.concat([soc2]).slice(-60);
    const next = { ...s, t, a, v, mah, mwh, hist, soc: soc2 };
    let end;
    if (cell.chem === '1.5V LiIon') end = a <= 0.024;
    else if (s.task === 'Storage') end = dis ? soc2 <= 0.5 : soc2 >= 0.5;
    else end = dis ? soc2 <= 0 : soc2 >= 1;
    if (!end) return next;
    const total = s.task === 'Cycle' ? s.cycles : COUNTS[s.task];
    if (total && cell.chem !== '1.5V LiIon') {
      if (s.phase === 'chg') return { ...next, phase: 'dis', mah: 0, mwh: 0 };
      if (s.cyc < total) return { ...next, phase: 'chg', cyc: s.cyc + 1, mah: 0, mwh: 0 };
    }
    return { ...next, status: 'done' };
  }

  taskRows(s, idx) {
    const V = VERS[this.state.ver];
    const big = idx >= 4;
    const li15 = s.chem === '1.5V LiIon' || (s.chem === 'Auto' && isLi15(s));
    const running = s.status === 'running';
    const label = (t) => (t === 'Destroy' ? V.destroy : t);
    const rows = [
      { label: 'Chemistry', icon: P.battery, value: s.chem, f: (x, d) => { const c = shift(CHEMS, x.chem, d); return { ...x, chem: c, task: tasksFor(c).indexOf(x.task) < 0 ? 'Charge' : x.task }; } },
      { label: 'Task', icon: P.clip, value: label(s.task), f: (x, d) => ({ ...x, task: shift(tasksFor(x.chem), x.task, d) }) }
    ];
    const cond = { label: 'Condition', icon: P.flag, value: COND[chemOf(s) || s.chem] || 'Auto' };
    const lo = V.cycles;
    const curRow = (lbl) => ({ label: lbl, icon: P.gauge, value: s.cur.toFixed(1) + 'A', f: (x, d) => ({ ...x, cur: num(x.cur, d, 0.1, 0.1, big ? 3.0 : 1.5) }) });
    const dcurRow = (lbl) => ({ label: lbl, icon: P.gauge, value: s.dcur.toFixed(1) + 'A', f: (x, d) => ({ ...x, dcur: num(x.dcur, d, 0.1, 0.1, big ? 1.5 : 1.0) }) });
    if (s.task === 'Charge' || s.task === 'Storage') {
      if (!(s.task === 'Charge' && li15)) rows.push(curRow('Current'));
      if (!(s.task === 'Charge' && (s.chem === 'Auto' || li15))) rows.push(cond);
    } else if (s.task === 'Discharge') {
      rows.push(dcurRow('Current'));
      rows.push(cond);
    } else if (s.task === 'Cycle') {
      rows.push(cond);
      rows.push(curRow('Charging current'));
      rows.push(dcurRow('Discharge current'));
      rows.push({ label: 'Cycles', icon: P.repeat, value: String(s.cycles), f: (x, d) => ({ ...x, cycles: num(x.cycles, d, lo === 1 ? 1 : 5, lo, 30) }) });
    } else if (s.task === 'Analyse' || s.task === 'Activate') {
      rows.push(cond);
      rows.push(curRow('Charging current'));
      rows.push(dcurRow('Discharge current'));
    }
    rows.push({ label: running ? 'Stop' : 'Start', icon: running ? P.stop : P.play, act: running ? 'stop' : 'start', solid: true });
    if (running) rows.forEach((r) => { if (r.f) r.locked = true; });
    return rows;
  }
  sysRows(sys) {
    const V = VERS[this.state.ver];
    const defs = SYS.slice();
    if (V.tempFan) {
      const i = defs.findIndex((d) => d.key === 'caplim');
      defs.splice(i + 1, 0,
        { key: 'slottemp', label: 'Slot temp. limit', icon: P.thermo, opts: TEMP_OPTS },
        { key: 'fanstart', label: 'Fan starts at', icon: P.fan, opts: FAN_OPTS });
    }
    const rows = defs.map((d) => ({ label: d.key === 'pre' ? V.act : d.label, icon: d.icon, value: sys[d.key], f: (x, dir) => ({ ...x, [d.key]: shift(d.opts, x[d.key], dir) }) }));
    rows.push({ label: 'System info', icon: P.info, value: '', act: 'info' });
    rows.push({ label: 'Restore', icon: P.restore, value: '', act: 'restore' });
    rows.push({ label: 'Back', icon: P.back, value: '', act: 'back' });
    return rows;
  }

  press(key) {
    this.setState((st0) => {
      let st = { ...st0 };
      const any = st.slots.some((s) => s.status !== 'empty');
      const home = any ? 'overview' : 'standby';
      const slot = st.slots[st.sel];
      const setSlot = (fn) => { const slots = st.slots.slice(); slots[st.sel] = fn(st.slots[st.sel]); return slots; };
      const grp = GROUP[layOf(st)]; const nextSlot = (d) => grp[(grp.indexOf(st.sel) + d + grp.length) % grp.length];
      if (st.screen === 'task' && slot.status === 'countdown') st = { ...st, slots: setSlot((x) => ({ ...x, paused: true, idle: 0 })) };
      switch (st.screen) {
        case 'standby':
          return key === 'hold' ? { ...st, screen: 'sys', sysCursor: 0, editing: false } : st;
        case 'overview': case 'detail1': case 'detail2':
          if (key === 'up') return { ...st, sel: nextSlot(-1) };
          if (key === 'down') return { ...st, sel: nextSlot(1) };
          if (key === 'ok') return { ...st, screen: st.screen === 'overview' ? 'detail1' : st.screen === 'detail1' ? 'detail2' : 'overview' };
          if (slot.status === 'empty') return st;
          if (slot.status === 'error') return { ...st, screen: 'error' };
          return { ...st, screen: 'task', cursor: 0, editing: false };
        case 'task': {
          const s = st.slots[st.sel];
          const rows = this.taskRows(s, st.sel);
          const cur = Math.min(st.cursor, rows.length - 1);
          const row = rows[cur];
          if (key === 'hold') return { ...st, screen: home, editing: false };
          if (st.editing) {
            if (key === 'ok') return { ...st, editing: false };
            return { ...st, slots: setSlot((x) => row.f(x, key === 'up' ? -1 : 1)) };
          }
          if (key === 'up') return { ...st, cursor: Math.max(0, cur - 1) };
          if (key === 'down') return { ...st, cursor: Math.min(rows.length - 1, cur + 1) };
          if (row.f && !row.locked) return { ...st, editing: true };
          if (row.act === 'stop') return { ...st, slots: setSlot((x) => ({ ...x, status: 'countdown', paused: true, idle: 0, cd: 0 })) };
          if (row.act === 'start') {
            const slots = setSlot((x) => this.begin(x));
            return { ...st, slots, screen: slots[st.sel].status === 'error' ? 'error' : 'overview' };
          }
          return st;
        }
        case 'sys': {
          const rows = this.sysRows(st.sys);
          const row = rows[st.sysCursor];
          if (key === 'hold') return { ...st, screen: home, editing: false };
          if (st.editing) {
            if (key === 'ok') return { ...st, editing: false };
            return { ...st, sys: row.f(st.sys, key === 'up' ? -1 : 1) };
          }
          if (key === 'up') return { ...st, sysCursor: Math.max(0, st.sysCursor - 1) };
          if (key === 'down') return { ...st, sysCursor: Math.min(rows.length - 1, st.sysCursor + 1) };
          if (row.f) return { ...st, editing: true };
          if (row.act === 'info') return { ...st, screen: 'info' };
          if (row.act === 'restore') return { ...st, sys: { ...SYS_DEFAULT } };
          return { ...st, screen: home };
        }
        case 'info':
          return { ...st, screen: 'sys' };
        case 'error':
          if (key === 'hold') return { ...st, screen: home };
          if (key === 'ok') return { ...st, screen: 'task', cursor: 0, editing: false, slots: setSlot((x) => ({ ...x, status: 'countdown', paused: true, idle: 0, cd: 0 })) };
          return st;
        default:
          return st;
      }
    });
  }
  okDown() {
    this.longFired = false;
    this.setState({ okHeld: true });
    clearTimeout(this.holdTimer);
    this.holdTimer = setTimeout(() => { this.longFired = true; this.press('hold'); }, 900);
  }
  okUp() { clearTimeout(this.holdTimer); if (this.state.okHeld) this.setState({ okHeld: false }); }
  okClick() { if (this.longFired) { this.longFired = false; return; } this.press('ok'); }
  okKey(e) { if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); this.longFired = true; this.press('hold'); } }

  toggleBay(i) {
    this.setState((st) => {
      const slots = st.slots.slice();
      const s = slots[i];
      if (s.status === 'empty') {
        const c = CELLS[st.cellPick]; const want = i >= 4 ? 'h' : 'v';
        if (c.kind !== want) return { notice: c.kind === 'h' ? 'The ' + c.label + ' lies across the bay: tap slot 5 or 6.' : 'The ' + c.label + ' stands upright: tap slot 1, 2, 3 or 4.' };
        const other = want === 'h' ? GROUP.v : GROUP.h;
        if (other.some((k) => slots[k].status !== 'empty')) return { notice: want === 'h' ? 'Take the upright cells out first: slots 5 and 6 lie across slots 1 to 4.' : 'Take the large cells out first: they cover slots 1 to 4.' };
        slots[i] = { ...s, cell: st.cellPick, soc: st.socPick, status: 'countdown', cd: 0, paused: false, idle: 0, phase: 'chg', mah: 0, mwh: 0, t: 0, hist: [] };
        return { slots, sel: i, screen: 'task', cursor: 0, editing: false, notice: '' };
      }
      slots[i] = { ...s, cell: null, status: 'empty', hist: [] };
      const any = slots.some((x) => x.status !== 'empty');
      let screen = st.screen;
      if (!any && screen !== 'sys' && screen !== 'info') screen = 'standby';
      else if (st.sel === i && (screen === 'task' || screen === 'error')) screen = 'overview';
      return { slots, screen, editing: screen === st.screen ? st.editing : false };
    });
  }

  setVer(k) {
    if (k === this.state.ver) return;
    this.setState((st) => ({ ver: k, slots: [newSlot(), newSlot(), newSlot(), newSlot(), newSlot(), newSlot()], screen: 'standby', sel: GROUP[layOf(st)][0], cursor: 0, editing: false, sysCursor: 0, notice: '' }));
  }
  swatch(c, i, theme, showing, chosen) {
    return {
      name: c.name, on: showing,
      bg: 'background: ' + c.bg, head: 'background: ' + c.head, hi: 'background: ' + c.hi, line: 'background: ' + c.tx, sel: 'background: ' + c.sel,
      ring: showing ? 'outline: 3px solid var(--accent); outline-offset: 2px' : chosen ? 'outline: 1px solid var(--line2); outline-offset: 2px' : 'outline: 1px solid transparent',
      pick: () => this.setState((st) => ({ [theme === 'Dark' ? 'darkScheme' : 'lightScheme']: i, sys: { ...st.sys, theme } }))
    };
  }

  renderVals() {
    const st = this.state;
    const sel = st.slots[st.sel];
    const V = VERS[st.ver];

    const grp = GROUP[layOf(st)];
    const ov = grp.map((i) => {
      const s = st.slots[i];
      const running = s.status === 'running';
      const done = s.status === 'done';
      const has = s.status !== 'empty';
      const pct = has ? Math.round(s.soc * 100) : 0;
      const lvl = running || done ? Math.max(24, pct) : pct;
      const col = done ? '#43B649' : running ? TASK_COL[s.task] : '#9E9E9E';
      const bg = 'background: ' + (lvl ? col : 'transparent');
      return {
        chem: !has ? '—' : chemOf(s).replace('1.5V LiIon', '1.5V Li'),
        time: running || done ? clock(s.t) : '00:00:00',
        fill: 'height: ' + lvl + '%; ' + bg,
        fillW: 'width: ' + lvl + '%; ' + bg,
        dot: running || done,
        dotStyle: 'background: ' + col + '; box-shadow: 0 0 0 2px rgba(255,255,255,0.35)',
        glyph: s.phase === 'dis' && running ? P.minus : P.bolt
      };
    });

    const bar = grp.map((i) => {
      const s = st.slots[i];
      const me = st.sel === i;
      const col = me ? 'var(--ssel)' : 'var(--sgrey)';
      const base = { col, arrow: me ? 'visibility: visible' : 'visibility: hidden', isRing: false, isIcon: false, isChip: false, path: '', ring: '', chip: '' };
      if (st.screen === 'task' && me && s.cell !== null) return { ...base, isChip: true, chip: RATED[chemOf(s)] || '--' };
      if (s.status === 'empty') return { ...base, isIcon: true, path: P.link };
      if (s.status === 'done') return { ...base, isIcon: true, path: P.flag };
      if (s.status === 'error') return { ...base, isIcon: true, path: P.warn, col: me ? 'var(--ssel)' : '#E53935' };
      const pct = s.status === 'running' ? Math.round(prog(s) * 100) : 0;
      return { ...base, isRing: true, ring: 'background: conic-gradient(' + col + ' ' + pct + '%, ' + (me ? 'var(--sselsoft)' : 'var(--strack)') + ' 0)' };
    });

    const li15 = isLi15(sel);
    const live = sel.status === 'running' || sel.status === 'done';
    const sign = sel.phase === 'dis' ? '-' : '+';
    const total = sel.task === 'Cycle' ? sel.cycles : COUNTS[sel.task];
    const taskWord = sel.task === 'Destroy' ? V.destroy : sel.task;
    let title = 'No battery';
    if (sel.status === 'countdown') title = 'Waiting -- ' + chemOf(sel);
    else if (sel.status === 'done') title = 'Completed -- ' + chemOf(sel);
    else if (sel.status === 'error') title = 'Error -- ' + chemOf(sel);
    else if (sel.status === 'running') title = (total && !li15 ? taskWord + ' ' + sel.cyc + '/' + total : taskWord) + ' -- ' + chemOf(sel).replace('1.5V LiIon', '1.5V LiIon');
    const vaText = !live ? '--' : li15 ? (V.loop ? '1.5V / ' + sel.v.toFixed(2) + 'V / ' + sel.a.toFixed(2) + 'A' : '1.50V / ' + sel.a.toFixed(2) + 'A') : sel.v.toFixed(2) + 'V / ' + sel.a.toFixed(2) + 'A';
    const showEnergy = li15 ? V.energy : V.energyAll;
    const capText = !live ? '--' : showEnergy ? sign + Math.round(sel.mah) + 'mAh / ' + sign + Math.round(sel.mwh) + 'mWh' : sign + Math.round(sel.mah) + 'mAh';
    const timeText = live ? clock(sel.t) : '00:00:00';
    const page2 = st.screen === 'detail2';
    const rows = [
      { ic: P.wave, col: '#7E57C2', text: vaText },
      { ic: P.ring, col: '#E8457C', text: capText },
      { ic: P.clock, col: '#2E7CD6', text: timeText }
    ];
    if (page2) {
      const chemNow = chemOf(sel);
      const resStr = li15 ? '--' : V.resAll ? (RES[chemNow] || '--') : (chemNow === 'NiMH' ? '0.03Ω' : '--');
      rows.push({ ic: P.bars, col: '#1FA38A', text: live ? (29 + Math.min(8, Math.floor(sel.t / 8))) + '°C / ' + resStr : '--' });
      rows.push({ ic: P.bubble, col: '#F26B2A', text: '12.0V / ' + (live ? (sel.v * sel.a * 1.15).toFixed(1) : '0.0') + 'W / 34°C' });
    }
    const hist = (sel.hist.length ? sel.hist : [0]).map((h) => ({ s: 'height: ' + Math.round(h * 100) + '%' }));
    const det = { title, glyph: sel.phase === 'dis' && sel.status === 'running' ? P.minus : P.bolt, rows, graph: !page2, hist };

    const hi = 'background: var(--shi); color: var(--shitx)';
    const editSt = 'background: var(--shi); color: var(--shitx); outline: 1px solid var(--stx)';
    let list = { rows: [], title: '', tag: '', tagStyle: '', icon: P.clip };
    if (st.screen === 'task') {
      const tr = this.taskRows(sel, st.sel);
      const cur = Math.min(st.cursor, tr.length - 1);
      let tag = '', tagStyle = '';
      if (sel.status === 'countdown') {
        const b = Math.min(3, Math.floor(sel.cd / 3) + 1);
        tag = sel.paused ? 'Paused' : !V.autostart ? 'Press Start' : sel.cd >= 10 ? 'Press Start' : '♪'.repeat(b);
        tagStyle = 'color: #E58A00; font-weight: 700';
      }
      list = {
        title: 'Task Settings', tag, tagStyle, icon: P.clip,
        rows: tr.map((r, i) => ({
          label: r.label, value: r.value || '', icon: r.icon, fill: r.solid ? 'currentColor' : 'none',
          rowStyle: (i === cur && !st.editing ? hi : '') + (r.locked ? '; opacity: 0.55' : ''),
          valStyle: i === cur && st.editing ? editSt : ''
        }))
      };
    } else if (st.screen === 'sys') {
      const sr = this.sysRows(st.sys);
      const start = Math.max(0, Math.min(sr.length - 8, st.sysCursor - 4));
      list = {
        title: 'System Settings', tag: '', tagStyle: '', icon: P.gear,
        rows: sr.slice(start, start + 8).map((r, j) => {
          const i = start + j;
          return {
            label: r.label, value: r.value || '', icon: r.icon, fill: 'none',
            rowStyle: i === st.sysCursor && !st.editing ? hi : '',
            valStyle: i === st.sysCursor && st.editing ? editSt : ''
          };
        })
      };
    }
    const scr = {
      standby: st.screen === 'standby', overview: st.screen === 'overview' && layOf(st) === 'v', overviewH: st.screen === 'overview' && layOf(st) === 'h',
      detail: st.screen === 'detail1' || st.screen === 'detail2',
      list: st.screen === 'task' || st.screen === 'sys', info: st.screen === 'info', error: st.screen === 'error',
      bar: st.screen === 'overview' || st.screen === 'detail1' || st.screen === 'detail2' || st.screen === 'task'
    };

    const bayOf = (i) => {
      const s = st.slots[i]; const c = s.cell === null ? null : CELLS[s.cell];
      const lvl = c ? ' · ' + Math.round(s.soc * 100) + '%' : '';
      const grad = c ? (i >= 4 ? 'linear-gradient(180deg, ' : 'linear-gradient(90deg, ') + c.body + ' 0%, #FFFFFF55 38%, ' + c.body + ' 70%, #00000055 100%)' : '';
      return {
        full: !!c, empty: !c, label: c ? c.short + lvl : '',
        aria: c ? 'Slot ' + (i + 1) + ': remove ' + c.label : 'Slot ' + (i + 1) + ': insert ' + CELLS[st.cellPick].label + ' at ' + Math.round(st.socPick * 100) + ' percent',
        cellStyle: c ? 'background: ' + grad + (i >= 4 ? '; width: ' + Math.round(c.len * 7.87) + 'px; height: ' + Math.round(c.dia * 7.87) + 'px' : '') : '',
        toggle: () => this.toggleBay(i)
      };
    };
    const bays = GROUP.v.map(bayOf);
    const baysH = GROUP.h.map(bayOf);
    const cells = CELLS.map((c, i) => ({ c, i })).map(({ c, i }) => ({
      label: c.label, on: st.cellPick === i,
      style: st.cellPick === i ? 'background: var(--accent); color: var(--accentInk); border: 1px solid var(--accent)' : 'background: transparent; color: var(--ink); border: 1px solid var(--line2)',
      pick: () => this.setState({ cellPick: i, notice: '' })
    }));
    const lay = (k, t) => ({ label: t, on: st.layout === k, style: st.layout === k ? 'background: var(--accent); color: var(--accentInk)' : 'background: transparent; color: var(--ink)', pick: () => this.setLayout(k) });
    const handBig = CELLS[st.cellPick].kind === 'h';
    const hOcc = layOf(st) === 'h';
    const vOcc = GROUP.v.some((k) => st.slots[k].status !== 'empty');
    const vLayer = hOcc ? 'opacity: 0.25; pointer-events: none' : handBig ? 'opacity: 0.45; pointer-events: none' : '';
    baysH.forEach((b, j) => {
      const occ = st.slots[GROUP.h[j]].status !== 'empty';
      const active = occ || (handBig && !vOcc);
      b.num = GROUP.h[j] + 1;
      b.hStyle = occ ? 'pointer-events: auto; border: 1px solid #1E2225; background: linear-gradient(180deg, #0E1012, #181B1D 50%, #0E1012)'
        : active ? 'pointer-events: auto; border: 3px dashed #5EE0B8; background: rgba(94,224,184,0.08)'
        : 'pointer-events: none; border: 2px dashed #3A454A; background: transparent';
      b.hint = active ? 'Tap to insert a large cell' : '';
    });
    bays.forEach((b, j) => { b.num = j + 1; });
    const cellGroups = [{ title: 'Upright, slots 1–4', items: cells.filter((x, j) => CELLS[CELLS.findIndex((c) => c.label === x.label)].kind === 'v') }, { title: 'Across the bay, slots 5–6', items: cells.filter((x) => CELLS[CELLS.findIndex((c) => c.label === x.label)].kind === 'h') }];
    const socPct = Math.round(st.socPick * 100);
    const presets = [0, 25, 50, 75, 100].map((n) => ({ label: n + '%', on: socPct === n, style: socPct === n ? 'background: var(--ink); color: var(--bg); border: 1px solid var(--ink)' : 'background: transparent; color: var(--ink); border: 1px solid var(--line2)', pick: () => this.setState({ socPick: n / 100 }) }));

    const verList = VER_ORDER.map((k) => ({
      num: VERS[k].num, tag: VERS[k].tag, label: VERS[k].label, on: st.ver === k,
      style: st.ver === k ? 'background: var(--accent); color: var(--accentInk)' : 'background: transparent; color: var(--ink)',
      darkStyle: st.ver === k ? 'background: #5EE0B8; color: #06231B; border: 1px solid #5EE0B8' : 'background: transparent; color: #E6ECE9; border: 1px solid #36424A',
      pick: () => this.setVer(k)
    }));
    const hiCol = 'background: var(--accentSoft)';
    const colHeads = VER_ORDER.map((k) => ({ t: VERS[k].label, style: st.ver === k ? hiCol + '; color: var(--accent)' : '' }));
    const CH = [
      ['Autostart after inserting a cell', 'Just waits on the settings screen until you press Start', 'Starts on its own after a few beeps; a key press during the beeps lets you change settings', 'Same as 2.0.0.100', 'Same as 2.0.0.100', 'Same as 2.0.0.100'],
      ['Cycle count', '5 to 30, in steps of 5', '1 to 30, in steps of 1', 'Same as 2.0.0.100', 'Same as 2.0.0.100', 'Same as 2.0.0.100'],
      ['1.5V Li-ion output', 'Fixed setting: about 6.2 V on a 12 V supply', 'Same as stock', 'Regulated to 5.0 V (about 4.8 V on a 5 V supply), slots 1 to 4', 'Same as 2.0.0.101', 'Same as 2.0.0.101'],
      ['1.5V Li-ion screen', 'A fixed 1.5 V reading', 'Same as stock', '1.5V / 4.80V / 0.44A', 'Same as 2.0.0.101', 'Same as 2.0.0.101'],
      ['Energy (mWh)', 'Not shown', 'Not shown', 'Next to mAh for 1.5V Li-ion cells', 'Next to mAh for every chemistry', 'Same as 2.0.0.102'],
      ['Internal resistance', 'NiMH only, capped at 1 Ω', 'Same as stock', 'Same as stock', 'Plain number up to 99.9 Ω for NiMH, Li-ion, LiHv, LiFe and NiZn', 'Same as 2.0.0.102'],
      ['NiMH read as Li-ion', 'A worn NiMH cell can be misread as Li-ion mid-charge and driven too hard', 'Same as stock', 'Same as stock', 'Fixed: a worn NiMH stays NiMH', 'Same as 2.0.0.102'],
      ['Slot temperature cut-off', 'Fixed at 60 °C', 'Same as stock', 'Same as stock', 'Same as stock', 'Set your own, 30–60 °C in steps of 5 (default 60)'],
      ['Fan start point', 'Fixed temperature points', 'Same as stock', 'Same as stock', 'Same as stock', 'Shift the whole curve, 30–50 °C in steps of 5 (default 50)'],
      ['Menu names', 'Activation Charge, Destroy', 'NiMH Predischarge, Disposal', 'Same as 2.0.0.100', 'Same as 2.0.0.100', 'Same as 2.0.0.100'],
      ['Branding', 'V2.0 logo, OS-2.0.0.6', 'Horilka logo, OS-2.0.0.100-Horilka', 'Horilka logo, OS-2.0.0.101-Horilka', 'Horilka logo, OS-2.0.0.102-Horilka', 'Horilka logo, OS-2.0.0.103-Horilka']
    ];
    const changeRows = CH.map((r) => ({ area: r[0], cells: VER_ORDER.map((k, i) => ({ t: r[i + 1], style: st.ver === k ? hiCol + '; color: var(--ink)' : 'color: var(--muted)' })) }));
    const picked = 'border: 2px solid var(--accent)';
    const plain = 'border: 1px solid var(--line)';
    const DLN = {
      stock: { note: 'The original ISDT firmware. Use it to go back to stock: get it from ISDT with their updater.', badge: 'Rollback', btn: '', href: '' },
      '100': { note: 'Cycles 1 to 30, autostart restored, clearer menu names, Horilka branding.', badge: 'First', btn: 'Download', href: 'downloads/Horilka_2.0.0.100.zip' },
      '101': { note: 'Everything in 2.0.0.100, plus 1.5V Li-ion charging at 5.0V, real readings and mWh.', badge: 'Older', btn: 'Download', href: 'downloads/Horilka_2.0.0.101.zip' },
      '102': { note: 'Everything in 2.0.0.101, plus capacity, energy (mWh) and internal resistance for every chemistry, and a NiMH safety fix.', badge: 'Older', btn: 'Download', href: 'downloads/Horilka_2.0.0.102.zip' },
      '103': { note: 'Everything in 2.0.0.102, plus a settable slot temperature cut-off and an adjustable fan start point.', badge: 'Older', btn: 'Download', href: 'downloads/Horilka_2.0.0.103.zip' },
      '104': { note: 'Everything in 2.0.0.103, plus full 1.5V Li-ion tasks (Discharge, Analyse, Cycle, Storage), a corrected Li-ion discharge current, and safer 1.5V cell handling.', badge: 'Older', btn: 'Download', href: 'downloads/Horilka_2.0.0.104.zip' },
      '105': { note: 'Everything in 2.0.0.104, plus wrong-cell checks for NiMH and NiZn, fixes for tasks that restarted or never ended, and clearer menus.', badge: 'Previous', btn: 'Download', href: 'downloads/Horilka_2.0.0.105.zip' },
      '106': { note: 'Everything in 2.0.0.105, plus NiMH charges that no longer end too early, correct discharged mWh, the wrong-cell check in slots 5–6, and new icons.', badge: 'Latest', btn: 'Download', href: 'downloads/Horilka_2.0.0.106.zip' }
    };
    const dl = VER_ORDER.filter((k) => k !== 'stock').reverse().map((k) => ({
      hasDl: k !== 'stock', name: VERS[k].label, file: VERS[k].file, note: DLN[k].note, badge: DLN[k].badge, btn: DLN[k].btn, href: DLN[k].href,
      style: st.ver === k ? picked : plain,
      badgeStyle: k === '106' ? 'background: var(--accent); color: var(--accentInk)' : 'background: var(--surface2); color: var(--muted)',
      btnStyle: k === '106' ? 'background: var(--accent); color: var(--accentInk)' : 'background: transparent; color: var(--ink); border: 1px solid var(--line2)',
      pickLabel: st.ver === k ? 'Exploring this version' : 'Explore this version',
      pick: () => this.setVer(k)
    }));
    return {
      V, vers: verList, colHeads, changeRows, dl, baysH, presets, socPct, notice: st.notice, vLayer, cellGroups,
      isStock: st.ver === 'stock', notStock: st.ver !== 'stock',
      onSoc: (e) => this.setState({ socPick: Number(e.target.value) / 100 }),
      rel106: st.ver === '106' ? picked : plain, rel105: st.ver === '105' ? picked : plain, rel104: st.ver === '104' ? picked : plain, rel103: st.ver === '103' ? picked : plain, rel102: st.ver === '102' ? picked : plain,
      rel101: st.ver === '101' ? picked : plain, rel100: st.ver === '100' ? picked : plain,
      themeVars: st.light ? LIGHT : DARK, isDark: !st.light, isLight: st.light,
      themeLabel: st.light ? 'Switch to dark theme' : 'Switch to light theme',
      toggleTheme: () => this.setState({ light: !st.light }),
      screenVars: st.sys.theme === 'Dark' ? DARK_SCHEMES[st.darkScheme].vars : LIGHT_SCHEMES[st.lightScheme].vars,
      screenLabel: 'Charger screen: ' + st.screen + ', slot ' + (st.sel + 1),
      scr, ov, bar, det, list, bays, cells,
      errText: 'Battery chemistry wrong!',
      okPressed: st.okHeld ? 'background: #101214' : '',
      btnUp: () => this.press('up'), btnDown: () => this.press('down'),
      btnOk: () => this.okClick(), okDown: () => this.okDown(), okUp: () => this.okUp(), okKey: (e) => this.okKey(e),
      roadmap: [
        'Fix charge graphs that show as "discharge" for some tasks',
        'Support for newer cell types'
      ]
    };
  }
}

render(h(Component, {}), document.getElementById('app'));
})();
