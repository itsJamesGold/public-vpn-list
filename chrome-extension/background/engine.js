// ZVPN Browser Extension — Proxy Engine Bridge (powered by Noctis sing-box/xray/mihomo native host)
// Supports: VLESS, Trojan, Shadowsocks, WireGuard

export const NATIVE_HOST_NAME = 'com.zvpn.host';
export const DIRECT_BROWSER_PROTOCOLS = ['socks5', 'http', 'https', 'socks4'];
export const NATIVE_ENGINE_PROTOCOLS = ['vless', 'trojan', 'shadowsocks', 'wireguard', 'vmess', 'hysteria2', 'hy2'];
export const SUPPORTED_PROTOCOLS = [...DIRECT_BROWSER_PROTOCOLS, ...NATIVE_ENGINE_PROTOCOLS];

export function normalizeProtocol(proto) {
  const p = String(proto || '').toLowerCase().trim();
  if (p === 'ss') return 'shadowsocks';
  if (p === 'wg') return 'wireguard';
  if (p === 'hy2') return 'hysteria2';
  return p;
}

export function requiresNativeHelper(server) {
  return NATIVE_ENGINE_PROTOCOLS.includes(normalizeProtocol(server?.protocol));
}

export function isSupportedServer(server) {
  if (!server) return false;
  const p = normalizeProtocol(server.protocol);
  if (!SUPPORTED_PROTOCOLS.includes(p)) return false;
  if (DIRECT_BROWSER_PROTOCOLS.includes(p)) {
    return Boolean((server.host || server.ip) && parseInt(server.port, 10) > 0);
  }
  const uri = server.raw_uri || server.config_uri || '';
  return uri.includes('://') || (server.host && server.port);
}

// ─── Native Messaging Client ─────────────────────────────────────────────────
let port = null;
let reqSeq = 0;
const pending = new Map();

function ensurePort() {
  if (port) return port;
  port = chrome.runtime.connectNative(NATIVE_HOST_NAME);
  port.onMessage.addListener((msg) => {
    if (msg && msg.id && pending.has(msg.id)) {
      const { resolve, timer } = pending.get(msg.id);
      clearTimeout(timer);
      pending.delete(msg.id);
      resolve(msg);
    }
  });
  port.onDisconnect.addListener(() => {
    const err = chrome.runtime.lastError?.message || 'Native host disconnected';
    for (const [, { reject, timer }] of pending.entries()) {
      clearTimeout(timer);
      reject(new Error(err));
    }
    pending.clear();
    port = null;
  });
  return port;
}

