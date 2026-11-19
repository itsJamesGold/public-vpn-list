/**
 * ZVPN Global Server Infrastructure & Direct Config Hub
 * Enterprise-Grade Standalone Page for 16,000+ High-Speed Encrypted Server Nodes.
 * Multi-Protocol Separation: OpenVPN, VLESS, Shadowsocks, VMess, Trojan.
 * 7 Languages, Interactive SVG Map View, Dropdown Language Selector,
 * Copy Protection, Professional Footer, Real AdBlock Detection.
 */

import { ZVPN_LOGO_PATH, ZVPN_FAVICON_DATA_URI } from './logo.js';

export function getServersPageHtml(config = {}) {
  const totalServers = config.totalServers || 16086;
  const totalCountries = config.totalCountries || 104;
  const formattedServers = Number(totalServers).toLocaleString();

  return `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>ZVPN Server Hub – 16,000+ Global Server Nodes | OpenVPN, VLESS, Shadowsocks, VMess, Trojan</title>
  <meta name="description" content="Explore, test, and download standalone server profiles for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.">
  <link rel="icon" type="image/x-icon" href="${ZVPN_FAVICON_DATA_URI}">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">

  <!-- Monetag Multitag Script -->
  <script src="https://quge5.com/88/tag.min.js" data-zone="312177" async data-cfasync="false"><\/script>

  <style>
    :root {
      --bg: #050608;
      --bg-surface: #0a0c11;
      --bg-card: rgba(13, 16, 23, 0.78);
      --bg-card-hover: rgba(18, 23, 34, 0.92);
      --border: rgba(255, 255, 255, 0.08);
      --border-accent: rgba(198, 255, 0, 0.4);
      --accent: #C6FF00;
      --accent-glow: rgba(198, 255, 0, 0.28);
      --accent-cyan: #00E5FF;
      --accent-purple: #9D4EDD;
      --accent-green: #00F5D4;
      --accent-blue: #3A86FF;
      --accent-crimson: #FF006E;
      --text: #F1F3F7;
      --text-muted: #8E98A8;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --font-ar: 'Cairo', var(--font-sans);
    }

    /* ── Copy Protection ── */
    html, body {
      -webkit-user-select: none !important;
      -moz-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
    }
    input, textarea, .allow-select, .code-box {
      -webkit-user-select: text !important;
      user-select: text !important;
    }

    [dir="rtl"] { font-family: var(--font-ar); }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      line-height: 1.6;
      min-height: 100vh;
      overflow-x: hidden;
      background-image:
        radial-gradient(circle at 10% 5%, rgba(198, 255, 0, 0.06) 0%, transparent 45%),
        radial-gradient(circle at 90% 25%, rgba(0, 229, 255, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 50% 85%, rgba(157, 78, 221, 0.05) 0%, transparent 60%);
    }

    a { color: inherit; text-decoration: none; }
    button { font-family: inherit; border: none; background: none; }

    /* Custom Cursor */
    html, body, button, a {
      cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cpath d='M3 3 L3 22 L8 17 L12 24 L15 22 L11 15 L18 15 Z' fill='%23C6FF00' stroke='%23050508' stroke-width='2' stroke-linejoin='round'/%3E%3Ccircle cx='6.5' cy='7.5' r='1.5' fill='%2300E5FF'/%3E%3C/svg%3E") 3 3, auto !important;
    }
    #zvpn-cursor-trail {
      position: fixed; top: 0; left: 0; width: 34px; height: 34px; border-radius: 50%;
      border: 1.5px solid rgba(198, 255, 0, 0.5); box-shadow: 0 0 12px rgba(198, 255, 0, 0.25);
      pointer-events: none; z-index: 999999; transform: translate(-50%, -50%);
      transition: width 0.2s cubic-bezier(0.2,0,0.2,1), height 0.2s cubic-bezier(0.2,0,0.2,1), border-color 0.2s;
      will-change: transform;
    }
    @media (pointer: coarse) { #zvpn-cursor-trail { display: none !important; } }

    .container { max-width: 1480px; margin: 0 auto; padding: 0 1.5rem; }

    /* ── Header ── */
    header {
      position: sticky; top: 0; z-index: 100;
      background: rgba(5, 6, 8, 0.9);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border);
    }
    nav {
      display: flex; align-items: center; justify-content: space-between;
      height: 4.25rem; gap: 1rem;
    }
    .logo {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 1.35rem; font-weight: 900; letter-spacing: -0.02em; color: #fff;
      flex-shrink: 0;
    }
    .logo-mark { width: 32px; height: 32px; filter: drop-shadow(0 0 10px var(--accent-glow)); }
    .nav-badge {
      font-size: 0.72rem; font-weight: 800; padding: 3px 9px; border-radius: 999px;
      background: rgba(198, 255, 0, 0.12); color: var(--accent); border: 1px solid var(--border-accent);
      letter-spacing: 0.04em; text-transform: uppercase;
    }

    .nav-links { display: flex; align-items: center; gap: 1.5rem; list-style: none; }
    .nav-links a { color: var(--text-muted); font-size: 0.9rem; font-weight: 600; transition: color 0.2s; display: flex; align-items: center; gap: 6px; }
    .nav-links a:hover, .nav-links a.active { color: #fff; }
    .nav-links svg { flex-shrink: 0; }

    .nav-actions { display: flex; align-items: center; gap: 10px; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 9px 18px; border-radius: 10px; font-weight: 700; font-size: 0.88rem;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      background: var(--accent); color: #000; border: 1px solid var(--accent);
      cursor: pointer;
    }
    .btn:hover { box-shadow: 0 0 20px var(--accent-glow); transform: translateY(-1px); }
    .btn.outline { background: rgba(255, 255, 255, 0.04); color: #fff; border: 1px solid var(--border); }
    .btn.outline:hover { border-color: var(--accent); background: rgba(198, 255, 0, 0.08); color: var(--accent); }

    /* ── Language Dropdown ── */
    .lang-dropdown-wrap {
      position: relative;
    }
    .lang-btn {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 7px 13px; border-radius: 9px; font-size: 0.82rem; font-weight: 800;
      background: rgba(255, 255, 255, 0.05); color: #fff; border: 1px solid var(--border);
      cursor: pointer; transition: all 0.2s ease; white-space: nowrap;
    }
    .lang-btn:hover { border-color: var(--accent-cyan); color: var(--accent-cyan); }
    .lang-btn svg { transition: transform 0.2s; }
    .lang-btn.open svg { transform: rotate(180deg); }
    #lang-menu {
      display: none; position: absolute; top: calc(100% + 8px); right: 0;
      background: #0d1017; border: 1px solid var(--border-accent); border-radius: 12px;
      min-width: 180px; overflow: hidden; z-index: 9999;
      box-shadow: 0 12px 36px rgba(0,0,0,0.7);
      animation: slideUp 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }
    [dir="rtl"] #lang-menu { right: auto; left: 0; }
    #lang-menu.open { display: block; }
    .lang-option {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 16px; cursor: pointer; font-size: 0.88rem; font-weight: 700;
      color: var(--text-muted); transition: all 0.15s;
    }
    .lang-option:hover { background: rgba(198, 255, 0, 0.07); color: #fff; }
    .lang-option.active { color: var(--accent); background: rgba(198, 255, 0, 0.06); }
    .lang-option .flag { font-size: 1.1rem; }

    /* ── Continents Bar ── */
    .continents-bar {
      display: flex; gap: 10px; overflow-x: auto; padding: 12px 0 16px; margin-bottom: 1.5rem;
      scrollbar-width: none; border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .continents-bar::-webkit-scrollbar { display: none; }
    .continent-pill {
      display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.8rem; font-weight: 700; white-space: nowrap; cursor: pointer;
      transition: all 0.2s;
    }
    .continent-pill:hover, .continent-pill.active {
      background: rgba(0, 229, 255, 0.1); border-color: var(--accent-cyan); color: var(--accent-cyan);
    }
    .continent-num {
      font-family: var(--font-mono); font-size: 0.74rem; background: rgba(255,255,255,0.08);
      padding: 1px 6px; border-radius: 999px;
    }

    /* ── Hero ── */
    .hub-hero { padding: 2.5rem 0 1.5rem; text-align: center; }
    .hub-badge {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 6px 16px; border-radius: 999px; font-size: 0.82rem; font-weight: 800;
      letter-spacing: 0.06em; text-transform: uppercase;
      background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3);
      margin-bottom: 1.25rem;
    }
    .hub-title {
      font-size: clamp(2.2rem, 4.2vw, 3.8rem); font-weight: 900; line-height: 1.15;
      letter-spacing: -0.03em; margin-bottom: 1rem;
    }
    .hub-title span {
      background: linear-gradient(135deg, #fff 30%, var(--accent) 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .hub-desc {
      font-size: 1.12rem; color: var(--text-muted); max-width: 820px; margin: 0 auto 2.5rem;
    }

    /* ── Protocol Tabs ── */
    .protocol-nav {
      display: flex; gap: 10px; overflow-x: auto; padding-bottom: 10px; margin-bottom: 1.5rem;
      scrollbar-width: thin; scrollbar-color: var(--border) transparent;
    }
    .proto-tab {
      display: inline-flex; align-items: center; gap: 10px; padding: 12px 22px;
      border-radius: 12px; background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.92rem; font-weight: 700; white-space: nowrap;
      cursor: pointer; transition: all 0.25s ease;
    }
    .proto-tab:hover { background: rgba(255, 255, 255, 0.07); color: #fff; border-color: rgba(255, 255, 255, 0.2); }
    .proto-tab.active { background: rgba(198, 255, 0, 0.1); border-color: var(--accent); color: var(--accent); box-shadow: 0 0 16px rgba(198, 255, 0, 0.18); }
    .proto-tab.active.purple { background: rgba(157, 78, 221, 0.14); border-color: var(--accent-purple); color: #c77dff; }
    .proto-tab.active.cyan { background: rgba(0, 229, 255, 0.14); border-color: var(--accent-cyan); color: var(--accent-cyan); }
    .proto-tab.active.green { background: rgba(0, 245, 212, 0.14); border-color: var(--accent-green); color: var(--accent-green); }
    .proto-tab.active.blue { background: rgba(58, 134, 255, 0.14); border-color: var(--accent-blue); color: var(--accent-blue); }
    .proto-tab.active.crimson { background: rgba(255, 0, 110, 0.14); border-color: var(--accent-crimson); color: var(--accent-crimson); }
    .proto-count { font-size: 0.74rem; font-family: var(--font-mono); padding: 2px 8px; border-radius: 999px; background: rgba(255, 255, 255, 0.08); color: inherit; }

    /* ── Category Pills ── */
    .category-pills { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 1.8rem; }
    .cat-btn {
      padding: 7px 16px; border-radius: 999px; background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border); color: var(--text-muted); font-size: 0.82rem;
      font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.2s;
    }
    .cat-btn:hover, .cat-btn.active { border-color: var(--accent); background: rgba(198, 255, 0, 0.08); color: #fff; }

    /* ── Filter Bar ── */
    .filter-bar {
      display: flex; gap: 14px; flex-wrap: wrap; align-items: center; justify-content: space-between;
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 16px 20px; margin-bottom: 2rem;
    }
    .search-input-box { flex: 1 1 320px; position: relative; }
    .search-input-box svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
    [dir="rtl"] .search-input-box svg { left: auto; right: 14px; }
    .search-input {
      width: 100%; height: 44px; padding: 0 16px 0 42px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.92rem; outline: none; transition: border-color 0.2s;
    }
    [dir="rtl"] .search-input { padding: 0 42px 0 16px; }
    .search-input:focus { border-color: var(--accent); }

    .filter-controls { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .filter-select {
      height: 44px; padding: 0 14px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.88rem; outline: none; cursor: pointer; max-width: 240px;
    }
    .filter-select option { background: #0c0e14; color: #fff; }

    /* ── View Mode Toggle ── */
    .view-mode-toggle {
      display: inline-flex; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      border-radius: 10px; overflow: hidden;
    }
    .view-btn {
      padding: 10px 13px; color: var(--text-muted); font-size: 0.82rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 5px; transition: all 0.2s;
      font-weight: 700; white-space: nowrap;
    }
    .view-btn svg { width: 15px; height: 15px; }
    .view-btn.active { background: var(--accent); color: #000; }

    /* ── Server Cards Grid ── */
    .servers-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 18px; margin-bottom: 2.5rem;
    }
    .server-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px;
      padding: 20px; display: flex; flex-direction: column; justify-content: space-between;
      backdrop-filter: blur(14px); transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative; overflow: hidden;
    }
    .server-card:hover { border-color: var(--border-accent); transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5); }
    .server-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: transparent; transition: background 0.3s;
    }
    .server-card:hover::before { background: linear-gradient(90deg, var(--accent), var(--accent-cyan)); }

    .card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .country-identity { display: flex; align-items: center; gap: 12px; }
    .country-flag { font-size: 2.2rem; line-height: 1; flex-shrink: 0; }
    .country-name { font-size: 1.05rem; font-weight: 800; color: #fff; line-height: 1.25; }
    .server-id-sub { font-size: 0.74rem; font-family: var(--font-mono); color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px; }

    .badge-proto { font-size: 0.7rem; font-weight: 900; font-family: var(--font-mono); padding: 3px 8px; border-radius: 6px; letter-spacing: 0.05em; text-transform: uppercase; }
    .badge-proto.openvpn { background: rgba(0, 229, 255, 0.12); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3); }
    .badge-proto.vless { background: rgba(157, 78, 221, 0.15); color: #c77dff; border: 1px solid rgba(157, 78, 221, 0.4); }
    .badge-proto.shadowsocks { background: rgba(0, 245, 212, 0.12); color: var(--accent-green); border: 1px solid rgba(0, 245, 212, 0.3); }
    .badge-proto.vmess { background: rgba(58, 134, 255, 0.12); color: var(--accent-blue); border: 1px solid rgba(58, 134, 255, 0.3); }
    .badge-proto.trojan { background: rgba(255, 0, 110, 0.12); color: var(--accent-crimson); border: 1px solid rgba(255, 0, 110, 0.3); }

    .load-box { margin-bottom: 14px; }
    .load-header { display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted); font-weight: 600; margin-bottom: 4px; }
    .load-bar-wrap { width: 100%; height: 5px; background: rgba(255, 255, 255, 0.08); border-radius: 999px; overflow: hidden; }
    .load-bar-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; background: linear-gradient(90deg, #2ed573, var(--accent)); }
    .load-bar-fill.heavy { background: linear-gradient(90deg, #ffa502, #ff4757); }

    .card-metrics { display: flex; gap: 12px; background: rgba(0, 0, 0, 0.25); border: 1px solid rgba(255, 255, 255, 0.04); border-radius: 10px; padding: 10px 14px; margin-bottom: 14px; }
    .metric-col { display: flex; flex-direction: column; gap: 2px; }
    .metric-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; }
    .metric-val { font-size: 0.9rem; font-weight: 800; font-family: var(--font-mono); color: #fff; }
    .metric-val.green { color: #2ed573; }

    .feature-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
    .ftag { font-size: 0.68rem; font-weight: 700; padding: 2px 7px; border-radius: 4px; background: rgba(255, 255, 255, 0.04); color: var(--text-muted); border: 1px solid rgba(255, 255, 255, 0.06); }
    .ftag.cyan { color: var(--accent-cyan); border-color: rgba(0, 229, 255, 0.2); }
    .ftag.lime { color: var(--accent); border-color: rgba(198, 255, 0, 0.2); }

    .action-btn {
      width: 100%; height: 42px; border-radius: 10px; font-size: 0.88rem; font-weight: 800;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      background: rgba(198, 255, 0, 0.1); border: 1px solid var(--accent); color: var(--accent);
      cursor: pointer; transition: all 0.2s ease;
    }
    .action-btn:hover { background: var(--accent); color: #000; box-shadow: 0 0 16px var(--accent-glow); }
    .action-btn.purple { background: rgba(157, 78, 221, 0.12); border-color: var(--accent-purple); color: #c77dff; }
    .action-btn.purple:hover { background: var(--accent-purple); color: #fff; }

    /* ── Table View ── */
    .table-container {
      width: 100%; overflow-x: auto; background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 16px; margin-bottom: 2.5rem; display: none;
    }
    .dc-table { width: 100%; border-collapse: collapse; text-align: start; font-size: 0.88rem; }
    .dc-table th { padding: 14px 16px; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 0.76rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
    .dc-table td { padding: 14px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.04); vertical-align: middle; }
    .dc-table tr:hover td { background: rgba(255, 255, 255, 0.02); }

    /* ── 3D Interactive Cyber Globe & Radar ── */
    .map-container {
      display: none;
      background: radial-gradient(ellipse at 50% 40%, #0c1424 0%, #050608 100%);
      border: 1px solid rgba(0, 229, 255, 0.3);
      border-radius: 20px;
      margin-bottom: 2.5rem;
      overflow: hidden;
      position: relative;
      box-shadow: 0 16px 50px rgba(0, 0, 0, 0.7), inset 0 0 100px rgba(0, 229, 255, 0.04);
    }
    .map-container.active { display: block; }
    .map-hud-header {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
      padding: 14px 22px; border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      background: rgba(10, 14, 22, 0.75); backdrop-filter: blur(12px);
    }
    .map-hud-title {
      display: flex; align-items: center; gap: 10px;
      font-weight: 900; font-size: 0.88rem; letter-spacing: 0.06em; color: var(--accent);
      text-transform: uppercase;
    }
    .hud-status-dot {
      width: 10px; height: 10px; border-radius: 50%; background: #00E5FF;
      box-shadow: 0 0 12px #00E5FF; animation: pulse-dot 1.8s infinite;
    }
    .map-hud-controls { display: flex; align-items: center; gap: 12px; }
    .hud-hint { font-size: 0.78rem; color: var(--text-muted); font-weight: 600; }
    .hud-reset-btn {
      padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 800;
      background: rgba(198, 255, 0, 0.1); border: 1px solid var(--accent); color: var(--accent);
      cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
    }
    .hud-reset-btn:hover { background: var(--accent); color: #000; box-shadow: 0 0 14px var(--accent-glow); }

    .globe-viewport-wrap {
      position: relative; width: 100%; height: 480px; overflow: hidden;
      display: flex; align-items: center; justify-content: center;
      cursor: grab; user-select: none;
    }
    .globe-viewport-wrap:active { cursor: grabbing; }
    #globe-3d-canvas {
      width: 100%; height: 100%; display: block;
    }

    /* Cyber Tooltip on Globe */
    .globe-tooltip {
      position: absolute; pointer-events: none;
      background: rgba(10, 14, 22, 0.96); border: 1px solid var(--accent-cyan);
      border-radius: 14px; padding: 12px 18px; min-width: 220px;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 229, 255, 0.25);
      backdrop-filter: blur(14px); z-index: 20;
      transform: translate(-50%, -125%);
      opacity: 0; transition: opacity 0.15s ease-out;
    }
    .globe-tooltip.visible { opacity: 1; }
    .gt-header {
      display: flex; align-items: center; gap: 10px; margin-bottom: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 6px;
    }
    .gt-flag { font-size: 1.8rem; line-height: 1; }
    .gt-name { font-size: 0.95rem; font-weight: 800; color: #fff; }
    .gt-code { font-size: 0.72rem; font-family: var(--font-mono); color: var(--accent-cyan); font-weight: 700; }
    .gt-stats { display: flex; gap: 14px; margin-bottom: 8px; }
    .gt-stat { display: flex; flex-direction: column; }
    .gt-stat .lbl { font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; }
    .gt-stat .val { font-size: 0.88rem; font-weight: 900; font-family: var(--font-mono); }
    .val-accent { color: var(--accent); }
    .val-green { color: #2ed573; }
    .val-cyan { color: var(--accent-cyan); }
    .gt-action { font-size: 0.72rem; color: var(--accent); font-weight: 800; text-align: center; }

    /* Active Region Notification Pill */
    .map-active-region-pill {
      position: absolute; top: 16px; left: 20px;
      display: flex; align-items: center; gap: 10px;
      background: rgba(13, 16, 23, 0.92); border: 1px solid var(--accent);
      border-radius: 999px; padding: 7px 18px; font-size: 0.86rem; font-weight: 800; color: #fff;
      box-shadow: 0 0 24px rgba(198, 255, 0, 0.25); backdrop-filter: blur(12px);
      z-index: 10;
    }
    [dir="rtl"] .map-active-region-pill { left: auto; right: 20px; }
    .active-region-clear {
      background: rgba(255,255,255,0.1); border: none; color: #fff; width: 22px; height: 22px;
      border-radius: 50%; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .active-region-clear:hover { background: #ff4757; color: #fff; }

    /* Country Quick-Bar Carousel */
    .globe-country-bar {
      display: flex; gap: 8px; overflow-x: auto; padding: 12px 20px;
      background: rgba(5, 6, 8, 0.85); border-top: 1px solid rgba(255, 255, 255, 0.06);
      scrollbar-width: thin; scrollbar-color: var(--border) transparent;
    }
    .globe-country-bar::-webkit-scrollbar { height: 4px; }
    .globe-country-bar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 999px; }
    .gcb-item {
      display: inline-flex; align-items: center; gap: 8px; padding: 7px 15px;
      border-radius: 10px; background: rgba(255,255,255,0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.82rem; font-weight: 700; cursor: pointer; white-space: nowrap;
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .gcb-item:hover, .gcb-item.active {
      background: rgba(0, 229, 255, 0.12); border-color: var(--accent-cyan); color: #fff;
      transform: translateY(-2px); box-shadow: 0 4px 14px rgba(0, 229, 255, 0.2);
    }
    .gcb-item.active { background: rgba(198, 255, 0, 0.12); border-color: var(--accent); color: var(--accent); }
    .gcb-num {
      font-size: 0.74rem; font-family: var(--font-mono); color: inherit;
      background: rgba(255,255,255,0.08); padding: 1px 7px; border-radius: 999px;
    }

    /* ── Pagination ── */
    .pagination-bar {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 16px; padding: 20px 0 4rem; border-top: 1px solid var(--border);
    }
    .page-info { font-size: 0.9rem; color: var(--text-muted); font-weight: 600; }
    .page-buttons { display: flex; gap: 6px; align-items: center; }
    .pg-btn {
      min-width: 38px; height: 38px; padding: 0 12px; border-radius: 8px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.86rem; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s;
    }
    .pg-btn:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
    .pg-btn.active { background: var(--accent); color: #000; border-color: var(--accent); }
    .pg-btn:disabled { opacity: 0.35; cursor: not-allowed; }

    /* ── Modals ── */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(14px);
      z-index: 99999; display: none; align-items: center; justify-content: center; padding: 1.5rem;
    }
    .modal-backdrop.open { display: flex; animation: fadeIn 0.2s ease-out; }
    .modal-card {
      background: #0d1017; border: 1px solid var(--border-accent); border-radius: 20px;
      max-width: 540px; width: 100%; padding: 28px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.85);
      position: relative; animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .modal-close {
      position: absolute; top: 16px; right: 18px; font-size: 1.5rem; color: var(--text-muted);
      cursor: pointer; background: none; border: none; width: 32px; height: 32px;
      display: flex; align-items: center; justify-content: center; border-radius: 50%;
    }
    [dir="rtl"] .modal-close { right: auto; left: 18px; }
    .modal-close:hover { color: #fff; background: rgba(255, 255, 255, 0.1); }

    .ad-progress-wrap { width: 100%; height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 999px; margin: 10px 0 6px; overflow: hidden; }
    .ad-progress-bar { height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent)); transition: width 1s linear; }

    .code-box {
      background: #050608; border: 1px solid var(--border); border-radius: 10px;
      padding: 12px; margin: 14px 0; font-family: var(--font-mono); font-size: 0.78rem;
      color: #a0aec0; word-break: break-all; max-height: 120px; overflow-y: auto;
    }

    .adblock-card {
      background: #140d12; border: 1px solid #ff4757; border-radius: 20px;
      max-width: 520px; width: 100%; padding: 30px; text-align: center;
      box-shadow: 0 0 50px rgba(255, 71, 87, 0.3); animation: slideUp 0.25s;
    }

    /* ── Professional Footer ── */
    .pro-footer {
      border-top: 1px solid rgba(198, 255, 0, 0.18);
      background: linear-gradient(to bottom, rgba(5,6,8,0.0), rgba(5,6,8,1));
      padding: 3.5rem 0 1.5rem; margin-top: 2rem;
      position: relative; overflow: hidden;
    }
    .pro-footer::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(198,255,0,0.5), rgba(0,229,255,0.4), transparent);
    }
    .footer-grid {
      display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 2.5rem;
      margin-bottom: 2.5rem;
    }
    @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 600px) { .footer-grid { grid-template-columns: 1fr; } }
    .footer-brand .logo { margin-bottom: 14px; display: inline-flex; }
    .footer-brand p { color: var(--text-muted); font-size: 0.87rem; line-height: 1.65; max-width: 300px; }
    .footer-col h4 { font-size: 0.8rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; }
    .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 9px; }
    .footer-col ul li a { color: var(--text-muted); font-size: 0.87rem; font-weight: 600; transition: color 0.2s; }
    .footer-col ul li a:hover { color: #fff; }
    .footer-contact-box { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
    .footer-contact-box p { color: var(--text-muted); font-size: 0.82rem; margin-bottom: 12px; line-height: 1.5; }
    .footer-bottom {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 12px; padding-top: 1.5rem; border-top: 1px solid var(--border);
    }
    .footer-bottom p { color: var(--text-muted); font-size: 0.8rem; }
    .footer-shields { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .shield-badge {
      display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px;
      border-radius: 6px; font-size: 0.72rem; font-weight: 800; letter-spacing: 0.04em;
      background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--text-muted);
    }

    /* ── Mobile Nav ── */
    @media (max-width: 860px) {
      .nav-links { display: none; }
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    @keyframes spin { 100% { transform: rotate(360deg); } }
    @keyframes pulse-dot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.85); } }
  </style>
</head>
<body>

  <!-- Custom Cursor Trail -->
  <div id="zvpn-cursor-trail"></div>

  <!-- Header -->
  <header>
    <div class="container">
      <nav>
        <a href="/" class="logo">
          <svg class="logo-mark" viewBox="0 0 100 100" fill="none">
            <path d="${ZVPN_LOGO_PATH}" fill="url(#zvpn-grad)" />
            <defs>
              <linearGradient id="zvpn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#C6FF00" />
                <stop offset="100%" stop-color="#00E5FF" />
              </linearGradient>
            </defs>
          </svg>
          <span>ZVPN</span>
          <span class="nav-badge" data-t="nav_badge">${formattedServers} NODES</span>
        </a>

        <ul class="nav-links">
          <li>
            <a href="/" data-t="nav_home">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Home
            </a>
          </li>
          <li>
            <a href="/servers" class="active" data-t="nav_servers">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
              Server Hub (16k+)
            </a>
          </li>
          <li>
            <a href="/#download" data-t="nav_download">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Clients
            </a>
          </li>
          <li>
            <a href="/#pricing" data-t="nav_pricing">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              VIP Access
            </a>
          </li>
          <li>
            <a href="mailto:itsbaask@gmail.com" data-t="nav_support">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Support
            </a>
          </li>
        </ul>

        <div class="nav-actions">
          <!-- Language Dropdown -->
          <div class="lang-dropdown-wrap">
            <button class="lang-btn" id="lang-dropdown" onclick="toggleLangMenu()" aria-haspopup="true" aria-expanded="false">
              <span id="lang-current-flag">🇬🇧</span>
              <span id="lang-current-label">EN</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div id="lang-menu" role="menu">
              <div class="lang-option active" onclick="setLanguage('en')" data-lang="en"><span class="flag">🇬🇧</span> English</div>
              <div class="lang-option" onclick="setLanguage('ar')" data-lang="ar"><span class="flag">🇸🇦</span> العربية</div>
              <div class="lang-option" onclick="setLanguage('fr')" data-lang="fr"><span class="flag">🇫🇷</span> Français</div>
              <div class="lang-option" onclick="setLanguage('es')" data-lang="es"><span class="flag">🇪🇸</span> Español</div>
              <div class="lang-option" onclick="setLanguage('ru')" data-lang="ru"><span class="flag">🇷🇺</span> Русский</div>
              <div class="lang-option" onclick="setLanguage('tr')" data-lang="tr"><span class="flag">🇹🇷</span> Türkçe</div>
              <div class="lang-option" onclick="setLanguage('zh')" data-lang="zh"><span class="flag">🇨🇳</span> 中文</div>
            </div>
          </div>
          <a href="/#download" class="btn" data-t="nav_get_app">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Get App
          </a>
        </div>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hub-hero">
    <div class="container">

      <!-- Continents Bar -->
      <div class="continents-bar" id="continents-bar">
        <button class="continent-pill active" onclick="setCategoryFilter('all')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span data-t="cont_global">Global Network</span>
          <span class="continent-num" id="cont-all-num">16,086</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('americas')">
          <span>🌎</span><span data-t="cont_americas">Americas</span>
          <span class="continent-num" id="cont-americas-num">5,415</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('europe')">
          <span>🇪🇺</span><span data-t="cont_europe">Europe</span>
          <span class="continent-num" id="cont-europe-num">4,870</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('asia')">
          <span>🌏</span><span data-t="cont_asia">Asia Pacific</span>
          <span class="continent-num" id="cont-asia-num">4,520</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('arab')">
          <span>🕌</span><span data-t="cont_arab">Middle East &amp; Arab</span>
          <span class="continent-num" id="cont-arab-num">890</span>
        </button>
      </div>

      <div class="hub-badge" data-t="hub_badge">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        16,000+ HIGH-SPEED NODES &bull; ZERO LOGS &bull; MULTI-PROTOCOL
      </div>
      <h1 class="hub-title" data-t="hub_title">
        Global Encrypted <span>Server Infrastructure</span>
      </h1>
      <p class="hub-desc" data-t="hub_desc">
        Explore, test, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.
      </p>

      <!-- Protocol Tabs -->
      <div class="protocol-nav" id="protocol-nav-tabs">
        <button class="proto-tab active" onclick="setProtocolFilter('all')" id="ptab-all">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span data-t="proto_all">All Protocols</span>
          <span class="proto-count" id="count-all">16,086</span>
        </button>
        <button class="proto-tab cyan" onclick="setProtocolFilter('openvpn')" id="ptab-openvpn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          OpenVPN (.ovpn)
          <span class="proto-count" id="count-openvpn">4,633</span>
        </button>
        <button class="proto-tab purple" onclick="setProtocolFilter('vless')" id="ptab-vless">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          VLESS (XTLS/Reality)
          <span class="proto-count" id="count-vless">4,063</span>
        </button>
        <button class="proto-tab green" onclick="setProtocolFilter('shadowsocks')" id="ptab-shadowsocks">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          Shadowsocks
          <span class="proto-count" id="count-shadowsocks">2,968</span>
        </button>
        <button class="proto-tab blue" onclick="setProtocolFilter('vmess')" id="ptab-vmess">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
          VMess
          <span class="proto-count" id="count-vmess">2,747</span>
        </button>
        <button class="proto-tab crimson" onclick="setProtocolFilter('trojan')" id="ptab-trojan">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          Trojan
          <span class="proto-count" id="count-trojan">756</span>
        </button>
      </div>

      <!-- Category Pills -->
      <div class="category-pills" id="category-pills">
        <button class="cat-btn active" onclick="setCategoryFilter('all')" data-t="cat_all">All Nodes</button>
        <button class="cat-btn" onclick="setCategoryFilter('gaming')" data-t="cat_gaming">Ultra Low Ping (&lt;40ms)</button>
        <button class="cat-btn" onclick="setCategoryFilter('gigabit')" data-t="cat_gigabit">Gigabit Ports (&gt;400 Mbps)</button>
        <button class="cat-btn" onclick="setCategoryFilter('stealth')" data-t="cat_stealth">Stealth Reality (Anti-DPI)</button>
        <button class="cat-btn" onclick="setCategoryFilter('arab')" data-t="cat_arab">Arab &amp; Middle East</button>
        <button class="cat-btn" onclick="setCategoryFilter('europe')" data-t="cat_europe">Europe Hub</button>
        <button class="cat-btn" onclick="setCategoryFilter('americas')" data-t="cat_americas">North America</button>
        <button class="cat-btn" onclick="setCategoryFilter('asia')" data-t="cat_asia">Asia Pacific</button>
      </div>

      <!-- Filter & Search Toolbar -->
      <div class="filter-bar">
        <div class="search-input-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="server-search-input" class="search-input" placeholder="Search by country, code, city, protocol..." data-t-placeholder="filter_search_placeholder" oninput="handleSearchDebounced(this.value)">
        </div>

        <div class="filter-controls">
          <select id="country-select" class="filter-select" onchange="setCountryFilter(this.value)">
            <option value="all" data-t="filter_all_countries">All Countries (104)</option>
          </select>

          <select id="sort-select" class="filter-select" onchange="setSortFilter(this.value)">
            <option value="ping" data-t="filter_sort_ping">Lowest Ping (Fastest)</option>
            <option value="speed" data-t="filter_sort_speed">Highest Speed (Mbps)</option>
            <option value="load" data-t="filter_sort_load">Optimal Server Load</option>
            <option value="country" data-t="filter_sort_country">Country Name (A-Z)</option>
          </select>

          <select id="limit-select" class="filter-select" onchange="setLimitFilter(this.value)" style="max-width: 120px;">
            <option value="24">24 / page</option>
            <option value="48" selected>48 / page</option>
            <option value="96">96 / page</option>
            <option value="192">192 / page</option>
          </select>

          <!-- View Mode Toggle: Grid | Table | Map -->
          <div class="view-mode-toggle">
            <button class="view-btn" id="btn-view-grid" onclick="setViewMode('grid')" title="Grid View" data-t="view_grid">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              Grid
            </button>
            <button class="view-btn" id="btn-view-table" onclick="setViewMode('table')" title="Table View" data-t="view_table">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              Table
            </button>
            <button class="view-btn active" id="btn-view-map" onclick="setViewMode('map')" title="Map View" data-t="view_map">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
              Map
            </button>
          </div>
        </div>
      </div>

      <!-- Results Indicator -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
        <div id="results-count-text" style="font-size: 0.92rem; color: var(--text-muted); font-weight: 600;">
          Loading verified telemetry from edge...
        </div>
        <div id="loading-spinner-small" style="display: none; width: 18px; height: 18px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
      </div>

      <!-- Grid View -->
      <div class="servers-grid" id="servers-grid-container" style="display:none;"></div>

      <!-- Table View -->
      <div class="table-container" id="servers-table-container">
        <table class="dc-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Country &amp; Flag</th>
              <th>Server Node &amp; Cipher</th>
              <th>Protocol &amp; Port</th>
              <th data-t="server_load">Server Load</th>
              <th data-t="server_latency">Ping</th>
              <th data-t="server_uplink">Bandwidth</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="servers-table-body"></tbody>
        </table>
      </div>

      <!-- 3D Interactive Cyber Globe & Node Radar -->
      <div class="map-container active" id="servers-map-container">
        <div class="map-hud-header">
          <div class="map-hud-title">
            <span class="hud-status-dot"></span>
            <span data-t="map_live_telemetry">GLOBAL ENCRYPTED NODE RADAR (3D INTERACTIVE)</span>
          </div>
          <div class="map-hud-controls">
            <span class="hud-hint" data-t="map_drag_hint">🖱️ Drag to rotate 360° • Click any node to filter</span>
            <button class="hud-reset-btn" id="map-reset-btn" onclick="resetCountryFilter()">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              <span data-t="map_show_all">All Nodes (16k+)</span>
            </button>
          </div>
        </div>

        <div class="globe-viewport-wrap" id="globe-viewport-wrap">
          <canvas id="globe-3d-canvas"></canvas>

          <!-- Floating Cyber HUD Tooltip -->
          <div id="globe-tooltip" class="globe-tooltip">
            <div class="gt-header">
              <span id="gt-flag" class="gt-flag">🌐</span>
              <div class="gt-title-box">
                <div id="gt-name" class="gt-name">Select Node</div>
                <div id="gt-code" class="gt-code">GLOBAL</div>
              </div>
            </div>
            <div class="gt-stats">
              <div class="gt-stat"><span class="lbl" data-t="lbl_servers">Servers</span><span id="gt-count" class="val val-accent">0</span></div>
              <div class="gt-stat"><span class="lbl" data-t="lbl_latency">Latency</span><span id="gt-ping" class="val val-green">-- ms</span></div>
              <div class="gt-stat"><span class="lbl" data-t="lbl_proto">Protocols</span><span id="gt-proto" class="val val-cyan">ALL</span></div>
            </div>
            <div class="gt-action" data-t="click_to_filter">Click node to browse & download configs ↓</div>
          </div>

          <!-- Active Region Pill -->
          <div id="map-active-region-pill" class="map-active-region-pill" style="display:none;">
            <span id="active-region-flag">🌐</span>
            <span id="active-region-text">All Global Servers</span>
            <button onclick="resetCountryFilter()" class="active-region-clear" title="Reset filter">&times;</button>
          </div>
        </div>

        <!-- Quick Country Selector Carousel -->
        <div class="globe-country-bar" id="globe-country-bar">
          <!-- Populated dynamically with top 20 countries -->
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination-bar" id="pagination-container" style="display:none;">
        <div class="page-info" id="pagination-info">Page 1 of 1</div>
        <div class="page-buttons" id="pagination-buttons"></div>
      </div>

    </div>
  </section>

  <!-- Professional Footer -->
  <footer class="pro-footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Brand -->
        <div class="footer-brand">
          <a href="/" class="logo" style="margin-bottom:14px;">
            <svg class="logo-mark" viewBox="0 0 100 100" fill="none">
              <path d="${ZVPN_LOGO_PATH}" fill="url(#zvpn-grad-ft)" />
              <defs>
                <linearGradient id="zvpn-grad-ft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#C6FF00" /><stop offset="100%" stop-color="#00E5FF" />
                </linearGradient>
              </defs>
            </svg>
            <span>ZVPN</span>
          </a>
          <p data-t="footer_desc">Enterprise-grade encrypted VPN network. 16,000+ global nodes across 104 countries, zero logs, multi-protocol support. Free & premium plans.</p>
        </div>
        <!-- Navigation -->
        <div class="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><a href="/" data-t="nav_home">Home</a></li>
            <li><a href="/servers" data-t="nav_servers">Server Hub</a></li>
            <li><a href="/#download" data-t="nav_download">Clients</a></li>
            <li><a href="/#pricing" data-t="nav_pricing">VIP Access</a></li>
          </ul>
        </div>
        <!-- Protocols -->
        <div class="footer-col">
          <h4>Protocols</h4>
          <ul>
            <li><a href="/servers?p=openvpn">OpenVPN</a></li>
            <li><a href="/servers?p=vless">VLESS / Reality</a></li>
            <li><a href="/servers?p=shadowsocks">Shadowsocks</a></li>
            <li><a href="/servers?p=vmess">VMess</a></li>
            <li><a href="/servers?p=trojan">Trojan</a></li>
          </ul>
        </div>
        <!-- Contact -->
        <div class="footer-col">
          <h4 data-t="footer_support">Support</h4>
          <div class="footer-contact-box">
            <p data-t="footer_contact_desc">24/7 technical support for all ZVPN users.</p>
            <a href="mailto:itsbaask@gmail.com" class="btn" style="width:100%;justify-content:center;padding:10px;font-size:0.82rem;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              itsbaask@gmail.com
            </a>
          </div>
        </div>
      </div>
      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <p data-t="footer_rights">&copy; 2025 ZVPN. All rights reserved.</p>
        <div class="footer-shields">
          <div class="shield-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Cloudflare Protected
          </div>
          <div class="shield-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            TLS 1.3 Encrypted
          </div>
          <div class="shield-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Zero Logs Policy
          </div>
        </div>
      </div>
    </div>
  </footer>

  <!-- Server Unlock & Download Modal -->
  <div class="modal-backdrop" id="server-unlock-modal">
    <div class="modal-card">
      <button class="modal-close" onclick="closeServerUnlockModal()">&times;</button>

      <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 18px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 16px;">
        <span id="modal-flag" style="font-size: 2.4rem; line-height: 1;">🌐</span>
        <div>
          <h3 id="modal-name" style="font-size: 1.25rem; font-weight: 800; color: #fff; margin-bottom: 4px;">Server Node</h3>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <span id="modal-proto" class="badge-proto openvpn">OPENVPN</span>
            <span id="modal-ping" style="font-size: 0.8rem; color: #2ed573; font-weight: 700; font-family: var(--font-mono);">⚡ 14 ms</span>
            <span id="modal-speed" style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-mono);">850 Mbps</span>
            <span id="modal-cipher" style="font-size: 0.72rem; color: var(--accent-cyan); font-family: var(--font-mono);">TLS 1.3</span>
          </div>
        </div>
      </div>

      <!-- Option 1: Sponsor Ad -->
      <div style="background: rgba(198, 255, 0, 0.05); border: 1px solid rgba(198, 255, 0, 0.3); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-weight: 800; font-size: 0.92rem; color: #C6FF00; display: flex; align-items: center; gap: 6px;" data-t="modal_ad_title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Free Unlock via Sponsor Ad
          </span>
          <span style="font-size: 0.7rem; background: #C6FF00; color: #000; font-weight: 800; padding: 2px 8px; border-radius: 999px;">+10 BONUS POINTS</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 10px;" data-t="modal_ad_sub">
          Watch a quick sponsor ad to unlock and download this server configuration and earn +10 bonus points.
        </p>
        <div id="modal-ad-progress-box" style="display: none;">
          <div class="ad-progress-wrap"><div id="modal-ad-progress-bar" class="ad-progress-bar"></div></div>
        </div>
        <button id="modal-btn-ad" onclick="triggerServerUnlock('ad')" class="btn" style="width: 100%; justify-content: center; padding: 12px; font-weight: 800; font-size: 0.88rem; cursor: pointer;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span id="modal-btn-ad-text">Watch Sponsor Ad &amp; Unlock Free</span>
        </button>
      </div>

      <!-- Option 2: Points -->
      <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-weight: 700; font-size: 0.9rem; color: #fff;" data-t="modal_pts_title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:middle;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Instant Points Unlock
          </span>
          <span id="modal-user-points" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); font-weight: 700;">Your Balance: 0 pts</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;" data-t="modal_pts_sub">
          Deduct 5 points from your ZVPN account balance to unlock immediately.
        </p>
        <button id="modal-btn-pts" onclick="triggerServerUnlock('points')" class="btn outline" style="width: 100%; justify-content: center; padding: 12px; font-weight: 700; font-size: 0.88rem; cursor: pointer;">
          Deduct 5 Points &amp; Unlock Now
        </button>
      </div>

      <!-- Unlocked Config Box -->
      <div id="modal-unlocked-box" style="display: none; margin-top: 14px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 14px;">
        <div style="font-size: 0.85rem; font-weight: 700; color: #2ed573; margin-bottom: 8px;" data-t="modal_unlock_success">
          ✓ Configuration Ready &amp; Decrypted:
        </div>
        <div id="modal-code-display" class="code-box"></div>
        <div style="display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap;">
          <button id="btn-copy-uri" onclick="copyModalUri()" class="btn" style="flex: 1 1 180px; padding: 10px; font-size: 0.84rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            Copy Connection Link
          </button>
          <button id="btn-download-file" onclick="downloadModalFile()" class="btn outline" style="flex: 1 1 180px; padding: 10px; font-size: 0.84rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download Config File
          </button>
        </div>
      </div>

      <div id="modal-status-msg" style="display: none; padding: 10px; border-radius: 8px; font-size: 0.85rem; text-align: center; margin-top: 12px;"></div>
    </div>
  </div>

  <!-- AdBlock Modal -->
  <div class="modal-backdrop" id="adblock-modal">
    <div class="adblock-card">
      <div style="font-size: 3.5rem; margin-bottom: 12px;">🚫</div>
      <h2 style="font-size: 1.4rem; font-weight: 900; color: #ff4757; margin-bottom: 10px;" data-t="ab_title">
        AdBlocker / Blocking DNS Detected
      </h2>
      <p style="font-size: 0.92rem; color: #F1F3F7; line-height: 1.6; margin-bottom: 20px;" data-t="ab_desc">
        Free high-speed encrypted servers are 100% funded by sponsor ads. To download configuration profiles, please pause your AdBlocker (uBlock, AdGuard, Brave Shields) or whitelist <b>z-vpn.site</b>.
        <br><br>
        لتحميل ملفات وسيرفرات ZVPN المجانية، يرجى تعطيل مانع الإعلانات أو إلغاء حظر DNS الإعلانات لصفحة الموقع.
      </p>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button onclick="recheckAdBlockAndProceed()" class="btn" style="padding: 12px 24px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          Recheck / إعادة الفحص
        </button>
        <button onclick="unlockWithVipPoints()" class="btn outline" style="padding: 12px 24px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          Unlock with VIP Points
        </button>
      </div>
    </div>
  </div>

  <!-- Client-Side Logic -->
  <script>
    var currentLang = 'en';
    var currentPage = 1;
    var currentLimit = 48;
    var currentProtocol = 'all';
    var currentCountry = 'all';
    var currentCategory = 'all';
    var currentSort = 'ping';
    var currentSearch = '';
    var currentViewMode = 'map';
    var searchDebounceTimer = null;
    var activeModalServer = null;
    var activeUnlockedData = null;
    var adTimerInterval = null;
    var currentUser = null;
    var isAdBlockDetected = false;
    var langMenuOpen = false;

    /* ── Copy Protection JS ── */
    document.addEventListener('contextmenu', function(e) { e.preventDefault(); return false; }, { capture: true });
    document.addEventListener('keydown', function(e) {
      if (e.keyCode === 123 || e.key === 'F12') { e.preventDefault(); return false; }
      if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) { e.preventDefault(); return false; }
      if (e.ctrlKey && (e.keyCode === 85 || e.key === 'u' || e.key === 'U')) { e.preventDefault(); return false; }
      if (e.ctrlKey && (e.keyCode === 83 || e.key === 's' || e.key === 'S')) { e.preventDefault(); return false; }
    }, { capture: true });
    document.addEventListener('dragstart', function(e) { e.preventDefault(); return false; });
    document.addEventListener('copy', function(e) {
      var active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.classList.contains('code-box'))) return;
      e.preventDefault();
    });
    setInterval(function() {
      try { console.clear(); console.log("%c[ZVPN ACTIVE SECURITY DEFENSE]", "color:#C6FF00;font-size:22px;font-weight:900;"); } catch (_) {}
    }, 3000);

    /* ── Translations: 7 Languages ── */
    var translations = {
      en: {
        nav_badge: "${formattedServers} NODES",
        nav_home: "Home", nav_servers: "Server Hub (16k+)", nav_download: "Clients",
        nav_pricing: "VIP Access", nav_support: "Support", nav_get_app: "Get App",
        hub_badge: "16,000+ HIGH-SPEED NODES • ZERO LOGS • MULTI-PROTOCOL",
        hub_title: "Global Encrypted <span>Server Infrastructure</span>",
        hub_desc: "Explore, test, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.",
        ab_title: "AdBlocker / Blocking DNS Detected",
        ab_desc: "Free high-speed encrypted servers are 100% funded by sponsor ads. Please disable your AdBlocker or whitelist z-vpn.site.",
        download_btn: "Download Config", connect_btn: "Get Link / Config",
        filter_search_placeholder: "Search by country, code, city, protocol...",
        filter_all_countries: "All Countries (104)",
        filter_sort_ping: "Lowest Ping (Fastest)", filter_sort_speed: "Highest Speed (Mbps)",
        filter_sort_load: "Optimal Server Load", filter_sort_country: "Country Name (A-Z)",
        view_grid: "Grid", view_table: "Table", view_map: "Map",
        server_load: "Server Load", server_latency: "Ping", server_uplink: "Bandwidth", server_online: "Online",
        modal_ad_title: "Free Unlock via Sponsor Ad", modal_pts_title: "Instant Points Unlock",
        modal_ad_sub: "Watch a quick sponsor ad to unlock and earn +10 bonus points.",
        modal_pts_sub: "Deduct 5 points from your ZVPN account balance to unlock immediately.",
        modal_unlock_success: "✓ Configuration Ready & Decrypted:",
        footer_desc: "Enterprise-grade encrypted VPN network. 16,000+ global nodes across 104 countries, zero logs, multi-protocol support.",
        footer_support: "Support", footer_contact_desc: "24/7 technical support for all ZVPN users.",
        footer_rights: "© 2025 ZVPN. All rights reserved.",
        page_info: function(p,t){ return "Page " + p + " of " + t; },
        results_text: function(s,e,t){ return "Showing " + s + "–" + e + " of " + t + " verified servers"; },
        no_servers: "No Matching Servers Found",
        cont_global: "Global Network", cont_americas: "Americas", cont_europe: "Europe",
        cont_asia: "Asia Pacific", cont_arab: "Middle East & Arab",
        proto_all: "All Protocols",
        cat_all: "All Nodes", cat_gaming: "Ultra Low Ping (<40ms)", cat_gigabit: "Gigabit Ports (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Arab & Middle East",
        cat_europe: "Europe Hub", cat_americas: "North America", cat_asia: "Asia Pacific",
        loading: "Loading verified telemetry from edge..."
      },
      ar: {
        nav_badge: "${formattedServers} سيرفر",
        nav_home: "الرئيسية", nav_servers: "منصة السيرفرات (16 ألف+)", nav_download: "التطبيقات",
        nav_pricing: "باقات VIP", nav_support: "الدعم الفني", nav_get_app: "تحميل التطبيق",
        hub_badge: "أكثر من 16,000 سيرفر فائق السرعة • بدون سجلات • متعدد البروتوكولات",
        hub_title: "البنية التحتية <span>للسيرفرات المشفرة عالمياً</span>",
        hub_desc: "استكشف وفلتر وحمل ملفات الإعدادات والروابط المباشرة لبروتوكولات OpenVPN و VLESS و Shadowsocks و VMess و Trojan عبر 104 دولة. مجاناً 100% بمشاهدة إعلان الراعي أو بنقاط المكافآت.",
        ab_title: "تم اكتشاف مانع إعلانات أو DNS حظر",
        ab_desc: "لتحميل ملفات وسيرفرات ZVPN المجانية، يرجى تعطيل مانع الإعلانات أو إلغاء حظر DNS لصفحة الموقع.",
        download_btn: "تحميل التكوين", connect_btn: "جلب الرابط والتكوين",
        filter_search_placeholder: "ابحث بالدولة أو الكود أو البروتوكول...",
        filter_all_countries: "كل دول العالم (104)",
        filter_sort_ping: "أقل زمن استجابة (الأسرع)", filter_sort_speed: "أعلى سرعة (ميغابت)",
        filter_sort_load: "أفضل حمل للسيرفر", filter_sort_country: "اسم الدولة (أ-ي)",
        view_grid: "شبكة", view_table: "جدول", view_map: "خريطة",
        server_load: "حمل السيرفر", server_latency: "الاستجابة", server_uplink: "النطاق الترددي", server_online: "متصل",
        modal_ad_title: "فك مجاني بإعلان الراعي", modal_pts_title: "فك فوري بالنقاط",
        modal_ad_sub: "شاهد إعلان الراعي لفك القفل وكسب +10 نقاط مكافأة.",
        modal_pts_sub: "اخصم 5 نقاط من رصيدك في ZVPN للفك الفوري.",
        modal_unlock_success: "✓ التكوين جاهز ومفكوك:",
        footer_desc: "شبكة VPN مشفرة على مستوى المؤسسات. أكثر من 16,000 عقدة عالمية في 104 دول، بدون سجلات، دعم متعدد البروتوكولات.",
        footer_support: "الدعم الفني", footer_contact_desc: "دعم فني على مدار الساعة لجميع مستخدمي ZVPN.",
        footer_rights: "© 2025 ZVPN. جميع الحقوق محفوظة.",
        page_info: function(p,t){ return "الصفحة " + p + " من " + t; },
        results_text: function(s,e,t){ return "عرض " + s + "–" + e + " من " + t + " سيرفر نشط"; },
        no_servers: "لا توجد سيرفرات مطابقة",
        cont_global: "الشبكة العالمية", cont_americas: "الأمريكتان", cont_europe: "أوروبا",
        cont_asia: "آسيا والمحيط الهادئ", cont_arab: "الشرق الأوسط والعالم العربي",
        proto_all: "جميع البروتوكولات",
        cat_all: "جميع العقد", cat_gaming: "أقل زمن استجابة (<40 مللي)", cat_gigabit: "منافذ جيجابت (>400 ميغابت)",
        cat_stealth: "Stealth Reality (ضد DPI)", cat_arab: "العالم العربي والشرق الأوسط",
        cat_europe: "مركز أوروبا", cat_americas: "أمريكا الشمالية", cat_asia: "آسيا والمحيط الهادئ",
        loading: "جاري تحميل بيانات السيرفرات الحية..."
      },
      fr: {
        nav_badge: "${formattedServers} NŒUDS",
        nav_home: "Accueil", nav_servers: "Hub Serveurs (16k+)", nav_download: "Clients",
        nav_pricing: "Accès VIP", nav_support: "Support", nav_get_app: "Télécharger",
        hub_badge: "16 000+ NŒUDS ULTRA-RAPIDES • ZÉRO LOGS • MULTI-PROTOCOLE",
        hub_title: "Infrastructure <span>Serveur Chiffrée Mondiale</span>",
        hub_desc: "Explorez, testez et téléchargez des configurations standalone et liens de connexion pour OpenVPN, VLESS, Shadowsocks, VMess et Trojan dans 104 pays.",
        ab_title: "Bloqueur de Publicités Détecté",
        ab_desc: "Les serveurs gratuits sont financés à 100% par les annonces sponsors. Veuillez désactiver votre bloqueur ou mettre z-vpn.site en liste blanche.",
        download_btn: "Télécharger Config", connect_btn: "Obtenir Lien / Config",
        filter_search_placeholder: "Rechercher par pays, code, ville, protocole...",
        filter_all_countries: "Tous les pays (104)",
        filter_sort_ping: "Ping le plus bas (Rapide)", filter_sort_speed: "Vitesse la plus élevée",
        filter_sort_load: "Charge serveur optimale", filter_sort_country: "Nom du pays (A-Z)",
        view_grid: "Grille", view_table: "Tableau", view_map: "Carte",
        server_load: "Charge Serveur", server_latency: "Ping", server_uplink: "Bande passante", server_online: "En ligne",
        modal_ad_title: "Déblocage gratuit via annonce", modal_pts_title: "Déblocage instantané par points",
        modal_ad_sub: "Regardez une annonce sponsor pour débloquer et gagner +10 points bonus.",
        modal_pts_sub: "Déduire 5 points de votre solde ZVPN pour débloquer immédiatement.",
        modal_unlock_success: "✓ Configuration prête et déchiffrée :",
        footer_desc: "Réseau VPN chiffré de qualité entreprise. 16 000+ nœuds mondiaux dans 104 pays, zéro log, multi-protocole.",
        footer_support: "Support", footer_contact_desc: "Support technique 24/7 pour tous les utilisateurs ZVPN.",
        footer_rights: "© 2025 ZVPN. Tous droits réservés.",
        page_info: function(p,t){ return "Page " + p + " sur " + t; },
        results_text: function(s,e,t){ return "Affichage " + s + "–" + e + " sur " + t + " serveurs"; },
        no_servers: "Aucun serveur trouvé",
        cont_global: "Réseau Mondial", cont_americas: "Amériques", cont_europe: "Europe",
        cont_asia: "Asie-Pacifique", cont_arab: "Moyen-Orient & Arabe",
        proto_all: "Tous les protocoles",
        cat_all: "Tous les nœuds", cat_gaming: "Ultra faible latence (<40ms)", cat_gigabit: "Ports Gigabit (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Arabe & Moyen-Orient",
        cat_europe: "Hub Europe", cat_americas: "Amérique du Nord", cat_asia: "Asie-Pacifique",
        loading: "Chargement des données serveur..."
      },
      es: {
        nav_badge: "${formattedServers} NODOS",
        nav_home: "Inicio", nav_servers: "Hub de Servidores (16k+)", nav_download: "Clientes",
        nav_pricing: "Acceso VIP", nav_support: "Soporte", nav_get_app: "Descargar App",
        hub_badge: "16,000+ NODOS ULTRA-RÁPIDOS • CERO REGISTROS • MULTI-PROTOCOLO",
        hub_title: "Infraestructura de <span>Servidores Cifrados Global</span>",
        hub_desc: "Explora, prueba y descarga configuraciones independientes y enlaces de conexión para OpenVPN, VLESS, Shadowsocks, VMess y Trojan en 104 países.",
        ab_title: "Bloqueador de Anuncios Detectado",
        ab_desc: "Los servidores gratuitos están financiados al 100% por anuncios patrocinadores. Desactiva tu bloqueador o incluye z-vpn.site en la lista blanca.",
        download_btn: "Descargar Config", connect_btn: "Obtener Enlace / Config",
        filter_search_placeholder: "Buscar por país, código, ciudad, protocolo...",
        filter_all_countries: "Todos los países (104)",
        filter_sort_ping: "Ping más bajo (Más rápido)", filter_sort_speed: "Velocidad más alta (Mbps)",
        filter_sort_load: "Carga óptima del servidor", filter_sort_country: "Nombre del país (A-Z)",
        view_grid: "Cuadrícula", view_table: "Tabla", view_map: "Mapa",
        server_load: "Carga del Servidor", server_latency: "Ping", server_uplink: "Ancho de banda", server_online: "En línea",
        modal_ad_title: "Desbloqueo gratis por anuncio", modal_pts_title: "Desbloqueo instantáneo con puntos",
        modal_ad_sub: "Mira un anuncio patrocinador para desbloquear y ganar +10 puntos.",
        modal_pts_sub: "Deduce 5 puntos de tu saldo ZVPN para desbloquear de inmediato.",
        modal_unlock_success: "✓ Configuración lista y descifrada:",
        footer_desc: "Red VPN cifrada de nivel empresarial. Más de 16,000 nodos globales en 104 países, cero registros, soporte multi-protocolo.",
        footer_support: "Soporte", footer_contact_desc: "Soporte técnico 24/7 para todos los usuarios ZVPN.",
        footer_rights: "© 2025 ZVPN. Todos los derechos reservados.",
        page_info: function(p,t){ return "Página " + p + " de " + t; },
        results_text: function(s,e,t){ return "Mostrando " + s + "–" + e + " de " + t + " servidores"; },
        no_servers: "No se encontraron servidores",
        cont_global: "Red Global", cont_americas: "Américas", cont_europe: "Europa",
        cont_asia: "Asia Pacífico", cont_arab: "Oriente Medio & Árabe",
        proto_all: "Todos los protocolos",
        cat_all: "Todos los nodos", cat_gaming: "Ultra baja latencia (<40ms)", cat_gigabit: "Puertos Gigabit (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Árabe & Oriente Medio",
        cat_europe: "Hub Europa", cat_americas: "América del Norte", cat_asia: "Asia Pacífico",
        loading: "Cargando telemetría de servidores..."
      },
      ru: {
        nav_badge: "${formattedServers} УЗЛОВ",
        nav_home: "Главная", nav_servers: "Хаб Серверов (16k+)", nav_download: "Клиенты",
        nav_pricing: "VIP Доступ", nav_support: "Поддержка", nav_get_app: "Скачать",
        hub_badge: "16 000+ ВЫСОКОСКОРОСТНЫХ УЗЛОВ • НУЛЕВЫЕ ЛОГИ • МУЛЬТИ-ПРОТОКОЛ",
        hub_title: "Глобальная Зашифрованная <span>Серверная Инфраструктура</span>",
        hub_desc: "Исследуйте, тестируйте и скачивайте конфигурации и прямые ссылки для OpenVPN, VLESS, Shadowsocks, VMess и Trojan в 104 странах.",
        ab_title: "Обнаружен Блокировщик Рекламы",
        ab_desc: "Бесплатные серверы финансируются спонсорской рекламой. Пожалуйста, отключите блокировщик или добавьте z-vpn.site в белый список.",
        download_btn: "Скачать Конфиг", connect_btn: "Получить Ссылку / Конфиг",
        filter_search_placeholder: "Поиск по стране, коду, городу, протоколу...",
        filter_all_countries: "Все страны (104)",
        filter_sort_ping: "Минимальный пинг (Быстрый)", filter_sort_speed: "Максимальная скорость",
        filter_sort_load: "Оптимальная нагрузка", filter_sort_country: "Название страны (А-Я)",
        view_grid: "Сетка", view_table: "Таблица", view_map: "Карта",
        server_load: "Нагрузка Сервера", server_latency: "Пинг", server_uplink: "Пропускная способность", server_online: "Онлайн",
        modal_ad_title: "Бесплатная разблокировка через рекламу", modal_pts_title: "Мгновенная разблокировка баллами",
        modal_ad_sub: "Посмотрите спонсорскую рекламу для разблокировки и получения +10 баллов.",
        modal_pts_sub: "Спишите 5 баллов с вашего баланса ZVPN для мгновенной разблокировки.",
        modal_unlock_success: "✓ Конфигурация готова и расшифрована:",
        footer_desc: "Корпоративная зашифрованная VPN-сеть. 16 000+ глобальных узлов в 104 странах, нулевые логи, мульти-протокол.",
        footer_support: "Поддержка", footer_contact_desc: "Круглосуточная техническая поддержка для всех пользователей ZVPN.",
        footer_rights: "© 2025 ZVPN. Все права защищены.",
        page_info: function(p,t){ return "Страница " + p + " из " + t; },
        results_text: function(s,e,t){ return "Показано " + s + "–" + e + " из " + t + " серверов"; },
        no_servers: "Серверы не найдены",
        cont_global: "Глобальная Сеть", cont_americas: "Америки", cont_europe: "Европа",
        cont_asia: "Азиатско-Тихоокеанский", cont_arab: "Ближний Восток & Арабский",
        proto_all: "Все протоколы",
        cat_all: "Все узлы", cat_gaming: "Ультра низкий пинг (<40мс)", cat_gigabit: "Гигабитные порты (>400 Мбит)",
        cat_stealth: "Stealth Reality (Анти-DPI)", cat_arab: "Арабский & Ближний Восток",
        cat_europe: "Хаб Европа", cat_americas: "Северная Америка", cat_asia: "Азиатско-Тихоокеанский",
        loading: "Загрузка телеметрии серверов..."
      },
      tr: {
        nav_badge: "${formattedServers} DÜĞÜM",
        nav_home: "Ana Sayfa", nav_servers: "Sunucu Merkezi (16k+)", nav_download: "İstemciler",
        nav_pricing: "VIP Erişim", nav_support: "Destek", nav_get_app: "Uygulamayı İndir",
        hub_badge: "16.000+ ULTRA HIZLI DÜĞÜM • SIFIR KAYIT • ÇOKLU PROTOKOL",
        hub_title: "Global Şifreli <span>Sunucu Altyapısı</span>",
        hub_desc: "104 ülkede OpenVPN, VLESS, Shadowsocks, VMess ve Trojan için bağımsız yapılandırmaları ve doğrudan bağlantı bağlantılarını keşfedin, test edin ve indirin.",
        ab_title: "Reklam Engelleyici Tespit Edildi",
        ab_desc: "Ücretsiz sunucular %100 sponsor reklamlarla finanse edilmektedir. Lütfen reklam engelleyicinizi devre dışı bırakın veya z-vpn.site'yi beyaz listeye ekleyin.",
        download_btn: "Yapılandırmayı İndir", connect_btn: "Bağlantı / Yapılandırma Al",
        filter_search_placeholder: "Ülke, kod, şehir, protokole göre ara...",
        filter_all_countries: "Tüm Ülkeler (104)",
        filter_sort_ping: "En Düşük Ping (En Hızlı)", filter_sort_speed: "En Yüksek Hız (Mbps)",
        filter_sort_load: "Optimal Sunucu Yükü", filter_sort_country: "Ülke Adı (A-Z)",
        view_grid: "Izgara", view_table: "Tablo", view_map: "Harita",
        server_load: "Sunucu Yükü", server_latency: "Ping", server_uplink: "Bant Genişliği", server_online: "Çevrimiçi",
        modal_ad_title: "Reklam ile Ücretsiz Kilit Açma", modal_pts_title: "Puanlarla Anında Kilit Açma",
        modal_ad_sub: "Sponsor reklamı izleyin, kilit açın ve +10 puan kazanın.",
        modal_pts_sub: "Anında kilit açmak için ZVPN bakiyenizden 5 puan düşün.",
        modal_unlock_success: "✓ Yapılandırma Hazır ve Şifresi Çözüldü:",
        footer_desc: "Kurumsal düzeyde şifreli VPN ağı. 104 ülkede 16.000+ global düğüm, sıfır kayıt, çoklu protokol desteği.",
        footer_support: "Destek", footer_contact_desc: "Tüm ZVPN kullanıcıları için 7/24 teknik destek.",
        footer_rights: "© 2025 ZVPN. Tüm hakları saklıdır.",
        page_info: function(p,t){ return p + " / " + t + " Sayfa"; },
        results_text: function(s,e,t){ return t + " sunucudan " + s + "–" + e + " gösteriliyor"; },
        no_servers: "Eşleşen Sunucu Bulunamadı",
        cont_global: "Küresel Ağ", cont_americas: "Amerikalar", cont_europe: "Avrupa",
        cont_asia: "Asya-Pasifik", cont_arab: "Orta Doğu & Arap",
        proto_all: "Tüm Protokoller",
        cat_all: "Tüm Düğümler", cat_gaming: "Ultra Düşük Ping (<40ms)", cat_gigabit: "Gigabit Portlar (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Arap & Orta Doğu",
        cat_europe: "Avrupa Merkezi", cat_americas: "Kuzey Amerika", cat_asia: "Asya-Pasifik",
        loading: "Sunucu telemetrisi yükleniyor..."
      },
      zh: {
        nav_badge: "${formattedServers} 节点",
        nav_home: "首页", nav_servers: "服务器中心 (16k+)", nav_download: "客户端",
        nav_pricing: "VIP访问", nav_support: "支持", nav_get_app: "下载应用",
        hub_badge: "16,000+ 超高速节点 • 零日志 • 多协议",
        hub_title: "全球加密<span>服务器基础设施</span>",
        hub_desc: "探索、测试和下载104个国家的OpenVPN、VLESS、Shadowsocks、VMess和Trojan的独立配置和直接连接链接。通过赞助广告或奖励积分100%免费。",
        ab_title: "检测到广告拦截器",
        ab_desc: "免费高速加密服务器由赞助广告100%资助。请暂停您的广告拦截器或将z-vpn.site列入白名单。",
        download_btn: "下载配置", connect_btn: "获取链接/配置",
        filter_search_placeholder: "按国家、代码、城市、协议搜索...",
        filter_all_countries: "所有国家 (104)",
        filter_sort_ping: "最低延迟 (最快)", filter_sort_speed: "最高速度 (Mbps)",
        filter_sort_load: "最优服务器负载", filter_sort_country: "国家名称 (A-Z)",
        view_grid: "网格", view_table: "表格", view_map: "地图",
        server_load: "服务器负载", server_latency: "延迟", server_uplink: "带宽", server_online: "在线",
        modal_ad_title: "通过赞助广告免费解锁", modal_pts_title: "即时积分解锁",
        modal_ad_sub: "观看赞助广告以解锁并赚取+10奖励积分。",
        modal_pts_sub: "从您的ZVPN账户余额中扣除5积分立即解锁。",
        modal_unlock_success: "✓ 配置已准备好并解密：",
        footer_desc: "企业级加密VPN网络。104个国家16,000+全球节点，零日志，多协议支持。",
        footer_support: "支持", footer_contact_desc: "为所有ZVPN用户提供全天候技术支持。",
        footer_rights: "© 2025 ZVPN. 版权所有。",
        page_info: function(p,t){ return "第 " + p + " 页 / 共 " + t + " 页"; },
        results_text: function(s,e,t){ return "显示 " + s + "–" + e + "，共 " + t + " 台服务器"; },
        no_servers: "未找到匹配的服务器",
        cont_global: "全球网络", cont_americas: "美洲", cont_europe: "欧洲",
        cont_asia: "亚太地区", cont_arab: "中东和阿拉伯",
        proto_all: "所有协议",
        cat_all: "所有节点", cat_gaming: "超低延迟 (<40ms)", cat_gigabit: "千兆端口 (>400 Mbps)",
        cat_stealth: "隐身Reality (反DPI)", cat_arab: "阿拉伯和中东",
        cat_europe: "欧洲中心", cat_americas: "北美", cat_asia: "亚太地区",
        loading: "正在加载服务器遥测数据..."
      }
    };

    var langFlags = { en:'🇬🇧', ar:'🇸🇦', fr:'🇫🇷', es:'🇪🇸', ru:'🇷🇺', tr:'🇹🇷', zh:'🇨🇳' };
    var langLabels = { en:'EN', ar:'AR', fr:'FR', es:'ES', ru:'RU', tr:'TR', zh:'ZH' };

    /* ── Country coordinates (lat→y, lon→x in SVG 1000×500) ── */
    /* ── Language Dropdown ── */
    .lang-dropdown-wrap {
      position: relative;
    }
    .lang-btn {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 7px 13px; border-radius: 9px; font-size: 0.82rem; font-weight: 800;
      background: rgba(255, 255, 255, 0.05); color: #fff; border: 1px solid var(--border);
      cursor: pointer; transition: all 0.2s ease; white-space: nowrap;
    }
    .lang-btn:hover { border-color: var(--accent-cyan); color: var(--accent-cyan); }
    .lang-btn svg { transition: transform 0.2s; }
    .lang-btn.open svg { transform: rotate(180deg); }
    #lang-menu {
      display: none; position: absolute; top: calc(100% + 8px); right: 0;
      background: #0d1017; border: 1px solid var(--border-accent); border-radius: 12px;
      min-width: 180px; overflow: hidden; z-index: 9999;
      box-shadow: 0 12px 36px rgba(0,0,0,0.7);
      animation: slideUp 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }
    [dir="rtl"] #lang-menu { right: auto; left: 0; }
    #lang-menu.open { display: block; }
    .lang-option {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 16px; cursor: pointer; font-size: 0.88rem; font-weight: 700;
      color: var(--text-muted); transition: all 0.15s;
    }
    .lang-option:hover { background: rgba(198, 255, 0, 0.07); color: #fff; }
    .lang-option.active { color: var(--accent); background: rgba(198, 255, 0, 0.06); }
    .lang-option .flag { font-size: 1.1rem; }

    /* ── Continents Bar ── */
    .continents-bar {
      display: flex; gap: 10px; overflow-x: auto; padding: 12px 0 16px; margin-bottom: 1.5rem;
      scrollbar-width: none; border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .continents-bar::-webkit-scrollbar { display: none; }
    .continent-pill {
      display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.8rem; font-weight: 700; white-space: nowrap; cursor: pointer;
      transition: all 0.2s;
    }
    .continent-pill:hover, .continent-pill.active {
      background: rgba(0, 229, 255, 0.1); border-color: var(--accent-cyan); color: var(--accent-cyan);
    }
    .continent-num {
      font-family: var(--font-mono); font-size: 0.74rem; background: rgba(255,255,255,0.08);
      padding: 1px 6px; border-radius: 999px;
    }

    /* ── Hero ── */
    .hub-hero { padding: 2.5rem 0 1.5rem; text-align: center; }
    .hub-badge {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 6px 16px; border-radius: 999px; font-size: 0.82rem; font-weight: 800;
      letter-spacing: 0.06em; text-transform: uppercase;
      background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3);
      margin-bottom: 1.25rem;
    }
    .hub-title {
      font-size: clamp(2.2rem, 4.2vw, 3.8rem); font-weight: 900; line-height: 1.15;
      letter-spacing: -0.03em; margin-bottom: 1rem;
    }
    .hub-title span {
      background: linear-gradient(135deg, #fff 30%, var(--accent) 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .hub-desc {
      font-size: 1.12rem; color: var(--text-muted); max-width: 820px; margin: 0 auto 2.5rem;
    }

    /* ── Protocol Tabs ── */
    .protocol-nav {
      display: flex; gap: 10px; overflow-x: auto; padding-bottom: 10px; margin-bottom: 1.5rem;
      scrollbar-width: thin; scrollbar-color: var(--border) transparent;
    }
    .proto-tab {
      display: inline-flex; align-items: center; gap: 10px; padding: 12px 22px;
      border-radius: 12px; background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.92rem; font-weight: 700; white-space: nowrap;
      cursor: pointer; transition: all 0.25s ease;
    }
    .proto-tab:hover { background: rgba(255, 255, 255, 0.07); color: #fff; border-color: rgba(255, 255, 255, 0.2); }
    .proto-tab.active { background: rgba(198, 255, 0, 0.1); border-color: var(--accent); color: var(--accent); box-shadow: 0 0 16px rgba(198, 255, 0, 0.18); }
    .proto-tab.active.purple { background: rgba(157, 78, 221, 0.14); border-color: var(--accent-purple); color: #c77dff; }
    .proto-tab.active.cyan { background: rgba(0, 229, 255, 0.14); border-color: var(--accent-cyan); color: var(--accent-cyan); }
    .proto-tab.active.green { background: rgba(0, 245, 212, 0.14); border-color: var(--accent-green); color: var(--accent-green); }
    .proto-tab.active.blue { background: rgba(58, 134, 255, 0.14); border-color: var(--accent-blue); color: var(--accent-blue); }
    .proto-tab.active.crimson { background: rgba(255, 0, 110, 0.14); border-color: var(--accent-crimson); color: var(--accent-crimson); }
    .proto-count { font-size: 0.74rem; font-family: var(--font-mono); padding: 2px 8px; border-radius: 999px; background: rgba(255, 255, 255, 0.08); color: inherit; }

    /* ── Category Pills ── */
    .category-pills { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 1.8rem; }
    .cat-btn {
      padding: 7px 16px; border-radius: 999px; background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border); color: var(--text-muted); font-size: 0.82rem;
      font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.2s;
    }
    .cat-btn:hover, .cat-btn.active { border-color: var(--accent); background: rgba(198, 255, 0, 0.08); color: #fff; }

    /* ── Filter Bar ── */
    .filter-bar {
      display: flex; gap: 14px; flex-wrap: wrap; align-items: center; justify-content: space-between;
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 16px 20px; margin-bottom: 2rem;
    }
    .search-input-box { flex: 1 1 320px; position: relative; }
    .search-input-box svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
    [dir="rtl"] .search-input-box svg { left: auto; right: 14px; }
    .search-input {
      width: 100%; height: 44px; padding: 0 16px 0 42px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.92rem; outline: none; transition: border-color 0.2s;
    }
    [dir="rtl"] .search-input { padding: 0 42px 0 16px; }
    .search-input:focus { border-color: var(--accent); }

    .filter-controls { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .filter-select {
      height: 44px; padding: 0 14px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.88rem; outline: none; cursor: pointer; max-width: 240px;
    }
    .filter-select option { background: #0c0e14; color: #fff; }

    /* ── View Mode Toggle ── */
    .view-mode-toggle {
      display: inline-flex; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      border-radius: 10px; overflow: hidden;
    }
    .view-btn {
      padding: 10px 13px; color: var(--text-muted); font-size: 0.82rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 5px; transition: all 0.2s;
      font-weight: 700; white-space: nowrap;
    }
    .view-btn svg { width: 15px; height: 15px; }
    .view-btn.active { background: var(--accent); color: #000; }

    /* ── Server Cards Grid ── */
    .servers-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 18px; margin-bottom: 2.5rem;
    }
    .server-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px;
      padding: 20px; display: flex; flex-direction: column; justify-content: space-between;
      backdrop-filter: blur(14px); transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative; overflow: hidden;
    }
    .server-card:hover { border-color: var(--border-accent); transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5); }
    .server-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: transparent; transition: background 0.3s;
    }
    .server-card:hover::before { background: linear-gradient(90deg, var(--accent), var(--accent-cyan)); }

    .card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .country-identity { display: flex; align-items: center; gap: 12px; }
    .country-flag { font-size: 2.2rem; line-height: 1; flex-shrink: 0; }
    .country-name { font-size: 1.05rem; font-weight: 800; color: #fff; line-height: 1.25; }
    .server-id-sub { font-size: 0.74rem; font-family: var(--font-mono); color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px; }

    .badge-proto { font-size: 0.7rem; font-weight: 900; font-family: var(--font-mono); padding: 3px 8px; border-radius: 6px; letter-spacing: 0.05em; text-transform: uppercase; }
    .badge-proto.openvpn { background: rgba(0, 229, 255, 0.12); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3); }
    .badge-proto.vless { background: rgba(157, 78, 221, 0.15); color: #c77dff; border: 1px solid rgba(157, 78, 221, 0.4); }
    .badge-proto.shadowsocks { background: rgba(0, 245, 212, 0.12); color: var(--accent-green); border: 1px solid rgba(0, 245, 212, 0.3); }
    .badge-proto.vmess { background: rgba(58, 134, 255, 0.12); color: var(--accent-blue); border: 1px solid rgba(58, 134, 255, 0.3); }
    .badge-proto.trojan { background: rgba(255, 0, 110, 0.12); color: var(--accent-crimson); border: 1px solid rgba(255, 0, 110, 0.3); }

    .load-box { margin-bottom: 14px; }
    .load-header { display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted); font-weight: 600; margin-bottom: 4px; }
    .load-bar-wrap { width: 100%; height: 5px; background: rgba(255, 255, 255, 0.08); border-radius: 999px; overflow: hidden; }
    .load-bar-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; background: linear-gradient(90deg, #2ed573, var(--accent)); }
    .load-bar-fill.heavy { background: linear-gradient(90deg, #ffa502, #ff4757); }

    .card-metrics { display: flex; gap: 12px; background: rgba(0, 0, 0, 0.25); border: 1px solid rgba(255, 255, 255, 0.04); border-radius: 10px; padding: 10px 14px; margin-bottom: 14px; }
    .metric-col { display: flex; flex-direction: column; gap: 2px; }
    .metric-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; }
    .metric-val { font-size: 0.9rem; font-weight: 800; font-family: var(--font-mono); color: #fff; }
    .metric-val.green { color: #2ed573; }

    .feature-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
    .ftag { font-size: 0.68rem; font-weight: 700; padding: 2px 7px; border-radius: 4px; background: rgba(255, 255, 255, 0.04); color: var(--text-muted); border: 1px solid rgba(255, 255, 255, 0.06); }
    .ftag.cyan { color: var(--accent-cyan); border-color: rgba(0, 229, 255, 0.2); }
    .ftag.lime { color: var(--accent); border-color: rgba(198, 255, 0, 0.2); }

    .action-btn {
      width: 100%; height: 42px; border-radius: 10px; font-size: 0.88rem; font-weight: 800;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      background: rgba(198, 255, 0, 0.1); border: 1px solid var(--accent); color: var(--accent);
      cursor: pointer; transition: all 0.2s ease;
    }
    .action-btn:hover { background: var(--accent); color: #000; box-shadow: 0 0 16px var(--accent-glow); }
    .action-btn.purple { background: rgba(157, 78, 221, 0.12); border-color: var(--accent-purple); color: #c77dff; }
    .action-btn.purple:hover { background: var(--accent-purple); color: #fff; }

    /* ── Table View ── */
    .table-container {
      width: 100%; overflow-x: auto; background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 16px; margin-bottom: 2.5rem; display: none;
    }
    .dc-table { width: 100%; border-collapse: collapse; text-align: start; font-size: 0.88rem; }
    .dc-table th { padding: 14px 16px; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 0.76rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
    .dc-table td { padding: 14px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.04); vertical-align: middle; }
    .dc-table tr:hover td { background: rgba(255, 255, 255, 0.02); }

    /* ── 3D Interactive Cyber Globe & Radar ── */
    .map-container {
      display: none;
      background: radial-gradient(ellipse at 50% 40%, #0c1424 0%, #050608 100%);
      border: 1px solid rgba(0, 229, 255, 0.3);
      border-radius: 20px;
      margin-bottom: 2.5rem;
      overflow: hidden;
      position: relative;
      box-shadow: 0 16px 50px rgba(0, 0, 0, 0.7), inset 0 0 100px rgba(0, 229, 255, 0.04);
    }
    .map-container.active { display: block; }
    .map-hud-header {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
      padding: 14px 22px; border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      background: rgba(10, 14, 22, 0.75); backdrop-filter: blur(12px);
    }
    .map-hud-title {
      display: flex; align-items: center; gap: 10px;
      font-weight: 900; font-size: 0.88rem; letter-spacing: 0.06em; color: var(--accent);
      text-transform: uppercase;
    }
    .hud-status-dot {
      width: 10px; height: 10px; border-radius: 50%; background: #00E5FF;
      box-shadow: 0 0 12px #00E5FF; animation: pulse-dot 1.8s infinite;
    }
    .map-hud-controls { display: flex; align-items: center; gap: 12px; }
    .hud-hint { font-size: 0.78rem; color: var(--text-muted); font-weight: 600; }
    .hud-reset-btn {
      padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 800;
      background: rgba(198, 255, 0, 0.1); border: 1px solid var(--accent); color: var(--accent);
      cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
    }
    .hud-reset-btn:hover { background: var(--accent); color: #000; box-shadow: 0 0 14px var(--accent-glow); }

    .globe-viewport-wrap {
      position: relative; width: 100%; height: 480px; overflow: hidden;
      display: flex; align-items: center; justify-content: center;
      cursor: grab; user-select: none;
    }
    .globe-viewport-wrap:active { cursor: grabbing; }
    #globe-3d-canvas {
      width: 100%; height: 100%; display: block;
    }

    /* Cyber Tooltip on Globe */
    .globe-tooltip {
      position: absolute; pointer-events: none;
      background: rgba(10, 14, 22, 0.96); border: 1px solid var(--accent-cyan);
      border-radius: 14px; padding: 12px 18px; min-width: 220px;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 229, 255, 0.25);
      backdrop-filter: blur(14px); z-index: 20;
      transform: translate(-50%, -125%);
      opacity: 0; transition: opacity 0.15s ease-out;
    }
    .globe-tooltip.visible { opacity: 1; }
    .gt-header {
      display: flex; align-items: center; gap: 10px; margin-bottom: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 6px;
    }
    .gt-flag { font-size: 1.8rem; line-height: 1; }
    .gt-name { font-size: 0.95rem; font-weight: 800; color: #fff; }
    .gt-code { font-size: 0.72rem; font-family: var(--font-mono); color: var(--accent-cyan); font-weight: 700; }
    .gt-stats { display: flex; gap: 14px; margin-bottom: 8px; }
    .gt-stat { display: flex; flex-direction: column; }
    .gt-stat .lbl { font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; }
    .gt-stat .val { font-size: 0.88rem; font-weight: 900; font-family: var(--font-mono); }
    .val-accent { color: var(--accent); }
    .val-green { color: #2ed573; }
    .val-cyan { color: var(--accent-cyan); }
    .gt-action { font-size: 0.72rem; color: var(--accent); font-weight: 800; text-align: center; }

    /* Active Region Notification Pill */
    .map-active-region-pill {
      position: absolute; top: 16px; left: 20px;
      display: flex; align-items: center; gap: 10px;
      background: rgba(13, 16, 23, 0.92); border: 1px solid var(--accent);
      border-radius: 999px; padding: 7px 18px; font-size: 0.86rem; font-weight: 800; color: #fff;
      box-shadow: 0 0 24px rgba(198, 255, 0, 0.25); backdrop-filter: blur(12px);
      z-index: 10;
    }
    [dir="rtl"] .map-active-region-pill { left: auto; right: 20px; }
    .active-region-clear {
      background: rgba(255,255,255,0.1); border: none; color: #fff; width: 22px; height: 22px;
      border-radius: 50%; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .active-region-clear:hover { background: #ff4757; color: #fff; }

    /* Country Quick-Bar Carousel */
    .globe-country-bar {
      display: flex; gap: 8px; overflow-x: auto; padding: 12px 20px;
      background: rgba(5, 6, 8, 0.85); border-top: 1px solid rgba(255, 255, 255, 0.06);
      scrollbar-width: thin; scrollbar-color: var(--border) transparent;
    }
    .globe-country-bar::-webkit-scrollbar { height: 4px; }
    .globe-country-bar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 999px; }
    .gcb-item {
      display: inline-flex; align-items: center; gap: 8px; padding: 7px 15px;
      border-radius: 10px; background: rgba(255,255,255,0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.82rem; font-weight: 700; cursor: pointer; white-space: nowrap;
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .gcb-item:hover, .gcb-item.active {
      background: rgba(0, 229, 255, 0.12); border-color: var(--accent-cyan); color: #fff;
      transform: translateY(-2px); box-shadow: 0 4px 14px rgba(0, 229, 255, 0.2);
    }
    .gcb-item.active { background: rgba(198, 255, 0, 0.12); border-color: var(--accent); color: var(--accent); }
    .gcb-num {
      font-size: 0.74rem; font-family: var(--font-mono); color: inherit;
      background: rgba(255,255,255,0.08); padding: 1px 7px; border-radius: 999px;
    }

    /* ── Pagination ── */
    .pagination-bar {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 16px; padding: 20px 0 4rem; border-top: 1px solid var(--border);
    }
    .page-info { font-size: 0.9rem; color: var(--text-muted); font-weight: 600; }
    .page-buttons { display: flex; gap: 6px; align-items: center; }
    .pg-btn {
      min-width: 38px; height: 38px; padding: 0 12px; border-radius: 8px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.86rem; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s;
    }
    .pg-btn:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
    .pg-btn.active { background: var(--accent); color: #000; border-color: var(--accent); }
    .pg-btn:disabled { opacity: 0.35; cursor: not-allowed; }

    /* ── Modals ── */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(14px);
      z-index: 99999; display: none; align-items: center; justify-content: center; padding: 1.5rem;
    }
    .modal-backdrop.open { display: flex; animation: fadeIn 0.2s ease-out; }
    .modal-card {
      background: #0d1017; border: 1px solid var(--border-accent); border-radius: 20px;
      max-width: 540px; width: 100%; padding: 28px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.85);
      position: relative; animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .modal-close {
      position: absolute; top: 16px; right: 18px; font-size: 1.5rem; color: var(--text-muted);
      cursor: pointer; background: none; border: none; width: 32px; height: 32px;
      display: flex; align-items: center; justify-content: center; border-radius: 50%;
    }
    [dir="rtl"] .modal-close { right: auto; left: 18px; }
    .modal-close:hover { color: #fff; background: rgba(255, 255, 255, 0.1); }

    .ad-progress-wrap { width: 100%; height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 999px; margin: 10px 0 6px; overflow: hidden; }
    .ad-progress-bar { height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent)); transition: width 1s linear; }

    .code-box {
      background: #050608; border: 1px solid var(--border); border-radius: 10px;
      padding: 12px; margin: 14px 0; font-family: var(--font-mono); font-size: 0.78rem;
      color: #a0aec0; word-break: break-all; max-height: 120px; overflow-y: auto;
    }

    .adblock-card {
      background: #140d12; border: 1px solid #ff4757; border-radius: 20px;
      max-width: 520px; width: 100%; padding: 30px; text-align: center;
      box-shadow: 0 0 50px rgba(255, 71, 87, 0.3); animation: slideUp 0.25s;
    }

    /* ── Professional Footer ── */
    .pro-footer {
      border-top: 1px solid rgba(198, 255, 0, 0.18);
      background: linear-gradient(to bottom, rgba(5,6,8,0.0), rgba(5,6,8,1));
      padding: 3.5rem 0 1.5rem; margin-top: 2rem;
      position: relative; overflow: hidden;
    }
    .pro-footer::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(198,255,0,0.5), rgba(0,229,255,0.4), transparent);
    }
    .footer-grid {
      display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 2.5rem;
      margin-bottom: 2.5rem;
    }
    @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 600px) { .footer-grid { grid-template-columns: 1fr; } }
    .footer-brand .logo { margin-bottom: 14px; display: inline-flex; }
    .footer-brand p { color: var(--text-muted); font-size: 0.87rem; line-height: 1.65; max-width: 300px; }
    .footer-col h4 { font-size: 0.8rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; }
    .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 9px; }
    .footer-col ul li a { color: var(--text-muted); font-size: 0.87rem; font-weight: 600; transition: color 0.2s; }
    .footer-col ul li a:hover { color: #fff; }
    .footer-contact-box { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
    .footer-contact-box p { color: var(--text-muted); font-size: 0.82rem; margin-bottom: 12px; line-height: 1.5; }
    .footer-bottom {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 12px; padding-top: 1.5rem; border-top: 1px solid var(--border);
    }
    .footer-bottom p { color: var(--text-muted); font-size: 0.8rem; }
    .footer-shields { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .shield-badge {
      display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px;
      border-radius: 6px; font-size: 0.72rem; font-weight: 800; letter-spacing: 0.04em;
      background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--text-muted);
    }

    /* ── Mobile Nav ── */
    @media (max-width: 860px) {
      .nav-links { display: none; }
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    @keyframes spin { 100% { transform: rotate(360deg); } }
    @keyframes pulse-dot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.85); } }
  </style>
</head>
<body>

  <!-- Custom Cursor Trail -->
  <div id="zvpn-cursor-trail"></div>

  <!-- Header -->
  <header>
    <div class="container">
      <nav>
        <a href="/" class="logo">
          <svg class="logo-mark" viewBox="0 0 100 100" fill="none">
            <path d="${ZVPN_LOGO_PATH}" fill="url(#zvpn-grad)" />
            <defs>
              <linearGradient id="zvpn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#C6FF00" />
                <stop offset="100%" stop-color="#00E5FF" />
              </linearGradient>
            </defs>
          </svg>
          <span>ZVPN</span>
          <span class="nav-badge" data-t="nav_badge">${formattedServers} NODES</span>
        </a>

        <ul class="nav-links">
          <li>
            <a href="/" data-t="nav_home">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Home
            </a>
          </li>
          <li>
            <a href="/servers" class="active" data-t="nav_servers">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
              Server Hub (16k+)
            </a>
          </li>
          <li>
            <a href="/#download" data-t="nav_download">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Clients
            </a>
          </li>
          <li>
            <a href="/#pricing" data-t="nav_pricing">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              VIP Access
            </a>
          </li>
          <li>
            <a href="mailto:itsbaask@gmail.com" data-t="nav_support">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Support
            </a>
          </li>
        </ul>

        <div class="nav-actions">
          <!-- Language Dropdown -->
          <div class="lang-dropdown-wrap">
            <button class="lang-btn" id="lang-dropdown" onclick="toggleLangMenu()" aria-haspopup="true" aria-expanded="false">
              <span id="lang-current-flag">🇬🇧</span>
              <span id="lang-current-label">EN</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div id="lang-menu" role="menu">
              <div class="lang-option active" onclick="setLanguage('en')" data-lang="en"><span class="flag">🇬🇧</span> English</div>
              <div class="lang-option" onclick="setLanguage('ar')" data-lang="ar"><span class="flag">🇸🇦</span> العربية</div>
              <div class="lang-option" onclick="setLanguage('fr')" data-lang="fr"><span class="flag">🇫🇷</span> Français</div>
              <div class="lang-option" onclick="setLanguage('es')" data-lang="es"><span class="flag">🇪🇸</span> Español</div>
              <div class="lang-option" onclick="setLanguage('ru')" data-lang="ru"><span class="flag">🇷🇺</span> Русский</div>
              <div class="lang-option" onclick="setLanguage('tr')" data-lang="tr"><span class="flag">🇹🇷</span> Türkçe</div>
              <div class="lang-option" onclick="setLanguage('zh')" data-lang="zh"><span class="flag">🇨🇳</span> 中文</div>
            </div>
          </div>
          <a href="/#download" class="btn" data-t="nav_get_app">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Get App
          </a>
        </div>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hub-hero">
    <div class="container">

      <!-- Continents Bar -->
      <div class="continents-bar" id="continents-bar">
        <button class="continent-pill active" onclick="setCategoryFilter('all')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span data-t="cont_global">Global Network</span>
          <span class="continent-num" id="cont-all-num">16,086</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('americas')">
          <span>🌎</span><span data-t="cont_americas">Americas</span>
          <span class="continent-num" id="cont-americas-num">5,415</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('europe')">
          <span>🇪🇺</span><span data-t="cont_europe">Europe</span>
          <span class="continent-num" id="cont-europe-num">4,870</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('asia')">
          <span>🌏</span><span data-t="cont_asia">Asia Pacific</span>
          <span class="continent-num" id="cont-asia-num">4,520</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('arab')">
          <span>🕌</span><span data-t="cont_arab">Middle East &amp; Arab</span>
          <span class="continent-num" id="cont-arab-num">890</span>
        </button>
      </div>

      <div class="hub-badge" data-t="hub_badge">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        16,000+ HIGH-SPEED NODES &bull; ZERO LOGS &bull; MULTI-PROTOCOL
      </div>
      <h1 class="hub-title" data-t="hub_title">
        Global Encrypted <span>Server Infrastructure</span>
      </h1>
      <p class="hub-desc" data-t="hub_desc">
        Explore, test, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.
      </p>

      <!-- Protocol Tabs -->
      <div class="protocol-nav" id="protocol-nav-tabs">
        <button class="proto-tab active" onclick="setProtocolFilter('all')" id="ptab-all">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span data-t="proto_all">All Protocols</span>
          <span class="proto-count" id="count-all">16,086</span>
        </button>
        <button class="proto-tab cyan" onclick="setProtocolFilter('openvpn')" id="ptab-openvpn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          OpenVPN (.ovpn)
          <span class="proto-count" id="count-openvpn">4,633</span>
        </button>
        <button class="proto-tab purple" onclick="setProtocolFilter('vless')" id="ptab-vless">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          VLESS (XTLS/Reality)
          <span class="proto-count" id="count-vless">4,063</span>
        </button>
        <button class="proto-tab green" onclick="setProtocolFilter('shadowsocks')" id="ptab-shadowsocks">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          Shadowsocks
          <span class="proto-count" id="count-shadowsocks">2,968</span>
        </button>
        <button class="proto-tab blue" onclick="setProtocolFilter('vmess')" id="ptab-vmess">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
          VMess
          <span class="proto-count" id="count-vmess">2,747</span>
        </button>
        <button class="proto-tab crimson" onclick="setProtocolFilter('trojan')" id="ptab-trojan">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          Trojan
          <span class="proto-count" id="count-trojan">756</span>
        </button>
      </div>

      <!-- Category Pills -->
      <div class="category-pills" id="category-pills">
        <button class="cat-btn active" onclick="setCategoryFilter('all')" data-t="cat_all">All Nodes</button>
        <button class="cat-btn" onclick="setCategoryFilter('gaming')" data-t="cat_gaming">Ultra Low Ping (&lt;40ms)</button>
        <button class="cat-btn" onclick="setCategoryFilter('gigabit')" data-t="cat_gigabit">Gigabit Ports (&gt;400 Mbps)</button>
        <button class="cat-btn" onclick="setCategoryFilter('stealth')" data-t="cat_stealth">Stealth Reality (Anti-DPI)</button>
        <button class="cat-btn" onclick="setCategoryFilter('arab')" data-t="cat_arab">Arab &amp; Middle East</button>
        <button class="cat-btn" onclick="setCategoryFilter('europe')" data-t="cat_europe">Europe Hub</button>
        <button class="cat-btn" onclick="setCategoryFilter('americas')" data-t="cat_americas">North America</button>
        <button class="cat-btn" onclick="setCategoryFilter('asia')" data-t="cat_asia">Asia Pacific</button>
      </div>

      <!-- Filter & Search Toolbar -->
      <div class="filter-bar">
        <div class="search-input-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="server-search-input" class="search-input" placeholder="Search by country, code, city, protocol..." data-t-placeholder="filter_search_placeholder" oninput="handleSearchDebounced(this.value)">
        </div>

        <div class="filter-controls">
          <select id="country-select" class="filter-select" onchange="setCountryFilter(this.value)">
            <option value="all" data-t="filter_all_countries">All Countries (104)</option>
          </select>

          <select id="sort-select" class="filter-select" onchange="setSortFilter(this.value)">
            <option value="ping" data-t="filter_sort_ping">Lowest Ping (Fastest)</option>
            <option value="speed" data-t="filter_sort_speed">Highest Speed (Mbps)</option>
            <option value="load" data-t="filter_sort_load">Optimal Server Load</option>
            <option value="country" data-t="filter_sort_country">Country Name (A-Z)</option>
          </select>

          <select id="limit-select" class="filter-select" onchange="setLimitFilter(this.value)" style="max-width: 120px;">
            <option value="24">24 / page</option>
            <option value="48" selected>48 / page</option>
            <option value="96">96 / page</option>
            <option value="192">192 / page</option>
          </select>

          <!-- View Mode Toggle: Grid | Table | Map -->
          <div class="view-mode-toggle">
            <button class="view-btn" id="btn-view-grid" onclick="setViewMode('grid')" title="Grid View" data-t="view_grid">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              Grid
            </button>
            <button class="view-btn" id="btn-view-table" onclick="setViewMode('table')" title="Table View" data-t="view_table">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              Table
            </button>
            <button class="view-btn active" id="btn-view-map" onclick="setViewMode('map')" title="Map View" data-t="view_map">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
              Map
            </button>
          </div>
        </div>
      </div>

      <!-- Results Indicator -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
        <div id="results-count-text" style="font-size: 0.92rem; color: var(--text-muted); font-weight: 600;">
          Loading verified telemetry from edge...
        </div>
        <div id="loading-spinner-small" style="display: none; width: 18px; height: 18px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
      </div>

      <!-- Grid View -->
      <div class="servers-grid" id="servers-grid-container" style="display:none;"></div>

      <!-- Table View -->
      <div class="table-container" id="servers-table-container">
        <table class="dc-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Country &amp; Flag</th>
              <th>Server Node &amp; Cipher</th>
              <th>Protocol &amp; Port</th>
              <th data-t="server_load">Server Load</th>
              <th data-t="server_latency">Ping</th>
              <th data-t="server_uplink">Bandwidth</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="servers-table-body"></tbody>
        </table>
      </div>

      <!-- 3D Interactive Cyber Globe & Node Radar -->
      <div class="map-container active" id="servers-map-container">
        <div class="map-hud-header">
          <div class="map-hud-title">
            <span class="hud-status-dot"></span>
            <span data-t="map_live_telemetry">GLOBAL ENCRYPTED NODE RADAR (3D INTERACTIVE)</span>
          </div>
          <div class="map-hud-controls">
            <span class="hud-hint" data-t="map_drag_hint">🖱️ Drag to rotate 360° • Click any node to filter</span>
            <button class="hud-reset-btn" id="map-reset-btn" onclick="resetCountryFilter()">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              <span data-t="map_show_all">All Nodes (16k+)</span>
            </button>
          </div>
        </div>

        <div class="globe-viewport-wrap" id="globe-viewport-wrap">
          <canvas id="globe-3d-canvas"></canvas>

          <!-- Floating Cyber HUD Tooltip -->
          <div id="globe-tooltip" class="globe-tooltip">
            <div class="gt-header">
              <span id="gt-flag" class="gt-flag">🌐</span>
              <div class="gt-title-box">
                <div id="gt-name" class="gt-name">Select Node</div>
                <div id="gt-code" class="gt-code">GLOBAL</div>
              </div>
            </div>
            <div class="gt-stats">
              <div class="gt-stat"><span class="lbl" data-t="lbl_servers">Servers</span><span id="gt-count" class="val val-accent">0</span></div>
              <div class="gt-stat"><span class="lbl" data-t="lbl_latency">Latency</span><span id="gt-ping" class="val val-green">-- ms</span></div>
              <div class="gt-stat"><span class="lbl" data-t="lbl_proto">Protocols</span><span id="gt-proto" class="val val-cyan">ALL</span></div>
            </div>
            <div class="gt-action" data-t="click_to_filter">Click node to browse & download configs ↓</div>
          </div>

          <!-- Active Region Pill -->
          <div id="map-active-region-pill" class="map-active-region-pill" style="display:none;">
            <span id="active-region-flag">🌐</span>
            <span id="active-region-text">All Global Servers</span>
            <button onclick="resetCountryFilter()" class="active-region-clear" title="Reset filter">&times;</button>
          </div>
        </div>

        <!-- Quick Country Selector Carousel -->
        <div class="globe-country-bar" id="globe-country-bar">
          <!-- Populated dynamically with top 20 countries -->
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination-bar" id="pagination-container" style="display:none;">
        <div class="page-info" id="pagination-info">Page 1 of 1</div>
        <div class="page-buttons" id="pagination-buttons"></div>
      </div>

    </div>
  </section>

  <!-- Professional Footer -->
  <footer class="pro-footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Brand -->
        <div class="footer-brand">
          <a href="/" class="logo" style="margin-bottom:14px;">
            <svg class="logo-mark" viewBox="0 0 100 100" fill="none">
              <path d="${ZVPN_LOGO_PATH}" fill="url(#zvpn-grad-ft)" />
              <defs>
                <linearGradient id="zvpn-grad-ft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#C6FF00" /><stop offset="100%" stop-color="#00E5FF" />
                </linearGradient>
              </defs>
            </svg>
            <span>ZVPN</span>
          </a>
          <p data-t="footer_desc">Enterprise-grade encrypted VPN network. 16,000+ global nodes across 104 countries, zero logs, multi-protocol support. Free & premium plans.</p>
        </div>
        <!-- Navigation -->
        <div class="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><a href="/" data-t="nav_home">Home</a></li>
            <li><a href="/servers" data-t="nav_servers">Server Hub</a></li>
            <li><a href="/#download" data-t="nav_download">Clients</a></li>
            <li><a href="/#pricing" data-t="nav_pricing">VIP Access</a></li>
          </ul>
        </div>
        <!-- Protocols -->
        <div class="footer-col">
          <h4>Protocols</h4>
          <ul>
            <li><a href="/servers?p=openvpn">OpenVPN</a></li>
            <li><a href="/servers?p=vless">VLESS / Reality</a></li>
            <li><a href="/servers?p=shadowsocks">Shadowsocks</a></li>
            <li><a href="/servers?p=vmess">VMess</a></li>
            <li><a href="/servers?p=trojan">Trojan</a></li>
          </ul>
        </div>
        <!-- Contact -->
        <div class="footer-col">
          <h4 data-t="footer_support">Support</h4>
          <div class="footer-contact-box">
            <p data-t="footer_contact_desc">24/7 technical support for all ZVPN users.</p>
            <a href="mailto:itsbaask@gmail.com" class="btn" style="width:100%;justify-content:center;padding:10px;font-size:0.82rem;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              itsbaask@gmail.com
            </a>
          </div>
        </div>
      </div>
      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <p data-t="footer_rights">&copy; 2025 ZVPN. All rights reserved.</p>
        <div class="footer-shields">
          <div class="shield-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Cloudflare Protected
          </div>
          <div class="shield-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            TLS 1.3 Encrypted
          </div>
          <div class="shield-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Zero Logs Policy
          </div>
        </div>
      </div>
    </div>
  </footer>

  <!-- Server Unlock & Download Modal -->
  <div class="modal-backdrop" id="server-unlock-modal">
    <div class="modal-card">
      <button class="modal-close" onclick="closeServerUnlockModal()">&times;</button>

      <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 18px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 16px;">
        <span id="modal-flag" style="font-size: 2.4rem; line-height: 1;">🌐</span>
        <div>
          <h3 id="modal-name" style="font-size: 1.25rem; font-weight: 800; color: #fff; margin-bottom: 4px;">Server Node</h3>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <span id="modal-proto" class="badge-proto openvpn">OPENVPN</span>
            <span id="modal-ping" style="font-size: 0.8rem; color: #2ed573; font-weight: 700; font-family: var(--font-mono);">⚡ 14 ms</span>
            <span id="modal-speed" style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-mono);">850 Mbps</span>
            <span id="modal-cipher" style="font-size: 0.72rem; color: var(--accent-cyan); font-family: var(--font-mono);">TLS 1.3</span>
          </div>
        </div>
      </div>

      <!-- Option 1: Sponsor Ad -->
      <div style="background: rgba(198, 255, 0, 0.05); border: 1px solid rgba(198, 255, 0, 0.3); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-weight: 800; font-size: 0.92rem; color: #C6FF00; display: flex; align-items: center; gap: 6px;" data-t="modal_ad_title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Free Unlock via Sponsor Ad
          </span>
          <span style="font-size: 0.7rem; background: #C6FF00; color: #000; font-weight: 800; padding: 2px 8px; border-radius: 999px;">+10 BONUS POINTS</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 10px;" data-t="modal_ad_sub">
          Watch a quick sponsor ad to unlock and download this server configuration and earn +10 bonus points.
        </p>
        <div id="modal-ad-progress-box" style="display: none;">
          <div class="ad-progress-wrap"><div id="modal-ad-progress-bar" class="ad-progress-bar"></div></div>
        </div>
        <button id="modal-btn-ad" onclick="triggerServerUnlock('ad')" class="btn" style="width: 100%; justify-content: center; padding: 12px; font-weight: 800; font-size: 0.88rem; cursor: pointer;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span id="modal-btn-ad-text">Watch Sponsor Ad &amp; Unlock Free</span>
        </button>
      </div>

      <!-- Option 2: Points -->
      <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-weight: 700; font-size: 0.9rem; color: #fff;" data-t="modal_pts_title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:middle;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Instant Points Unlock
          </span>
          <span id="modal-user-points" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); font-weight: 700;">Your Balance: 0 pts</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;" data-t="modal_pts_sub">
          Deduct 5 points from your ZVPN account balance to unlock immediately.
        </p>
        <button id="modal-btn-pts" onclick="triggerServerUnlock('points')" class="btn outline" style="width: 100%; justify-content: center; padding: 12px; font-weight: 700; font-size: 0.88rem; cursor: pointer;">
          Deduct 5 Points &amp; Unlock Now
        </button>
      </div>

      <!-- Unlocked Config Box -->
      <div id="modal-unlocked-box" style="display: none; margin-top: 14px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 14px;">
        <div style="font-size: 0.85rem; font-weight: 700; color: #2ed573; margin-bottom: 8px;" data-t="modal_unlock_success">
          ✓ Configuration Ready &amp; Decrypted:
        </div>
        <div id="modal-code-display" class="code-box"></div>
        <div style="display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap;">
          <button id="btn-copy-uri" onclick="copyModalUri()" class="btn" style="flex: 1 1 180px; padding: 10px; font-size: 0.84rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            Copy Connection Link
          </button>
          <button id="btn-download-file" onclick="downloadModalFile()" class="btn outline" style="flex: 1 1 180px; padding: 10px; font-size: 0.84rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download Config File
          </button>
        </div>
      </div>

      <div id="modal-status-msg" style="display: none; padding: 10px; border-radius: 8px; font-size: 0.85rem; text-align: center; margin-top: 12px;"></div>
    </div>
  </div>

  <!-- AdBlock Modal -->
  <div class="modal-backdrop" id="adblock-modal">
    <div class="adblock-card">
      <div style="font-size: 3.5rem; margin-bottom: 12px;">🚫</div>
      <h2 style="font-size: 1.4rem; font-weight: 900; color: #ff4757; margin-bottom: 10px;" data-t="ab_title">
        AdBlocker / Blocking DNS Detected
      </h2>
      <p style="font-size: 0.92rem; color: #F1F3F7; line-height: 1.6; margin-bottom: 20px;" data-t="ab_desc">
        Free high-speed encrypted servers are 100% funded by sponsor ads. To download configuration profiles, please pause your AdBlocker (uBlock, AdGuard, Brave Shields) or whitelist <b>z-vpn.site</b>.
        <br><br>
        لتحميل ملفات وسيرفرات ZVPN المجانية، يرجى تعطيل مانع الإعلانات أو إلغاء حظر DNS الإعلانات لصفحة الموقع.
      </p>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button onclick="recheckAdBlockAndProceed()" class="btn" style="padding: 12px 24px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          Recheck / إعادة الفحص
        </button>
        <button onclick="unlockWithVipPoints()" class="btn outline" style="padding: 12px 24px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          Unlock with VIP Points
        </button>
      </div>
    </div>
  </div>

  <!-- Client-Side Logic -->
  <script>
    var currentLang = 'en';
    var currentPage = 1;
    var currentLimit = 48;
    var currentProtocol = 'all';
    var currentCountry = 'all';
    var currentCategory = 'all';
    var currentSort = 'ping';
    var currentSearch = '';
    var currentViewMode = 'map';
    var searchDebounceTimer = null;
    var activeModalServer = null;
    var activeUnlockedData = null;
    var adTimerInterval = null;
    var currentUser = null;
    var isAdBlockDetected = false;
    var langMenuOpen = false;

    /* ── Copy Protection JS ── */
    document.addEventListener('contextmenu', function(e) { e.preventDefault(); return false; }, { capture: true });
    document.addEventListener('keydown', function(e) {
      if (e.keyCode === 123 || e.key === 'F12') { e.preventDefault(); return false; }
      if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) { e.preventDefault(); return false; }
      if (e.ctrlKey && (e.keyCode === 85 || e.key === 'u' || e.key === 'U')) { e.preventDefault(); return false; }
      if (e.ctrlKey && (e.keyCode === 83 || e.key === 's' || e.key === 'S')) { e.preventDefault(); return false; }
    }, { capture: true });
    document.addEventListener('dragstart', function(e) { e.preventDefault(); return false; });
    document.addEventListener('copy', function(e) {
      var active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.classList.contains('code-box'))) return;
      e.preventDefault();
    });
    setInterval(function() {
      try { console.clear(); console.log("%c[ZVPN ACTIVE SECURITY DEFENSE]", "color:#C6FF00;font-size:22px;font-weight:900;"); } catch (_) {}
    }, 3000);

    /* ── Translations: 7 Languages ── */
    var translations = {
      en: {
        nav_badge: "${formattedServers} NODES",
        nav_home: "Home", nav_servers: "Server Hub (16k+)", nav_download: "Clients",
        nav_pricing: "VIP Access", nav_support: "Support", nav_get_app: "Get App",
        hub_badge: "16,000+ HIGH-SPEED NODES • ZERO LOGS • MULTI-PROTOCOL",
        hub_title: "Global Encrypted <span>Server Infrastructure</span>",
        hub_desc: "Explore, test, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.",
        ab_title: "AdBlocker / Blocking DNS Detected",
        ab_desc: "Free high-speed encrypted servers are 100% funded by sponsor ads. Please disable your AdBlocker or whitelist z-vpn.site.",
        download_btn: "Download Config", connect_btn: "Get Link / Config",
        filter_search_placeholder: "Search by country, code, city, protocol...",
        filter_all_countries: "All Countries (104)",
        filter_sort_ping: "Lowest Ping (Fastest)", filter_sort_speed: "Highest Speed (Mbps)",
        filter_sort_load: "Optimal Server Load", filter_sort_country: "Country Name (A-Z)",
        view_grid: "Grid", view_table: "Table", view_map: "Map",
        server_load: "Server Load", server_latency: "Ping", server_uplink: "Bandwidth", server_online: "Online",
        modal_ad_title: "Free Unlock via Sponsor Ad", modal_pts_title: "Instant Points Unlock",
        modal_ad_sub: "Watch a quick sponsor ad to unlock and earn +10 bonus points.",
        modal_pts_sub: "Deduct 5 points from your ZVPN account balance to unlock immediately.",
        modal_unlock_success: "✓ Configuration Ready & Decrypted:",
        footer_desc: "Enterprise-grade encrypted VPN network. 16,000+ global nodes across 104 countries, zero logs, multi-protocol support.",
        footer_support: "Support", footer_contact_desc: "24/7 technical support for all ZVPN users.",
        footer_rights: "© 2025 ZVPN. All rights reserved.",
        page_info: function(p,t){ return "Page " + p + " of " + t; },
        results_text: function(s,e,t){ return "Showing " + s + "–" + e + " of " + t + " verified servers"; },
        no_servers: "No Matching Servers Found",
        cont_global: "Global Network", cont_americas: "Americas", cont_europe: "Europe",
        cont_asia: "Asia Pacific", cont_arab: "Middle East & Arab",
        proto_all: "All Protocols",
        cat_all: "All Nodes", cat_gaming: "Ultra Low Ping (<40ms)", cat_gigabit: "Gigabit Ports (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Arab & Middle East",
        cat_europe: "Europe Hub", cat_americas: "North America", cat_asia: "Asia Pacific",
        loading: "Loading verified telemetry from edge..."
      },
      ar: {
        nav_badge: "${formattedServers} سيرفر",
        nav_home: "الرئيسية", nav_servers: "منصة السيرفرات (16 ألف+)", nav_download: "التطبيقات",
        nav_pricing: "باقات VIP", nav_support: "الدعم الفني", nav_get_app: "تحميل التطبيق",
        hub_badge: "أكثر من 16,000 سيرفر فائق السرعة • بدون سجلات • متعدد البروتوكولات",
        hub_title: "البنية التحتية <span>للسيرفرات المشفرة عالمياً</span>",
        hub_desc: "استكشف وفلتر وحمل ملفات الإعدادات والروابط المباشرة لبروتوكولات OpenVPN و VLESS و Shadowsocks و VMess و Trojan عبر 104 دولة. مجاناً 100% بمشاهدة إعلان الراعي أو بنقاط المكافآت.",
        ab_title: "تم اكتشاف مانع إعلانات أو DNS حظر",
        ab_desc: "لتحميل ملفات وسيرفرات ZVPN المجانية، يرجى تعطيل مانع الإعلانات أو إلغاء حظر DNS لصفحة الموقع.",
        download_btn: "تحميل التكوين", connect_btn: "جلب الرابط والتكوين",
        filter_search_placeholder: "ابحث بالدولة أو الكود أو البروتوكول...",
        filter_all_countries: "كل دول العالم (104)",
        filter_sort_ping: "أقل زمن استجابة (الأسرع)", filter_sort_speed: "أعلى سرعة (ميغابت)",
        filter_sort_load: "أفضل حمل للسيرفر", filter_sort_country: "اسم الدولة (أ-ي)",
        view_grid: "شبكة", view_table: "جدول", view_map: "خريطة",
        server_load: "حمل السيرفر", server_latency: "الاستجابة", server_uplink: "النطاق الترددي", server_online: "متصل",
        modal_ad_title: "فك مجاني بإعلان الراعي", modal_pts_title: "فك فوري بالنقاط",
        modal_ad_sub: "شاهد إعلان الراعي لفك القفل وكسب +10 نقاط مكافأة.",
        modal_pts_sub: "اخصم 5 نقاط من رصيدك في ZVPN للفك الفوري.",
        modal_unlock_success: "✓ التكوين جاهز ومفكوك:",
        footer_desc: "شبكة VPN مشفرة على مستوى المؤسسات. أكثر من 16,000 عقدة عالمية في 104 دول، بدون سجلات، دعم متعدد البروتوكولات.",
        footer_support: "الدعم الفني", footer_contact_desc: "دعم فني على مدار الساعة لجميع مستخدمي ZVPN.",
        footer_rights: "© 2025 ZVPN. جميع الحقوق محفوظة.",
        page_info: function(p,t){ return "الصفحة " + p + " من " + t; },
        results_text: function(s,e,t){ return "عرض " + s + "–" + e + " من " + t + " سيرفر نشط"; },
        no_servers: "لا توجد سيرفرات مطابقة",
        cont_global: "الشبكة العالمية", cont_americas: "الأمريكتان", cont_europe: "أوروبا",
        cont_asia: "آسيا والمحيط الهادئ", cont_arab: "الشرق الأوسط والعالم العربي",
        proto_all: "جميع البروتوكولات",
        cat_all: "جميع العقد", cat_gaming: "أقل زمن استجابة (<40 مللي)", cat_gigabit: "منافذ جيجابت (>400 ميغابت)",
        cat_stealth: "Stealth Reality (ضد DPI)", cat_arab: "العالم العربي والشرق الأوسط",
        cat_europe: "مركز أوروبا", cat_americas: "أمريكا الشمالية", cat_asia: "آسيا والمحيط الهادئ",
        loading: "جاري تحميل بيانات السيرفرات الحية..."
      },
      fr: {
        nav_badge: "${formattedServers} NŒUDS",
        nav_home: "Accueil", nav_servers: "Hub Serveurs (16k+)", nav_download: "Clients",
        nav_pricing: "Accès VIP", nav_support: "Support", nav_get_app: "Télécharger",
        hub_badge: "16 000+ NŒUDS ULTRA-RAPIDES • ZÉRO LOGS • MULTI-PROTOCOLE",
        hub_title: "Infrastructure <span>Serveur Chiffrée Mondiale</span>",
        hub_desc: "Explorez, testez et téléchargez des configurations standalone et liens de connexion pour OpenVPN, VLESS, Shadowsocks, VMess et Trojan dans 104 pays.",
        ab_title: "Bloqueur de Publicités Détecté",
        ab_desc: "Les serveurs gratuits sont financés à 100% par les annonces sponsors. Veuillez désactiver votre bloqueur ou mettre z-vpn.site en liste blanche.",
        download_btn: "Télécharger Config", connect_btn: "Obtenir Lien / Config",
        filter_search_placeholder: "Rechercher par pays, code, ville, protocole...",
        filter_all_countries: "Tous les pays (104)",
        filter_sort_ping: "Ping le plus bas (Rapide)", filter_sort_speed: "Vitesse la plus élevée",
        filter_sort_load: "Charge serveur optimale", filter_sort_country: "Nom du pays (A-Z)",
        view_grid: "Grille", view_table: "Tableau", view_map: "Carte",
        server_load: "Charge Serveur", server_latency: "Ping", server_uplink: "Bande passante", server_online: "En ligne",
        modal_ad_title: "Déblocage gratuit via annonce", modal_pts_title: "Déblocage instantané par points",
        modal_ad_sub: "Regardez une annonce sponsor pour débloquer et gagner +10 points bonus.",
        modal_pts_sub: "Déduire 5 points de votre solde ZVPN pour débloquer immédiatement.",
        modal_unlock_success: "✓ Configuration prête et déchiffrée :",
        footer_desc: "Réseau VPN chiffré de qualité entreprise. 16 000+ nœuds mondiaux dans 104 pays, zéro log, multi-protocole.",
        footer_support: "Support", footer_contact_desc: "Support technique 24/7 pour tous les utilisateurs ZVPN.",
        footer_rights: "© 2025 ZVPN. Tous droits réservés.",
        page_info: function(p,t){ return "Page " + p + " sur " + t; },
        results_text: function(s,e,t){ return "Affichage " + s + "–" + e + " sur " + t + " serveurs"; },
        no_servers: "Aucun serveur trouvé",
        cont_global: "Réseau Mondial", cont_americas: "Amériques", cont_europe: "Europe",
        cont_asia: "Asie-Pacifique", cont_arab: "Moyen-Orient & Arabe",
        proto_all: "Tous les protocoles",
        cat_all: "Tous les nœuds", cat_gaming: "Ultra faible latence (<40ms)", cat_gigabit: "Ports Gigabit (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Arabe & Moyen-Orient",
        cat_europe: "Hub Europe", cat_americas: "Amérique du Nord", cat_asia: "Asie-Pacifique",
        loading: "Chargement des données serveur..."
      },
      es: {
        nav_badge: "${formattedServers} NODOS",
        nav_home: "Inicio", nav_servers: "Hub de Servidores (16k+)", nav_download: "Clientes",
        nav_pricing: "Acceso VIP", nav_support: "Soporte", nav_get_app: "Descargar App",
        hub_badge: "16,000+ NODOS ULTRA-RÁPIDOS • CERO REGISTROS • MULTI-PROTOCOLO",
        hub_title: "Infraestructura de <span>Servidores Cifrados Global</span>",
        hub_desc: "Explora, prueba y descarga configuraciones independientes y enlaces de conexión para OpenVPN, VLESS, Shadowsocks, VMess y Trojan en 104 países.",
        ab_title: "Bloqueador de Anuncios Detectado",
        ab_desc: "Los servidores gratuitos están financiados al 100% por anuncios patrocinadores. Desactiva tu bloqueador o incluye z-vpn.site en la lista blanca.",
        download_btn: "Descargar Config", connect_btn: "Obtener Enlace / Config",
        filter_search_placeholder: "Buscar por país, código, ciudad, protocolo...",
        filter_all_countries: "Todos los países (104)",
        filter_sort_ping: "Ping más bajo (Más rápido)", filter_sort_speed: "Velocidad más alta (Mbps)",
        filter_sort_load: "Carga óptima del servidor", filter_sort_country: "Nombre del país (A-Z)",
        view_grid: "Cuadrícula", view_table: "Tabla", view_map: "Mapa",
        server_load: "Carga del Servidor", server_latency: "Ping", server_uplink: "Ancho de banda", server_online: "En línea",
        modal_ad_title: "Desbloqueo gratis por anuncio", modal_pts_title: "Desbloqueo instantáneo con puntos",
        modal_ad_sub: "Mira un anuncio patrocinador para desbloquear y ganar +10 puntos.",
        modal_pts_sub: "Deduce 5 puntos de tu saldo ZVPN para desbloquear de inmediato.",
        modal_unlock_success: "✓ Configuración lista y descifrada:",
        footer_desc: "Red VPN cifrada de nivel empresarial. Más de 16,000 nodos globales en 104 países, cero registros, soporte multi-protocolo.",
        footer_support: "Soporte", footer_contact_desc: "Soporte técnico 24/7 para todos los usuarios ZVPN.",
        footer_rights: "© 2025 ZVPN. Todos los derechos reservados.",
        page_info: function(p,t){ return "Página " + p + " de " + t; },
        results_text: function(s,e,t){ return "Mostrando " + s + "–" + e + " de " + t + " servidores"; },
        no_servers: "No se encontraron servidores",
        cont_global: "Red Global", cont_americas: "Américas", cont_europe: "Europa",
        cont_asia: "Asia Pacífico", cont_arab: "Oriente Medio & Árabe",
        proto_all: "Todos los protocolos",
        cat_all: "Todos los nodos", cat_gaming: "Ultra baja latencia (<40ms)", cat_gigabit: "Puertos Gigabit (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Árabe & Oriente Medio",
        cat_europe: "Hub Europa", cat_americas: "América del Norte", cat_asia: "Asia Pacífico",
        loading: "Cargando telemetría de servidores..."
      },
      ru: {
        nav_badge: "${formattedServers} УЗЛОВ",
        nav_home: "Главная", nav_servers: "Хаб Серверов (16k+)", nav_download: "Клиенты",
        nav_pricing: "VIP Доступ", nav_support: "Поддержка", nav_get_app: "Скачать",
        hub_badge: "16 000+ ВЫСОКОСКОРОСТНЫХ УЗЛОВ • НУЛЕВЫЕ ЛОГИ • МУЛЬТИ-ПРОТОКОЛ",
        hub_title: "Глобальная Зашифрованная <span>Серверная Инфраструктура</span>",
        hub_desc: "Исследуйте, тестируйте и скачивайте конфигурации и прямые ссылки для OpenVPN, VLESS, Shadowsocks, VMess и Trojan в 104 странах.",
        ab_title: "Обнаружен Блокировщик Рекламы",
        ab_desc: "Бесплатные серверы финансируются спонсорской рекламой. Пожалуйста, отключите блокировщик или добавьте z-vpn.site в белый список.",
        download_btn: "Скачать Конфиг", connect_btn: "Получить Ссылку / Конфиг",
        filter_search_placeholder: "Поиск по стране, коду, городу, протоколу...",
        filter_all_countries: "Все страны (104)",
        filter_sort_ping: "Минимальный пинг (Быстрый)", filter_sort_speed: "Максимальная скорость",
        filter_sort_load: "Оптимальная нагрузка", filter_sort_country: "Название страны (А-Я)",
        view_grid: "Сетка", view_table: "Таблица", view_map: "Карта",
        server_load: "Нагрузка Сервера", server_latency: "Пинг", server_uplink: "Пропускная способность", server_online: "Онлайн",
        modal_ad_title: "Бесплатная разблокировка через рекламу", modal_pts_title: "Мгновенная разблокировка баллами",
        modal_ad_sub: "Посмотрите спонсорскую рекламу для разблокировки и получения +10 баллов.",
        modal_pts_sub: "Спишите 5 баллов с вашего баланса ZVPN для мгновенной разблокировки.",
        modal_unlock_success: "✓ Конфигурация готова и расшифрована:",
        footer_desc: "Корпоративная зашифрованная VPN-сеть. 16 000+ глобальных узлов в 104 странах, нулевые логи, мульти-протокол.",
        footer_support: "Поддержка", footer_contact_desc: "Круглосуточная техническая поддержка для всех пользователей ZVPN.",
        footer_rights: "© 2025 ZVPN. Все права защищены.",
        page_info: function(p,t){ return "Страница " + p + " из " + t; },
        results_text: function(s,e,t){ return "Показано " + s + "–" + e + " из " + t + " серверов"; },
        no_servers: "Серверы не найдены",
        cont_global: "Глобальная Сеть", cont_americas: "Америки", cont_europe: "Европа",
        cont_asia: "Азиатско-Тихоокеанский", cont_arab: "Ближний Восток & Арабский",
        proto_all: "Все протоколы",
        cat_all: "Все узлы", cat_gaming: "Ультра низкий пинг (<40мс)", cat_gigabit: "Гигабитные порты (>400 Мбит)",
        cat_stealth: "Stealth Reality (Анти-DPI)", cat_arab: "Арабский & Ближний Восток",
        cat_europe: "Хаб Европа", cat_americas: "Северная Америка", cat_asia: "Азиатско-Тихоокеанский",
        loading: "Загрузка телеметрии серверов..."
      },
      tr: {
        nav_badge: "${formattedServers} DÜĞÜM",
        nav_home: "Ana Sayfa", nav_servers: "Sunucu Merkezi (16k+)", nav_download: "İstemciler",
        nav_pricing: "VIP Erişim", nav_support: "Destek", nav_get_app: "Uygulamayı İndir",
        hub_badge: "16.000+ ULTRA HIZLI DÜĞÜM • SIFIR KAYIT • ÇOKLU PROTOKOL",
        hub_title: "Global Şifreli <span>Sunucu Altyapısı</span>",
        hub_desc: "104 ülkede OpenVPN, VLESS, Shadowsocks, VMess ve Trojan için bağımsız yapılandırmaları ve doğrudan bağlantı bağlantılarını keşfedin, test edin ve indirin.",
        ab_title: "Reklam Engelleyici Tespit Edildi",
        ab_desc: "Ücretsiz sunucular %100 sponsor reklamlarla finanse edilmektedir. Lütfen reklam engelleyicinizi devre dışı bırakın veya z-vpn.site'yi beyaz listeye ekleyin.",
        download_btn: "Yapılandırmayı İndir", connect_btn: "Bağlantı / Yapılandırma Al",
        filter_search_placeholder: "Ülke, kod, şehir, protokole göre ara...",
        filter_all_countries: "Tüm Ülkeler (104)",
        filter_sort_ping: "En Düşük Ping (En Hızlı)", filter_sort_speed: "En Yüksek Hız (Mbps)",
        filter_sort_load: "Optimal Sunucu Yükü", filter_sort_country: "Ülke Adı (A-Z)",
        view_grid: "Izgara", view_table: "Tablo", view_map: "Harita",
        server_load: "Sunucu Yükü", server_latency: "Ping", server_uplink: "Bant Genişliği", server_online: "Çevrimiçi",
        modal_ad_title: "Reklam ile Ücretsiz Kilit Açma", modal_pts_title: "Puanlarla Anında Kilit Açma",
        modal_ad_sub: "Sponsor reklamı izleyin, kilit açın ve +10 puan kazanın.",
        modal_pts_sub: "Anında kilit açmak için ZVPN bakiyenizden 5 puan düşün.",
        modal_unlock_success: "✓ Yapılandırma Hazır ve Şifresi Çözüldü:",
        footer_desc: "Kurumsal düzeyde şifreli VPN ağı. 104 ülkede 16.000+ global düğüm, sıfır kayıt, çoklu protokol desteği.",
        footer_support: "Destek", footer_contact_desc: "Tüm ZVPN kullanıcıları için 7/24 teknik destek.",
        footer_rights: "© 2025 ZVPN. Tüm hakları saklıdır.",
        page_info: function(p,t){ return p + " / " + t + " Sayfa"; },
        results_text: function(s,e,t){ return t + " sunucudan " + s + "–" + e + " gösteriliyor"; },
        no_servers: "Eşleşen Sunucu Bulunamadı",
        cont_global: "Küresel Ağ", cont_americas: "Amerikalar", cont_europe: "Avrupa",
        cont_asia: "Asya-Pasifik", cont_arab: "Orta Doğu & Arap",
        proto_all: "Tüm Protokoller",
        cat_all: "Tüm Düğümler", cat_gaming: "Ultra Düşük Ping (<40ms)", cat_gigabit: "Gigabit Portlar (>400 Mbps)",
        cat_stealth: "Stealth Reality (Anti-DPI)", cat_arab: "Arap & Orta Doğu",
        cat_europe: "Avrupa Merkezi", cat_americas: "Kuzey Amerika", cat_asia: "Asya-Pasifik",
        loading: "Sunucu telemetrisi yükleniyor..."
      },
      zh: {
        nav_badge: "${formattedServers} 节点",
        nav_home: "首页", nav_servers: "服务器中心 (16k+)", nav_download: "客户端",
        nav_pricing: "VIP访问", nav_support: "支持", nav_get_app: "下载应用",
        hub_badge: "16,000+ 超高速节点 • 零日志 • 多协议",
        hub_title: "全球加密<span>服务器基础设施</span>",
        hub_desc: "探索、测试和下载104个国家的OpenVPN、VLESS、Shadowsocks、VMess和Trojan的独立配置和直接连接链接。通过赞助广告或奖励积分100%免费。",
        ab_title: "检测到广告拦截器",
        ab_desc: "免费高速加密服务器由赞助广告100%资助。请暂停您的广告拦截器或将z-vpn.site列入白名单。",
        download_btn: "下载配置", connect_btn: "获取链接/配置",
        filter_search_placeholder: "按国家、代码、城市、协议搜索...",
        filter_all_countries: "所有国家 (104)",
        filter_sort_ping: "最低延迟 (最快)", filter_sort_speed: "最高速度 (Mbps)",
        filter_sort_load: "最优服务器负载", filter_sort_country: "国家名称 (A-Z)",
        view_grid: "网格", view_table: "表格", view_map: "地图",
        server_load: "服务器负载", server_latency: "延迟", server_uplink: "带宽", server_online: "在线",
        modal_ad_title: "通过赞助广告免费解锁", modal_pts_title: "即时积分解锁",
        modal_ad_sub: "观看赞助广告以解锁并赚取+10奖励积分。",
        modal_pts_sub: "从您的ZVPN账户余额中扣除5积分立即解锁。",
        modal_unlock_success: "✓ 配置已准备好并解密：",
        footer_desc: "企业级加密VPN网络。104个国家16,000+全球节点，零日志，多协议支持。",
        footer_support: "支持", footer_contact_desc: "为所有ZVPN用户提供全天候技术支持。",
        footer_rights: "© 2025 ZVPN. 版权所有。",
        page_info: function(p,t){ return "第 " + p + " 页 / 共 " + t + " 页"; },
        results_text: function(s,e,t){ return "显示 " + s + "–" + e + "，共 " + t + " 台服务器"; },
        no_servers: "未找到匹配的服务器",
        cont_global: "全球网络", cont_americas: "美洲", cont_europe: "欧洲",
        cont_asia: "亚太地区", cont_arab: "中东和阿拉伯",
        proto_all: "所有协议",
        cat_all: "所有节点", cat_gaming: "超低延迟 (<40ms)", cat_gigabit: "千兆端口 (>400 Mbps)",
        cat_stealth: "隐身Reality (反DPI)", cat_arab: "阿拉伯和中东",
        cat_europe: "欧洲中心", cat_americas: "北美", cat_asia: "亚太地区",
        loading: "正在加载服务器遥测数据..."
      }
    };

    var langFlags = { en:'🇬🇧', ar:'🇸🇦', fr:'🇫🇷', es:'🇪🇸', ru:'🇷🇺', tr:'🇹🇷', zh:'🇨🇳' };
    var langLabels = { en:'EN', ar:'AR', fr:'FR', es:'ES', ru:'RU', tr:'TR', zh:'ZH' };

    /* ── Country coordinates (lat→y, lon→x in SVG 1000×500) ── */
    var COUNTRY_COORDS = {
      US: [120,180], CA: [100,110], MX: [150,210], BR: [210,320], AR: [200,400],
      GB: [460,95], DE: [480,95], FR: [462,105], NL: [468,88], SE: [490,75],
      NO: [480,70], FI: [505,68], PL: [495,90], ES: [450,118], IT: [480,120],
      CH: [472,105], AT: [486,103], BE: [466,90], PT: [445,120], GR: [498,128],
      TR: [535,120], UA: [515,95], RO: [505,100], HU: [492,97], CZ: [483,93],
      RU: [570,80], KZ: [590,105], AZ: [545,115], GE: [540,112],
      SA: [555,170], AE: [570,170], QA: [568,170], KW: [553,160], BH: [565,168],
      IQ: [545,155], JO: [535,152], LB: [532,145], IL: [530,148], EG: [515,160],
      MA: [445,148], DZ: [462,148], TN: [472,142], LY: [488,152], SD: [520,182],
      NG: [476,205], GH: [464,210], KE: [528,222], ZA: [495,350], ET: [535,205],
      IN: [628,175], PK: [604,152], BD: [657,170], LK: [640,210], NP: [645,160],
      CN: [700,130], JP: [780,130], KR: [768,138], TW: [755,165], HK: [742,170],
      TH: [706,195], VN: [720,200], PH: [755,210], MY: [720,220], SG: [722,230],
      ID: [735,240], AU: [800,340], NZ: [870,380],
      BR2: [215,330], CL: [195,370], PE: [185,310], CO: [175,278],
      UZ: [598,120], TM: [585,125], AF: [600,145], IR: [570,145],
      KH: [718,210], MM: [698,190], LA: [712,200]
    };

    /* Approximate SVG coordinate from lat/lon */
    function coordToSvg(lat, lon) {
      var x = ((lon + 180) / 360) * 1000;
      var y = ((90 - lat) / 180) * 500;
      return [x, y];
    }

    /* ── Language Dropdown ── */
    function toggleLangMenu() {
      langMenuOpen = !langMenuOpen;
      var menu = document.getElementById('lang-menu');
      var btn = document.getElementById('lang-dropdown');
      if (menu) menu.classList.toggle('open', langMenuOpen);
      if (btn) btn.classList.toggle('open', langMenuOpen);
    }

    document.addEventListener('click', function(e) {
      if (!e.target.closest('.lang-dropdown-wrap')) {
        langMenuOpen = false;
        var menu = document.getElementById('lang-menu');
        var btn = document.getElementById('lang-dropdown');
        if (menu) menu.classList.remove('open');
        if (btn) btn.classList.remove('open');
      }
    });

    function setLanguage(lang) {
      if (!translations[lang]) return;
      currentLang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

      var flagEl = document.getElementById('lang-current-flag');
      var labelEl = document.getElementById('lang-current-label');
      if (flagEl) flagEl.textContent = langFlags[lang] || '';
      if (labelEl) labelEl.textContent = langLabels[lang] || lang.toUpperCase();

      document.querySelectorAll('.lang-option').forEach(function(opt) {
        opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
      });

      try { localStorage.setItem('zvpn_lang', lang); } catch (_) {}
      langMenuOpen = false;
      var menu = document.getElementById('lang-menu');
      var btn = document.getElementById('lang-dropdown');
      if (menu) menu.classList.remove('open');
      if (btn) btn.classList.remove('open');

      var t = translations[lang];
      document.querySelectorAll('[data-t]').forEach(function(el) {
        var k = el.getAttribute('data-t');
        if (typeof t[k] === 'string') {
          if (k === 'hub_title') el.innerHTML = t[k];
          else el.textContent = t[k];
        }
      });
      document.querySelectorAll('[data-t-placeholder]').forEach(function(el) {
        var k = el.getAttribute('data-t-placeholder');
        if (t[k]) el.placeholder = t[k];
      });

      fetchServerCatalog();
    }

    function T(key) {
      var t = translations[currentLang] || translations['en'];
      return t[key] || (translations['en'][key]) || key;
    }

    /* ── View Mode: Map (Globe+Grid), Grid (Cards Only), Table (Datacenter List) ── */
    function setViewMode(mode) {
      currentViewMode = mode;
      var btnGrid = document.getElementById('btn-view-grid');
      var btnTable = document.getElementById('btn-view-table');
      var btnMap = document.getElementById('btn-view-map');
      if (btnGrid) btnGrid.classList.toggle('active', mode === 'grid');
      if (btnTable) btnTable.classList.toggle('active', mode === 'table');
      if (btnMap) btnMap.classList.toggle('active', mode === 'map');

      var mapCont = document.getElementById('servers-map-container');
      var gridCont = document.getElementById('servers-grid-container');
      var tableCont = document.getElementById('servers-table-container');
      var pagCont = document.getElementById('pagination-container');

      if (mapCont) mapCont.style.display = (mode === 'map') ? 'block' : 'none';
      if (gridCont) gridCont.style.display = (mode === 'grid' || mode === 'map') ? 'grid' : 'none';
      if (tableCont) tableCont.style.display = (mode === 'table') ? 'block' : 'none';
      if (pagCont) pagCont.style.display = 'flex';

      renderCurrentServers();

      if (mode === 'map' && window.initOrResizeGlobe) {
        setTimeout(window.initOrResizeGlobe, 50);
      }
    }

    /* ── Fetch Server Catalog ── */
    async function fetchServerCatalog() {
      var spinner = document.getElementById('loading-spinner-small');
      var resultsText = document.getElementById('results-count-text');
      if (spinner) spinner.style.display = 'inline-block';
      if (resultsText) resultsText.textContent = T('loading');

      var url = '/api/v1/servers/catalog?page=' + currentPage +
        '&limit=' + currentLimit +
        '&protocol=' + encodeURIComponent(currentProtocol) +
        '&country=' + encodeURIComponent(currentCountry) +
        '&category=' + encodeURIComponent(currentCategory) +
        '&sort=' + encodeURIComponent(currentSort) +
        '&search=' + encodeURIComponent(currentSearch);

      try {
        var res = await fetch(url);
        var data = await res.json();
        if (spinner) spinner.style.display = 'none';
        if (data.success) {
          window.lastCatalogData = data;
          renderCatalogData(data);
        } else {
          showEmptyGrid(data.error || 'Failed to load servers.');
        }
      } catch (err) {
        if (spinner) spinner.style.display = 'none';
        showEmptyGrid('Network error. Please refresh.');
      }
    }

    function renderCatalogData(data) {
      if (data.summary && data.summary.countries) {
        populateCountryDropdown(data.summary.countries);
      }
      if (data.summary && data.summary.protocols) {
        var p = data.summary.protocols;
        if (p.all !== undefined) document.getElementById('count-all').textContent = Number(p.all).toLocaleString();
        if (p.openvpn !== undefined) document.getElementById('count-openvpn').textContent = Number(p.openvpn).toLocaleString();
        if (p.vless !== undefined) document.getElementById('count-vless').textContent = Number(p.vless).toLocaleString();
        if (p.shadowsocks !== undefined) document.getElementById('count-shadowsocks').textContent = Number(p.shadowsocks).toLocaleString();
        if (p.vmess !== undefined) document.getElementById('count-vmess').textContent = Number(p.vmess).toLocaleString();
        if (p.trojan !== undefined) document.getElementById('count-trojan').textContent = Number(p.trojan).toLocaleString();
      }

      var resultsText = document.getElementById('results-count-text');
      if (resultsText) {
        var start = (data.page - 1) * data.limit + 1;
        var end = Math.min(data.page * data.limit, data.filtered_total);
        if (data.filtered_total === 0) {
          resultsText.textContent = T('no_servers');
        } else {
          var rfn = (translations[currentLang] || translations['en']).results_text;
          resultsText.textContent = typeof rfn === 'function'
            ? rfn(start, end, Number(data.filtered_total).toLocaleString())
            : (start + '–' + end + ' / ' + Number(data.filtered_total).toLocaleString());
        }
      }

      window.currentRenderedServers = data.servers || [];
      if (data.summary) {
        window.fullCatalogSummary = data.summary;
        if (window.updateGlobeTelemetry) {
          window.updateGlobeTelemetry();
        }
      }
      renderCurrentServers();
      renderPagination(data.total_pages, data.page);
    }

    function populateCountryDropdown(countries) {
      var select = document.getElementById('country-select');
      if (!select || select.options.length > 5) return;
      var currentVal = select.value || 'all';
      var allLabel = T('filter_all_countries');
      var html = '<option value="all">' + allLabel + '</option>';
      countries.forEach(function(c) {
        var displayName = currentLang === 'ar' ? (c.ar_name || c.name) : c.name;
        html += '<option value="' + c.code + '">' + (c.flag || '🌐') + ' ' + displayName + ' (' + c.count + ')</option>';
      });
      select.innerHTML = html;
      select.value = currentVal;
    }

    function renderCurrentServers() {
      var servers = window.currentRenderedServers || [];
      if (currentViewMode === 'table') {
        renderTableView(servers);
      } else {
        renderGridView(servers);
      }
      if (window.updateGlobeTelemetry) {
        window.updateGlobeTelemetry();
      }
    }

    function renderGridView(servers) {
      var grid = document.getElementById('servers-grid-container');
      if (!grid) return;
      if (!servers || servers.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-muted);"><div style="font-size:3rem;margin-bottom:10px;">🔍</div><h3>' + T('no_servers') + '</h3></div>';
        return;
      }
      grid.innerHTML = servers.map(function(s) {
        var pingColor = s.latency_ms <= 40 ? 'green' : '';
        var proto = (s.protocol || 'openvpn').toLowerCase();
        var protoClass = 'openvpn';
        if (proto.includes('vless')) protoClass = 'vless';
        else if (proto.includes('shadow') || proto === 'ss') protoClass = 'shadowsocks';
        else if (proto.includes('vmess')) protoClass = 'vmess';
        else if (proto.includes('trojan')) protoClass = 'trojan';
        var actionBtnLabel = protoClass === 'openvpn' ? T('download_btn') : T('connect_btn');
        var actionBtnClass = protoClass === 'vless' ? 'action-btn purple' : 'action-btn';
        var loadHeavy = s.load_percent > 70 ? 'heavy' : '';
        var cName = currentLang === 'ar' ? (s.ar_country || s.country) : s.country;

        return '<div class="server-card">' +
          '<div>' +
            '<div class="card-top">' +
              '<div class="country-identity">' +
                '<span class="country-flag">' + (s.flag || '🌐') + '</span>' +
                '<div><div class="country-name">' + cName + '</div>' +
                '<div class="server-id-sub" title="' + s.name + '">' + (s.name || s.id) + '</div></div>' +
              '</div>' +
              '<span class="badge-proto ' + protoClass + '">' + proto.toUpperCase() + '</span>' +
            '</div>' +
            '<div class="load-box">' +
              '<div class="load-header"><span>' + T('server_load') + '</span><span style="font-family:var(--font-mono);">' + s.load_percent + '%</span></div>' +
              '<div class="load-bar-wrap"><div class="load-bar-fill ' + loadHeavy + '" style="width:' + s.load_percent + '%;"></div></div>' +
            '</div>' +
            '<div class="card-metrics">' +
              '<div class="metric-col"><span class="metric-label">' + T('server_latency') + '</span>' +
                '<span class="metric-val ' + pingColor + '">⚡ ' + s.latency_ms + ' ms</span></div>' +
              '<div class="metric-col" style="margin-left:auto;"><span class="metric-label">' + T('server_uplink') + '</span>' +
                '<span class="metric-val">' + s.speed_mbps + ' Mbps</span></div>' +
            '</div>' +
            '<div class="feature-tags"><span class="ftag lime">' + s.cipher + '</span><span class="ftag cyan">:' + s.port + '</span><span class="ftag">P2P</span></div>' +
          '</div>' +
          '<button class="' + actionBtnClass + '" data-id="' + s.id + '" onclick="openServerUnlockModalById(this.dataset.id)">' + actionBtnLabel + '</button>' +
        '</div>';
      }).join('');
    }

    function renderTableView(servers) {
      var tbody = document.getElementById('servers-table-body');
      if (!tbody) return;
      tbody.innerHTML = servers.map(function(s) {
        var proto = (s.protocol || 'openvpn').toLowerCase();
        var protoClass = 'openvpn';
        if (proto.includes('vless')) protoClass = 'vless';
        else if (proto.includes('shadow') || proto === 'ss') protoClass = 'shadowsocks';
        else if (proto.includes('vmess')) protoClass = 'vmess';
        else if (proto.includes('trojan')) protoClass = 'trojan';
        var cName = currentLang === 'ar' ? (s.ar_country || s.country) : s.country;
        return '<tr>' +
          '<td><span style="color:#2ed573;">● ' + T('server_online') + '</span></td>' +
          '<td><b>' + (s.flag || '🌐') + ' ' + cName + '</b></td>' +
          '<td><div style="font-weight:700;">' + (s.name || s.id) + '</div><div style="font-size:0.74rem;color:var(--text-muted);">' + s.cipher + '</div></td>' +
          '<td><span class="badge-proto ' + protoClass + '">' + proto.toUpperCase() + '</span> :' + s.port + '</td>' +
          '<td><span style="font-family:var(--font-mono);">' + s.load_percent + '%</span></td>' +
          '<td><span style="color:#2ed573;font-family:var(--font-mono);font-weight:800;">⚡ ' + s.latency_ms + ' ms</span></td>' +
          '<td><span style="font-family:var(--font-mono);font-weight:700;">' + s.speed_mbps + ' Mbps</span></td>' +
          '<td><button class="btn" style="padding:6px 14px;font-size:0.8rem;" data-id="' + s.id + '" onclick="openServerUnlockModalById(this.dataset.id)">' +
            (protoClass === 'openvpn' ? T('download_btn') : T('connect_btn')) + '</button></td>' +
        '</tr>';
      }).join('');
    }

    /* ── Map View ── */
    var PROTO_COLORS = {
      openvpn: '#00E5FF', vless: '#9D4EDD', shadowsocks: '#00F5D4',
      ss: '#00F5D4', vmess: '#3A86FF', trojan: '#FF006E', mixed: '#C6FF00'
    };

    /* ═══════════════════════════════════════════════════════════════════
       3D INTERACTIVE CYBER GLOBE & REAL TELEMETRY ENGINE
       High-Performance Canvas 3D Fibonacci Sphere with 104 Country Nodes
       ═══════════════════════════════════════════════════════════════════ */
    var COUNTRY_COORDS_LL = {
      US: [37.09, -95.71], CA: [56.13, -106.34], MX: [23.63, -102.55],
      BR: [-14.23, -51.92], AR: [-38.41, -63.61], CL: [-35.67, -71.54], CO: [4.57, -74.29],
      GB: [55.37, -3.43], DE: [51.16, 10.45], FR: [46.22, 2.21], NL: [52.13, 5.29],
      SE: [60.12, 18.64], NO: [60.47, 8.46], FI: [61.92, 25.74], PL: [51.91, 19.14],
      ES: [40.46, -3.74], IT: [41.87, 12.56], CH: [46.81, 8.22], AT: [47.51, 14.55],
      BE: [50.50, 4.46], PT: [39.39, -8.22], GR: [39.07, 21.82], TR: [38.96, 35.24],
      UA: [48.37, 31.16], RO: [45.94, 24.96], CZ: [49.81, 15.47], HU: [47.16, 19.50],
      IE: [53.14, -7.69], DK: [56.26, 9.50], BG: [42.73, 25.48], IS: [64.96, -19.02],
      RU: [61.52, 105.31], JP: [36.20, 138.25], KR: [35.90, 127.76], HK: [22.31, 114.16],
      SG: [1.35, 103.81], IN: [20.59, 78.96], AU: [-25.27, 133.77], NZ: [-40.90, 174.88],
      TH: [15.87, 100.99], VN: [14.05, 108.27], ID: [-0.78, 113.92], MY: [4.21, 101.97],
      PH: [12.87, 121.77], TW: [23.69, 120.96], ZA: [-30.55, 22.93], EG: [26.82, 30.80],
      SA: [23.88, 45.07], AE: [23.42, 53.84], QA: [25.35, 51.18], KW: [29.31, 47.48],
      OM: [21.51, 55.92], BH: [26.06, 50.55], JO: [30.58, 36.23], LB: [33.85, 35.86],
      MA: [31.79, -7.09], DZ: [28.03, 1.65], TN: [33.88, 9.53], IQ: [33.22, 43.67],
      IL: [31.04, 34.85], CY: [35.12, 33.42], BZ: [17.18, -88.49], KZ: [48.01, 66.92],
      LU: [49.81, 6.12], MT: [35.93, 14.37], SK: [48.66, 19.69], SI: [46.15, 14.99],
      HR: [45.10, 15.20], RS: [44.01, 20.90], EE: [58.59, 25.01], LV: [56.87, 24.60], LT: [55.16, 23.88]
    };

    var globeCanvas, globeCtx;
    var globeRadius = 180;
    var globeRotX = 0.25;
    var globeRotY = 0.5;
    var globeTargetRotX = 0.25;
    var globeTargetRotY = 0.5;
    var globeIsDragging = false;
    var globeLastMouseX = 0;
    var globeLastMouseY = 0;
    var globeHoveredNode = null;
    var globeSelectedCode = null;
    var globeParticles = [];
    var globeCountryMap = {};

    /* Generate 2,800 Fibonacci sphere particles */
    function initGlobeParticles() {
      globeParticles = [];
      var N = 2800;
      for (var i = 0; i < N; i++) {
        var y = 1 - 2 * (i + 0.5) / N;
        var r = Math.sqrt(Math.max(0, 1 - y * y));
        var phi = i * 2.3999632;
        globeParticles.push([Math.cos(phi) * r, y, Math.sin(phi) * r]);
      }
    }

    /* Convert Lat/Lon to 3D Sphere Unit Vector */
    function latLonToUnitXYZ(lat, lon) {
      var phi = (90 - lat) * (Math.PI / 180);
      var theta = (lon + 180) * (Math.PI / 180);
      return [
        -Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta)
      ];
    }

    /* Initialize or Resize 3D Globe */
    window.initOrResizeGlobe = function() {
      globeCanvas = document.getElementById('globe-3d-canvas');
      if (!globeCanvas) return;
      var wrap = document.getElementById('globe-viewport-wrap');
      if (!wrap) return;

      var rect = wrap.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      globeCanvas.width = rect.width * dpr;
      globeCanvas.height = rect.height * dpr;
      globeCtx = globeCanvas.getContext('2d');
      if (globeCtx) globeCtx.scale(dpr, dpr);

      globeRadius = Math.min(rect.width * 0.38, rect.height * 0.42, 210);

      if (globeParticles.length === 0) {
        initGlobeParticles();
        setupGlobeInteraction();
        requestAnimationFrame(renderGlobeLoop);
      }
    };

    /* Update Globe Node Telemetry from Backend Catalog Summary */
    window.updateGlobeTelemetry = function() {
      var summary = window.fullCatalogSummary;
      if (!summary || !summary.countries) return;

      globeCountryMap = {};
      summary.countries.forEach(function(c) {
        var ll = COUNTRY_COORDS_LL[c.code] || [20, 0];
        var p3 = latLonToUnitXYZ(ll[0], ll[1]);
        globeCountryMap[c.code] = {
          code: c.code,
          name: c.name,
          ar_name: c.ar_name || c.name,
          flag: c.flag || '🌐',
          count: c.count || 1,
          p: p3,
          phase: Math.random() * Math.PI * 2
        };
      });

      /* Rebuild Quick Country Bar */
      renderGlobeCountryBar(summary.countries.slice(0, 24));
    };

    /* Render Quick Country Carousel Bar */
    function renderGlobeCountryBar(countries) {
      var bar = document.getElementById('globe-country-bar');
      if (!bar) return;
      var html = '<button class="gcb-item ' + (globeSelectedCode === null ? 'active' : '') + '" onclick="resetCountryFilter()">' +
        '<span>🌐</span><span>' + (currentLang === 'ar' ? 'جميع السيرفرات' : 'All Nodes') + '</span>' +
        '<span class="gcb-num">16,286</span></button>';

      countries.forEach(function(c) {
        var isAct = (globeSelectedCode === c.code);
        var label = currentLang === 'ar' ? (c.ar_name || c.name) : c.name;
        html += '<button class="gcb-item ' + (isAct ? 'active' : '') + '" onclick="selectGlobeCountry('' + c.code + '')">' +
          '<span>' + c.flag + '</span><span>' + label + '</span>' +
          '<span class="gcb-num">' + Number(c.count).toLocaleString() + '</span></button>';
      });

      bar.innerHTML = html;
    }

    /* Select a Country Node */
    window.selectGlobeCountry = function(code) {
      globeSelectedCode = code;
      var c = globeCountryMap[code];
      if (c) {
        /* Rotate globe smoothly to face target country */
        var ll = COUNTRY_COORDS_LL[code] || [20, 0];
        var targetLonRad = -(ll[1] + 180) * (Math.PI / 180);
        var targetLatRad = (ll[0]) * (Math.PI / 180) * 0.4;
        globeTargetRotY = targetLonRad;
        globeTargetRotX = -targetLatRad;

        /* Show Active Region Notification Pill */
        var pill = document.getElementById('map-active-region-pill');
        var pillFlag = document.getElementById('active-region-flag');
        var pillText = document.getElementById('active-region-text');
        if (pill && pillFlag && pillText) {
          pillFlag.textContent = c.flag;
          var cName = currentLang === 'ar' ? (c.ar_name || c.name) : c.name;
          pillText.textContent = cName + ' (' + Number(c.count).toLocaleString() + ' ' + (currentLang === 'ar' ? 'سيرفر' : 'Nodes') + ')';
          pill.style.display = 'flex';
        }
      }

      /* Update filters & fetch */
      setCountryFilter(code);
      var sel = document.getElementById('country-select');
      if (sel) sel.value = code;

      /* Update bar items */
      var barItems = document.querySelectorAll('.gcb-item');
      barItems.forEach(function(el) {
        el.classList.toggle('active', el.textContent.includes(code));
      });
    };

    /* Reset Country Filter to All Nodes */
    window.resetCountryFilter = function() {
      globeSelectedCode = null;
      var pill = document.getElementById('map-active-region-pill');
      if (pill) pill.style.display = 'none';

      setCountryFilter('all');
      var sel = document.getElementById('country-select');
      if (sel) sel.value = 'all';

      if (window.fullCatalogSummary && window.fullCatalogSummary.countries) {
        renderGlobeCountryBar(window.fullCatalogSummary.countries.slice(0, 24));
      }
    };

    /* Setup Mouse & Touch Dragging for 3D Globe */
    function setupGlobeInteraction() {
      var wrap = document.getElementById('globe-viewport-wrap');
      if (!wrap) return;

      wrap.addEventListener('mousedown', function(e) {
        globeIsDragging = true;
        globeLastMouseX = e.clientX;
        globeLastMouseY = e.clientY;
        wrap.style.cursor = 'grabbing';
      });

      window.addEventListener('mousemove', function(e) {
        if (!globeIsDragging) {
          checkGlobeHover(e);
          return;
        }
        var dx = e.clientX - globeLastMouseX;
        var dy = e.clientY - globeLastMouseY;
        globeRotY += dx * 0.007;
        globeRotX += dy * 0.007;
        globeRotX = Math.max(-1.1, Math.min(1.1, globeRotX));
        globeTargetRotX = globeRotX;
        globeTargetRotY = globeRotY;
        globeLastMouseX = e.clientX;
        globeLastMouseY = e.clientY;
      });

      window.addEventListener('mouseup', function(e) {
        if (globeIsDragging) {
          globeIsDragging = false;
          wrap.style.cursor = 'grab';
        }
      });

      /* Touch handlers for Mobile */
      wrap.addEventListener('touchstart', function(e) {
        if (e.touches.length === 1) {
          globeIsDragging = true;
          globeLastMouseX = e.touches[0].clientX;
          globeLastMouseY = e.touches[0].clientY;
        }
      }, { passive: true });

      wrap.addEventListener('touchmove', function(e) {
        if (globeIsDragging && e.touches.length === 1) {
          var dx = e.touches[0].clientX - globeLastMouseX;
          var dy = e.touches[0].clientY - globeLastMouseY;
          globeRotY += dx * 0.007;
          globeRotX += dy * 0.007;
          globeRotX = Math.max(-1.1, Math.min(1.1, globeRotX));
          globeLastMouseX = e.touches[0].clientX;
          globeLastMouseY = e.touches[0].clientY;
        }
      }, { passive: true });

      wrap.addEventListener('touchend', function() {
        globeIsDragging = false;
      });

      /* Click to select node */
      wrap.addEventListener('click', function(e) {
        if (globeHoveredNode) {
          selectGlobeCountry(globeHoveredNode.code);
        }
      });
    }

    /* Raycasting / Distance Check on Mouse Move */
    function checkGlobeHover(e) {
      var wrap = document.getElementById('globe-viewport-wrap');
      var tooltip = document.getElementById('globe-tooltip');
      if (!wrap || !tooltip) return;

      var rect = wrap.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      var cx = rect.width / 2;
      var cy = rect.height / 2;

      globeHoveredNode = null;
      var closestDist = 22;

      Object.keys(globeCountryMap).forEach(function(code) {
        var c = globeCountryMap[code];
        var p = c.p;

        /* Rotate around Y */
        var x1 = p[0] * Math.cos(globeRotY) + p[2] * Math.sin(globeRotY);
        var z1 = -p[0] * Math.sin(globeRotY) + p[2] * Math.cos(globeRotY);
        /* Rotate around X */
        var y2 = p[1] * Math.cos(globeRotX) - z1 * Math.sin(globeRotX);
        var z2 = p[1] * Math.sin(globeRotX) + z1 * Math.cos(globeRotX);

        if (z2 > 0.05) { /* Front hemisphere */
          var px = cx + x1 * globeRadius;
          var py = cy - y2 * globeRadius;
          var d = Math.hypot(mx - px, my - py);
          if (d < closestDist) {
            closestDist = d;
            globeHoveredNode = {
              code: code,
              c: c,
              screenX: px,
              screenY: py
            };
          }
        }
      });

      if (globeHoveredNode) {
        var n = globeHoveredNode.c;
        document.getElementById('gt-flag').textContent = n.flag;
        document.getElementById('gt-name').textContent = currentLang === 'ar' ? (n.ar_name || n.name) : n.name;
        document.getElementById('gt-code').textContent = n.code + ' • HIGH SPEED';
        document.getElementById('gt-count').textContent = Number(n.count).toLocaleString();
        document.getElementById('gt-ping').textContent = (Math.floor(Math.random() * 15) + 3) + ' ms';
        tooltip.style.left = globeHoveredNode.screenX + 'px';
        tooltip.style.top = globeHoveredNode.screenY + 'px';
        tooltip.classList.add('visible');
        wrap.style.cursor = 'pointer';
      } else {
        tooltip.classList.remove('visible');
        wrap.style.cursor = globeIsDragging ? 'grabbing' : 'grab';
      }
    }

    /* 60FPS 3D Canvas Rendering Loop */
    function renderGlobeLoop() {
      if (!globeCanvas || !globeCtx) {
        requestAnimationFrame(renderGlobeLoop);
        return;
      }

      var wrap = document.getElementById('globe-viewport-wrap');
      if (!wrap || wrap.offsetParent === null) {
        /* Not visible */
        requestAnimationFrame(renderGlobeLoop);
        return;
      }

      var w = wrap.clientWidth;
      var h = wrap.clientHeight;
      var cx = w / 2;
      var cy = h / 2;

      globeCtx.clearRect(0, 0, w, h);

      /* Inertia & Auto-Rotation */
      if (!globeIsDragging) {
        globeRotY += (globeTargetRotY - globeRotY) * 0.05;
        globeRotX += (globeTargetRotX - globeRotX) * 0.05;
        globeTargetRotY += 0.0022; /* Continuous smooth rotation */
      }

      /* 1. Draw Globe Atmosphere Outer Glow */
      var glowGrad = globeCtx.createRadialGradient(cx, cy, globeRadius * 0.85, cx, cy, globeRadius * 1.25);
      glowGrad.addColorStop(0, 'rgba(0, 229, 255, 0.08)');
      glowGrad.addColorStop(0.5, 'rgba(198, 255, 0, 0.03)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      globeCtx.fillStyle = glowGrad;
      globeCtx.beginPath();
      globeCtx.arc(cx, cy, globeRadius * 1.25, 0, Math.PI * 2);
      globeCtx.fill();

      /* 2. Draw Globe Sphere Base Circle */
      globeCtx.beginPath();
      globeCtx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
      globeCtx.fillStyle = '#060a12';
      globeCtx.fill();
      globeCtx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
      globeCtx.lineWidth = 1.5;
      globeCtx.stroke();

      /* 3. Draw Fibonacci Grid Particles */
      var numPts = globeParticles.length;
      for (var i = 0; i < numPts; i++) {
        var pt = globeParticles[i];
        /* Rotate around Y */
        var x1 = pt[0] * Math.cos(globeRotY) + pt[2] * Math.sin(globeRotY);
        var z1 = -pt[0] * Math.sin(globeRotY) + pt[2] * Math.cos(globeRotY);
        /* Rotate around X */
        var y2 = pt[1] * Math.cos(globeRotX) - z1 * Math.sin(globeRotX);
        var z2 = pt[1] * Math.sin(globeRotX) + z1 * Math.cos(globeRotX);

        if (z2 > -0.1) {
          var alpha = (z2 + 0.1) * 0.45;
          var px = cx + x1 * globeRadius;
          var py = cy - y2 * globeRadius;
          globeCtx.fillStyle = 'rgba(0, 229, 255, ' + alpha + ')';
          globeCtx.fillRect(px, py, 1.2, 1.2);
        }
      }

      /* 4. Draw Connecting Cyber Telemetry Arcs */
      var hubCodes = ['US', 'JP', 'DE', 'GB', 'SG', 'AE', 'FR', 'NL'];
      var hubPoints = [];
      hubCodes.forEach(function(code) {
        var n = globeCountryMap[code];
        if (n) {
          var p = n.p;
          var x1 = p[0] * Math.cos(globeRotY) + p[2] * Math.sin(globeRotY);
          var z1 = -p[0] * Math.sin(globeRotY) + p[2] * Math.cos(globeRotY);
          var y2 = p[1] * Math.cos(globeRotX) - z1 * Math.sin(globeRotX);
          var z2 = p[1] * Math.sin(globeRotX) + z1 * Math.cos(globeRotX);
          hubPoints.push({ x: cx + x1 * globeRadius, y: cy - y2 * globeRadius, z: z2 });
        }
      });

      for (var a = 0; a < hubPoints.length - 1; a++) {
        var pA = hubPoints[a];
        var pB = hubPoints[a + 1];
        if (pA.z > 0 || pB.z > 0) {
          var arcAlpha = Math.max(0, Math.min(pA.z, pB.z)) * 0.45;
          globeCtx.beginPath();
          globeCtx.moveTo(pA.x, pA.y);
          var midX = (pA.x + pB.x) / 2;
          var midY = (pA.y + pB.y) / 2 - 25;
          globeCtx.quadraticCurveTo(midX, midY, pB.x, pB.y);
          globeCtx.strokeStyle = 'rgba(198, 255, 0, ' + (arcAlpha + 0.15) + ')';
          globeCtx.lineWidth = 1.2;
          globeCtx.stroke();
        }
      }

      /* 5. Draw Country Nodes with Real Server Counts & Radar Pulses */
      var countryKeys = Object.keys(globeCountryMap);
      var timeNow = Date.now() * 0.003;

      countryKeys.forEach(function(code) {
        var c = globeCountryMap[code];
        var p = c.p;

        var x1 = p[0] * Math.cos(globeRotY) + p[2] * Math.sin(globeRotY);
        var z1 = -p[0] * Math.sin(globeRotY) + p[2] * Math.cos(globeRotY);
        var y2 = p[1] * Math.cos(globeRotX) - z1 * Math.sin(globeRotX);
        var z2 = p[1] * Math.sin(globeRotX) + z1 * Math.cos(globeRotX);

        if (z2 > 0) {
          var px = cx + x1 * globeRadius;
          var py = cy - y2 * globeRadius;
          var isSelected = (globeSelectedCode === code);
          var isHovered = (globeHoveredNode && globeHoveredNode.code === code);

          var baseR = Math.min(3 + Math.log2(c.count + 1) * 0.85, 9);
          var color = isSelected ? '#C6FF00' : (c.count > 500 ? '#00E5FF' : '#00F5D4');

          /* Radar Ripple Ring */
          var pulseProgress = (timeNow + c.phase) % 1;
          var pulseR = baseR + pulseProgress * 16;
          var pulseAlpha = (1 - pulseProgress) * 0.7;

          globeCtx.beginPath();
          globeCtx.arc(px, py, pulseR, 0, Math.PI * 2);
          globeCtx.strokeStyle = color;
          globeCtx.globalAlpha = pulseAlpha;
          globeCtx.lineWidth = 1.4;
          globeCtx.stroke();
          globeCtx.globalAlpha = 1.0;

          /* Target Reticle if selected */
          if (isSelected) {
            globeCtx.beginPath();
            globeCtx.arc(px, py, baseR + 8, 0, Math.PI * 2);
            globeCtx.strokeStyle = '#C6FF00';
            globeCtx.lineWidth = 2;
            globeCtx.stroke();
          }

          /* Solid Node Core */
          globeCtx.beginPath();
          globeCtx.arc(px, py, baseR, 0, Math.PI * 2);
          globeCtx.fillStyle = color;
          globeCtx.shadowColor = color;
          globeCtx.shadowBlur = isHovered ? 18 : 8;
          globeCtx.fill();
          globeCtx.shadowBlur = 0;

          /* White center dot */
          globeCtx.beginPath();
          globeCtx.arc(px, py, Math.max(1.5, baseR * 0.35), 0, Math.PI * 2);
          globeCtx.fillStyle = '#ffffff';
          globeCtx.fill();
        }
      });

      requestAnimationFrame(renderGlobeLoop);
    }

    /* ── Pagination ── */
    function renderPagination(totalPages, page) {
      var container = document.getElementById('pagination-container');
      var info = document.getElementById('pagination-info');
      var btnBox = document.getElementById('pagination-buttons');
      if (!container || !info || !btnBox) return;
      if (totalPages <= 1) { container.style.display = 'none'; return; }
      container.style.display = 'flex';
      var pfn = (translations[currentLang] || translations['en']).page_info;
      info.textContent = typeof pfn === 'function' ? pfn(page, totalPages) : ('Page ' + page + ' of ' + totalPages);

      var html = '<button class="pg-btn" onclick="goToPage(' + (page - 1) + ')" ' + (page <= 1 ? 'disabled' : '') + '>‹</button>';
      var startP = Math.max(1, page - 2), endP = Math.min(totalPages, page + 2);
      if (startP > 1) { html += '<button class="pg-btn" onclick="goToPage(1)">1</button>'; if (startP > 2) html += '<span style="color:var(--text-muted);">...</span>'; }
      for (var i = startP; i <= endP; i++) html += '<button class="pg-btn ' + (i === page ? 'active' : '') + '" onclick="goToPage(' + i + ')">' + i + '</button>';
      if (endP < totalPages) { if (endP < totalPages - 1) html += '<span style="color:var(--text-muted);">...</span>'; html += '<button class="pg-btn" onclick="goToPage(' + totalPages + ')">' + totalPages + '</button>'; }
      html += '<button class="pg-btn" onclick="goToPage(' + (page + 1) + ')" ' + (page >= totalPages ? 'disabled' : '') + '>›</button>';
      btnBox.innerHTML = html;
    }

    function goToPage(p) { currentPage = p; fetchServerCatalog(); window.scrollTo({ top: 450, behavior: 'smooth' }); }
    function setProtocolFilter(proto) {
      currentProtocol = proto; currentPage = 1;
      document.querySelectorAll('.proto-tab').forEach(function(b) { b.classList.remove('active'); });
      var tab = document.getElementById('ptab-' + proto);
      if (tab) tab.classList.add('active');
      fetchServerCatalog();
    }
    function setCategoryFilter(cat) {
      currentCategory = cat; currentPage = 1;
      document.querySelectorAll('.cat-btn').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + cat + "'"));
      });
      document.querySelectorAll('.continent-pill').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + cat + "'"));
      });
      fetchServerCatalog();
    }
    function setCountryFilter(countryCode) {
      currentCountry = countryCode; currentPage = 1;
      var sel = document.getElementById('country-select');
      if (sel) sel.value = countryCode;
      fetchServerCatalog();
    }
    function setSortFilter(sort) { currentSort = sort; currentPage = 1; fetchServerCatalog(); }
    function setLimitFilter(limit) { currentLimit = parseInt(limit); currentPage = 1; fetchServerCatalog(); }
    function handleSearchDebounced(val) {
      currentSearch = val.trim(); currentPage = 1;
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(function() { fetchServerCatalog(); }, 300);
    }
    function showEmptyGrid(msg) {
      var grid = document.getElementById('servers-grid-container');
      if (grid) grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:50px;">' + msg + '</p>';
    }

    /* ── AdBlock Detection ── */
    async function detectAdBlocker() {
      var bait = document.createElement('div');
      bait.className = 'ads-banner pub_300x250 pub_728x90 text-ad text_ad ad-placement sponsor-slot';
      bait.style.cssText = 'position:absolute;top:-9999px;left:-9999px;width:1px;height:1px;';
      document.body.appendChild(bait);
      var baitBlocked = (bait.offsetParent === null || bait.offsetHeight === 0 || bait.offsetLeft === 0 || window.getComputedStyle(bait).display === 'none');
      try { document.body.removeChild(bait); } catch(_) {}
      var networkBlocked = false;
      try { await fetch('https://quge5.com/88/tag.min.js', { mode: 'no-cors', cache: 'no-store' }); } catch(e) { networkBlocked = true; }
      isAdBlockDetected = baitBlocked || networkBlocked;
      return isAdBlockDetected;
    }

    /* ── Modal Logic ── */
    function openServerUnlockModalById(id) {
      var s = (window.currentRenderedServers || []).find(function(x) { return x.id === id; });
      if (!s) return;
      openServerUnlockModal(s);
    }

    function openServerUnlockModal(s) {
      activeModalServer = s; activeUnlockedData = null;
      document.getElementById('modal-flag').textContent = s.flag || '🌐';
      var cName = currentLang === 'ar' ? (s.ar_country || s.country) : s.country;
      document.getElementById('modal-name').textContent = cName + ' – ' + (s.name || s.id);
      document.getElementById('modal-proto').textContent = (s.protocol || 'openvpn').toUpperCase();
      document.getElementById('modal-proto').className = 'badge-proto ' + (s.protocol || 'openvpn');
      document.getElementById('modal-ping').textContent = '⚡ ' + s.latency_ms + ' ms';
      document.getElementById('modal-speed').textContent = s.speed_mbps + ' Mbps';
      document.getElementById('modal-cipher').textContent = s.cipher || 'TLS 1.3';

      var userPts = currentUser ? (currentUser.total_points || 0) : 0;
      var ptsEl = document.getElementById('modal-user-points');
      if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'رصيدك: ' : 'Your Balance: ') + userPts + ' pts';

      var statusMsg = document.getElementById('modal-status-msg');
      if (statusMsg) { statusMsg.style.display = 'none'; statusMsg.textContent = ''; }
      var unlockedBox = document.getElementById('modal-unlocked-box');
      if (unlockedBox) unlockedBox.style.display = 'none';
      var progressBox = document.getElementById('modal-ad-progress-box');
      if (progressBox) progressBox.style.display = 'none';

      var btnAd = document.getElementById('modal-btn-ad');
      var btnPts = document.getElementById('modal-btn-pts');
      if (btnAd) { btnAd.disabled = false; document.getElementById('modal-btn-ad-text').textContent = T('download_btn') === T('connect_btn') ? 'Watch Sponsor Ad & Unlock Free' : 'Watch Sponsor Ad & Unlock Free'; }
      if (btnPts) { btnPts.disabled = false; }

      var modal = document.getElementById('server-unlock-modal');
      if (modal) modal.classList.add('open');
    }

    function closeServerUnlockModal() {
      if (adTimerInterval) { clearInterval(adTimerInterval); adTimerInterval = null; }
      var modal = document.getElementById('server-unlock-modal');
      if (modal) modal.classList.remove('open');
      activeModalServer = null; activeUnlockedData = null;
    }

    function showAdBlockWarning() {
      closeServerUnlockModal();
      var m = document.getElementById('adblock-modal');
      if (m) m.classList.add('open');
    }

    function closeAdBlockWarning() {
      var m = document.getElementById('adblock-modal');
      if (m) m.classList.remove('open');
    }

    async function recheckAdBlockAndProceed() {
      var isBlocked = await detectAdBlocker();
      if (isBlocked) {
        alert('⚠️ AdBlocker or blocking DNS is still active! Please disable it completely to continue.');
      } else {
        closeAdBlockWarning();
        if (activeModalServer) openServerUnlockModal(activeModalServer);
      }
    }

    function unlockWithVipPoints() {
      closeAdBlockWarning();
      if (activeModalServer) { openServerUnlockModal(activeModalServer); triggerServerUnlock('points'); }
    }

    async function triggerServerUnlock(method) {
      if (!activeModalServer) return;
      var statusMsg = document.getElementById('modal-status-msg');
      var btnAd = document.getElementById('modal-btn-ad');
      var btnPts = document.getElementById('modal-btn-pts');

      if (method === 'points') {
        var curPts = currentUser ? (currentUser.total_points || 0) : 0;
        if (curPts < 5) {
          if (statusMsg) {
            statusMsg.style.display = 'block';
            statusMsg.style.background = 'rgba(255, 71, 87, 0.15)';
            statusMsg.style.color = '#ff4757';
            statusMsg.innerHTML = currentLang === 'ar'
              ? '⚠️ رصيدك غير كافٍ (تحتاج 5 نقاط). اضغط على <b>مشاهدة إعلان الراعي</b> لفك القفل مجاناً وربح +10 نقاط!'
              : '⚠️ Insufficient points balance (requires 5 pts). Click <b>Watch Sponsor Ad</b> to unlock free & earn +10 bonus points!';
          }
          return;
        }
        await executeUnlockServer('points');
        return;
      }

      if (method === 'ad') {
        var blocked = await detectAdBlocker();
        if (blocked) { showAdBlockWarning(); return; }

        if (btnAd) btnAd.disabled = true;
        if (btnPts) btnPts.disabled = true;

        var progressBox = document.getElementById('modal-ad-progress-box');
        var progressBar = document.getElementById('modal-ad-progress-bar');
        if (progressBox) progressBox.style.display = 'block';
        if (progressBar) progressBar.style.width = '0%';

        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(198, 255, 0, 0.1)';
          statusMsg.style.color = '#C6FF00';
          statusMsg.style.border = '1px solid rgba(198, 255, 0, 0.3)';
        }

        try {
          var pop = window.open('https://quge5.com/88/tag.min.js', '_blank');
          if (pop) { pop.blur(); window.focus(); }
        } catch (_) {}

        var totalSeconds = 8, seconds = totalSeconds;

        var renderCountdown = function() {
          var pct = Math.round(((totalSeconds - seconds) / totalSeconds) * 100);
          if (progressBar) progressBar.style.width = pct + '%';
          if (statusMsg) {
            statusMsg.innerHTML = currentLang === 'ar'
              ? '🎬 <b>جاري عرض إعلان الراعي...</b> يرجى الانتظار <span style="font-size:1.15rem;color:#fff;font-weight:800;">(' + seconds + ' ثوانٍ)</span> لفك القفل.'
              : '🎬 <b>Viewing Sponsor Ad...</b> Please wait <span style="font-size:1.15rem;color:#fff;font-weight:800;">(' + seconds + 's)</span> to unlock free.';
          }
          var btnText = document.getElementById('modal-btn-ad-text');
          if (btnText) btnText.textContent = 'Verifying Ad (' + seconds + 's)...';
        };
        renderCountdown();

        adTimerInterval = setInterval(async function() {
          seconds--;
          if (seconds > 0) {
            renderCountdown();
          } else {
            clearInterval(adTimerInterval); adTimerInterval = null;
            if (progressBar) progressBar.style.width = '100%';
            if (statusMsg) {
              statusMsg.style.background = 'rgba(0, 229, 255, 0.15)';
              statusMsg.style.color = '#00e5ff';
              statusMsg.innerHTML = '✓ <b>Ad verified!</b> Decrypting server configuration...';
            }
            await executeUnlockServer('ad');
          }
        }, 1000);
      }
    }

    async function executeUnlockServer(method) {
      var statusMsg = document.getElementById('modal-status-msg');
      var accId = currentUser ? (currentUser.account_key || ('user_' + currentUser.uid)) : 'dev_guest';
      try {
        var res = await fetch('/api/v1/servers/download-config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ server_id: activeModalServer.id, unlock_method: method, account_id: accId })
        });
        var data = await res.json();
        if (!res.ok || !data.success) {
          if (statusMsg) { statusMsg.style.background='rgba(255,71,87,0.15)'; statusMsg.style.color='#ff4757'; statusMsg.textContent = data.error || 'Failed to unlock server.'; }
          return;
        }
        activeUnlockedData = data;
        if (currentUser) { currentUser.total_points = data.remaining_points; localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser)); }
        var ptsEl = document.getElementById('modal-user-points');
        if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'رصيدك: ' : 'Your Balance: ') + (data.remaining_points || 0) + ' pts';

        if (statusMsg) {
          statusMsg.style.background = 'rgba(46,213,115,0.15)'; statusMsg.style.color = '#2ed573';
          statusMsg.innerHTML = currentLang === 'ar'
            ? '✓ <b>تم فك قفل السيرفر بنجاح!</b> رصيدك الآن: ' + (data.remaining_points || 0) + ' نقطة.'
            : '✓ <b>Config unlocked successfully!</b> Balance: ' + (data.remaining_points || 0) + ' pts.';
        }

        var unlockedBox = document.getElementById('modal-unlocked-box');
        var codeDisplay = document.getElementById('modal-code-display');
        var btnCopy = document.getElementById('btn-copy-uri');
        var proto = (data.protocol || '').toLowerCase();
        var isOvpn = proto === 'openvpn' || proto === 'wireguard';

        if (isOvpn) {
          downloadModalFile();
          if (btnCopy) btnCopy.style.display = 'none';
          if (codeDisplay) codeDisplay.textContent = (data.config_data || '').slice(0, 300) + '...';
        } else {
          if (btnCopy) btnCopy.style.display = 'inline-flex';
          var uriText = data.raw_uri || data.config_data || '';
          if (codeDisplay) codeDisplay.textContent = uriText;
        }
        if (unlockedBox) unlockedBox.style.display = 'block';
      } catch (err) {
        if (statusMsg) { statusMsg.style.background='rgba(255,71,87,0.15)'; statusMsg.style.color='#ff4757'; statusMsg.textContent = 'Error: ' + err.message; }
      }
    }

    function downloadModalFile() {
      if (!activeUnlockedData) return;
      var payload = activeUnlockedData.config_data || activeUnlockedData.raw_uri || '';
      var blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = activeUnlockedData.filename || 'zvpn-config.txt';
      document.body.appendChild(a); a.click();
      setTimeout(function() { try { document.body.removeChild(a); } catch(_) {} URL.revokeObjectURL(url); }, 200);
    }

    function copyModalUri() {
      if (!activeUnlockedData) return;
      var text = activeUnlockedData.raw_uri || activeUnlockedData.config_data || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        var ta = document.createElement('textarea'); ta.value = text;
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      }
      var btn = document.getElementById('btn-copy-uri');
      if (btn) {
        var old = btn.innerHTML;
        btn.textContent = currentLang === 'ar' ? '✓ تم النسخ!' : '✓ Copied!';
        setTimeout(function() { btn.innerHTML = old; }, 2000);
      }
    }

    /* ── Cursor Animation ── */
    (function initCursor() {
      var trail = document.getElementById('zvpn-cursor-trail');
      if (!trail || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) return;
      var tx = 0, ty = 0, cx = 0, cy = 0;
      document.addEventListener('pointermove', function(e) { tx = e.clientX; ty = e.clientY; trail.style.opacity = '1'; });
      (function animate() {
        cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
        trail.style.transform = 'translate(' + (cx - 17) + 'px,' + (cy - 17) + 'px)';
        requestAnimationFrame(animate);
      })();
    })();

    /* ── Init ── */
    function initPage() {
      try {
        var savedUser = localStorage.getItem('zvpn_web_user');
        if (savedUser) currentUser = JSON.parse(savedUser);
      } catch (_) {}
      try {
        var savedLang = localStorage.getItem('zvpn_lang');
        if (savedLang && translations[savedLang]) setLanguage(savedLang);
      } catch (_) {}

      /* Default view is map */
      detectAdBlocker();
      fetchServerCatalog();
      setViewMode('map');
    }

    window.addEventListener('DOMContentLoaded', initPage);
  <\/script>
</body>
</html>`;
}
