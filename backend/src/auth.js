// بديل getEffectiveAccount: الحساب = جلسة KV صالحة فقط، وإلا فهو جهاز ضيف.
// الأصل كان يقبل: Bearer user_xxx / X-User-Email / ?email= / body.account_id / X-Device-ID=user_xxx
// أي أن من يعرف بريد الضحية (أو معرّفه) يقرأ نقاطه ويصرفها ويفتح باسمه.
export function bearer(request) {
  return (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
}

// بديل Math.random() (قابل للتخمين) + صلاحية 30 يوماً
export function newSessionToken() {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return 's_' + Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
}
export const SESSION_TTL_SECONDS = 30 * 86400; // مرّره كـ ttl إلى setStorage(env, key, val, ttl)

export async function resolveAccount(request, env, getStorage, masterDeviceId) {
  const token = bearer(request);
  // Only tokens minted after signature checks (s_...). Older sessions may come from forged logins.
  if (token.startsWith('s_')) {
    const acct = await getStorage(env, `session_user_${token}`, null);
    if (acct && acct !== 'dev_guest') return acct;
  }
  return masterDeviceId || 'dev_guest';
}

export const isUserAccount = a => typeof a === 'string' && a.startsWith('user_');

export async function hasPremium(env, getStorage, account) {
  // Tiers are only ever written by the server after a payment or license activation.
  if (!account || account === 'dev_guest') return false;
  const t = await getStorage(env, `user_tier_${account}`, null);
  return !!(t && t.valid_until > Date.now() && (t.tier === 'premium' || t.tier === 'premium_plus'));
}
