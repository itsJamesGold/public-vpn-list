// Cloudflare-native 5-stage 24h Cron Sync (0 external CI needed, zero-parse R2 stream merge)

const UA_LIST = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64; rv:127.0) Gecko/20100101 Firefox/127.0',
];

const DESKTOP_PROTOS = new Set([
  'vless', 'vmess', 'trojan', 'shadowsocks', 'ss', 'wireguard', 'wg',
  'hysteria2', 'hy2', 'tuic', 'ssh', 'dnstunnel', 'socks5', 'http',
]);

function pickUA() {
  return UA_LIST[Math.floor(Math.random() * UA_LIST.length)];
}

function flagFromCC(cc) {
  const c = String(cc || '').toUpperCase().trim();
  if (!/^[A-Z]{2}$/.test(c) || c === 'XX') return '🌐';
  return String.fromCodePoint(...[...c].map(ch => 0x1F1E6 + ch.charCodeAt(0) - 65));
}

function buildEntry({ id, source, sourceId, proto, host, port, cc, country, rawUri, configData, speedMbps, latencyMs }) {
  const p = String(proto || '').toLowerCase().trim();
  const cCode = /^[A-Za-z]{2}$/.test(String(cc || '').trim()) ? String(cc).trim().toUpperCase() : 'XX';
  const cName = String(country || '').trim() || (cCode === 'XX' ? 'Unknown' : cCode);
  const spd = Number.isFinite(Number(speedMbps)) ? Math.round(Number(speedMbps) * 100) / 100 : 25.0;
  const lat = Number.isFinite(Number(latencyMs)) ? Math.round(Number(latencyMs)) : 120;
  const isVg = String(source || '').toLowerCase().trim() === 'vpngate';
  const isPremiumPlus = !isVg && (p === 'hysteria2' || p === 'tuic' || (spd > 100 && lat < 80));
  const isPremium = !isVg && !isPremiumPlus && (p === 'vless' || p === 'trojan' || p === 'wireguard' || spd > 30);
  const tier = isVg ? 'free' : (isPremiumPlus ? 'premium_plus' : (isPremium ? 'premium' : 'free'));
  const flag = flagFromCC(cCode);
  const prefix = tier === 'premium_plus' ? '⚡ ' : (tier === 'premium' ? '🔷 ' : '');
  const displayName = `${prefix}${flag} ${cName}`;

  const obj = {
    id,
    source_name: source,
    source_id: String(sourceId || id),
    name: displayName,
    display_name: displayName,
    country: cName,
    country_code: cCode,
    country_name: cName,
    continent: 'Global',
    flag,
    protocol: p,
    engine: p.toUpperCase(),
    host,
    port: Number(port),
    raw_uri: rawUri || null,
    speed_mbps: spd,
    latency_ms: lat,
    quality_score: Math.min(100, Math.max(20, Math.round(50 - lat / 6 + Math.min(30, spd / 3)))),
    tier,
    points_cost_per_min: tier === 'premium_plus' ? 10 : (tier === 'premium' ? 4 : 1),
    status: 'online',
  };
  if (configData) obj.config_data = configData;
  return obj;
}

