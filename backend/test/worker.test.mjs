import assert from 'node:assert/strict';

globalThis.caches = {
  default: {
    async match() { return null; },
    async put() {}
  }
};

import worker from '../src/index.js';
import { getWebsiteHtml } from '../src/website.js';
import { getServersPageHtml } from '../src/servers_page.js';
import { PROGRAMMATIC_SEO_SLUGS, resolveProgrammaticSeo, getSeoHeadTags } from '../src/seo.js';

function createMockEnv() {
  const sampleServers = {
    schema_version: 2,
    version: '2026-12-13T00:00:00Z',
    total_servers: 2,
    servers: [
      {
        id: 'test_vless_1',
        source_name: 'publicvpnlist',
        protocol: 'vless',
        country_code: 'DE',
        country: 'Germany',
        host: '1.2.3.4',
        port: 443,
        latency_ms: 45,
        speed_mbps: 120,
        raw_uri: 'vless://11111111-1111-1111-1111-111111111111@1.2.3.4:443?security=reality#DE'
      },
      {
        id: 'test_ovpn_1',
        source_name: 'vpngate',
        protocol: 'openvpn',
        country_code: 'JP',
        country: 'Japan',
        host: '5.6.7.8',
        port: 1194,
        latency_ms: 90,
        speed_mbps: 80,
        config_data: 'client\ndev tun\nremote 5.6.7.8 1194\n<ca>\n-----BEGIN CERTIFICATE-----\nMII\n-----END CERTIFICATE-----\n</ca>'
      }
    ]
  };
  return {
    API_SECRET: 'test-secret-123',
    ADMIN_TOKEN: 'admin-secret-123',
    SERVERS_BUCKET: {
      async get(key) {
        if (key !== 'servers.json') return null;
        return {
          async json() {
            return sampleServers;
          }
        };
      },
      async put() {}
    },
    CORRECTIONS_KV: {
      async get() { return null; },
      async put() {}
    }
  };
}

const mockCtx = { waitUntil() {} };

