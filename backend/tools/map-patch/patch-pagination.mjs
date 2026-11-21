// Usage: node patch-pagination.mjs [path/to/servers_page.js]
import fs from 'fs';

const FILE = process.argv[2] || 'src/servers_page.js';
const read = (n) => fs.readFileSync(new URL('./' + n, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const js = read('pagination-v2.js');
const css = read('pagination.css');
for (const [n, t] of [['pagination-v2.js', js], ['pagination.css', css]]) {
  if (/[`\\]|\$\{/.test(t)) throw new Error(n + ' has a backtick, backslash or ${ (unsafe in a template literal)');
}

let src = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
if (src.includes('Pagination (v2)')) throw new Error('Already patched.');
const backup = FILE + '.bak-' + Date.now();
fs.writeFileSync(backup, src, 'utf8');

// 1. JS: replace renderPagination + goToPage
const s = src.indexOf('/* ── Pagination ── */');
const e = s === -1 ? -1 : src.indexOf('function setProtocolFilter', s);
if (s === -1 || e === -1) throw new Error('Pagination block markers not found');
src = src.slice(0, s) + js + '\n    ' + src.slice(e);

// 2. CSS: the pagination styles are missing/lost, add them before the Modals section
const m = src.indexOf('/* ── Modals ── */');
if (m === -1) throw new Error('Modals CSS marker not found');
src = src.slice(0, m) + css + src.slice(m);

// 3. Ignore stale responses when pages are clicked quickly
const f = src.indexOf('async function fetchServerCatalog() {');
if (f === -1) throw new Error('fetchServerCatalog not found');
const head = 'async function fetchServerCatalog() {';
src = src.slice(0, f + head.length) + '\n      var myReq = (window.__catalogReq = (window.__catalogReq || 0) + 1);' + src.slice(f + head.length);
const dKey = 'var data = await res.json();';
const d = src.indexOf(dKey, f);
if (d === -1) throw new Error('res.json() call not found in fetchServerCatalog');
src = src.slice(0, d + dKey.length) + '\n        if (myReq !== window.__catalogReq) return;' + src.slice(d + dKey.length);

fs.writeFileSync(FILE, src, 'utf8');
console.log('Patched ' + FILE + ' (backup: ' + backup + ')');
