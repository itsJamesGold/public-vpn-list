import assert from 'node:assert/strict';
import w from '../src/index.js';

const kv = new Map(), r2 = new Map();
const dataset = JSON.stringify({ version: '1', servers: [{ id: 'srv1', protocol: 'vless', raw_uri: 'vless://a@h:1', config_data: 'x'.repeat(60), country_code: 'US', name: 'n' }] });
r2.set('servers.json', dataset);
const env = {
  CORRECTIONS_KV: { async get(k) { return kv.get(k) ?? null; }, async put(k, v) { kv.set(k, v); } },
  SERVERS_BUCKET: { async get(k) { const v = r2.get(k); return v ? { json: async () => JSON.parse(v), body: v } : null; }, async put(k, v) { r2.set(k, v); } },
};
globalThis.caches = { default: { match: async () => null, put: async () => {} } };

// local RSA key standing in for Google's, served through a stubbed fetch
const alg = { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' };
const pair = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };
let sent = null;
globalThis.fetch = async (u, o) => {
  if (String(u).includes('googleapis.com/')) return new Response(JSON.stringify({ keys: [jwk] }));
  if (String(u).includes('api.stripe.com')) { sent = String(o.body); return new Response(JSON.stringify({ id: 'cs_1', url: 'https://x' })); }
  throw new Error('network blocked: ' + u);
};
const b64 = v => Buffer.from(v).toString('base64url');
async function idToken(over = {}) {
  const now = Math.floor(Date.now() / 1000);
  const body = `${b64(JSON.stringify({ alg: 'RS256', kid: 'k1' }))}.${b64(JSON.stringify({ iss: 'https://securetoken.google.com/zvpn-56064', aud: 'zvpn-56064', sub: 'victim1', email: 'victim@example.com', email_verified: true, iat: now, exp: now + 600, ...over }))}`;
  return `${body}.${b64(Buffer.from(await crypto.subtle.sign(alg, pair.privateKey, new TextEncoder().encode(body))))}`;
}
let ip = 1;
async function call(method, path, body, headers = {}, extraEnv = {}) {
  const res = await w.fetch(new Request('https://z-vpn.site' + path, { method, headers: { 'cf-connecting-ip': `10.1.${ip++}.1`, ...headers }, body: body && JSON.stringify(body) }), { ...env, ...extraEnv }, { waitUntil() {} });
  const text = await res.text();
  let json = null; try { json = JSON.parse(text); } catch {}
  return { status: res.status, json, text };
}
const login = t => call('POST', '/api/v1/auth/firebase-login', { platform: 'web', uid: 'x', email: 'victim@example.com' }, t ? { Authorization: 'Bearer ' + t } : {});

// login needs a genuine signed token
assert.equal((await login()).status, 401);
const good = await idToken();
assert.equal((await login(good.slice(0, -8) + 'AAAAAAAA')).status, 401);
assert.equal((await login(await idToken({ exp: 1 }))).status, 401);
assert.equal((await login(await idToken({ aud: 'other' }))).status, 401);
const ok = await login(good);
assert.equal(ok.status, 200, ok.text);
const session = ok.json.session_token, account = ok.json.account_key;
assert.match(session, /^s_[0-9a-f]{64}$/);

// impersonation
kv.set(`user_pts_${account}`, '900');
kv.set(`user_licenses_${account}`, '[{"license_key":"ZVPN-SECRET"}]');
for (const h of [{ Authorization: 'Bearer ' + account }, { 'X-User-Email': 'victim@example.com' }, { 'X-Device-ID': account }, { 'X-Device-ID': 'victim1' }]) {
  const r = await call('GET', '/api/v1/user/points', null, h);
  assert.ok(!r.text.includes('900'), 'points leaked via ' + JSON.stringify(h));
}
assert.equal((await call('GET', `/api/v1/user/account?account_id=${account}`)).status, 401);
const mine = await call('GET', '/api/v1/user/account', null, { Authorization: 'Bearer ' + session });
assert.ok(mine.text.includes('ZVPN-SECRET'), mine.text);

// unlock
const dl = (b, h) => call('POST', '/api/v1/servers/download-config', { server_id: 'srv1', ...b }, h);
assert.equal((await dl({ unlock_method: 'vip' })).status, 403);
assert.equal((await dl({ unlock_method: 'free' })).status, 400);
assert.equal((await dl({ unlock_method: 'ad' })).json.remaining_points, 10);
assert.equal((await dl({ unlock_method: 'points' }, { Authorization: 'Bearer ' + session })).json.remaining_points, 895);

// license points are granted once
kv.set('license_ZVPN-T', JSON.stringify({ key: 'ZVPN-T', plan_id: 'pts_500', points: 500, tier: 'free', valid_until: null }));
for (let i = 0; i < 3; i++) await call('POST', '/api/v1/license/activate', { license_key: 'ZVPN-T' }, { Authorization: 'Bearer ' + session });
assert.equal(Number(kv.get(`user_pts_${account}`)), 1395);