export function sendHostCommand(type, payload = {}, timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    let p;
    try {
      p = ensurePort();
    } catch (e) {
      reject(new Error('HELPER_MISSING: ' + (e.message || e)));
      return;
    }
    const id = `zvpn_${++reqSeq}_${Date.now()}`;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Native host timeout for ${type}`));
    }, timeoutMs);
    pending.set(id, { resolve, reject, timer });
    try {
      p.postMessage({ id, type, ...payload });
    } catch (e) {
      clearTimeout(timer);
      pending.delete(id);
      port = null;
      reject(new Error('HELPER_MISSING: ' + (e.message || e)));
    }
  });
}

export async function checkEngineStatus() {
  try {
    const ack = await sendHostCommand('hello', {}, 1500);
    if (ack && ack.ok) {
      return {
        installed: true,
        version: ack.data?.version || '1.4.1',
        platform: ack.data?.platform || 'unknown',
        cores: ack.data?.cores || {}
      };
    }
    return { installed: false, error: ack?.error || 'Invalid hello response' };
  } catch (e) {
    return { installed: false, error: e.message || 'HELPER_MISSING' };
  }
}

export async function startCoreForServer(server) {
  const config = buildSingBoxConfig(server);
  if (!config) {
    throw new Error(`Unsupported or incomplete server config for ${server?.protocol || 'unknown'}`);
  }
  const ack = await sendHostCommand('start', { core: 'sing-box', config }, 15000);
  if (!ack || !ack.ok || !ack.data?.socksPort) {
    throw new Error(ack?.error || 'Engine failed to bind local SOCKS5 port');
  }
  return ack.data.socksPort;
}

export async function stopCore() {
  try {
    await sendHostCommand('stop', {}, 4000);
  } catch {
    // Ignore if helper is already stopped or not installed
  }
}

// ─── URI -> sing-box Config Builder ──────────────────────────────────────────
function safeDecode(str) {
  try { return decodeURIComponent(str); } catch { return str; }
}

function parseVlessOrTrojan(uri, proto) {
  const u = new URL(uri);
  const params = u.searchParams;
  const server = u.hostname.replace(/^\[|\]$/g, '');
  const port = parseInt(u.port, 10) || 443;
  const cred = safeDecode(u.username);
  const security = (params.get('security') || (proto === 'trojan' ? 'tls' : 'none')).toLowerCase();
  const network = (params.get('type') || 'tcp').toLowerCase();
  const sni = params.get('sni') || params.get('peer') || server;
  const fp = params.get('fp') || 'chrome';
  const alpnRaw = params.get('alpn');
  const allowInsecure = params.get('allowInsecure') === '1' || params.get('insecure') === '1';

  const outbound = {
    type: proto,
    tag: 'proxy',
    server,
    server_port: port
  };

  if (proto === 'vless') {
    outbound.uuid = cred;
    const flow = params.get('flow');
    if (flow) outbound.flow = flow;
  } else {
    outbound.password = cred;
  }

  if (security === 'tls' || security === 'reality') {
    const tls = {
      enabled: true,
      server_name: sni,
      insecure: allowInsecure
    };
    if (alpnRaw) tls.alpn = alpnRaw.split(',').map(s => s.trim()).filter(Boolean);
    if (fp) tls.utls = { enabled: true, fingerprint: fp };
    if (security === 'reality') {
      tls.reality = {
        enabled: true,
        public_key: params.get('pbk') || '',
        short_id: params.get('sid') || ''
      };
    }
    outbound.tls = tls;
  }

  if (network === 'ws') {
    const headers = {};
    const hostHdr = params.get('host');
    if (hostHdr) headers.Host = hostHdr;
    outbound.transport = {
      type: 'ws',
      path: params.get('path') || '/',
      ...(Object.keys(headers).length ? { headers } : {})
    };
  } else if (network === 'grpc') {
    outbound.transport = {
      type: 'grpc',
      service_name: params.get('serviceName') || params.get('path') || ''
    };
  } else if (network === 'httpupgrade') {
    outbound.transport = {
      type: 'httpupgrade',
      host: params.get('host') || server,
      path: params.get('path') || '/'
    };
  }

  return outbound;
}

function parseShadowsocks(uri) {
  // Supports SIP002: ss://base64(method:pass)@host:port#name and legacy ss://base64(method:pass@host:port)#name
  let body = uri.slice('ss://'.length).split('#')[0];
  let pluginStr = '';
  const qIdx = body.indexOf('?');
  if (qIdx !== -1) {
    const q = new URLSearchParams(body.slice(qIdx + 1));
    pluginStr = q.get('plugin') || '';
    body = body.slice(0, qIdx);
  }

  let method = '';
  let password = '';
  let server = '';
  let port = 0;

  if (body.includes('@')) {
    const atIdx = body.lastIndexOf('@');
    const userInfo = body.slice(0, atIdx);
    const hostPort = body.slice(atIdx + 1).replace(/\/+$/, '');
    const b64 = userInfo.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64.padEnd(Math.ceil(b64.length / 4) * 4, '=');
    const decoded = userInfo.includes(':') ? userInfo : atob(padded);
    const colon = decoded.indexOf(':');
    method = decoded.slice(0, colon);
    password = decoded.slice(colon + 1);
    const lastColon = hostPort.lastIndexOf(':');
    server = hostPort.slice(0, lastColon).replace(/^\[|\]$/g, '');
    port = parseInt(hostPort.slice(lastColon + 1), 10);
  } else {
    const b64 = body.replace(/\/+$/, '').replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64.padEnd(Math.ceil(b64.length / 4) * 4, '=');
    const decoded = atob(padded);
    const at = decoded.lastIndexOf('@');
    const userInfo = decoded.slice(0, at);
    const hostPort = decoded.slice(at + 1).replace(/\/+$/, '');
    const colon = userInfo.indexOf(':');
    method = userInfo.slice(0, colon);
    password = userInfo.slice(colon + 1);
    const lastColon = hostPort.lastIndexOf(':');
    server = hostPort.slice(0, lastColon).replace(/^\[|\]$/g, '');
    port = parseInt(hostPort.slice(lastColon + 1), 10);
  }

  if (!server || !port || !method) return null;
  const outbound = {
    type: 'shadowsocks',
    tag: 'proxy',
    server,
    server_port: port,
    method: safeDecode(method),
    password: safeDecode(password)
  };
  if (pluginStr) {
    const parts = pluginStr.split(';');
    outbound.plugin = parts[0];
    if (parts.length > 1) outbound.plugin_opts = parts.slice(1).join(';');
  }
  return outbound;
}

function parseWireGuard(uri) {
  const u = new URL(uri);
  const params = u.searchParams;
  const server = u.hostname.replace(/^\[|\]$/g, '');
  const port = parseInt(u.port, 10) || 51820;
  const privateKey = safeDecode(u.username || params.get('privatekey') || '');
  const peerPublicKey = params.get('publickey') || params.get('pbk') || '';
  const addrRaw = params.get('address') || '10.0.0.2/32';
  const localAddress = addrRaw.split(',').map(s => s.trim()).filter(Boolean);
  const mtu = parseInt(params.get('mtu') || '1420', 10);

  const outbound = {
    type: 'wireguard',
    tag: 'proxy',
    server,
    server_port: port,
    local_address: localAddress,
    private_key: privateKey,
    peer_public_key: peerPublicKey,
    mtu
  };

  const reserved = params.get('reserved');
  if (reserved) {
    const nums = reserved.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !Number.isNaN(n));
    if (nums.length === 3) outbound.reserved = nums;
  }
  return outbound;
}

function parseVmess(uri) {
  let jsonStr = '';
  const raw = uri.slice('vmess://'.length);
  try {
    jsonStr = atob(raw.replace(/-/g, '+').replace(/_/g, '/'));
  } catch {
    jsonStr = raw;
  }
  const obj = JSON.parse(jsonStr);
  const server = String(obj.add || '').replace(/^\[|\]$/g, '');
  const port = parseInt(obj.port, 10) || 443;
  const uuid = String(obj.id || '');
  const security = String(obj.tls || 'none').toLowerCase();
  const network = String(obj.net || 'tcp').toLowerCase();

  const outbound = {
    type: 'vmess',
    tag: 'proxy',
    server,
    server_port: port,
    uuid,
    security: obj.scy || 'auto'
  };

  if (security === 'tls') {
    outbound.tls = {
      enabled: true,
      server_name: obj.sni || obj.host || server,
      insecure: Boolean(obj.verify_cert === false)
    };
  }

  if (network === 'ws') {
    outbound.transport = {
      type: 'ws',
      path: obj.path || '/',
      ...(obj.host ? { headers: { Host: obj.host } } : {})
    };
  } else if (network === 'grpc') {
    outbound.transport = {
      type: 'grpc',
      service_name: obj.path || ''
    };
  }
  return outbound;
}

function parseHysteria2(uri) {
  const u = new URL(uri);
  const params = u.searchParams;
  const server = u.hostname.replace(/^\[|\]$/g, '');
  const port = parseInt(u.port, 10) || 443;
  const auth = safeDecode(u.username || u.password || '');
  const sni = params.get('sni') || server;
  const allowInsecure = params.get('insecure') === '1';

  return {
    type: 'hysteria2',
    tag: 'proxy',
    server,
    server_port: port,
    password: auth,
    tls: {
      enabled: true,
      server_name: sni,
      insecure: allowInsecure
    }
  };
}

export function buildSingBoxConfig(server) {
  const proto = normalizeProtocol(server?.protocol);
  const uri = String(server?.raw_uri || server?.config_uri || '').trim();
  if (!uri || !SUPPORTED_PROTOCOLS.includes(proto)) return null;

  let outbound = null;
  try {
    if (proto === 'vless' || proto === 'trojan') {
      outbound = parseVlessOrTrojan(uri, proto);
    } else if (proto === 'shadowsocks') {
      outbound = parseShadowsocks(uri);
    } else if (proto === 'wireguard') {
      outbound = parseWireGuard(uri);
    } else if (proto === 'vmess') {
      outbound = parseVmess(uri);
    } else if (proto === 'hysteria2') {
      outbound = parseHysteria2(uri);
    }
  } catch (e) {
    console.warn('[ZVPN Engine] Failed parsing server URI:', e);
    return null;
  }

  if (!outbound) return null;
  const host = String(outbound.server || '').trim();
  const port = Number(outbound.server_port);
  if (!host || /[\s"'<>\\]/.test(host) || !Number.isInteger(port) || port < 1 || port > 65535) {
    console.warn('[ZVPN Engine] Rejected invalid sing-box outbound host/port:', host, port);
    return null;
  }

  return {
    log: { level: 'warn' },
    dns: {
      servers: [
        { tag: 'dns-remote', address: '1.1.1.1', detour: 'proxy' },
        { tag: 'dns-local', address: 'local', detour: 'direct' }
      ],
      strategy: 'ipv4_only'
    },
    inbounds: [
      {
        type: 'socks',
        tag: 'socks-in',
        listen: '127.0.0.1',
        listen_port: 10808
      }
    ],
    outbounds: [
      outbound,
      { type: 'direct', tag: 'direct' },
      { type: 'block', tag: 'block' }
    ],
    route: {
      final: 'proxy'
    }
  };
}
