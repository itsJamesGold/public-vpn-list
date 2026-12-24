// Read-only KV audit script: inspects email_user_*, user_pts_*, user_tier_* anomalies without modifying KV.
// Usage: CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... KV_NAMESPACE_ID=... node backend/tools/audit_kv_readonly.mjs

const acc = process.env.CLOUDFLARE_ACCOUNT_ID;
const tok = process.env.CLOUDFLARE_API_TOKEN;
const ns = process.env.KV_NAMESPACE_ID || '2fa068f640bb4c369bde5d9923ab8def';

if (!acc || !tok) {
  console.error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (read-only).');
  process.exit(1);
}

const base = `https://api.cloudflare.com/client/v4/accounts/${acc}/storage/kv/namespaces/${ns}`;
const hdrs = { Authorization: `Bearer ${tok}` };

async function listKeys(prefix) {
  const out = [];
  let cursor = '';
  do {
    const u = `${base}/keys?prefix=${encodeURIComponent(prefix)}&limit=1000${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
    const r = await fetch(u, { headers: hdrs });
    const j = await r.json();
    if (!j.success) throw new Error(JSON.stringify(j.errors));
    out.push(...(j.result || []).map(x => x.name));
    cursor = j.result_info?.cursor || '';
  } while (cursor);
  return out;
}

async function getVal(key) {
  const r = await fetch(`${base}/values/${encodeURIComponent(key)}`, { headers: hdrs });
  if (!r.ok) return null;
  const txt = await r.text();
  try { return JSON.parse(txt); } catch { return txt; }
}

const emailKeys = await listKeys('email_user_');
const ptsKeys = await listKeys('user_pts_');
const tierKeys = await listKeys('user_tier_');
console.log({ email_user_count: emailKeys.length, user_pts_count: ptsKeys.length, user_tier_count: tierKeys.length });

const highPts = [];
for (const k of ptsKeys) {
  const v = Number(await getVal(k)) || 0;
  if (v > 20000) highPts.push({ key: k, points: v });
}
const nonFreeTiers = [];
for (const k of tierKeys) {
  const v = await getVal(k);
  if (v && v.tier && v.tier !== 'free') nonFreeTiers.push({ key: k, tier: v.tier, license_key: v.license_key || null });
}
console.log('Suspicious high balances (>20k):', highPts);
console.log('Active non-free tiers (cross-check against payment records):', nonFreeTiers);
