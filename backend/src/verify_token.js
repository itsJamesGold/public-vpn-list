// Verifies Firebase / Google ID tokens (RS256) against Google's published keys.
const FIREBASE_PROJECT = 'zvpn-56064';
const GOOGLE_PROJECT_NUMBER = '618576060813';
const FIREBASE_JWKS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const GOOGLE_JWKS = 'https://www.googleapis.com/oauth2/v3/certs';

const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const json = s => JSON.parse(new TextDecoder().decode(bytes(s)));

export async function verifyIdToken(token, env) {
  const [h, p, sig] = String(token || '').split('.');
  if (!sig) throw new Error('not a JWT');
  const head = json(h), claims = json(p), now = Date.now() / 1000;
  if (head.alg !== 'RS256') throw new Error('bad algorithm');
  let jwks;
  if (claims.iss === `https://securetoken.google.com/${FIREBASE_PROJECT}` && claims.aud === FIREBASE_PROJECT) {
    jwks = FIREBASE_JWKS;
  } else if (claims.iss === 'https://accounts.google.com' || claims.iss === 'accounts.google.com') {
    const exact = env.GOOGLE_WEB_CLIENT_ID;
    const ok = exact ? claims.aud === exact
      : String(claims.aud).startsWith(`${GOOGLE_PROJECT_NUMBER}-`) && String(claims.aud).endsWith('.apps.googleusercontent.com');
    if (!ok) throw new Error('bad audience');
    jwks = GOOGLE_JWKS;
  } else {
    throw new Error('bad issuer or audience');
  }
  if (!claims.sub || !(claims.exp > now) || claims.iat > now + 300) throw new Error('expired or incomplete');
  const res = await fetch(jwks, { cf: { cacheTtl: 3600, cacheEverything: true } });
  const jwk = (await res.json()).keys.find(k => k.kid === head.kid);
  if (!jwk) throw new Error('unknown signing key');
  const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('jwk', jwk, alg, false, ['verify']);
  const signed = new TextEncoder().encode(`${h}.${p}`);
  if (!await crypto.subtle.verify(alg, key, bytes(sig), signed)) throw new Error('bad signature');
  return claims;
}