async function runTests() {
  // 1. SSR HTML & RTL tests
  const arHtml = getWebsiteHtml({ totalServers: 16141, totalCountries: 140, lang: 'ar' });
  assert.ok(arHtml.startsWith('<!doctype html>\n<html lang="ar" dir="rtl">'), 'Arabic SSR should set lang="ar" dir="rtl"');

  const enServersHtml = getServersPageHtml({ totalServers: 16141, totalCountries: 140, lang: 'en' });
  assert.ok(enServersHtml.includes('<html lang="en" dir="ltr"'), 'Servers page SSR should set lang="en" dir="ltr"');

  // 2. Programmatic SEO slugs & JSON-LD validation
  assert.ok(PROGRAMMATIC_SEO_SLUGS.length >= 100, 'Expected at least 100 SEO slugs');
  const resolved = resolveProgrammaticSeo(PROGRAMMATIC_SEO_SLUGS[0], { totalServers: 16141, totalCountries: 140 });
  assert.ok(resolved && resolved.title.includes('ZVPN'), 'Resolved SEO slug should include ZVPN title');
  const headTags = getSeoHeadTags({ page: 'home', totalServers: 16141, totalCountries: 140 });
  const ldMatches = [...headTags.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(ldMatches.length >= 1, 'Expected JSON-LD block in SEO head tags');
  for (const m of ldMatches) {
    const parsed = JSON.parse(m[1]);
    assert.equal(parsed['@context'], 'https://schema.org');
  }

  const env = createMockEnv();

  // 3. /robots.txt & /sitemap.xml
  const robotsRes = await worker.fetch(new Request('https://z-vpn.site/robots.txt'), env, mockCtx);
  assert.equal(robotsRes.status, 200);
  assert.ok((await robotsRes.text()).includes('Sitemap: https://z-vpn.site/sitemap.xml'));

  const sitemapRes = await worker.fetch(new Request('https://z-vpn.site/sitemap.xml'), env, mockCtx);
  assert.equal(sitemapRes.status, 200);
  assert.ok((await sitemapRes.text()).includes('<urlset'));

  // 4. /api/v1/meta headers & noindex
  const metaRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/meta'), env, mockCtx);
  assert.equal(metaRes.status, 200);
  assert.equal(metaRes.headers.get('X-Robots-Tag'), 'noindex, nofollow');
  assert.ok(metaRes.headers.get('X-ZVPN-Version'));
  assert.ok(metaRes.headers.get('X-Servers-Count'));
  const metaJson = await metaRes.json();
  assert.equal(metaJson.total_servers, 2);
  assert.ok(metaJson.counts_by_source && metaJson.counts_by_source.publicvpnlist === 1, 'Expected counts_by_source in /api/v1/meta');

  // 5. Backup workers.dev API failover should NOT 301-redirect
  const failoverRes = await worker.fetch(new Request('https://zvpn-backend.itsbaask.workers.dev/api/v1/meta'), env, mockCtx);
  assert.equal(failoverRes.status, 200);

  // 6. Platform filtering (?platform=chrome returns ONLY browser-native protocols) & pagination
  const chromeRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/servers?platform=chrome'), env, mockCtx);
  assert.equal(chromeRes.status, 200);
  const chromeJson = await chromeRes.json();
  assert.ok(chromeJson.servers.every(s => ['socks5', 'http', 'https', 'socks4'].includes(s.protocol)), 'Chrome platform must only include browser-native protocols');

  const pagedRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/servers?page=1&per_page=1'), env, mockCtx);
  assert.equal(pagedRes.status, 200);
  const pagedJson = await pagedRes.json();
  assert.equal(pagedJson.total_filtered, 2);
  assert.equal(pagedJson.page, 1);
  assert.equal(pagedJson.per_page, 1);
  assert.equal(pagedJson.total_pages, 2);
  assert.equal(pagedJson.servers.length, 1);

  const browserRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/servers/browser'), env, mockCtx);
  assert.equal(browserRes.status, 200);
  const browserJson = await browserRes.json();
  assert.ok(browserJson.servers.every(s => ['socks5', 'http', 'https', 'socks4'].includes(s.protocol)), 'Browser endpoint must only include browser-native protocols');

  // 6b. Dead server report validation
  const badDeadRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/servers/report-dead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ server_id: 'bad id with spaces!' })
  }), env, mockCtx);
  assert.equal(badDeadRes.status, 400);

  // 7. /upload auth & JSON validation
  const badAuthRes = await worker.fetch(new Request('https://z-vpn.site/upload', { method: 'POST', body: '{}' }), env, mockCtx);
  assert.equal(badAuthRes.status, 401);

  const badBodyRes = await worker.fetch(new Request('https://z-vpn.site/upload', {
    method: 'POST',
    headers: { 'X-API-Secret': 'test-secret-123', 'X-File-Name': 'servers.json' },
    body: JSON.stringify({ servers: [] })
  }), env, mockCtx);
  assert.equal(badBodyRes.status, 400);

  // 8. /api/v1/license/activate validation + /api/v1/partner/servers isolation
  const licRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/license/activate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  }), env, mockCtx);
  assert.equal(licRes.status, 400);
  assert.equal(licRes.headers.get('Cache-Control'), 'private, no-store, max-age=0');

  const partnerRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/partner/servers'), env, mockCtx);
  assert.equal(partnerRes.status, 401);
  assert.equal(partnerRes.headers.get('Cache-Control'), 'private, no-store, max-age=0');

  // 9. Stripe webhook rejects missing/invalid Stripe-Signature when STRIPE_WEBHOOK_SECRET is configured
  const stripeEnv = { ...env, STRIPE_WEBHOOK_SECRET: 'whsec_test_secret_123' };
  const stripeBadRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/checkout/webhook/stripe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Stripe-Signature': 't=100,v1=deadbeef' },
    body: JSON.stringify({ type: 'checkout.session.completed' })
  }), stripeEnv, mockCtx);
  assert.equal(stripeBadRes.status, 401);

  // 10. Sha7nawy webhook rejects missing/invalid signature
  const shaMissingRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/checkout/webhook/sha7nawy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event: 'transaction.completed', data: { order_id: 'ord_1', status: 'paid' } })
  }), { ...env, SHA7NAWY_SECRET_KEY: 'test_dummy_secret' }, mockCtx);
  assert.equal(shaMissingRes.status, 401);

  const shaBadRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/checkout/webhook/sha7nawy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-sha7nawy-signature-256': 'deadbeef' },
    body: JSON.stringify({ event: 'transaction.completed', data: { order_id: 'ord_1', status: 'paid' } })
  }), { ...env, SHA7NAWY_SECRET_KEY: 'test_dummy_secret' }, mockCtx);
  assert.equal(shaBadRes.status, 401);

  // 11. /api/v1/servers returns ETag and supports 304 Not Modified
  const fullSrvRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/servers'), env, mockCtx);
  assert.equal(fullSrvRes.status, 200);
  const etag = fullSrvRes.headers.get('ETag');
  assert.ok(etag && etag.startsWith('W/"zvpn-srv-'), 'Expected ETag header on /api/v1/servers');
  const notModRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/servers', {
    headers: { 'If-None-Match': etag }
  }), env, mockCtx);
  assert.equal(notModRes.status, 304);

  // 12. Referral code validation (code length < 6 chars)
  const shortRefRes = await worker.fetch(new Request('https://z-vpn.site/api/v1/user/referral', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code: 'ABC' })
  }), env, mockCtx);
  assert.equal(shortRefRes.status, 400);

  console.log('ALL_WORKER_TESTS_PASSED');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
