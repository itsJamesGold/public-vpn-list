// Usage: node patch-map-v2.mjs [path/to/servers_page.js]
// Replaces the map CSS and map engine inside servers_page.js with v2. Keeps your existing country polygons and anchors.
import fs from 'fs';

const FILE = process.argv[2] || 'src/servers_page.js';
const read = (n) => fs.readFileSync(new URL('./' + n, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const css = read('map-v2.css');
let engine = read('map-engine-v2.js');

// servers_page.js is one big template literal: injected code must not contain these.
for (const [name, text] of [['map-v2.css', css], ['map-engine-v2.js', engine]]) {
  if (/[`\\]|\$\{/.test(text)) throw new Error(name + ' contains a backtick, backslash or ${ – unsafe inside a template literal');
}

let src = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
if (src.includes('Map Engine v2')) throw new Error('Already patched.');
fs.writeFileSync(FILE + '.bak', src, 'utf8');

function cut(startMarker, endMarker, replacement) {
  const s = src.indexOf(startMarker);
  const e = src.indexOf(endMarker, s + 1);
  if (s === -1 || e === -1) throw new Error('Marker not found: ' + (s === -1 ? startMarker : endMarker));
  src = src.slice(0, s) + replacement + src.slice(e);
}

// 1. Keep the existing anchors table
const aKey = 'var COUNTRY_MAP_ANCHORS = ';
const aStart = src.indexOf(aKey);
if (aStart === -1) throw new Error('COUNTRY_MAP_ANCHORS not found');
const aBegin = aStart + aKey.length;
const anchors = src.slice(aBegin, src.indexOf(';\n', aBegin));
engine = engine.replace('/*ANCHORS*/{}', () => anchors);

// 2. CSS
cut('/* ── Masterpiece High-Tech Cyber Radar World Map ── */', '/* ── Modals ── */', css);

// 3. Engine
cut('/* ── Inhabited Country Anchors', '/* ── Pagination ── */', engine);

// 4. Static hard-coded arcs -> dynamic layer
const arcStart = src.indexOf('<g class="cyber-telemetry-arcs"');
if (arcStart === -1) throw new Error('arcs group not found');
const arcEnd = src.indexOf('</g>', arcStart) + 4;
src = src.slice(0, arcStart) +
  '<g id="backbone-arcs-layer" stroke="url(#cyber-arc-grad)" stroke-width="1.4" fill="none" opacity="0.5" style="pointer-events:none"></g>' +
  src.slice(arcEnd);

// 5. SVG attributes
const svgTag = '<svg id="world-vector-svg" viewBox="0 8 1000 405" xmlns="http://www.w3.org/2000/svg">';
if (!src.includes(svgTag)) throw new Error('svg tag not found');
src = src.replace(svgTag, () => '<svg id="world-vector-svg" viewBox="0 8 1000 405" preserveAspectRatio="xMidYMid meet" role="img" aria-label="World server map" xmlns="http://www.w3.org/2000/svg">');

fs.writeFileSync(FILE, src, 'utf8');
console.log('Patched ' + FILE + ' (backup: ' + FILE + '.bak)');
