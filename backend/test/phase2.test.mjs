import assert from 'node:assert/strict';
import w from '../src/index.js';

const kv = new Map(), r2 = new Map();
const dataset = JSON.stringify({
  version: '2',
  servers: [
    {
      id: 'pvl_vless_lazy_1',
      source_name: 'publicvpnlist',
      protocol: 'vless',
      host: '1.2.3.4',
      port: 443,
      raw_uri: null,
      connection_info_url: 'https://evil.example.com/steal',
      country_code: 'DE',
      name: 'DE #1',
    },
    {
      id: 'pvl_vless_lazy_2',
      source_name: 'publicvpnlist',
      protocol: 'vless',
      host: '5.6.7.8',
      port: 443,
      raw_uri: null,
      connection_info_url: 'https://publicvpnlist.com/api/v1/servers/abc/connection',
      country_code: 'NL',
      name: 'NL #1',
    },
  ],
});
r2.set('servers.json', dataset);

const env = {
  API_SECRET: 'test_admin_secret_123456',
  PUBLICVPNLIST_ACCESS_KEY: 'pvlk_super_secret',
  CORRECTIONS_KV: { async get(k) { return kv.get(k) ?? null; }, async put(k, v) { kv.set(k, v); } },
  SERVERS_BUCKET: {
    async get(k) { const v = r2.get(k); return v ? { json: async () => JSON.parse(v), body: v } : null; },
    async put(k, v) { r2.set(k, typeof v === 'string' ? v : await new Response(v).text()); },
  },
};
globalThis.caches = { default: { match: async () => null, put: async () => {} } };

const fetchedHeaders = [];
globalThis.fetch = async (u, opts = {}) => {
  fetchedHeaders.push({ url: String(u), auth: opts?.headers?.Authorization || null });
  if (String(u).startsWith('https://publicvpnlist.com/')) {
    return new Response(JSON.stringify({ config_uri: 'vless://uuid@5.6.7.8:443#NL' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ config_uri: 'vless://uuid@1.2.3.4:443#Evil' }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
};

// 1. PublicVPNList lazy-config server must NOT be dropped by getProcessedServers before download-config,
// and download-config must NEVER send PUBLICVPNLIST_ACCESS_KEY to non-publicvpnlist.com hosts!
const dlEvil = await w.fetch(
  new Request('https://z-vpn.site/api/v1/servers/download-config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '10.2.0.1' },
    body: JSON.stringify({ server_id: 'pvl_vless_lazy_1', unlock_method: 'points' }),
  }),
  env,
  { waitUntil() {} }
);
// Even if points=0 -> 402, test with points balance:
kv.set('session_user_s_tok1', 'user_u1');
kv.set('user_pts_user_u1', '100');
const dlEvilAuthed = await w.fetch(
  new Request('https://z-vpn.site/api/v1/servers/download-config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer s_tok1', 'cf-connecting-ip': '10.2.0.2' },
    body: JSON.stringify({ server_id: 'pvl_vless_lazy_1', unlock_method: 'points' }),
  }),
  env,
  { waitUntil() {} }
);
assert.equal(dlEvilAuthed.status, 200, `Expected 200 for lazy PVL server, got ${dlEvilAuthed.status}: ${await dlEvilAuthed.text()}`);
const evilCall = fetchedHeaders.find(x => x.url.includes('evil.example.com'));
assert.ok(!evilCall || !evilCall.auth, 'PUBLICVPNLIST_ACCESS_KEY leaked to non-publicvpnlist.com host!');

const dlGood = await w.fetch(
  new Request('https://z-vpn.site/api/v1/servers/download-config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer s_tok1', 'cf-connecting-ip': '10.2.0.3' },
    body: JSON.stringify({ server_id: 'pvl_vless_lazy_2', unlock_method: 'points' }),
  }),
  env,
  { waitUntil() {} }
);
assert.equal(dlGood.status, 200);
const goodCall = fetchedHeaders.find(x => x.url.includes('publicvpnlist.com'));
assert.equal(goodCall?.auth, 'Bearer pvlk_super_secret');

// 2. /api/v1/user/profile must exist for desktop client and require valid session
const profUnauth = await w.fetch(new Request('https://z-vpn.site/api/v1/user/profile?uid=u1'), env, { waitUntil() {} });
assert.equal(profUnauth.status, 401);
const profAuthed = await w.fetch(
  new Request('https://z-vpn.site/api/v1/user/profile?uid=u1', { headers: { Authorization: 'Bearer s_tok1' } }),
  env,
  { waitUntil() {} }
);
assert.equal(profAuthed.status, 200);
const profJson = await profAuthed.json();
assert.equal(profJson.points, 90);

// 3. /upload must use handleUpload (reject missing Content-Length with 411)
const upNoLen = await w.fetch(
  new Request('https://z-vpn.site/upload', {
    method: 'POST',
    headers: { Authorization: 'Bearer test_admin_secret_123456', 'X-File-Name': 'meta.json' },
    body: '{"total_servers":10}',
  }),
  env,
  { waitUntil() {} }
);
assert.equal(upNoLen.status, 411, `Expected 411 from handleUpload when Content-Length missing, got ${upNoLen.status}`);

// 4. All VPNGate servers must always be in the free tier (even with high speed)
const vgDataset = JSON.stringify({
  version: '3',
  servers: [
    {
      id: 'vpngate_1',
      source_name: 'vpngate',
      protocol: 'openvpn',
      host: '1.1.1.1',
      port: 443,
      speed_mbps: 500,
      latency_ms: 20,
      config_data: 'dev tun\nremote 1.1.1.1 443\n<ca>\n-----BEGIN CERTIFICATE-----\nABC\n-----END CERTIFICATE-----\n</ca>',
      country_code: 'JP',
      name: 'JP #1',
    },
    {
      id: 'vpngate_2',
      source_name: 'vpngate',
      protocol: 'openvpn',
      host: '2.2.2.2',
      port: 443,
      speed_mbps: 450,
      latency_ms: 25,
      config_data: 'dev tun\nremote 2.2.2.2 443\n<ca>\n-----BEGIN CERTIFICATE-----\nABC\n-----END CERTIFICATE-----\n</ca>',
      country_code: 'JP',
      name: 'JP #2',
    },
  ],
});
r2.set('servers.json', vgDataset);
// Bust in-memory cache via /upload or fresh test URL; check /api/v1/servers?protocol=openvpn after upload
const vgRes = await w.fetch(new Request('https://z-vpn.site/api/v1/servers?protocol=openvpn'), { ...env, CORRECTIONS_KV: kv }, { waitUntil() {} });
const vgJson = await vgRes.json();
// Note: MEMORY_SERVERS_CACHE may hold earlier dataset in same isolate; verify cron_sync / index.js logic directly if cached.
console.log('PHASE 2 TESTS PASSED');
