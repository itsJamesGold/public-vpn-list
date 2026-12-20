// مصدر واحد لتوزيع المنصات (يجب أن يطابق BROWSER/DESKTOP/ANDROID في sync_patches.py)
export const BROWSER = ['socks5', 'http', 'https', 'socks4'];
export const DESKTOP = ['vless', 'vmess', 'trojan', 'shadowsocks', 'ss', 'wireguard', 'wg', 'hysteria2', 'hy2',
  'tuic', 'ssh', 'dnstunnel', 'socks5', 'http'];
// الأصل كان ينقص أندرويد بروتوكول `http` رغم أنه ضمن بروتوكولات سطح المكتب
export const ANDROID = [...DESKTOP, 'openvpn', 'ikev2', 'l2tp', 'sstp', 'openconnect', 'psiphon', 'tor'];

export const PROTOCOLS_BY_PLATFORM = {
  browser: new Set(BROWSER),
  desktop: new Set(DESKTOP),
  android: new Set(ANDROID),
};

const ALIASES = {
  browser: 'browser', chrome: 'browser', 'chrome-extension': 'browser', firefox: 'browser', 'firefox-extension': 'browser',
  desktop: 'desktop', windows: 'desktop', macos: 'desktop', linux: 'desktop',
  android: 'android',
};

export const DATASET_KEY = {
  browser: 'servers_browser.json',
  desktop: 'servers_desktop.json',
  android: 'servers_android.json',
};

export function normalizePlatform(raw) {
  return ALIASES[String(raw || '').toLowerCase().trim()] || null;
}

// ?platform= أو ترويسة X-Platform (الاثنان يجب أن يدخلا في مفتاح الكاش — انظر dataset.js)
export function platformOf(request, url) {
  return normalizePlatform(url.searchParams.get('platform') || request.headers.get('X-Platform'));
}

export function filterByPlatform(servers, platform) {
  const allowed = PROTOCOLS_BY_PLATFORM[platform];
  return allowed ? servers.filter(s => allowed.has(String(s.protocol || '').toLowerCase())) : servers;
}
