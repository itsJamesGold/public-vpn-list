// تقديم ملفات R2 الجاهزة (browser/desktop/android/meta/servers) بلا JSON.parse ولا إعادة فلترة:
//   - مفتاح الكاش يحوي النسخة (version) والملف → نسخة جديدة = كاش جديد تلقائياً بلا purge
//   - 304 عبر R2 onlyIf (بدون قراءة الجسم)
//   - الجسم يُمرَّر كـ stream (CPU ≈ 0)
const CC = 'public, max-age=120, s-maxage=300, stale-while-revalidate=600';

export async function getDataVersion(env) {
  try {
    const m = await env.CORRECTIONS_KV.get('srv_meta', { type: 'json', cacheTtl: 60 });
    if (m && m.version) return String(m.version).replace(/[^a-zA-Z0-9_-]/g, '');
  } catch (_) { /* KV غير متاح → v0 */ }
  return 'v0';
}

export async function serveDataset(request, env, ctx, key, baseHeaders = {}) {
  const version = await getDataVersion(env);
  const cache = caches.default;
  const ck = new URL(request.url);
  ck.search = '';
  ck.pathname = '/__dataset/' + key;       // لا يتأثر بمسار/استعلام الطلب (platform, light, ...)
  ck.searchParams.set('v', version);
  const cacheKey = new Request(ck.toString(), { method: 'GET' });

  const inm = request.headers.get('if-none-match');
  const hit = await cache.match(cacheKey);
  if (hit) {
    const etag = hit.headers.get('ETag');
    if (inm && etag && inm === etag) {
      return new Response(null, { status: 304, headers: { ...baseHeaders, ETag: etag, 'Cache-Control': CC } });
    }
    const r = new Response(hit.body, hit);
    r.headers.set('X-Edge-Cache', 'HIT');
    return r;
  }

  const obj = await env.SERVERS_BUCKET.get(key, { onlyIf: request.headers });
  if (!obj) {
    return new Response(JSON.stringify({ error: `${key} not found` }),
      { status: 404, headers: { ...baseHeaders, 'Content-Type': 'application/json' } });
  }
  if (!obj.body) {  // الشرط (If-None-Match) تحقق → العميل محدَّث
    return new Response(null, { status: 304, headers: { ...baseHeaders, ETag: obj.httpEtag, 'Cache-Control': CC } });
  }
  const headers = new Headers(baseHeaders);
  if (obj.writeHttpMetadata) obj.writeHttpMetadata(headers);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('ETag', obj.httpEtag);
  headers.set('Cache-Control', CC);
  headers.set('X-ZVPN-Version', version);
  headers.set('X-Edge-Cache', 'MISS');
  headers.set('Vary', 'Accept-Encoding');
  const res = new Response(obj.body, { headers });
  ctx.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}
