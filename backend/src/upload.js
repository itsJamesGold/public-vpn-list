// بديل /upload: بث مباشر إلى R2 (بلا request.text() ولا JSON.parse مرتين) + حارس ضد الاستبدال الجزئي.
const ALLOWED = new Set(['servers.json', 'servers_structured.json', 'servers_browser.json',
  'servers_desktop.json', 'servers_android.json', 'meta.json']);
const MAX_BYTES = 80 * 1024 * 1024;

export async function handleUpload(request, env, ctx, corsHeaders, { timingSafeEqualStr, jsonResponse }) {
  // Bearer فقط — بلا X-API-Secret/X-Admin-Secret ولا ?secret= (تتسرّب في السجلات)
  const token = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  const expected = env.API_SECRET || env.BACKEND_SECRET_KEY;
  if (!expected || !token || !timingSafeEqualStr(token, expected)) {
    return jsonResponse({ error: 'Unauthorized.' }, 401, corsHeaders);
  }
  const fileName = request.headers.get('X-File-Name') || '';
  if (!ALLOWED.has(fileName)) return jsonResponse({ error: 'Forbidden file target.' }, 403, corsHeaders);

  const len = parseInt(request.headers.get('Content-Length') || '0', 10);
  if (!len || len < 10) return jsonResponse({ error: 'Content-Length required.' }, 411, corsHeaders);
  if (len > MAX_BYTES) return jsonResponse({ error: 'Payload too large.' }, 413, corsHeaders);

  let meta = null;
  if (fileName === 'servers.json') {
    const total = parseInt(request.headers.get('X-Total-Servers') || '0', 10);
    const version = (request.headers.get('X-Version') || '').trim();
    if (!(total > 0) || !version) return jsonResponse({ error: 'X-Total-Servers and X-Version required.' }, 400, corsHeaders);
    const prev = await env.CORRECTIONS_KV.get('srv_meta', { type: 'json' }).catch(() => null);
    if (prev && prev.total_servers > 50 && total < prev.total_servers * 0.5 && request.headers.get('X-Force-Replace') !== '1') {
      return jsonResponse({ error: 'Refusing partial replace', previous: prev.total_servers, incoming: total }, 409, corsHeaders);
    }
    meta = { version, total_servers: total, updated_at: new Date().toISOString() };
  }

  await env.SERVERS_BUCKET.put(fileName, request.body, {
    httpMetadata: { contentType: 'application/json', cacheControl: 'public, max-age=120, s-maxage=300' },
  });

  // servers.json يُرفع أخيراً → تغيير srv_meta هو "المفتاح" الذي يبدّل النسخة للجميع (بلا TTL: الأصل كان 24h فيختفي)
  if (meta) await env.CORRECTIONS_KV.put('srv_meta', JSON.stringify(meta));
  return jsonResponse({ success: true, file: fileName, ...(meta || {}) }, 200, corsHeaders);
}
