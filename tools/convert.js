// Converts the design-canvas page (Main.dc.html) into a standalone static site.
// Usage: node convert.js src.dc.html outDir
const fs = require('fs');
const path = require('path');
const { parseDocument } = require('htmlparser2');

const [, , srcPath, outDir] = process.argv;
const src = fs.readFileSync(srcPath, 'utf8');

const tpl = src.slice(src.indexOf('<x-dc>') + 6, src.indexOf('</x-dc>'));
const helmetStart = tpl.indexOf('<helmet>');
const helmetEnd = tpl.indexOf('</helmet>');
const helmet = tpl.slice(helmetStart + 8, helmetEnd).trim();
const body = tpl.slice(helmetEnd + 9);
const sMark = '<script type="text/x-dc" data-dc-script';
const scriptOpen = src.indexOf('>', src.indexOf(sMark)) + 1;
const logic = src.slice(scriptOpen, src.indexOf('</script>', scriptOpen));
const title = (src.match(/<title>([^<]*)<\/title>/) || [, 'Horilka'])[1];

const doc = parseDocument(body, { lowerCaseAttributeNames: false, recognizeSelfClosing: true });
const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

function lookup(expr, scope) {
  expr = expr.trim();
  if (expr === 'true' || expr === 'false' || expr === 'null') return expr;
  if (/^-?\d+(\.\d+)?$/.test(expr)) return expr;
  if (/^'.*'$/.test(expr)) return JSON.stringify(expr.slice(1, -1));
  const parts = expr.split('.');
  const head = scope.includes(parts[0]) ? 's_' + parts[0].replace('$', 'D') : 'v.' + parts[0];
  return [head].concat(parts.slice(1)).join('?.');
}
function interp(str, scope) {
  const whole = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
  if (whole) return lookup(whole[1], scope);
  const out = [];
  let last = 0; let m;
  HOLE.lastIndex = 0;
  while ((m = HOLE.exec(str))) {
    if (m.index > last) out.push(JSON.stringify(str.slice(last, m.index)));
    out.push('(' + lookup(m[1], scope) + ' ?? "")');
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push(JSON.stringify(str.slice(last)));
  return out.length ? out.join(' + ') : '""';
}
function attrName(tag, name) {
  if (name === 'for') return 'htmlFor';
  if (name === 'onChange' && tag === 'input') return 'onInput';
  return name;
}
function gen(node, scope) {
  if (node.type === 'text') {
    const t = node.data;
    if (!t.trim()) return /\n/.test(t) ? null : JSON.stringify(' ');
    return t.includes('{{') ? interp(t.replace(/\s+/g, ' '), scope) : JSON.stringify(t.replace(/\s+/g, ' '));
  }
  if (node.type === 'comment') return null;
  if (node.type !== 'tag' && node.type !== 'script' && node.type !== 'style') return null;
  const tag = node.name;
  const kids = (sc) => node.children.map((c) => gen(c, sc)).filter((x) => x !== null);
  if (tag === 'sc-for') {
    const as = node.attribs.as;
    const sc = scope.concat([as, '$index']);
    return '(' + interp(node.attribs.list, scope) + ' || []).map((s_' + as + ', s_Dindex) => h(Fragment, null, ' + kids(sc).join(', ') + '))';
  }
  if (tag === 'sc-if') {
    return '(' + interp(node.attribs.value, scope) + ' ? h(Fragment, null, ' + kids(scope).join(', ') + ') : null)';
  }
  const props = [];
  for (const [k, val] of Object.entries(node.attribs || {})) {
    if (k.startsWith('hint-')) continue;
    props.push(JSON.stringify(attrName(tag, k)) + ': ' + (val.includes('{{') ? interp(val, scope) : JSON.stringify(val)));
  }
  const p = props.length ? '{' + props.join(', ') + '}' : 'null';
  const c = kids(scope);
  return 'h(' + JSON.stringify(tag) + ', ' + p + (c.length ? ', ' + c.join(', ') : '') + ')';
}
const roots = doc.children.map((n) => gen(n, [])).filter((x) => x !== null);
const renderFn = 'function renderTemplate(v) {\n  return h(Fragment, null, ' + roots.join(',\n') + ');\n}\n';

const app = `(function () {
'use strict';
const { h, Fragment, render, Component: PComponent } = window.preact;
${renderFn}
class DCLogic extends PComponent {
  render() { return renderTemplate(this.renderVals()); }
}
${logic}
render(h(Component, {}), document.getElementById('app'));
})();
`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="Horilka: unofficial custom firmware for the ISDT C4 EVO charger. Release notes, downloads and an interactive charger demo.">
${helmet}
</head>
<body>
<div id="app"></div>
<noscript>This site needs JavaScript for the interactive charger demo.</noscript>
<script src="vendor/preact.min.js"></script>
<script src="app.js"></script>
</body>
</html>
`;

fs.mkdirSync(path.join(outDir, 'vendor'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html);
fs.writeFileSync(path.join(outDir, 'app.js'), app);
fs.copyFileSync(path.join(__dirname, 'node_modules/preact/dist/preact.min.umd.js'), path.join(outDir, 'vendor', 'preact.min.js'));
fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
console.log('wrote', outDir, 'app.js', app.length, 'bytes');
