// ZVPN Browser Extension — Standalone Browser-Native Proxy Engine
// Supports: SOCKS5, HTTP, HTTPS, SOCKS4 directly via Browser Proxy API (zero external programs required)

export const DIRECT_BROWSER_PROTOCOLS = ['socks5', 'http', 'https', 'socks4'];
export const SUPPORTED_PROTOCOLS = [...DIRECT_BROWSER_PROTOCOLS];

export function normalizeProtocol(proto) {
  return String(proto || '').toLowerCase().trim();
}

export function requiresNativeHelper() {
  return false;
}

export function isSupportedServer(server) {
  if (!server) return false;
  const p = normalizeProtocol(server.protocol);
  if (!SUPPORTED_PROTOCOLS.includes(p)) return false;
  return Boolean((server.host || server.ip) && parseInt(server.port, 10) > 0);
}

export async function checkEngineStatus() {
  return {
    installed: true,
    standalone: true,
    mode: 'browser-native',
    version: '1.0.4'
  };
}

export async function startCoreForServer() {
  throw new Error('Standalone browser mode does not use an external native helper.');
}

export async function stopCore() {
  return true;
}
