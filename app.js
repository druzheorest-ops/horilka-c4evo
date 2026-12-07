(function () {
'use strict';
const { h, Fragment, render, Component: PComponent } = window.preact;
function renderTemplate(v) {
  return h(Fragment, null, h("div", {"style": "font-family: Inter, system-ui, sans-serif; color: var(--ink); background: var(--bg); font-size: 16px; line-height: 1.55; " + (v.themeVars ?? "")}, h("header", {"style": "border-bottom: 1px solid var(--line); background: var(--surface)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 14px 24px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between"}, h("a", {"href": "#top", "style": "display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink)"}, h("svg", {"width": "28", "height": "28", "viewBox": "0 0 28 28", "aria-hidden": "true"}, h("rect", {"x": "7", "y": "3", "width": "14", "height": "23", "rx": "3", "fill": "none", "stroke": "currentColor", "stroke-width": "2.4"}), h("rect", {"x": "11", "y": "1", "width": "6", "height": "3", "rx": "1", "fill": "currentColor"}), h("path", {"d": "M15 9l-4 6h4l-2 5", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), h("span", {"style": "font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 22px; letter-spacing: -0.01em"}, "Horilka Custom Firmware"), h("span", {"style": "font-size: 13px; color: var(--muted); border: 1px solid var(--line); border-radius: 999px; padding: 2px 10px"}, "for ISDT C4 EVO")), h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px"}, h("nav", {"aria-label": "Main", "style": "display: flex; flex-wrap: wrap; gap: 4px 20px; font-size: 15px; font-weight: 500"}, h("a", {"href": "#changes", "style": "text-decoration: none; padding: 10px 0"}, "What changed"), h("a", {"href": "#demo", "style": "text-decoration: none; padding: 10px 0"}, "Demo"), h("a", {"href": "#release", "style": "text-decoration: none; padding: 10px 0"}, "Release notes"), h("a", {"href": "#roadmap", "style": "text-decoration: none; padding: 10px 0"}, "Roadmap"), h("a", {"href": "#download", "style": "text-decoration: none; padding: 10px 0"}, "Downloads"), h("a", {"href": "#faq", "style": "text-decoration: none; padding: 10px 0"}, "FAQ"), h("a", {"href": "#contact", "style": "text-decoration: none; padding: 10px 0"}, "Contact")), h("button", {"type": "button", "onClick": v.toggleTheme, "aria-label": v.themeLabel, "style": "width: 44px; height: 44px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface2); color: var(--ink); cursor: pointer; display: inline-flex; align-items: center; justify-content: center"}, (v.isDark ? h(Fragment, null, h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("circle", {"cx": "12", "cy": "12", "r": "4.5", "fill": "none", "stroke": "currentColor", "stroke-width": "2"}), h("path", {"d": "M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round"}))) : null), (v.isLight ? h(Fragment, null, h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linejoin": "round"}))) : null))))), h("section", {"id": "top", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px 56px; display: flex; flex-wrap: wrap; gap: 48px; align-items: center"}, h("div", {"style": "flex: 999 1 540px; min-width: 0"}, h("p", {"style": "margin: 0 0 16px; font-size: 14px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent)"}, "Free, unofficial custom firmware · 2.0.0.101 out now"), h("h1", {"style": "margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 60px; line-height: 1.04; letter-spacing: -0.025em; font-weight: 700"}, "Your ISDT C4 EVO, with the rough edges filed off."), h("p", {"style": "margin: 24px 0 0; font-size: 19px; color: var(--muted); max-width: 600px"}, "Horilka custom firmware is a thought through, careful update to ISDT's 2.0.0.6 version. Autostart works again, 1.5V Li-ion cells get a proper 5.0 V charge and an energy readout, and cycle counts go down to 1. Everything else behaves exactly like stock."), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px"}, h("a", {"href": "#download", "style": "display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; background: var(--accent); color: var(--accentInk); border-radius: 10px; text-decoration: none; font-weight: 600"}, "Download 2.0.0.101"), h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 20px; background: transparent; color: var(--ink); border: 1px solid var(--line2); border-radius: 10px; text-decoration: none; font-weight: 600"}, h("svg", {"width": "18", "height": "18", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Support on Ko-fi"), h("a", {"href": "#demo", "style": "display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; background: transparent; color: var(--ink); border: 1px solid var(--line2); border-radius: 10px; text-decoration: none; font-weight: 600"}, "See it in action")), h("p", {"style": "margin: 16px 0 0; font-size: 15px; color: var(--muted)"}, h("strong", {"style": "color: var(--accent)"}, "Free."), " No price, no account, no credits, no sign-up.")), h("aside", {"aria-label": "Selected firmware", "style": "flex: 1 1 340px; background: #070A0C; color: #E6ECE9; border: 1px solid #263036; border-radius: 16px; padding: 24px; font-family: 'JetBrains Mono', monospace; font-size: 14px"}, h("p", {"style": "margin: 0 0 10px; font-family: Inter, sans-serif; font-size: 13px; color: #B7C1BC"}, "Show the site for firmware"), h("div", {"role": "radiogroup", "aria-label": "Firmware version", "style": "display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-bottom: 20px"}, (v.vers || []).map((s_v, s_Dindex) => h(Fragment, null, h("button", {"type": "button", "role": "radio", "aria-checked": s_v?.on, "onClick": s_v?.pick, "style": "min-height: 52px; border-radius: 10px; cursor: pointer; font-family: Inter, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; " + (s_v?.darkStyle ?? "")}, h("span", {"style": "font-weight: 600; font-size: 14px"}, s_v?.num), h("span", {"style": "font-size: 11px; opacity: 0.8"}, s_v?.tag))))), h("div", {"style": "color: #5EE0B8; font-size: 13px; margin-bottom: 8px"}, "SYSTEM INFO"), h("div", {"style": "font-size: 19px; color: #FFFFFF; margin-bottom: 18px"}, v.V?.os), h("div", {"style": "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px"}, h("div", null, h("div", {"style": "color: #9AA5A0"}, "Firmware"), h("div", null, v.V?.name)), h("div", null, h("div", {"style": "color: #9AA5A0"}, "Status"), h("div", null, v.V?.status)), h("div", null, h("div", {"style": "color: #9AA5A0"}, "Based on"), h("div", null, "ISDT 2.0.0.6")), h("div", null, h("div", {"style": "color: #9AA5A0"}, "File"), h("div", {"style": "font-size: 12px; word-break: break-all"}, v.V?.file))))), h("section", {"aria-labelledby": "who", "style": "background: var(--surface); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 56px 24px"}, h("h2", {"id": "who", "style": "margin: 0 0 28px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Who it's for"), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px"}, h("div", {"style": "border: 1px solid var(--line); border-radius: 14px; padding: 24px"}, h("h3", {"style": "margin: 0 0 8px; font-size: 19px"}, "Everyday AA and AAA users"), h("p", {"style": "margin: 0; color: var(--muted)"}, "Drop a cell in and walk away: the charger starts on its own after the beeps, like it used to. Cycle a tired NiMH cell 1, 2 or 3 times instead of 5.")), h("div", {"style": "border: 1px solid var(--line); border-radius: 14px; padding: 24px"}, h("h3", {"style": "margin: 0 0 8px; font-size: 19px"}, "Flashlight hobbyists"), h("p", {"style": "margin: 0; color: var(--muted)"}, "1.5V Li-ion cells are charged at a steady 5.0 V instead of whatever the supply allows, and the screen shows real voltage, current and energy in mWh.")), h("div", {"style": "border: 1px dashed var(--line2); border-radius: 14px; padding: 24px; background: var(--surface2)"}, h("h3", {"style": "margin: 0 0 8px; font-size: 19px; color: var(--muted)"}, "Mini 4WD racers ", h("span", {"style": "font-size: 13px; font-weight: 600; color: var(--chipInk); background: var(--chip); border-radius: 6px; padding: 2px 8px; margin-left: 6px; vertical-align: 2px"}, "Later")), h("p", {"style": "margin: 0; color: var(--muted)"}, "Hold voltages and cell matching are on the roadmap, after everything else."))))), h("section", {"id": "changes", "aria-labelledby": "changes-h", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "changes-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "What each version changes"), h("p", {"style": "margin: 0 0 28px; color: var(--muted); max-width: 720px"}, "Stock ISDT 2.0.0.6 against both Horilka releases. The highlighted column is the version picked above. Each change is a small patch; charging of every other chemistry is untouched."), h("div", {"style": "overflow-x: auto; border: 1px solid var(--line); border-radius: 14px; background: var(--surface)"}, h("table", {"style": "width: 100%; min-width: 820px; border-collapse: collapse; font-size: 15px"}, h("thead", null, h("tr", {"style": "background: var(--surface2); text-align: left"}, h("th", {"scope": "col", "style": "padding: 14px 18px; width: 19%"}, "Area"), (v.colHeads || []).map((s_h, s_Dindex) => h(Fragment, null, h("th", {"scope": "col", "style": "padding: 14px 18px; width: 27%; " + (s_h?.style ?? "")}, s_h?.t))))), h("tbody", null, (v.changeRows || []).map((s_r, s_Dindex) => h(Fragment, null, h("tr", {"style": "border-top: 1px solid var(--line)"}, h("th", {"scope": "row", "style": "padding: 14px 18px; text-align: left; font-weight: 600; vertical-align: top"}, s_r?.area), (s_r?.cells || []).map((s_c, s_Dindex) => h(Fragment, null, h("td", {"style": "padding: 14px 18px; vertical-align: top; " + (s_c?.style ?? "")}, s_c?.t)))))))))), h("section", {"id": "demo", "aria-labelledby": "demo-h", "style": "background: var(--surface2); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "demo-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "See it in action"), h("p", {"style": "margin: 0 0 20px; color: var(--muted); max-width: 780px"}, "Drawn to scale from the official C4 EVO manual, with the menus decoded from the firmware itself. Pick a firmware, pick a cell and tap a slot. Readings are simulated and sped up about 90 times."), h("div", {"role": "radiogroup", "aria-label": "Firmware in the demo", "style": "display: inline-flex; flex-wrap: wrap; gap: 4px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 4px; margin-bottom: 28px"}, (v.vers || []).map((s_v, s_Dindex) => h(Fragment, null, h("button", {"type": "button", "role": "radio", "aria-checked": s_v?.on, "onClick": s_v?.pick, "style": "min-height: 44px; padding: 0 16px; border-radius: 9px; border: 0; cursor: pointer; font-weight: 600; " + (s_v?.style ?? "")}, s_v?.label)))), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start"}, h("div", {"style": "flex: none; max-width: 100%; overflow-x: auto"}, h("div", {"style": "width: 362px; height: 472px; overflow: hidden"}, h("div", {"style": "transform: scale(0.5); transform-origin: 0 0; position: relative; width: 724px; height: 944px; border-radius: 64px; background: linear-gradient(160deg, #34383B, #1C1E20 55%, #151718); box-shadow: inset 0 2px 0 #4A4F53"}, h("div", {"style": "position: absolute; left: 31px; top: 31px; width: 662px; height: 378px; border-radius: 36px; background: #0A0B0C; box-shadow: inset 0 1px 0 #2A2E31"}), h("span", {"style": "position: absolute; left: 66px; top: 46px; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-style: italic; font-size: 20px; color: #E53935; letter-spacing: 0.02em"}, "iSDT"), h("span", {"style": "position: absolute; left: 496px; top: 40px; font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 34px; color: #F2F2F2; line-height: 1"}, "C4", h("span", {"style": "font-size: 15px; font-weight: 400; margin-left: 3px; vertical-align: 14px"}, "evo")), h("div", {"role": "img", "aria-label": v.screenLabel, "style": "position: absolute; left: 63px; top: 79px; width: 384px; height: 288px; overflow: hidden; border-radius: 3px; box-shadow: 0 0 0 3px #000"}, h("div", {"style": "width: 320px; height: 240px; transform: scale(1.2); transform-origin: 0 0; font-family: 'Noto Sans', sans-serif; background: var(--sbg); color: var(--stx); display: flex; flex-direction: column; overflow: hidden; " + (v.screenVars ?? "")}, (v.scr?.standby ? h(Fragment, null, h("div", {"style": "flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px"}, h("span", {"style": "font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 64px; line-height: 1"}, "C4", h("span", {"style": "font-size: 24px; font-weight: 400; margin-left: 4px; vertical-align: 30px"}, "evo")), h("span", {"style": "font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 15px; color: #5A57FF; letter-spacing: 0.04em"}, v.V?.logo))) : null), (v.scr?.overview ? h(Fragment, null, h("div", {"style": "flex: 1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-bottom: 1px solid var(--sline)"}, (v.ov || []).map((s_o, s_Dindex) => h(Fragment, null, h("div", {"style": "display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px; padding: 10px 0 8px; border-right: 1px solid var(--sline)"}, h("div", {"style": "width: 32px; height: 120px; border-radius: 16px; background: var(--strack); display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden"}, h("div", {"style": "width: 32px; border-radius: 16px; display: flex; justify-content: center; align-items: flex-start; padding-top: 4px; box-sizing: border-box; " + (s_o?.fill ?? "")}, (s_o?.dot ? h(Fragment, null, h("div", {"style": "width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; " + (s_o?.dotStyle ?? "")}, h("svg", {"width": "14", "height": "14", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": s_o?.glyph, "fill": "#FFFFFF"})))) : null))), h("span", {"style": "font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 14px; margin-top: 4px"}, s_o?.chem), h("span", {"style": "font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 16px; letter-spacing: 0.01em"}, s_o?.time)))))) : null), (v.scr?.overviewH ? h(Fragment, null, h("div", {"style": "flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 18px; padding: 0 12px"}, (v.ov || []).map((s_o, s_Dindex) => h(Fragment, null, h("div", {"style": "display: flex; align-items: center; gap: 10px"}, h("div", {"style": "flex: 1; height: 34px; border-radius: 17px; background: var(--strack); overflow: hidden; display: flex"}, h("div", {"style": "height: 34px; border-radius: 17px; display: flex; justify-content: flex-end; align-items: center; padding-right: 5px; box-sizing: border-box; " + (s_o?.fillW ?? "")}, (s_o?.dot ? h(Fragment, null, h("div", {"style": "width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; " + (s_o?.dotStyle ?? "")}, h("svg", {"width": "14", "height": "14", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": s_o?.glyph, "fill": "#FFFFFF"})))) : null))), h("div", {"style": "width: 72px; display: flex; flex-direction: column; font-family: 'Roboto Condensed', sans-serif; font-weight: 700"}, h("span", {"style": "font-size: 14px"}, s_o?.chem), h("span", {"style": "font-size: 15px"}, s_o?.time))))))) : null), (v.scr?.detail ? h(Fragment, null, h("div", {"style": "display: flex; justify-content: space-between; align-items: center; height: 24px; padding: 0 8px; border-bottom: 1px solid var(--sline); font-size: 13px; font-weight: 600"}, h("span", null, v.det?.title), h("svg", {"width": "13", "height": "13", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": v.det?.glyph, "fill": "currentColor"}))), h("div", {"style": "flex: 1; padding: 4px 8px; display: flex; flex-direction: column; gap: 3px; overflow: hidden"}, (v.det?.rows || []).map((s_d, s_Dindex) => h(Fragment, null, h("div", {"style": "display: flex; align-items: center; gap: 7px; height: 22px; font-size: 13px"}, h("span", {"style": "width: 15px; height: 15px; border-radius: 3px; display: inline-flex; align-items: center; justify-content: center; flex: none; background: " + (s_d?.col ?? "")}, h("svg", {"width": "11", "height": "11", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": s_d?.ic, "fill": "none", "stroke": "#FFFFFF", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"}))), h("span", null, s_d?.text)))), (v.det?.graph ? h(Fragment, null, h("div", {"style": "flex: 1; min-height: 40px; margin-top: 2px; background: var(--sgraph); display: flex; align-items: flex-end; border-bottom: 1px solid var(--stx)"}, (v.det?.hist || []).map((s_h, s_Dindex) => h(Fragment, null, h("div", {"style": "flex: 1; background: #F26B2A; " + (s_h?.s ?? "")}))))) : null))) : null), (v.scr?.list ? h(Fragment, null, h("div", {"style": "display: flex; justify-content: space-between; align-items: center; height: 24px; padding: 0 8px; background: var(--shead); font-size: 13px; font-weight: 600"}, h("span", null, v.list?.title), h("span", {"style": "display: flex; align-items: center; gap: 6px; font-size: 11px; " + (v.list?.tagStyle ?? "")}, v.list?.tag, h("svg", {"width": "13", "height": "13", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": v.list?.icon, "fill": "none", "stroke": "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round"})))), h("div", {"style": "flex: 1; display: flex; flex-direction: column; overflow: hidden"}, (v.list?.rows || []).map((s_r, s_Dindex) => h(Fragment, null, h("div", {"style": "display: flex; align-items: center; gap: 6px; height: 23px; flex: none; padding: 0 8px; font-size: 13px; border-bottom: 1px solid var(--sline); " + (s_r?.rowStyle ?? "")}, h("svg", {"width": "13", "height": "13", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": s_r?.icon, "fill": s_r?.fill, "stroke": "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round"})), h("span", {"style": "flex: 1"}, s_r?.label), h("span", {"style": "padding: 0 4px; border-radius: 2px; " + (s_r?.valStyle ?? "")}, s_r?.value)))))) : null), (v.scr?.info ? h(Fragment, null, h("div", {"style": "display: flex; align-items: center; height: 24px; padding: 0 8px; background: var(--shead); font-size: 13px; font-weight: 600"}, "System info"), h("div", {"style": "flex: 1; padding: 14px 12px; display: flex; flex-direction: column; gap: 10px; font-size: 13px"}, h("span", null, v.V?.os), h("span", {"style": "color: var(--sdim)"}, "HW / BL: from bootloader"), h("span", {"style": "color: var(--sdim)"}, "Based on ISDT 2.0.0.6"))) : null), (v.scr?.error ? h(Fragment, null, h("div", {"style": "flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px"}, h("div", {"style": "width: 30px; height: 30px; border-radius: 8px; background: #E53935; transform: rotate(45deg); display: flex; align-items: center; justify-content: center"}, h("svg", {"width": "16", "height": "16", "viewBox": "0 0 16 16", "aria-hidden": "true", "style": "transform: rotate(-45deg)"}, h("path", {"d": "M4 4l8 8M12 4l-8 8", "stroke": "#FFFFFF", "stroke-width": "2.4", "stroke-linecap": "round"}))), h("span", {"style": "font-size: 14px"}, v.errText)), h("div", {"style": "height: 26px; background: #E53935; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 14px; letter-spacing: 2px"}, "•••")) : null), (v.scr?.bar ? h(Fragment, null, h("div", {"style": "height: 26px; flex: none; background: var(--sbar); display: flex"}, (v.bar || []).map((s_t, s_Dindex) => h(Fragment, null, h("div", {"style": "flex: 1; display: flex; align-items: center; justify-content: center; gap: 3px; color: " + (s_t?.col ?? "")}, h("span", {"style": "font-size: 9px; " + (s_t?.arrow ?? "")}, "◀"), (s_t?.isRing ? h(Fragment, null, h("div", {"style": "width: 14px; height: 14px; border-radius: 50%; -webkit-mask: radial-gradient(circle, transparent 3.6px, #000 4.2px); mask: radial-gradient(circle, transparent 3.6px, #000 4.2px); " + (s_t?.ring ?? "")})) : null), (s_t?.isIcon ? h(Fragment, null, h("svg", {"width": "14", "height": "14", "viewBox": "0 0 16 16", "aria-hidden": "true"}, h("path", {"d": s_t?.path, "fill": "none", "stroke": "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round"}))) : null), (s_t?.isChip ? h(Fragment, null, h("span", {"style": "background: var(--ssel); color: var(--sbg); font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 11px; padding: 0 4px; border-radius: 3px"}, s_t?.chip)) : null), h("span", {"style": "font-size: 9px; " + (s_t?.arrow ?? "")}, "▶")))))) : null))), h("button", {"type": "button", "onClick": v.btnUp, "aria-label": "Up button", "style": "position: absolute; left: 520px; top: 116px; width: 64px; height: 64px; border-radius: 16px; border: 1px solid #33383C; background: linear-gradient(#22262A, #16191B); color: #9AA3A8; cursor: pointer; display: flex; align-items: center; justify-content: center"}, h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M6 15l6-6 6 6", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round"}))), h("button", {"type": "button", "onClick": v.btnOk, "onPointerDown": v.okDown, "onPointerUp": v.okUp, "onPointerLeave": v.okUp, "onKeyDown": v.okKey, "aria-label": "Middle button. Press, or press and hold for one second. Shift and Enter also holds.", "style": "position: absolute; left: 520px; top: 196px; width: 64px; height: 64px; border-radius: 16px; border: 1px solid #33383C; background: linear-gradient(#22262A, #16191B); color: #9AA3A8; cursor: pointer; display: flex; align-items: center; justify-content: center; touch-action: none; " + (v.okPressed ?? "")}, h("svg", {"width": "22", "height": "22", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("circle", {"cx": "12", "cy": "12", "r": "6.5", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6"}))), h("button", {"type": "button", "onClick": v.btnDown, "aria-label": "Down button", "style": "position: absolute; left: 520px; top: 276px; width: 64px; height: 64px; border-radius: 16px; border: 1px solid #33383C; background: linear-gradient(#22262A, #16191B); color: #9AA3A8; cursor: pointer; display: flex; align-items: center; justify-content: center"}, h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M6 9l6 6 6-6", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round"}))), h("div", {"style": "position: absolute; left: 63px; top: 441px; width: 598px; height: 456px; border-radius: 26px; background: #08090A; box-shadow: inset 0 6px 18px #000"}, h("div", {"style": "position: absolute; inset: 0; display: flex; justify-content: center; align-items: center; gap: 18px; " + (v.vLayer ?? "")}, (v.bays || []).map((s_b, s_Dindex) => h(Fragment, null, h("button", {"type": "button", "onClick": s_b?.toggle, "aria-label": s_b?.aria, "style": "position: relative; width: 120px; height: 420px; border-radius: 60px; border: 1px solid #1E2225; background: linear-gradient(90deg, #0E1012, #181B1D 50%, #0E1012); cursor: pointer; padding: 0"}, h("span", {"style": "position: absolute; left: 46px; top: 8px; width: 28px; height: 10px; border-radius: 3px; background: #9EA4A8"}), h("span", {"style": "position: absolute; left: 0; right: 0; top: 26px; font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 22px; color: #5C676D"}, s_b?.num), h("span", {"style": "position: absolute; left: 40px; bottom: 8px; width: 40px; height: 14px; border-radius: 4px; background: linear-gradient(#D9B45A, #A9832E)"}), (s_b?.full ? h(Fragment, null, h("span", {"style": "position: absolute; left: 3px; top: 13px; width: 114px; height: 394px; border-radius: 10px; display: flex; align-items: center; justify-content: center; " + (s_b?.cellStyle ?? "")}, h("span", {"style": "position: absolute; top: -6px; left: 45px; width: 24px; height: 7px; border-radius: 3px 3px 0 0; background: #C9D1CD"}), h("span", {"style": "writing-mode: vertical-rl; transform: rotate(180deg); font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 26px; color: #FFFFFF; letter-spacing: 0.04em"}, s_b?.label))) : null), (s_b?.empty ? h(Fragment, null, h("span", {"style": "position: absolute; left: 0; right: 0; top: 190px; font-size: 13px; color: #6E7A80"}, "Tap to insert")) : null))))), h("div", {"style": "position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 16px; pointer-events: none"}, (v.baysH || []).map((s_b, s_Dindex) => h(Fragment, null, h("button", {"type": "button", "onClick": s_b?.toggle, "aria-label": s_b?.aria, "style": "position: relative; width: 568px; height: 206px; border-radius: 100px; cursor: pointer; padding: 0; display: flex; align-items: center; justify-content: center; " + (s_b?.hStyle ?? "")}, h("span", {"style": "position: absolute; left: -2px; top: 83px; width: 12px; height: 40px; border-radius: 3px; background: #9EA4A8"}), h("span", {"style": "position: absolute; right: -2px; top: 79px; width: 14px; height: 48px; border-radius: 4px; background: linear-gradient(90deg, #D9B45A, #A9832E)"}), h("span", {"style": "position: absolute; left: 24px; top: 16px; font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 22px; color: #8E9A95"}, s_b?.num), (s_b?.full ? h(Fragment, null, h("span", {"style": "position: relative; border-radius: 14px; display: flex; align-items: center; justify-content: center; " + (s_b?.cellStyle ?? "")}, h("span", {"style": "position: absolute; right: -7px; top: calc(50% - 14px); width: 7px; height: 28px; border-radius: 0 3px 3px 0; background: #C9D1CD"}), h("span", {"style": "font-family: 'Roboto Condensed', sans-serif; font-weight: 700; font-size: 30px; color: #FFFFFF; letter-spacing: 0.04em"}, s_b?.label))) : null), (s_b?.empty ? h(Fragment, null, h("span", {"style": "font-size: 24px; color: #9FE9D2"}, s_b?.hint)) : null))))))))), h("div", {"style": "flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 20px"}, h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 20px"}, h("p", {"style": "margin: 0 0 16px; font-size: 14px; color: var(--muted)"}, "The bay has four upright slots (1–4) for AA, AAA and 14500, and two slots across it (5–6) for 16650 to 26700 cells. The two kinds can’t be used at the same time, because slots 5 and 6 lie over slots 1 to 4."), h("p", {"role": "status", "style": "margin: 0 0 12px; font-size: 14px; color: var(--chip)"}, v.notice), h("p", {"style": "margin: 0 0 12px; font-weight: 600"}, "Cell in hand"), (v.cellGroups || []).map((s_g, s_Dindex) => h(Fragment, null, h("p", {"style": "margin: 8px 0 6px; font-size: 13px; color: var(--muted)"}, s_g?.title), h("div", {"role": "group", "aria-label": s_g?.title, "style": "display: flex; flex-wrap: wrap; gap: 8px"}, (s_g?.items || []).map((s_c, s_Dindex) => h(Fragment, null, h("button", {"type": "button", "onClick": s_c?.pick, "aria-pressed": s_c?.on, "style": "min-height: 44px; padding: 0 14px; border-radius: 999px; cursor: pointer; " + (s_c?.style ?? "")}, s_c?.label)))))), h("label", {"htmlFor": "soc", "style": "display: flex; justify-content: space-between; margin: 18px 0 6px; font-weight: 600"}, h("span", null, "Charge level when inserted"), h("span", {"style": "font-family: 'JetBrains Mono', monospace"}, (v.socPct ?? "") + "%")), h("input", {"id": "soc", "type": "range", "min": "0", "max": "100", "step": "5", "value": v.socPct, "onInput": v.onSoc, "style": "width: 100%; accent-color: var(--accent); height: 28px"}), h("div", {"role": "group", "aria-label": "Charge level presets", "style": "display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px"}, (v.presets || []).map((s_q, s_Dindex) => h(Fragment, null, h("button", {"type": "button", "onClick": s_q?.pick, "aria-pressed": s_q?.on, "style": "min-height: 40px; min-width: 52px; padding: 0 10px; border-radius: 8px; cursor: pointer; font-size: 14px; " + (s_q?.style ?? "")}, s_q?.label))))), h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 20px"}, h("p", {"style": "margin: 0 0 10px; font-weight: 600"}, "Three buttons, as on the charger"), h("ul", {"style": "margin: 0; padding-left: 20px; color: var(--muted); display: flex; flex-direction: column; gap: 6px; font-size: 15px"}, h("li", null, h("strong", {"style": "color: var(--ink)"}, "▲ ▼"), " pick a slot, move between rows, or change a value while editing."), h("li", null, h("strong", {"style": "color: var(--ink)"}, "● press"), " switch views (overview, then two detail pages), edit or confirm a row."), h("li", null, h("strong", {"style": "color: var(--ink)"}, "● press and hold"), " with no cells in: System Settings. With cells in: the slot's Task Settings. Inside a menu: back."))), h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 20px"}, h("p", {"style": "margin: 0 0 10px; font-weight: 600"}, "Things to explore"), h("ol", {"style": "margin: 0; padding-left: 20px; color: var(--muted); display: flex; flex-direction: column; gap: 6px; font-size: 15px"}, h("li", null, "Insert a NiMH cell and touch nothing: on the custom firmware it starts after three beeps; on stock 2.0.0.6 it waits."), h("li", null, "Insert another and press ▲ during the beeps: it waits for you."), h("li", null, "Set Task to Cycle and try Cycles: 1 to 30 on the custom firmware, steps of 5 on stock."), h("li", null, "Insert a 1.5V Li-ion cell, press ● for its detail page, then switch between 2.0.0.100 and 2.0.0.101."), h("li", null, "Insert a NiMH cell at 75%, then one at 10%, and watch which finishes first."), h("li", null, "Pick an 18650, tap slot 5 and set the current to 3.0 A."), h("li", null, "Remove all cells, hold ●, and switch Theme to Dark."))))))), h("section", {"id": "release", "aria-labelledby": "release-h", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "release-h", "style": "margin: 0 0 28px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Release notes"), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px"}, h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel101 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--accent); letter-spacing: 0.06em; text-transform: uppercase"}, "Current release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.101"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Fix, 1.5V Li-ion charging voltage too high."), " On a 12 V supply the charger drove the cell with 6.2 V, above the 5.5 V maximum cell makers specify, which can damage the cell. It now regulates to 5.0 V. On a 5 V supply it reaches about 4.8 V, the supply limit."), h("li", null, h("strong", null, "1.5V Li-ion: the real charging voltage on screen."), " The first row reads ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "1.5V / 4.80V / 0.44A"), ": cell type, real voltage, current. Stock showed a fixed 1.5 V."), h("li", null, h("strong", null, "1.5V Li-ion: energy next to capacity."), " ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "+6mAh / +13mWh"), " while charging. The charger adds up real power (voltage × current) all the time, measured at the contacts; it is not mAh multiplied by an assumed 3.7 V."), h("li", null, "Everything from 2.0.0.100."))), h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 28px; " + (v.rel100 ?? "")}, h("p", {"style": "margin: 0; font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase"}, "First release"), h("h3", {"style": "margin: 4px 0 16px; font-size: 22px; font-family: 'Space Grotesk', sans-serif"}, "2.0.0.100"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px"}, h("li", null, h("strong", null, "Cycles 1 to 30 in steps of 1."), " Was 5 to 30 in steps of 5."), h("li", null, h("strong", null, "Fix, autostart."), " Insert a cell and change nothing: after the beeps the program starts. A key press during the beeps still lets you change settings."), h("li", null, h("strong", null, "Clearer menu names:"), " NiMH Predischarge (was Activation Charge, all languages): when on, the charger discharges the cell first when Charge is selected. Disposal (was Destroy, English and Japanese)."), h("li", null, h("strong", null, "Branding:"), " Horilka logo and version line.")))), h("div", {"style": "margin-top: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px"}, h("div", {"style": "background: var(--warnBg); border: 1px solid var(--warnLine); border-radius: 14px; padding: 24px"}, h("h3", {"style": "margin: 0 0 12px; font-size: 18px"}, "Known limits"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; color: var(--muted)"}, h("li", null, "1.5V Li-ion cells work on slots 1 to 4 only."), h("li", null, "The mWh value can lag a few seconds behind mAh."), h("li", null, "Stock behaviour, unchanged: the Cycles menu opens on 5; 0.59 A shows for the first 4 to 5 s of a charge; autostart may give the second cell the previous cell's setting."), h("li", null, "A multimeter may read about 0.1 V below the screen on 1.5V Li-ion cells."))), h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 24px"}, h("h3", {"style": "margin: 0 0 12px; font-size: 18px"}, "Not tested yet"), h("ul", {"style": "margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; color: var(--muted)"}, h("li", null, "The mWh energy integration against an external meter."), h("li", null, "A Cycle task with a small count (for example 2) stopping after that many cycles."), h("li", null, "2.0.0.101 was tested on one charger with 1.5V Li-ion cells; other chemistries are unchanged and were not retested."))))), h("section", {"id": "roadmap", "aria-labelledby": "roadmap-h", "style": "background: var(--surface); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "roadmap-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Roadmap"), h("p", {"style": "margin: 0 0 28px; color: var(--muted); max-width: 720px"}, "Ideas being looked at. ", h("strong", {"style": "color: var(--ink)"}, "None of these are in any build yet"), ", and some may never ship."), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px"}, (v.roadmap || []).map((s_m, s_Dindex) => h(Fragment, null, h("div", {"style": "border: 1px dashed var(--line2); border-radius: 12px; padding: 18px 20px; display: flex; gap: 14px; align-items: flex-start"}, h("span", {"style": "flex: none; font-size: 12px; font-weight: 600; color: var(--chipInk); background: var(--chip); border-radius: 6px; padding: 2px 8px; margin-top: 2px"}, "Planned"), h("span", {"style": "color: var(--muted)"}, s_m))))), h("div", {"style": "margin-top: 28px; padding: 20px 24px; background: var(--surface2); border-radius: 12px; color: var(--muted)"}, h("strong", {"style": "color: var(--ink)"}, "Later: Mini 4WD racing."), " Per-slot hold voltage (1.10 to 1.65 V), discharge to a target after charging, pair voltage, and internal resistance side by side for cell matching. These come last, after a safety review. "))), h("section", {"id": "download", "aria-labelledby": "download-h", "style": "max-width: 1160px; margin: 0 auto; padding: 64px 24px"}, h("h2", {"id": "download-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "Downloads"), h("p", {"style": "margin: 0 0 28px; color: var(--muted); max-width: 760px"}, "All versions are free. Pick one, rename the file to ", h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 14px"}, "Firmware.fwd"), " and flash it with the ISDT updater. To go back, flash the original ISDT 2.0.0.6 file. Flash at your own risk."), h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px"}, (v.dl || []).map((s_d, s_Dindex) => h(Fragment, null, h("article", {"style": "background: var(--surface); border-radius: 14px; padding: 24px; display: flex; flex-direction: column; gap: 12px; " + (s_d?.style ?? "")}, h("div", {"style": "display: flex; justify-content: space-between; align-items: center; gap: 8px"}, h("h3", {"style": "margin: 0; font-size: 20px; font-family: 'Space Grotesk', sans-serif"}, s_d?.name), h("span", {"style": "font-size: 12px; font-weight: 600; border-radius: 6px; padding: 2px 8px; " + (s_d?.badgeStyle ?? "")}, s_d?.badge)), h("p", {"style": "margin: 0; color: var(--muted); font-size: 15px; flex: 1"}, s_d?.note), h("code", {"style": "font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--muted); word-break: break-all"}, s_d?.file), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 8px"}, (s_d?.hasDl ? h(Fragment, null, h("a", {"href": s_d?.href, "style": "display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 10px; text-decoration: none; font-weight: 600; " + (s_d?.btnStyle ?? "")}, s_d?.btn), h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 14px; border-radius: 10px; border: 1px solid var(--line2); color: var(--ink); text-decoration: none; font-weight: 600"}, h("svg", {"width": "16", "height": "16", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Ko-fi")) : null), h("button", {"type": "button", "onClick": s_d?.pick, "style": "min-height: 44px; padding: 0 14px; border-radius: 10px; border: 1px solid var(--line2); background: transparent; color: var(--ink); cursor: pointer"}, s_d?.pickLabel))))))), h("section", {"id": "faq", "aria-labelledby": "faq-h", "style": "max-width: 1160px; margin: 0 auto; padding: 0 24px 72px"}, h("h2", {"id": "faq-h", "style": "margin: 0 0 20px; font-family: 'Space Grotesk', sans-serif; font-size: 32px; letter-spacing: -0.01em"}, "FAQ and troubleshooting"), h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 14px"}, h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "Is this an official ISDT update?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "No. It is an independent modification of ISDT's 2.0.0.6 firmware and is not supported by ISDT.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "Can I go back to stock?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "Yes. Flash the original ISDT 2.0.0.6 file with the ISDT updater.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "The charge starts at 0.59 A even though I set 1 A"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "That is stock behaviour for the first 4 to 5 seconds of a charge. The set current follows.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "My second cell started with the first cell's settings"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "Autostart uses the last program of that slot group. Press a key during the beeps to change it before it starts.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "My 1.5V Li-ion cell isn't detected in slot 5 or 6"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "Use slots 1 to 4. The voltage loop does not cover slots 5 and 6 yet.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "My multimeter reads 4.7 V but the screen says 4.8 V"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "A difference of about 0.1 V has been seen and is not explained yet. It may come from where the meter touches, contact resistance or the charger's calibration.")), h("details", {"style": "padding: 18px 24px; border-bottom: 1px solid var(--line)"}, h("summary", {"style": "font-weight: 600"}, "Does it cost anything?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "No. The firmware is free: no price, no account, no credits. If it saved your cells and you want to say thanks, you can ", h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener"}, "buy me a coffee on Ko-fi"), ". Entirely optional.")), h("details", {"style": "padding: 18px 24px"}, h("summary", {"style": "font-weight: 600"}, "How do I report a bug or become a tester?"), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "Post in the C4 EVO thread on BudgetLightForum. See ", h("a", {"href": "#contact"}, "Contact"), " below.")))), h("section", {"id": "contact", "aria-labelledby": "contact-h", "style": "max-width: 1160px; margin: 0 auto; padding: 0 24px 72px"}, h("div", {"style": "background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 32px; display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between"}, h("div", {"style": "flex: 1 1 480px"}, h("h2", {"id": "contact-h", "style": "margin: 0 0 8px; font-family: 'Space Grotesk', sans-serif; font-size: 28px"}, "Contact"), h("p", {"style": "margin: 0; color: var(--muted)"}, "Questions, bug reports and tester sign-ups all go to the C4 EVO thread on BudgetLightForum."), h("p", {"style": "margin: 10px 0 0; color: var(--muted)"}, "The firmware is free. If it saved your cells, you can buy me a coffee on Ko-fi. Entirely optional.")), h("div", {"style": "display: flex; flex-wrap: wrap; gap: 10px"}, h("a", {"href": "https://budgetlightforum.com/t/new-isdt-c4-evo-custom-firmware-lets-fix-the-bugs/236646/", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 22px; background: var(--accent); color: var(--accentInk); border-radius: 10px; text-decoration: none; font-weight: 600"}, "Open the BLF thread ", h("svg", {"width": "16", "height": "16", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"}))), h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 22px; background: transparent; color: var(--ink); border: 1px solid var(--line2); border-radius: 10px; text-decoration: none; font-weight: 600"}, h("svg", {"width": "18", "height": "18", "viewBox": "0 0 24 24", "aria-hidden": "true"}, h("path", {"d": "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2", "fill": "none", "stroke": "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Support on Ko-fi")))), h("footer", {"style": "background: #070A0C; color: #B7C1BC; font-size: 14px; border-top: 1px solid var(--line)"}, h("div", {"style": "max-width: 1160px; margin: 0 auto; padding: 32px 24px; display: flex; flex-wrap: wrap; gap: 12px 32px; justify-content: space-between"}, h("span", null, h("strong", {"style": "color: #FFFFFF; font-family: 'Space Grotesk', sans-serif"}, "Horilka Custom Firmware"), " · unofficial firmware for the ISDT C4 EVO. Not affiliated with ISDT. Use at your own risk."), h("span", null, "Free to use · ", h("a", {"href": "https://budgetlightforum.com/t/new-isdt-c4-evo-custom-firmware-lets-fix-the-bugs/236646/", "target": "_blank", "rel": "noopener", "style": "color: #8FE9CC"}, "Contact on BudgetLightForum"), " · ", h("a", {"href": "https://ko-fi.com/horilka", "target": "_blank", "rel": "noopener", "style": "color: #8FE9CC"}, "Support on Ko-fi"))))));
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
  stock: { id: 'stock', num: '2.0.0.6', tag: 'ISDT stock', label: 'Stock 2.0.0.6', name: 'ISDT 2.0.0.6', os: 'OS-2.0.0.6', status: 'Original, rollback target', file: 'Firmware_ISDT_2_0_0_6.fwd', cycles: 5, autostart: false, destroy: 'Destroy', act: 'Activation Charge', loop: false, energy: false, logo: 'V2.0' },
  '100': { id: '100', num: '2.0.0.100', tag: 'Horilka', label: 'Horilka 2.0.0.100', name: 'Horilka 2.0.0.100', os: 'OS-2.0.0.100-Horilka', status: 'Previous release', file: 'Firmware_HRK_2_0_0_100.fwd', cycles: 1, autostart: true, destroy: 'Disposal', act: 'NiMH Predischarge', loop: false, energy: false, logo: 'Horilka' },
  '101': { id: '101', num: '2.0.0.101', tag: 'Horilka · latest', label: 'Horilka 2.0.0.101', name: 'Horilka 2.0.0.101', os: 'OS-2.0.0.101-Horilka', status: 'Current release', file: 'Firmware_HRK_2_0_0_101.fwd', cycles: 1, autostart: true, destroy: 'Disposal', act: 'NiMH Predischarge', loop: true, energy: true, logo: 'Horilka' }
};
const VER_ORDER = ['stock', '100', '101'];
const CHEMS = ['Auto', 'NiMH', 'NiZn', 'LiIon', 'LiFe', 'LiHv', '1.5V LiIon'];
const RATED = { LiIon: '3.7V', NiMH: '1.2V', NiZn: '1.5V', LiFe: '3.2V', LiHv: '3.8V', '1.5V LiIon': '1.5V' };
const COND = { LiIon: '4.20V', NiMH: '-Δ10mV', NiZn: '1.90V', LiFe: '3.65V', LiHv: '4.35V', '1.5V LiIon': 'Auto', Auto: 'Auto' };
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
  bubble: 'M3 4h10v6H7l-3 2.5V10H3z'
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
const SYS_DEFAULT = { volume: 'Middle', tone: 'Single', backlight: 'High', theme: 'Dark', caplim: 'Off', pre: 'Off', cycdisp: 'Off', saver: 'On', lang: 'English' };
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
      light: !!props.startLight, darkScheme: 0, lightScheme: 0, cellPick: 0, socPick: 0.3, layout: 'v', notice: '', okHeld: false, ver: '101',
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
    const rows = SYS.map((d) => ({ label: d.key === 'pre' ? V.act : d.label, icon: d.icon, value: sys[d.key], f: (x, dir) => ({ ...x, [d.key]: shift(d.opts, x[d.key], dir) }) }));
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
    const capText = !live ? '--' : li15 && V.energy ? sign + Math.round(sel.mah) + 'mAh / ' + sign + Math.round(sel.mwh) + 'mWh' : sign + Math.round(sel.mah) + 'mAh';
    const timeText = live ? clock(sel.t) : '00:00:00';
    const page2 = st.screen === 'detail2';
    const rows = [
      { ic: P.wave, col: '#7E57C2', text: vaText },
      { ic: P.ring, col: '#E8457C', text: capText },
      { ic: P.clock, col: '#2E7CD6', text: timeText }
    ];
    if (page2) {
      rows.push({ ic: P.bars, col: '#1FA38A', text: live ? (29 + Math.min(8, Math.floor(sel.t / 8))) + '°C / ' + (li15 ? '--' : '32') + 'mΩ' : '--' });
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
        tag = sel.paused ? 'Paused' : sel.cd >= 10 ? 'Press Start' : '♪'.repeat(b);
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
      ['Autostart after inserting a cell', 'Beeps, then waits on Task Settings until you press Start', 'Starts after the beeps; a key press during the beeps lets you change settings', 'Same as 2.0.0.100'],
      ['Cycle count', '5 to 30, in steps of 5', '1 to 30, in steps of 1', 'Same as 2.0.0.100'],
      ['1.5V Li-ion output', 'Fixed setting: about 6.2 V on a 12 V supply', 'Same as stock', 'Regulated to 5.0 V (about 4.8 V on a 5 V supply), slots 1 to 4'],
      ['1.5V Li-ion screen', 'A fixed 1.5 V reading', 'Same as stock', '1.5V / 4.80V / 0.44A'],
      ['Energy (mWh)', 'Not shown', 'Not shown', 'Next to mAh for 1.5V Li-ion cells'],
      ['Menu names', 'Activation Charge, Destroy', 'NiMH Predischarge, Disposal', 'Same as 2.0.0.100'],
      ['Branding', 'V2.0 logo, OS-2.0.0.6', 'Horilka logo, OS-2.0.0.100-Horilka', 'Horilka logo, OS-2.0.0.101-Horilka']
    ];
    const changeRows = CH.map((r) => ({ area: r[0], cells: VER_ORDER.map((k, i) => ({ t: r[i + 1], style: st.ver === k ? hiCol + '; color: var(--ink)' : 'color: var(--muted)' })) }));
    const picked = 'border: 2px solid var(--accent)';
    const plain = 'border: 1px solid var(--line)';
    const DLN = {
      stock: { note: 'The original ISDT firmware. Use it to go back to stock: get it from ISDT with their updater.', badge: 'Rollback', btn: '', href: '' },
      '100': { note: 'Cycles 1 to 30, autostart restored, clearer menu names, Horilka branding.', badge: 'Previous', btn: 'Download', href: '#download' },
      '101': { note: 'Everything in 2.0.0.100, plus 1.5V Li-ion charging at 5.0 V, real readings and mWh.', badge: 'Latest', btn: 'Download', href: '#download' }
    };
    const dl = VER_ORDER.slice().reverse().map((k) => ({
      hasDl: k !== 'stock', name: VERS[k].label, file: VERS[k].file, note: DLN[k].note, badge: DLN[k].badge, btn: DLN[k].btn, href: DLN[k].href,
      style: st.ver === k ? picked : plain,
      badgeStyle: k === '101' ? 'background: var(--accent); color: var(--accentInk)' : 'background: var(--surface2); color: var(--muted)',
      btnStyle: k === '101' ? 'background: var(--accent); color: var(--accentInk)' : 'background: transparent; color: var(--ink); border: 1px solid var(--line2)',
      pickLabel: st.ver === k ? 'Exploring this version' : 'Explore this version',
      pick: () => this.setVer(k)
    }));
    return {
      V, vers: verList, colHeads, changeRows, dl, baysH, presets, socPct, notice: st.notice, vLayer, cellGroups,
      onSoc: (e) => this.setState({ socPick: Number(e.target.value) / 100 }),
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
        'Capacity and energy (mAh and mWh) for every chemistry, not only 1.5V Li-ion',
        'Discharge and capacity test for 1.5V Li-ion cells',
        'Storage task for Li-ion cells, if missing',
        'Li-ion detection on slots 1 to 4, if missing',
        'Review of the thermal and current protections',
        'Fix charge graphs that show as "discharge" for some tasks',
        'Higher discharge current limits per chemistry, where the hardware allows',
        'Support for newer cell types',
        'Finer 0.05 A current steps and a thermal guard setting'
      ]
    };
  }
}

render(h(Component, {}), document.getElementById('app'));
})();