// forged payment notification is refused without a configured secret
const ipn = await call('POST', '/api/v1/checkout/webhook/nowpayments', { order_id: 'o', payment_status: 'finished' }, { 'x-nowpayments-sig': 'ab' });
assert.equal(ipn.status, 503);

// price comes from the server
await call('POST', '/api/v1/checkout/stripe', { plan_id: 'yearly', amount: 0.5 }, {}, { STRIPE_SECRET_KEY: 'sk_test_dummy' });
assert.ok(sent.includes('unit_amount%5D=3999'), sent);
assert.equal((await call('POST', '/api/v1/checkout/stripe', { plan_id: 'nope' })).status, 400);

// anonymous reports cannot edit the dataset
const rep = await call('POST', '/api/v1/report-server-corrections', { corrections: [{ id: 'srv1', country_name: '<img onerror=1>' }] });
assert.equal(rep.status, 202);
assert.equal(r2.get('servers.json'), dataset);
console.log('SECURITY TESTS PASSED');

// license-key web login keeps working, and device license holders keep premium access
kv.set('license_ZVPN-G', JSON.stringify({ key: 'ZVPN-G', plan_id: 'yearly', tier: 'premium_plus', points: 10, valid_until: Date.now() + 1e9 }));
const first = await call('GET', '/api/v1/user/account?account_id=ZVPN-G');
assert.ok(first.json.session_token, first.text);
assert.equal((await call('GET', '/api/v1/user/account?account_id=lic_ZVPNG', null, { Authorization: 'Bearer ' + first.json.session_token })).status, 200);
assert.equal((await call('GET', '/api/v1/user/account?account_id=lic_ZVPNG')).status, 401);
assert.equal((await call('POST', '/api/v1/servers/download-config', { server_id: 'srv1', unlock_method: 'vip' }, { Authorization: 'Bearer ' + first.json.session_token })).status, 200);
console.log('REGRESSION TESTS PASSED');

// Phase 1 TDD tests:
import { THEME_SCRIPT } from '../src/theme.js';
assert.ok(THEME_SCRIPT.includes('Authorization'), 'THEME_SCRIPT must send Authorization Bearer token for ?ref redemption');

// 1) Zero-Logs compliance: public requests must not persist device_meta_* or raw IP/MAC in KV
const metaBeforeKeys = Array.from(kv.keys()).filter(k => k.startsWith('device_meta_'));
assert.equal(metaBeforeKeys.length, 0, 'Zero-Logs: public API requests must not write device_meta_* to KV');

// 2) CGNAT-safe Ad limit: 12 different accounts behind the same IP should not hit a 10/IP wall
for (let k = 0; k < 12; k++) {
  const res = await w.fetch(
    new Request('https://z-vpn.site/api/v1/user/ad-reward', {
      method: 'POST',
      headers: { 'cf-connecting-ip': '198.51.100.77', 'X-Device-ID': `dev_cgnat_${k}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ reward_points: 10, nonce: `nonce_cgnat_${k}_${Date.now()}`, timestamp: Date.now() }),
    }),
    env,
    { waitUntil() {} }
  );
  assert.equal(res.status, 200, `CGNAT ad reward #${k} should succeed, got ${res.status}`);
}

// 3) Atomic LedgerDO prevents race-condition double-spend and double-minting
import { LedgerDO } from '../src/ledger_do.js';
const doStore = new Map();
const ledger = new LedgerDO({
  storage: {
    async get(k) { return doStore.get(k); },
    async put(k, v) { doStore.set(k, v); },
  },
});
await ledger.fetch(new Request('https://do/credit', { method: 'POST', body: JSON.stringify({ amount: 50 }) }));
const d1 = await ledger.fetch(new Request('https://do/debit', { method: 'POST', body: JSON.stringify({ amount: 30 }) }));
assert.equal(d1.status, 200);
const d2 = await ledger.fetch(new Request('https://do/debit', { method: 'POST', body: JSON.stringify({ amount: 30 }) }));
assert.equal(d2.status, 402);
const m1 = await (await ledger.fetch(new Request('https://do/mint-once', { method: 'POST', body: JSON.stringify({ order_ref: 'cs_live_1', license_key: 'ZVPN-1' }) }))).json();
const m2 = await (await ledger.fetch(new Request('https://do/mint-once', { method: 'POST', body: JSON.stringify({ order_ref: 'cs_live_1', license_key: 'ZVPN-2' }) }))).json();
assert.equal(m1.already_minted, false);
assert.equal(m2.already_minted, true);
assert.equal(m2.license_key, 'ZVPN-1');

// 4) Google Play purchase_token in /api/v1/license/activate must not say "license_key is required"
const gpNoCfg = await call('POST', '/api/v1/license/activate', { purchase_token: 'gp_tok_123', product_id: 'zvpn_premium_monthly' }, { Authorization: 'Bearer ' + session });
assert.equal(gpNoCfg.status, 503, `Expected 503 when Google Play verifier unconfigured, got ${gpNoCfg.status}: ${gpNoCfg.text}`);
console.log('PHASE 1 SECURITY TESTS PASSED');
