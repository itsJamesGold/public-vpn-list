import assert from 'node:assert/strict';
import { filterByPlatform, normalizePlatform, platformOf, ANDROID, DESKTOP, BROWSER } from '../src/platforms.js';
import { serveDataset } from '../src/dataset.js';
import { handleUpload } from '../src/upload.js';
import { resolveAccount, newSessionToken, hasPremium } from '../src/auth.js';

// ── mocks ──
const store = new Map();
globalThis.caches = { default: {
  async match(req) { const r = store.get(req.url); return r ? r.clone() : undefined; },
  async put(req, res) { store.set(req.url, res); },
}};
const ctx = { waitUntil: p => p };
const mkR2 = (files) => ({
  gets: 0, puts: [],
  async get(key, opts) {
    this.gets++;
    const f = files[key]; if (!f) return null;
    const inm = opts?.onlyIf?.get?.('if-none-match');
    const o = { httpEtag: f.etag, writeHttpMetadata() {} };
    if (inm && inm === f.etag) return o;           // شرط متحقق → بلا body
    return { ...o, body: new Response(f.text).body };
  },
  async put(key, body, o) { this.puts.push({ key, text: await new Response(body).text(), o }); },
});
const mkKV = (init = {}) => ({ m: new Map(Object.entries(init)),
  async get(k, o) { const v = this.m.get(k); return v == null ? null : (o?.type === 'json' ? JSON.parse(v) : v); },
  async put(k, v) { this.m.set(k, v); } });

// 1) المنصات
assert.equal(normalizePlatform('Chrome-Extension'), 'browser');
assert.equal(normalizePlatform('windows'), 'desktop');
const sample = [...new Set([...BROWSER, ...ANDROID, 'openvpn', 'sstp', 'tor'])].map(p => ({ protocol: p }));
const names = (pl) => filterByPlatform(sample, pl).map(s => s.protocol).sort();
assert.deepEqual(names('browser'), [...BROWSER].sort());
assert.ok(names('android').includes('http'), 'android must include http');
assert.ok(!names('desktop').includes('openvpn') && !names('desktop').includes('https'));
assert.ok(names('android').includes('openvpn') && names('android').includes('tor'));
assert.equal(platformOf(new Request('https://x/a', { headers: { 'X-Platform': 'Firefox' } }), new URL('https://x/a')), 'browser');
console.log('1 ok: platforms');

// 2) serveDataset: MISS → HIT → 304 → نسخة جديدة تبطل الكاش
const r2 = mkR2({ 'servers_android.json': { etag: '"e1"', text: '{"servers":[1]}' } });
const kv = mkKV({ srv_meta: JSON.stringify({ version: 'v1' }) });
const env = { SERVERS_BUCKET: r2, CORRECTIONS_KV: kv };
let res = await serveDataset(new Request('https://z/api/v1/servers/android'), env, ctx, 'servers_android.json');
assert.equal(res.headers.get('X-Edge-Cache'), 'MISS'); assert.equal(await res.text(), '{"servers":[1]}');
res = await serveDataset(new Request('https://z/servers_android.json?platform=x'), env, ctx, 'servers_android.json');
assert.equal(res.headers.get('X-Edge-Cache'), 'HIT'); await res.text();
assert.equal(r2.gets, 1, 'second request must not touch R2');
res = await serveDataset(new Request('https://z/a', { headers: { 'if-none-match': '"e1"' } }), env, ctx, 'servers_android.json');
assert.equal(res.status, 304);
// نفس الـ URL بترويسة X-Platform مختلفة لا يلوّث الكاش لأن المفتاح = (ملف, نسخة) فقط
r2.gets = 0; await kv.put('srv_meta', JSON.stringify({ version: 'v2' }));
res = await serveDataset(new Request('https://z/api/v1/servers/android'), env, ctx, 'servers_android.json');
assert.equal(res.headers.get('X-Edge-Cache'), 'MISS'); assert.equal(r2.gets, 1); await res.text();
console.log('2 ok: dataset cache (hit/304/version-bust)');

// 3) upload
const deps = { timingSafeEqualStr: (a, b) => a === b, jsonResponse: (d, s) => new Response(JSON.stringify(d), { status: s }) };
const up = (body, headers) => new Request('https://z/upload', { method: 'POST', body, headers: { Authorization: 'Bearer S', 'Content-Length': String(new TextEncoder().encode(body).length), ...headers } });
const env3 = { API_SECRET: 'S', SERVERS_BUCKET: mkR2({}), CORRECTIONS_KV: mkKV({ srv_meta: JSON.stringify({ total_servers: 1000, version: 'old' }) }) };
let r = await handleUpload(up('{"servers":[]}', { 'X-File-Name': 'servers.json', 'X-Total-Servers': '100', 'X-Version': 'n1' }), env3, ctx, {}, deps);
assert.equal(r.status, 409);                                   // 100 < 50% of 1000
r = await handleUpload(up('{"servers":[]}', { 'X-File-Name': 'servers.json', 'X-Total-Servers': '900', 'X-Version': 'n1' }), env3, ctx, {}, deps);
assert.equal(r.status, 200); assert.equal(JSON.parse(env3.CORRECTIONS_KV.m.get('srv_meta')).version, 'n1');
assert.equal(env3.SERVERS_BUCKET.puts[0].text, '{"servers":[]}');
r = await handleUpload(new Request('https://z/upload?secret=S', { method: 'POST', body: '{"a":1}', headers: { 'X-File-Name': 'servers.json' } }), env3, ctx, {}, deps);
assert.equal(r.status, 401);                                    // ?secret= لم يعد مقبولاً
r = await handleUpload(up('{"a":1}', { 'X-File-Name': '../../etc.json' }), env3, ctx, {}, deps);
assert.equal(r.status, 403);
console.log('3 ok: upload (stream, guard, no ?secret=, allow-list)');

// 4) auth
const gs = async (e, k, d) => ({ 'session_user_s_ok': 'user_alice', 'user_tier_user_alice': { tier: 'premium', valid_until: Date.now() + 1e6 } })[k] ?? d;
const req = (h) => new Request('https://z/x?email=alice@x.com&account_id=user_alice', { headers: h });
assert.equal(await resolveAccount(req({ Authorization: 'Bearer user_alice', 'X-User-Email': 'alice@x.com' }), {}, gs, 'dev_1'), 'dev_1');
assert.equal(await resolveAccount(req({ Authorization: 'Bearer s_ok' }), {}, gs, 'dev_1'), 'user_alice');
assert.equal(await hasPremium({}, gs, 'user_alice'), true);
assert.equal(await hasPremium({}, gs, 'dev_1'), false);
const t1 = newSessionToken(), t2 = newSessionToken();
assert.ok(t1 !== t2 && t1.length >= 66);
console.log('4 ok: auth (bearer user_ / email / account_id no longer grant identity)');
console.log('ALL WORKER TESTS PASSED');
