// Usage: node patch-map-v3.mjs [path/to/servers_page.js]
// Works on the ORIGINAL file and on a file already patched with v2.
import fs from 'fs';

const FILE = process.argv[2] || 'src/servers_page.js';
const read = (n) => fs.readFileSync(new URL('./' + n, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const css = read('map-v3.css');
let engine = read('map-engine-v3.js');

for (const [name, text] of [['map-v3.css', css], ['map-engine-v3.js', engine]]) {
  if (/[`\\]|\$\{/.test(text)) throw new Error(name + ' contains a backtick, backslash or ${ (unsafe inside a template literal)');
}

let src = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
if (src.includes('Map Engine v3')) throw new Error('Already patched with v3.');
const backup = FILE + '.bak-' + Date.now();
fs.writeFileSync(backup, src, 'utf8');

function cut(startMarker, endMarker, replacement) {
  const s = src.indexOf(startMarker);
  const e = s === -1 ? -1 : src.indexOf(endMarker, s + 1);
  if (s === -1 || e === -1) throw new Error('Marker not found: ' + (s === -1 ? startMarker : endMarker));
  src = src.slice(0, s) + replacement + src.slice(e);
}

// 1. keep the existing anchors table
const aKey = 'var COUNTRY_MAP_ANCHORS = ';
const aStart = src.indexOf(aKey);
if (aStart === -1) throw new Error('COUNTRY_MAP_ANCHORS not found');
const aBegin = aStart + aKey.length;
const anchors = src.slice(aBegin, src.indexOf(';\n', aBegin));
engine = engine.replace('/*ANCHORS*/{}', () => anchors);

// 2. CSS + engine (prefix markers so it matches original and v2)
cut('/* ── Masterpiece High-Tech Cyber Radar World Map', '/* ── Modals ── */', css);
cut('/* ── Inhabited Country Anchors', '/* ── Pagination ── */', engine);

// 3. static arcs -> dynamic layer (skip if already done)
if (!src.includes('id="backbone-arcs-layer"')) {
  const arcStart = src.indexOf('<g class="cyber-telemetry-arcs"');
  if (arcStart === -1) throw new Error('arcs group not found');
  const arcEnd = src.indexOf('</g>', arcStart) + 4;
  src = src.slice(0, arcStart) +
    '<g id="backbone-arcs-layer" stroke="url(#cyber-arc-grad)" stroke-width="1.4" fill="none" opacity="0.5" style="pointer-events:none"></g>' +
    src.slice(arcEnd);
}

// 4. svg attributes (skip if already done)
const oldSvg = '<svg id="world-vector-svg" viewBox="0 8 1000 405" xmlns="http://www.w3.org/2000/svg">';
if (src.includes(oldSvg)) {
  src = src.replace(oldSvg, () => '<svg id="world-vector-svg" viewBox="0 8 1000 405" preserveAspectRatio="xMidYMid meet" role="img" aria-label="World server map" xmlns="http://www.w3.org/2000/svg">');
} else if (!src.includes('id="world-vector-svg"')) throw new Error('svg tag not found');

// 5. toolbar container, inserted before the country bar
if (!src.includes('id="map-toolbar"')) {
  const marker = '<!-- Quick Country Carousel Bar -->';
  const i = src.indexOf(marker);
  if (i === -1) throw new Error('country bar marker not found');
  src = src.slice(0, i) + '<!-- Map toolbar: protocol / region / search -->\n        <div class="map-toolbar" id="map-toolbar"></div>\n\n        ' + src.slice(i);
}

fs.writeFileSync(FILE, src, 'utf8');
console.log('Patched ' + FILE + ' (backup: ' + backup + ')');