async function harvestPvlApiProtocols(env, protocols, state) {
  const apiKey = String(env.PUBLICVPNLIST_ACCESS_KEY || '').trim();
  if (!apiKey) return null;
  const hdrs = {
    'Authorization': `Bearer ${apiKey}`,
    'Accept': 'application/json',
    'User-Agent': pickUA(),
  };
  const items = [];
  const seen = new Set();
  for (const proto of protocols) {
    let page = 1;
    let totalPages = 1;
    while (page <= totalPages && page <= 30) {
      try {
        const r = await fetch(`https://publicvpnlist.com/api/v1/servers?protocol=${proto}&per_page=100&page=${page}`, { headers: hdrs });
        if (r.status === 401 || r.status === 403) {
          state.errors.push(`pvl api ${proto} HTTP ${r.status}`);
          return null;
        }
        if (!r.ok) { state.errors.push(`pvl api ${proto} p${page} HTTP ${r.status}`); break; }
        const payload = await r.json();
        const arr = Array.isArray(payload?.data) ? payload.data : [];
        const meta = payload?.meta || payload?.pagination || {};
        totalPages = parseInt(meta.pages || meta.total_pages || meta.last_page || 1, 10) || 1;
        for (const it of arr) {
          const host = String(it.hostname || it.ip || it.exit_ip || '').trim();
          const port = parseInt(it.port, 10) || 0;
          if (!host || port <= 0) continue;
          if (proto === 'openvpn' && !it.config_download_url && !it.config_data) continue;
          if (proto !== 'openvpn' && !it.v2rayng_url && !it.connection_info_url && !it.config_download_url) continue;
          const k = `${proto}:${it.id || host}:${port}`;
          if (seen.has(k)) continue;
          seen.add(k);
          const cc = String(it.country_code || 'XX').toUpperCase();
          const cname = String(it.country_name || 'Unknown');
          const entry = buildEntry({
            id: `pvl_${proto}_${it.id || `${host}_${port}`}`,
            source: 'publicvpnlist',
            sourceId: String(it.id || `${host}_${port}`),
            proto,
            host,
            port,
            cc,
            country: cname,
            rawUri: it.v2rayng_url || null,
            speedMbps: it.speed_mbps || it.checker_measured_throughput_mbps || 45,
            latencyMs: it.latency_ms || it.checker_measured_tunnel_rtt_ms || 95,
          });
          if (it.config_download_url) entry.config_download_url = it.config_download_url;
          if (it.connection_info_url) entry.connection_info_url = it.connection_info_url;
          items.push(entry);
          state.protocols[proto] = (state.protocols[proto] || 0) + 1;
          if (cc !== 'XX') state.countries[cc] = 1;
        }
        if (arr.length < 100) break;
        page++;
      } catch (e) {
        state.errors.push(`pvl api ${proto} p${page}: ${e.message}`);
        break;
      }
    }
  }
  return items;
}

async function putFragment(env, key, items) {
  if (!items || items.length === 0) {
    await env.SERVERS_BUCKET.put(key, '', { httpMetadata: { contentType: 'text/plain' } });
    return 0;
  }
  const body = items.map(it => JSON.stringify(it)).join(',');
  await env.SERVERS_BUCKET.put(key, body, { httpMetadata: { contentType: 'text/plain; charset=utf-8' } });
  return items.length;
}

async function loadState(env) {
  try {
    const s = await env.CORRECTIONS_KV.get('cron_sync_state', { type: 'json' });
    if (s && typeof s === 'object') return s;
  } catch (_) {}
  return {
    started_at: new Date().toISOString(),
    sources: {},
    protocols: {},
    countries: {},
    counts: {},
    errors: [],
  };
}

async function saveState(env, state) {
  await env.CORRECTIONS_KV.put('cron_sync_state', JSON.stringify(state), { expirationTtl: 86400 });
}

