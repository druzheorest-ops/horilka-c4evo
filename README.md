# Horilka custom firmware for the ISDT C4 EVO

Static website: what the firmware changes, release notes, downloads and an interactive charger demo.

Not affiliated with ISDT. Flash at your own risk.

## Layout

- `index.html`, `app.js`, `vendor/preact.min.js`: the published site (GitHub Pages serves the repository root).
- `tools/Main.dc.html`: the design mockup the site is generated from.
- `tools/convert.js`: turns the mockup into `index.html` and `app.js`.

## Rebuild

```
cd tools
npm install
npm run build
```