// Stage 1: VPNGate + PublicVPNList
async function runStage1(env) {
  const state = {
    started_at: new Date().toISOString(),
    sources: { vpngate: 0, publicvpnlist: 0, proxyfreeonly: 0 },
    protocols: {},
    countries: {},
    counts: {},
    errors: [],
  };

  const vgItems = [];
  try {
    const r = await fetch('https://www.vpngate.net/api/iphone/', { headers: { 'User-Agent': pickUA() } });
    if (r.ok) {
      const txt = await r.text();
      const lines = txt.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const ln = lines[i];
        if (!ln || ln[0] === '*' || ln[0] === '#') continue;
        const parts = ln.split(',');
        if (parts.length < 15) continue;
        const ip = parts[1].trim();
        const ping = parseInt(parts[3], 10);
        const speedBps = parseInt(parts[4], 10);
        const country = parts[5].trim();
        const cc = parts[6].trim().toUpperCase();
        const b64 = parts[14].trim();
        if (!ip || !b64 || b64.length < 80) continue;
        let cfg = '';
        try {
          cfg = atob(b64).replace(/^[#;].*$/gm, '').replace(/\n{2,}/g, '\n').trim();
        } catch (_) { continue; }
        const rm = cfg.match(/^\s*remote\s+(\S+)\s+(\d+)/mi);
        const host = rm ? rm[1] : ip;
        const port = rm ? parseInt(rm[2], 10) : 1194;
        if (!port) continue;
        vgItems.push(buildEntry({
          id: `vpngate_${ip}_${port}`,
          source: 'vpngate',
          sourceId: `${ip}_${port}`,
          proto: 'openvpn',
          host,
          port,
          cc,
          country,
          configData: cfg,
          speedMbps: Number.isFinite(speedBps) ? speedBps / 1e6 : 25,
          latencyMs: Number.isFinite(ping) ? ping : 120,
        }));
        state.countries[cc] = 1;
      }
      state.sources.vpngate = vgItems.length;
      state.protocols.openvpn = (state.protocols.openvpn || 0) + vgItems.length;
    } else {
      state.errors.push(`vpngate HTTP ${r.status}`);
    }
  } catch (e) {
    state.errors.push(`vpngate: ${e.message}`);
  }
  state.counts.android_vg = await putFragment(env, 'chunks/android_vg.frag', vgItems);

  // PublicVPNList V2Ray/SS/Trojan/Hysteria2 via Official API v1 (with HTML fallback)
  let pvlItems = await harvestPvlApiProtocols(env, ['vless', 'trojan', 'vmess', 'shadowsocks', 'hysteria2'], state);
  if (!pvlItems) {
    pvlItems = [];
    const pvlSeen = new Set();
    const pvlPages = [
      ['vless', 'https://publicvpnlist.com/vless/'],
      ['trojan', 'https://publicvpnlist.com/trojan/'],
      ['vmess', 'https://publicvpnlist.com/vmess/'],
      ['shadowsocks', 'https://publicvpnlist.com/shadowsocks/'],
      ['hysteria2', 'https://publicvpnlist.com/hysteria2/'],
    ];
    const dlQueue = [];
    for (const [proto, pageUrl] of pvlPages) {
      try {
        const r = await fetch(pageUrl, { headers: { 'User-Agent': pickUA() } });
        if (!r.ok) { state.errors.push(`pvl ${proto} HTTP ${r.status}`); continue; }
        const html = await r.text();
        const matches = [...html.matchAll(/href=["']([^"']*download\.php\?[^"']+)["']/gi)];
        for (const m of matches.slice(0, 6)) {
          let u = m[1].replace(/&amp;/g, '&');
          if (u.startsWith('/')) u = 'https://publicvpnlist.com' + u;
          else if (!u.startsWith('http')) u = 'https://publicvpnlist.com/protocols/' + u.replace(/^protocols\//, '');
          dlQueue.push([proto, u]);
        }
      } catch (e) {
        state.errors.push(`pvl ${proto}: ${e.message}`);
      }
    }

    const fetchedUris = await Promise.all(dlQueue.slice(0, 30).map(async ([proto, u]) => {
      try {
        const r = await fetch(u, { headers: { 'User-Agent': pickUA() } });
        if (!r.ok) return null;
        const uri = (await r.text()).trim().split(/\r?\n/)[0].trim();
        if (!uri.includes('://')) return null;
        return [proto, uri];
      } catch (_) { return null; }
    }));

    for (const pair of fetchedUris) {
      if (!pair) continue;
      const [proto, uri] = pair;
      let host = '', port = 0;
      try {
        if (proto === 'vmess') {
          const raw = uri.slice(8).split('#')[0].trim();
          const pad = raw + '='.repeat((4 - (raw.length % 4)) % 4);
          const obj = JSON.parse(atob(pad.replace(/-/g, '+').replace(/_/g, '/')));
          host = String(obj.add || '').trim();
          port = parseInt(obj.port, 10) || 0;
        } else {
          const body = uri.split('://')[1].split('#')[0].split('?')[0].split('/')[0];
          const hp = body.includes('@') ? body.split('@').pop() : body;
          const idx = hp.lastIndexOf(':');
          if (idx > 0) {
            host = hp.slice(0, idx).replace(/^\[|\]$/g, '');
            port = parseInt(hp.slice(idx + 1), 10) || 0;
          }
        }
      } catch (_) {}
      if (!host || port <= 0) continue;
      const k = `${proto}:${host}:${port}`;
      if (pvlSeen.has(k)) continue;
      pvlSeen.add(k);
      pvlItems.push(buildEntry({
        id: `pvl_${proto}_${host}_${port}`,
        source: 'publicvpnlist',
        sourceId: `${host}_${port}`,
        proto,
        host,
        port,
        cc: 'XX',
        country: 'Unknown',
        rawUri: uri,
        speedMbps: 45,
        latencyMs: 95,
      }));
      state.protocols[proto] = (state.protocols[proto] || 0) + 1;
    }
  }
  state.sources.publicvpnlist = pvlItems.length;
  state.counts.desktop_pvl = await putFragment(env, 'chunks/desktop_pvl.frag', pvlItems);
  await saveState(env, state);
  return { stage: 1, vpngate: vgItems.length, publicvpnlist: pvlItems.length, errors: state.errors };
}

// Stage 2: ProxyFreeOnly VPN nodes (/api/data/vpn-list)
async function runStage2(env) {
  const state = await loadState(env);
  const items = [];
  const seen = new Set();
  for (let page = 1; page <= 6; page++) {
    try {
      const r = await fetch(`https://proxyfreeonly.com/api/data/vpn-list?page=${page}&limit=500`, {
        headers: { 'User-Agent': pickUA(), 'Accept': 'application/json' },
      });
      if (!r.ok) { state.errors.push(`pfo vpn p${page} HTTP ${r.status}`); break; }
      const data = await r.json();
      const arr = Array.isArray(data?.items) ? data.items : [];
      if (arr.length === 0) break;
      for (const it of arr) {
        const ip = String(it.ip || '').trim();
        if (!ip || seen.has(ip)) continue;
        seen.add(ip);
        const cc = String(it.country?.countryCode || 'XX').toUpperCase();
        const cname = String(it.country?.countryName || 'Unknown');
        const user = encodeURIComponent(String(it.username || 'vpn'));
        const pwd = encodeURIComponent(String(it.password || 'vpn'));
        items.push(buildEntry({
          id: `pfo_sstp_${ip}_443`,
          source: 'proxyfreeonly',
          sourceId: `sstp_${ip}_443`,
          proto: 'sstp',
          host: ip,
          port: 443,
          cc,
          country: cname,
          rawUri: `sstp://${user}:${pwd}@${ip}:443#${cc}`,
          speedMbps: Number(it.speed || 30),
          latencyMs: Number(it.ping || 110),
        }));
        state.countries[cc] = 1;
      }
      if (arr.length < 500) break;
    } catch (e) {
      state.errors.push(`pfo vpn p${page}: ${e.message}`);
      break;
    }
  }
  state.sources.proxyfreeonly = (state.sources.proxyfreeonly || 0) + items.length;
  state.protocols.sstp = (state.protocols.sstp || 0) + items.length;
  state.counts.android_pfo_vpn = await putFragment(env, 'chunks/android_pfo_vpn.frag', items);
  await saveState(env, state);
  return { stage: 2, pfo_vpn: items.length, errors: state.errors };
}

async function harvestProxyBatch(env, batchNum, startPage, endPage) {
  const state = await loadState(env);
  if (batchNum === 2 && state.proxy_complete) {
    state.counts.b_pfo_2 = await putFragment(env, 'chunks/b_pfo_2.frag', []);
    state.counts.bda_pfo_2 = await putFragment(env, 'chunks/bda_pfo_2.frag', []);
    // Since ProxyFreeOnly proxies finished in Stage 3, use Stage 4 budget for PublicVPNList OpenVPN (17 pages)!
    const pvlOvpn = await harvestPvlApiProtocols(env, ['openvpn'], state);
    const ovpnCount = pvlOvpn ? await putFragment(env, 'chunks/android_pvl_ovpn.frag', pvlOvpn) : 0;
    state.counts.android_pvl_ovpn = ovpnCount;
    state.sources.publicvpnlist = (state.sources.publicvpnlist || 0) + ovpnCount;
    await saveState(env, state);
    return { stage: 4, skipped_proxy_already_complete: true, pvl_openvpn: ovpnCount, errors: state.errors };
  }
  const bOnly = [];
  const bda = [];
  const seen = new Set();
  for (let page = startPage; page <= endPage; page++) {
    try {
      const r = await fetch(`https://proxyfreeonly.com/api/free-proxy-list?limit=500&page=${page}&sortBy=lastChecked&sortType=desc`, {
        headers: { 'User-Agent': pickUA(), 'Accept': 'application/json' },
      });
      if (!r.ok) { state.errors.push(`pfo proxy p${page} HTTP ${r.status}`); break; }
      const raw = await r.json();
      const arr = Array.isArray(raw) ? raw : (raw.items || raw.data || []);
      if (arr.length === 0) { state.proxy_complete = true; break; }
      const firstKey = arr[0] ? `${arr[0].ip}:${arr[0].port}` : '';
      if (page === 1 && batchNum === 1) state.proxy_p1_first = firstKey;
      else if (state.proxy_p1_first && firstKey === state.proxy_p1_first) { state.proxy_complete = true; break; }
      let pageNew = 0;
      for (const it of arr) {
        const ip = String(it.ip || '').trim();
        const port = parseInt(it.port, 10) || 0;
        const protos = Array.isArray(it.protocols) && it.protocols.length ? it.protocols : [it.protocol || 'http'];
        const p = String(protos[0] || 'http').toLowerCase().trim();
        if (!ip || port <= 0) continue;
        const k = `${p}:${ip}:${port}`;
        if (seen.has(k)) continue;
        seen.add(k);
        pageNew++;
        const cc = String(it.country || it.countryCode || 'XX').toUpperCase();
        const entry = buildEntry({
          id: `pfo_${p}_${ip}_${port}`,
          source: 'proxyfreeonly',
          sourceId: `${p}_${ip}_${port}`,
          proto: p,
          host: ip,
          port,
          cc,
          country: cc,
          rawUri: `${p}://${ip}:${port}`,
          speedMbps: 25,
          latencyMs: Number(it.latency || 120),
        });
        state.protocols[p] = (state.protocols[p] || 0) + 1;
        if (cc !== 'XX') state.countries[cc] = 1;
        if (DESKTOP_PROTOS.has(p)) bda.push(entry);
        else bOnly.push(entry);
      }
      if (arr.length > 500 || pageNew === 0 || arr.length < 500) {
        state.proxy_complete = true;
        break;
      }
    } catch (e) {
      state.errors.push(`pfo proxy p${page}: ${e.message}`);
      break;
    }
  }
  const cB = await putFragment(env, `chunks/b_pfo_${batchNum}.frag`, bOnly);
  const cBDA = await putFragment(env, `chunks/bda_pfo_${batchNum}.frag`, bda);
  state.sources.proxyfreeonly = (state.sources.proxyfreeonly || 0) + cB + cBDA;
  state.counts[`b_pfo_${batchNum}`] = cB;
  state.counts[`bda_pfo_${batchNum}`] = cBDA;
  await saveState(env, state);
  return { stage: batchNum === 1 ? 3 : 4, bOnly: cB, bda: cBDA, errors: state.errors };
}

// Zero-CPU R2 stream concatenation using FixedLengthStream
async function concatFragmentsToR2(env, outKey, version, totalCount, fragKeys) {
  const objs = [];
  for (const fk of fragKeys) {
    const obj = await env.SERVERS_BUCKET.get(fk);
    if (obj && obj.size > 0) objs.push(obj);
  }
  const enc = new TextEncoder();
  const prefix = enc.encode(`{"schema_version":2,"version":"${version}","total_servers":${totalCount},"servers":[`);
  const comma = enc.encode(',');
  const suffix = enc.encode(']}');

  let totalBytes = prefix.byteLength + suffix.byteLength;
  for (let i = 0; i < objs.length; i++) {
    totalBytes += objs[i].size + (i > 0 ? comma.byteLength : 0);
  }

  const { readable, writable } = new FixedLengthStream(totalBytes);
  const pipePromise = (async () => {
    const writer = writable.getWriter();
    await writer.write(prefix);
    for (let i = 0; i < objs.length; i++) {
      if (i > 0) await writer.write(comma);
      const reader = objs[i].body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        await writer.write(value);
      }
    }
    await writer.write(suffix);
    await writer.close();
  })();

  await env.SERVERS_BUCKET.put(outKey, readable, {
    httpMetadata: { contentType: 'application/json', cacheControl: 'public, max-age=120, s-maxage=300, stale-while-revalidate=600' },
  });
  await pipePromise;
}

// Stage 5: Partial-harvest guard + zero-CPU merge + publish meta
async function runStage5(env, force = false) {
  const state = await loadState(env);
  const c = state.counts || {};
  const totalAll = (c.android_vg || 0) + (c.android_pvl_ovpn || 0) + (c.desktop_pvl || 0) + (c.android_pfo_vpn || 0) +
    (c.b_pfo_1 || 0) + (c.bda_pfo_1 || 0) + (c.b_pfo_2 || 0) + (c.bda_pfo_2 || 0);

  let prevMeta = null;
  try {
    prevMeta = await env.CORRECTIONS_KV.get('srv_meta', { type: 'json' });
  } catch (_) {}

  if (!force && prevMeta && prevMeta.total_servers > 50 && totalAll < prevMeta.total_servers * 0.5) {
    return {
      aborted: true,
      reason: `Partial harvest guard triggered: ${totalAll} < 50% of previous ${prevMeta.total_servers}`,
      sources: state.sources,
      errors: state.errors,
    };
  }

  const version = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const totalBrowser = (c.b_pfo_1 || 0) + (c.bda_pfo_1 || 0) + (c.b_pfo_2 || 0) + (c.bda_pfo_2 || 0);
  const totalDesktop = (c.desktop_pvl || 0) + (c.bda_pfo_1 || 0) + (c.bda_pfo_2 || 0);
  const totalAndroid = (c.android_vg || 0) + (c.android_pvl_ovpn || 0) + (c.android_pfo_vpn || 0) + totalDesktop;

  await concatFragmentsToR2(env, 'servers_browser.json', version, totalBrowser, [
    'chunks/b_pfo_1.frag', 'chunks/bda_pfo_1.frag', 'chunks/b_pfo_2.frag', 'chunks/bda_pfo_2.frag',
  ]);
  await concatFragmentsToR2(env, 'servers_desktop.json', version, totalDesktop, [
    'chunks/desktop_pvl.frag', 'chunks/bda_pfo_1.frag', 'chunks/bda_pfo_2.frag',
  ]);
  await concatFragmentsToR2(env, 'servers_android.json', version, totalAndroid, [
    'chunks/android_vg.frag', 'chunks/android_pvl_ovpn.frag', 'chunks/android_pfo_vpn.frag', 'chunks/desktop_pvl.frag',
    'chunks/bda_pfo_1.frag', 'chunks/bda_pfo_2.frag',
  ]);

  const metaObj = {
    version,
    etag: `W/"zvpn-srv-${version.replace(/[^a-zA-Z0-9_-]/g, '')}"`,
    total_servers: totalAll,
    total_countries: Object.keys(state.countries || {}).length,
    counts_by_protocol: state.protocols,
    counts_by_source: state.sources,
    timestamp: new Date().toISOString(),
  };
  await env.SERVERS_BUCKET.put('meta.json', JSON.stringify(metaObj), {
    httpMetadata: { contentType: 'application/json', cacheControl: 'public, max-age=120, s-maxage=300' },
  });
  await concatFragmentsToR2(env, 'servers.json', version, totalAll, [
    'chunks/android_vg.frag', 'chunks/android_pvl_ovpn.frag', 'chunks/android_pfo_vpn.frag', 'chunks/desktop_pvl.frag',
    'chunks/b_pfo_1.frag', 'chunks/bda_pfo_1.frag', 'chunks/b_pfo_2.frag', 'chunks/bda_pfo_2.frag',
  ]);
  await env.CORRECTIONS_KV.put('srv_meta', JSON.stringify(metaObj));

  return { stage: 5, published: true, ...metaObj, errors: state.errors };
}

export async function runCronStage(stage, env, force = false) {
  if (stage === 1) return runStage1(env);
  if (stage === 2) return runStage2(env);
  if (stage === 3) return harvestProxyBatch(env, 1, 1, 18);
  if (stage === 4) return harvestProxyBatch(env, 2, 19, 45);
  if (stage === 5) return runStage5(env, force);
  return { error: `Unknown stage ${stage}` };
}

export function stageFromCron(cronExpr) {
  if (cronExpr === '0 3 * * *') return 1;
  if (cronExpr === '2 3 * * *') return 2;
  if (cronExpr === '4 3 * * *') return 3;
  if (cronExpr === '6 3 * * *') return 4;
  if (cronExpr === '8 3 * * *') return 5;
  return 1;
}
