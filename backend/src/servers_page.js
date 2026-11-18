/**
 * ZVPN Global Server Infrastructure & Direct Config Hub
 * Dedicated Standalone Page for 16,000+ High-Speed Encrypted Server Nodes.
 * Supports OpenVPN, VLESS, Shadowsocks, VMess, Trojan, and Low-Ping Gaming.
 * High-End Cyberpunk Dark Neon Glassmorphism UI with Full Arabic / English Bilingual Support.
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
  <title>ZVPN Server Hub – 16,000+ High-Speed Encrypted Nodes | OpenVPN, VLESS, Shadowsocks, VMess, Trojan</title>
  <meta name="description" content="Explore and download standalone server configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. Zero logs, high-speed encrypted nodes.">
  <link rel="icon" type="image/x-icon" href="${ZVPN_FAVICON_DATA_URI}">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">

  <!-- Monetag Multitag Script -->
  <script src="https://quge5.com/88/tag.min.js" data-zone="312177" async data-cfasync="false"></script>

  <style>
    :root {
      --bg: #050608;
      --bg-surface: #0a0c10;
      --bg-card: rgba(14, 17, 24, 0.75);
      --bg-card-hover: rgba(20, 25, 36, 0.9);
      --border: rgba(255, 255, 255, 0.08);
      --border-accent: rgba(198, 255, 0, 0.35);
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

    [dir="rtl"] {
      font-family: var(--font-ar);
    }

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
        radial-gradient(circle at 15% 10%, rgba(198, 255, 0, 0.05) 0%, transparent 45%),
        radial-gradient(circle at 85% 30%, rgba(0, 229, 255, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 50% 80%, rgba(157, 78, 221, 0.04) 0%, transparent 60%);
    }

    a { color: inherit; text-decoration: none; }
    button { font-family: inherit; border: none; background: none; }

    /* Custom Cyberpunk Cursor */
    html, body, button, a {
      cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cpath d='M3 3 L3 22 L8 17 L12 24 L15 22 L11 15 L18 15 Z' fill='%23C6FF00' stroke='%23050508' stroke-width='2' stroke-linejoin='round'/%3E%3Ccircle cx='6.5' cy='7.5' r='1.5' fill='%2300E5FF'/%3E%3C/svg%3E") 3 3, auto !important;
    }
    #zvpn-cursor-trail {
      position: fixed; top: 0; left: 0; width: 34px; height: 34px; border-radius: 50%;
      border: 1.5px solid rgba(198, 255, 0, 0.5); box-shadow: 0 0 12px rgba(198, 255, 0, 0.25);
      pointer-events: none; z-index: 999999; transform: translate(-50%, -50%);
      transition: width 0.2s cubic-bezier(0.2,0,0.2,1), height 0.2s cubic-bezier(0.2,0,0.2,1), border-color 0.2s, background 0.2s;
      will-change: transform;
    }
    @media (pointer: coarse) { #zvpn-cursor-trail { display: none !important; } }

    .container { max-width: 1440px; margin: 0 auto; padding: 0 1.5rem; }

    /* Navigation */
    header {
      position: sticky; top: 0; z-index: 100;
      background: rgba(5, 6, 8, 0.88);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border);
    }
    nav {
      display: flex; align-items: center; justify-content: space-between;
      height: 4.25rem; gap: 1rem;
    }
    .logo {
      display: inline-flex; align-items: center; gap: 10px;
      font-size: 1.35rem; font-weight: 900; letter-spacing: -0.02em; color: #fff;
    }
    .logo-mark {
      width: 32px; height: 32px; filter: drop-shadow(0 0 10px var(--accent-glow));
    }
    .nav-badge {
      font-size: 0.72rem; font-weight: 800; padding: 3px 9px; border-radius: 999px;
      background: rgba(198, 255, 0, 0.12); color: var(--accent); border: 1px solid var(--border-accent);
      letter-spacing: 0.04em; text-transform: uppercase;
    }

    .nav-links {
      display: flex; align-items: center; gap: 1.5rem; list-style: none;
    }
    .nav-links a {
      color: var(--text-muted); font-size: 0.9rem; font-weight: 600;
      transition: color 0.2s ease;
    }
    .nav-links a:hover, .nav-links a.active { color: #fff; }

    .nav-actions {
      display: flex; align-items: center; gap: 10px;
    }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 8px 16px; border-radius: 10px; font-weight: 700; font-size: 0.88rem;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      background: var(--accent); color: #000; border: 1px solid var(--accent);
    }
    .btn:hover {
      box-shadow: 0 0 20px var(--accent-glow); transform: translateY(-1px);
    }
    .btn.outline {
      background: rgba(255, 255, 255, 0.04); color: #fff; border: 1px solid var(--border);
    }
    .btn.outline:hover {
      border-color: var(--accent); background: rgba(198, 255, 0, 0.08); color: var(--accent);
    }
    .lang-btn {
      padding: 6px 12px; border-radius: 8px; font-size: 0.8rem; font-weight: 700;
      background: rgba(255, 255, 255, 0.05); color: #fff; border: 1px solid var(--border);
      cursor: pointer; transition: all 0.2s ease;
    }
    .lang-btn:hover { border-color: var(--accent-cyan); color: var(--accent-cyan); }

    /* Hero Section */
    .hub-hero {
      padding: 3rem 0 2rem; text-align: center; position: relative;
    }
    .hub-badge {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 6px 16px; border-radius: 999px; font-size: 0.82rem; font-weight: 800;
      letter-spacing: 0.06em; text-transform: uppercase;
      background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3);
      margin-bottom: 1.25rem;
    }
    .hub-title {
      font-size: clamp(2.2rem, 4.5vw, 3.6rem); font-weight: 900; line-height: 1.15;
      letter-spacing: -0.03em; margin-bottom: 1rem;
    }
    .hub-title span {
      background: linear-gradient(135deg, #fff 30%, var(--accent) 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .hub-desc {
      font-size: 1.12rem; color: var(--text-muted); max-width: 760px; margin: 0 auto 2.5rem;
    }

    /* Stat Cards Row */
    .stats-strip {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px; margin-bottom: 3rem;
    }
    .stat-box {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px;
      padding: 1.25rem; text-align: start; backdrop-filter: blur(10px);
      transition: border-color 0.25s, transform 0.25s;
    }
    .stat-box:hover {
      border-color: var(--border-accent); transform: translateY(-2px);
    }
    .stat-box-val {
      font-size: 1.85rem; font-weight: 900; font-family: var(--font-mono); color: #fff;
      display: flex; align-items: center; gap: 8px;
    }
    .stat-box-val.lime { color: var(--accent); }
    .stat-box-val.cyan { color: var(--accent-cyan); }
    .stat-box-val.purple { color: var(--accent-purple); }
    .stat-box-label {
      font-size: 0.82rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase;
      letter-spacing: 0.05em; margin-top: 4px;
    }

    /* Protocol Tabs (High-End Separation) */
    .protocol-nav {
      display: flex; gap: 10px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 2rem;
      scrollbar-width: thin; scrollbar-color: var(--border) transparent;
    }
    .proto-tab {
      display: inline-flex; align-items: center; gap: 10px; padding: 12px 20px;
      border-radius: 12px; background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.92rem; font-weight: 700; white-space: nowrap;
      cursor: pointer; transition: all 0.25s ease;
    }
    .proto-tab:hover {
      background: rgba(255, 255, 255, 0.07); color: #fff; border-color: rgba(255, 255, 255, 0.2);
    }
    .proto-tab.active {
      background: rgba(198, 255, 0, 0.1); border-color: var(--accent); color: var(--accent);
      box-shadow: 0 0 16px rgba(198, 255, 0, 0.15);
    }
    .proto-tab.active.purple {
      background: rgba(157, 78, 221, 0.12); border-color: var(--accent-purple); color: #c77dff;
      box-shadow: 0 0 16px rgba(157, 78, 221, 0.2);
    }
    .proto-tab.active.cyan {
      background: rgba(0, 229, 255, 0.12); border-color: var(--accent-cyan); color: var(--accent-cyan);
      box-shadow: 0 0 16px rgba(0, 229, 255, 0.2);
    }
    .proto-tab.active.green {
      background: rgba(0, 245, 212, 0.12); border-color: var(--accent-green); color: var(--accent-green);
      box-shadow: 0 0 16px rgba(0, 245, 212, 0.2);
    }
    .proto-tab.active.blue {
      background: rgba(58, 134, 255, 0.12); border-color: var(--accent-blue); color: var(--accent-blue);
      box-shadow: 0 0 16px rgba(58, 134, 255, 0.2);
    }
    .proto-tab.active.crimson {
      background: rgba(255, 0, 110, 0.12); border-color: var(--accent-crimson); color: var(--accent-crimson);
      box-shadow: 0 0 16px rgba(255, 0, 110, 0.2);
    }
    .proto-count {
      font-size: 0.74rem; font-family: var(--font-mono); padding: 2px 8px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08); color: inherit;
    }

    /* Filter & Search Toolbar */
    .filter-bar {
      display: flex; gap: 14px; flex-wrap: wrap; align-items: center; justify-content: space-between;
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 16px 20px; margin-bottom: 2rem;
    }
    .search-input-box {
      flex: 1 1 300px; position: relative;
    }
    .search-input-box svg {
      position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
      color: var(--text-muted); pointer-events: none;
    }
    [dir="rtl"] .search-input-box svg { left: auto; right: 14px; }
    .search-input {
      width: 100%; height: 44px; padding: 0 16px 0 42px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.92rem; outline: none; transition: border-color 0.2s;
    }
    [dir="rtl"] .search-input { padding: 0 42px 0 16px; }
    .search-input:focus { border-color: var(--accent); }

    .filter-controls {
      display: flex; gap: 12px; align-items: center; flex-wrap: wrap;
    }
    .filter-select {
      height: 44px; padding: 0 16px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.88rem; outline: none; cursor: pointer;
    }
    .filter-select option { background: #0c0e14; color: #fff; }

    /* Country Pills Quick Bar */
    .country-chips {
      display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 2rem;
      scrollbar-width: thin; scrollbar-color: var(--border) transparent;
    }
    .chip-btn {
      padding: 7px 14px; border-radius: 999px; background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border); color: var(--text-muted); font-size: 0.82rem;
      font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.2s ease;
    }
    .chip-btn:hover, .chip-btn.active {
      border-color: var(--accent); background: rgba(198, 255, 0, 0.08); color: #fff;
    }

    /* Server Cards Grid */
    .servers-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 18px; margin-bottom: 2.5rem;
    }
    .server-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px;
      padding: 20px; display: flex; flex-direction: column; justify-content: space-between;
      backdrop-filter: blur(12px); transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative; overflow: hidden;
    }
    .server-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: transparent; transition: background 0.3s;
    }
    .server-card:hover {
      border-color: var(--border-accent); transform: translateY(-3px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
    }
    .server-card:hover::before {
      background: linear-gradient(90deg, var(--accent), var(--accent-cyan));
    }

    .card-top {
      display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 14px;
    }
    .country-identity {
      display: flex; align-items: center; gap: 12px;
    }
    .country-flag {
      font-size: 2.2rem; line-height: 1; flex-shrink: 0;
    }
    .country-name {
      font-size: 1.05rem; font-weight: 800; color: #fff; line-height: 1.25;
    }
    .server-id-sub {
      font-size: 0.74rem; font-family: var(--font-mono); color: var(--text-muted);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;
    }

    /* Protocol Badges */
    .badge-proto {
      font-size: 0.7rem; font-weight: 900; font-family: var(--font-mono); padding: 3px 8px;
      border-radius: 6px; letter-spacing: 0.05em; text-transform: uppercase;
    }
    .badge-proto.openvpn { background: rgba(0, 229, 255, 0.12); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3); }
    .badge-proto.vless { background: rgba(157, 78, 221, 0.15); color: #c77dff; border: 1px solid rgba(157, 78, 221, 0.4); }
    .badge-proto.shadowsocks { background: rgba(0, 245, 212, 0.12); color: var(--accent-green); border: 1px solid rgba(0, 245, 212, 0.3); }
    .badge-proto.vmess { background: rgba(58, 134, 255, 0.12); color: var(--accent-blue); border: 1px solid rgba(58, 134, 255, 0.3); }
    .badge-proto.trojan { background: rgba(255, 0, 110, 0.12); color: var(--accent-crimson); border: 1px solid rgba(255, 0, 110, 0.3); }
    .badge-proto.wireguard { background: rgba(198, 255, 0, 0.12); color: var(--accent); border: 1px solid rgba(198, 255, 0, 0.3); }

    .card-metrics {
      display: flex; gap: 14px; background: rgba(0, 0, 0, 0.25); border: 1px solid rgba(255, 255, 255, 0.04);
      border-radius: 10px; padding: 10px 14px; margin-bottom: 16px;
    }
    .metric-col {
      display: flex; flex-direction: column; gap: 2px;
    }
    .metric-label {
      font-size: 0.72rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;
    }
    .metric-val {
      font-size: 0.92rem; font-weight: 800; font-family: var(--font-mono); color: #fff;
    }
    .metric-val.green { color: #2ed573; }

    .card-actions {
      display: flex; gap: 10px; align-items: center;
    }
    .action-btn {
      width: 100%; height: 42px; border-radius: 10px; font-size: 0.88rem; font-weight: 800;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      background: rgba(198, 255, 0, 0.1); border: 1px solid var(--accent); color: var(--accent);
      cursor: pointer; transition: all 0.2s ease;
    }
    .action-btn:hover {
      background: var(--accent); color: #000; box-shadow: 0 0 16px var(--accent-glow);
    }
    .action-btn.purple {
      background: rgba(157, 78, 221, 0.12); border-color: var(--accent-purple); color: #c77dff;
    }
    .action-btn.purple:hover {
      background: var(--accent-purple); color: #fff; box-shadow: 0 0 16px rgba(157, 78, 221, 0.4);
    }

    /* Pagination Bar */
    .pagination-bar {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 16px; padding: 20px 0 4rem; border-top: 1px solid var(--border);
    }
    .page-info {
      font-size: 0.9rem; color: var(--text-muted); font-weight: 600;
    }
    .page-buttons {
      display: flex; gap: 8px; align-items: center;
    }
    .pg-btn {
      min-width: 40px; height: 40px; padding: 0 12px; border-radius: 8px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.88rem; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s;
    }
    .pg-btn:hover:not(:disabled) {
      border-color: var(--accent); color: var(--accent); background: rgba(198, 255, 0, 0.08);
    }
    .pg-btn.active {
      background: var(--accent); color: #000; border-color: var(--accent);
    }
    .pg-btn:disabled {
      opacity: 0.4; cursor: not-allowed;
    }

    /* Modal Backdrop & Card */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(14px);
      z-index: 99999; display: none; align-items: center; justify-content: center; padding: 1.5rem;
    }
    .modal-backdrop.open { display: flex; animation: fadeIn 0.2s ease-out; }
    .modal-card {
      background: #0d1017; border: 1px solid var(--border-accent); border-radius: 20px;
      max-width: 520px; width: 100%; padding: 26px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
      position: relative; animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .modal-close {
      position: absolute; top: 16px; right: 18px; font-size: 1.5rem; color: var(--text-muted);
      cursor: pointer; background: none; border: none; width: 32px; height: 32px;
      display: flex; align-items: center; justify-content: center; border-radius: 50%;
    }
    [dir="rtl"] .modal-close { right: auto; left: 18px; }
    .modal-close:hover { color: #fff; background: rgba(255, 255, 255, 0.1); }

    /* Code Box for URI copy */
    .code-box {
      background: #06070a; border: 1px solid var(--border); border-radius: 10px;
      padding: 12px; margin: 14px 0; font-family: var(--font-mono); font-size: 0.78rem;
      color: #a0aec0; word-break: break-all; max-height: 120px; overflow-y: auto;
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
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
          <li><a href="/" data-t="nav_home">Home</a></li>
          <li><a href="/servers" class="active" data-t="nav_servers">Server Hub</a></li>
          <li><a href="/#download" data-t="nav_download">Clients</a></li>
          <li><a href="/#pricing" data-t="nav_pricing">VIP Access</a></li>
        </ul>

        <div class="nav-actions">
          <button class="lang-btn" onclick="toggleLanguage()" id="lang-switch-btn">العربية</button>
          <a href="/#download" class="btn" data-t="nav_get_app">Get ZVPN App</a>
        </div>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hub-hero">
    <div class="container">
      <div class="hub-badge" data-t="hub_badge">
        ⚡ 16,000+ HIGH-SPEED NODES &bull; ZERO LOGS &bull; MULTI-PROTOCOL
      </div>
      <h1 class="hub-title" data-t="hub_title">
        Global Encrypted <span>Server Infrastructure</span>
      </h1>
      <p class="hub-desc" data-t="hub_desc">
        Explore, filter, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.
      </p>

      <!-- Stats Strip -->
      <div class="stats-strip">
        <div class="stat-box">
          <div class="stat-box-val lime" id="stat-total-servers">16,086+</div>
          <div class="stat-box-label" data-t="stat_servers">Active Nodes Online</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-val cyan" id="stat-total-countries">104</div>
          <div class="stat-box-label" data-t="stat_countries">Global Countries</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-val purple">1,000 Mbps</div>
          <div class="stat-box-label" data-t="stat_bandwidth">Gigabit Uplink</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-val" style="color: #2ed573;">AES-256 / XTLS</div>
          <div class="stat-box-label" data-t="stat_encryption">Military Grade Ciphers</div>
        </div>
      </div>

      <!-- Protocol Navigation Tabs -->
      <div class="protocol-nav" id="protocol-nav-tabs">
        <button class="proto-tab active" onclick="setProtocolFilter('all')" id="ptab-all">
          <span>🌐 All Protocols</span>
          <span class="proto-count" id="count-all">16,086</span>
        </button>
        <button class="proto-tab cyan" onclick="setProtocolFilter('openvpn')" id="ptab-openvpn">
          <span>🔒 OpenVPN (.ovpn)</span>
          <span class="proto-count" id="count-openvpn">4,633</span>
        </button>
        <button class="proto-tab purple" onclick="setProtocolFilter('vless')" id="ptab-vless">
          <span>⚡ VLESS (XTLS/Reality)</span>
          <span class="proto-count" id="count-vless">4,063</span>
        </button>
        <button class="proto-tab green" onclick="setProtocolFilter('shadowsocks')" id="ptab-shadowsocks">
          <span>🛡️ Shadowsocks</span>
          <span class="proto-count" id="count-shadowsocks">2,968</span>
        </button>
        <button class="proto-tab blue" onclick="setProtocolFilter('vmess')" id="ptab-vmess">
          <span>🚀 VMess</span>
          <span class="proto-count" id="count-vmess">2,747</span>
        </button>
        <button class="proto-tab crimson" onclick="setProtocolFilter('trojan')" id="ptab-trojan">
          <span>🥷 Trojan</span>
          <span class="proto-count" id="count-trojan">756</span>
        </button>
        <button class="proto-tab" onclick="setProtocolFilter('gaming')" id="ptab-gaming">
          <span>🎮 Low Ping Gaming</span>
          <span class="proto-count" id="count-gaming">&lt;50ms</span>
        </button>
      </div>

      <!-- Filter & Search Toolbar -->
      <div class="filter-bar">
        <div class="search-input-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="server-search-input" class="search-input" placeholder="Search by country, city, server name, or ID..." oninput="handleSearchDebounced(this.value)">
        </div>

        <div class="filter-controls">
          <select id="country-select" class="filter-select" onchange="setCountryFilter(this.value)">
            <option value="all">🌍 All Countries (104)</option>
            <option value="US">🇺🇸 United States (3,346)</option>
            <option value="CA">🇨🇦 Canada (2,023)</option>
            <option value="JP">🇯🇵 Japan (1,947)</option>
            <option value="KR">🇰🇷 South Korea (1,489)</option>
            <option value="DE">🇩🇪 Germany (1,048)</option>
            <option value="NL">🇳🇱 Netherlands (903)</option>
            <option value="GB">🇬🇧 United Kingdom (775)</option>
            <option value="RU">🇷🇺 Russia (577)</option>
            <option value="FR">🇫🇷 France (566)</option>
            <option value="HK">🇭🇰 Hong Kong (299)</option>
            <option value="SG">🇸🇬 Singapore (240)</option>
            <option value="TH">🇹🇭 Thailand (180)</option>
            <option value="VN">🇻🇳 Vietnam (150)</option>
            <option value="AU">🇦🇺 Australia (120)</option>
            <option value="BR">🇧🇷 Brazil (110)</option>
          </select>

          <select id="sort-select" class="filter-select" onchange="setSortFilter(this.value)">
            <option value="ping">⚡ Lowest Latency (Fastest)</option>
            <option value="speed">🚀 Highest Speed (Mbps)</option>
            <option value="country">🔤 Country Name (A-Z)</option>
          </select>
        </div>
      </div>

      <!-- Quick Country Chips -->
      <div class="country-chips" id="quick-country-chips">
        <button class="chip-btn active" onclick="setCountryFilter('all')">🌐 All Nodes</button>
        <button class="chip-btn" onclick="setCountryFilter('US')">🇺🇸 USA</button>
        <button class="chip-btn" onclick="setCountryFilter('DE')">🇩🇪 Germany</button>
        <button class="chip-btn" onclick="setCountryFilter('JP')">🇯🇵 Japan</button>
        <button class="chip-btn" onclick="setCountryFilter('GB')">🇬🇧 United Kingdom</button>
        <button class="chip-btn" onclick="setCountryFilter('KR')">🇰🇷 South Korea</button>
        <button class="chip-btn" onclick="setCountryFilter('SG')">🇸🇬 Singapore</button>
        <button class="chip-btn" onclick="setCountryFilter('FR')">🇫🇷 France</button>
        <button class="chip-btn" onclick="setCountryFilter('CA')">🇨🇦 Canada</button>
        <button class="chip-btn" onclick="setCountryFilter('NL')">🇳🇱 Netherlands</button>
      </div>

      <!-- Status indicator / Total Found -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
        <div id="results-count-text" style="font-size: 0.92rem; color: var(--text-muted); font-weight: 600;">
          Loading servers from edge...
        </div>
        <div id="loading-spinner-small" style="display: none; width: 18px; height: 18px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
      </div>

      <!-- Live Servers Grid -->
      <div class="servers-grid" id="servers-grid-container">
        <!-- Rendered dynamically -->
      </div>

      <!-- Pagination Controls -->
      <div class="pagination-bar" id="pagination-container">
        <div class="page-info" id="pagination-info">
          Page 1 of 1
        </div>
        <div class="page-buttons" id="pagination-buttons">
          <!-- Rendered dynamically -->
        </div>
      </div>

    </div>
  </section>

  <!-- Server Unlock & Download Modal -->
  <div class="modal-backdrop" id="server-unlock-modal">
    <div class="modal-card">
      <button class="modal-close" onclick="closeServerUnlockModal()">&times;</button>
      
      <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 16px;">
        <span id="modal-flag" style="font-size: 2.4rem; line-height: 1;">🌐</span>
        <div>
          <h3 id="modal-name" style="font-size: 1.2rem; font-weight: 800; color: #fff; margin-bottom: 4px;">Server Node</h3>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <span id="modal-proto" class="badge-proto openvpn">OPENVPN</span>
            <span id="modal-ping" style="font-size: 0.8rem; color: #2ed573; font-weight: 700; font-family: var(--font-mono);">⚡ 14 ms</span>
            <span id="modal-speed" style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-mono);">850 Mbps</span>
          </div>
        </div>
      </div>

      <!-- Option 1: Watch Sponsor Ad -->
      <div style="background: rgba(198, 255, 0, 0.05); border: 1px solid rgba(198, 255, 0, 0.3); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-weight: 800; font-size: 0.92rem; color: #C6FF00; display: flex; align-items: center; gap: 6px;">
            🎬 Free Unlock via Sponsor Ad
          </span>
          <span style="font-size: 0.7rem; background: #C6FF00; color: #000; font-weight: 800; padding: 2px 8px; border-radius: 999px;">
            +10 BONUS POINTS
          </span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;" data-t="modal_ad_sub">
          Watch a quick sponsor ad to unlock and download this server configuration and earn +10 bonus points.
        </p>
        <button id="modal-btn-ad" onclick="triggerServerUnlock('ad')" class="btn" style="width: 100%; justify-content: center; padding: 12px; font-weight: 800; font-size: 0.88rem; cursor: pointer;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span id="modal-btn-ad-text">Watch Sponsor Ad &amp; Unlock Free</span>
        </button>
      </div>

      <!-- Option 2: Unlock with Points -->
      <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-weight: 700; font-size: 0.9rem; color: #fff;">
            ⚡ Instant Points Unlock
          </span>
          <span id="modal-user-points" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); font-weight: 700;">
            Your Balance: 0 pts
          </span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;" data-t="modal_pts_sub">
          Deduct 5 points from your ZVPN account balance to unlock immediately.
        </p>
        <button id="modal-btn-pts" onclick="triggerServerUnlock('points')" class="btn outline" style="width: 100%; justify-content: center; padding: 12px; font-weight: 700; font-size: 0.88rem; cursor: pointer;">
          Deduct 5 Points &amp; Unlock Now
        </button>
      </div>

      <!-- Result / Code Box for URI Protocols (VLESS, Shadowsocks, VMess, Trojan) -->
      <div id="modal-unlocked-box" style="display: none; margin-top: 14px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 14px;">
        <div style="font-size: 0.85rem; font-weight: 700; color: #2ed573; margin-bottom: 8px;">
          ✓ Configuration Ready &amp; Unlocked:
        </div>
        <div id="modal-code-display" class="code-box"></div>
        <div style="display: flex; gap: 10px; margin-top: 10px;">
          <button id="btn-copy-uri" onclick="copyModalUri()" class="btn" style="flex: 1; padding: 10px; font-size: 0.84rem;">
            📋 Copy Connection Link
          </button>
          <button id="btn-download-file" onclick="downloadModalFile()" class="btn outline" style="flex: 1; padding: 10px; font-size: 0.84rem;">
            ⬇️ Download File
          </button>
        </div>
      </div>

      <!-- Status Notification -->
      <div id="modal-status-msg" style="display: none; padding: 10px; border-radius: 8px; font-size: 0.85rem; text-align: center; margin-top: 12px;"></div>
    </div>
  </div>

  <!-- Client-side Logic Script -->
  <script>
    var currentLang = 'en';
    var currentPage = 1;
    var currentLimit = 40;
    var currentProtocol = 'all';
    var currentCountry = 'all';
    var currentSort = 'ping';
    var currentSearch = '';
    var searchDebounceTimer = null;
    var activeModalServer = null;
    var activeUnlockedData = null;
    var adTimerInterval = null;
    var currentUser = null;

    var translations = {
      en: {
        nav_badge: "${formattedServers} NODES",
        nav_home: "Home",
        nav_servers: "Server Hub",
        nav_download: "Clients",
        nav_pricing: "VIP Access",
        nav_get_app: "Get ZVPN App",
        hub_badge: "⚡ 16,000+ HIGH-SPEED NODES • ZERO LOGS • MULTI-PROTOCOL",
        hub_title: "Global Encrypted <span>Server Infrastructure</span>",
        hub_desc: "Explore, filter, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.",
        stat_servers: "Active Nodes Online",
        stat_countries: "Global Countries",
        stat_bandwidth: "Gigabit Uplink",
        stat_encryption: "Military Grade Ciphers",
        download_btn: "Download Config",
        connect_btn: "Get Link / Config",
        watching_ad: "Watching Sponsor Ad...",
        ad_complete: "✓ Sponsor ad verified! Decrypting profile...",
        unlock_success: "✓ Server unlocked successfully!"
      },
      ar: {
        nav_badge: "${formattedServers} سيرفر",
        nav_home: "الرئيسية",
        nav_servers: "منصة السيرفرات",
        nav_download: "التطبيقات",
        nav_pricing: "باقات VIP",
        nav_get_app: "تحميل تطبيق ZVPN",
        hub_badge: "⚡ أكثر من 16,000 سيرفر فائق السرعة • بدون سجلات • متعدد البروتوكولات",
        hub_title: "البنية التحتية <span>للسيرفرات المشفرة عالمياً</span>",
        hub_desc: "استكشف وفلتر وحمل ملفات الإعدادات والروابط المباشرة لبروتوكولات OpenVPN و VLESS و Shadowsocks و VMess و Trojan عبر 104 دولة. مجاناً 100% بمشاهدة إعلان الراعي أو بنقاط المكافآت.",
        stat_servers: "سيرفر نشط متصل الآن",
        stat_countries: "دولة حول العالم",
        stat_bandwidth: "سرعات جيجابت",
        stat_encryption: "تشفير عسكري صارم",
        download_btn: "تحميل التكوين",
        connect_btn: "جلب الرابط / التكوين",
        watching_ad: "جاري تشغيل إعلان الراعي...",
        ad_complete: "✓ تم تأكيد المشاهدة! جاري فك التشفير...",
        unlock_success: "✓ تم فك القفل بنجاح!"
      }
    };

    function initPage() {
      try {
        var savedUser = localStorage.getItem('zvpn_web_user');
        if (savedUser) { currentUser = JSON.parse(savedUser); }
      } catch (_) {}

      try {
        var savedLang = localStorage.getItem('zvpn_lang');
        if (savedLang === 'ar') { setLanguage('ar'); }
      } catch (_) {}

      fetchServerCatalog();
    }

    function toggleLanguage() {
      setLanguage(currentLang === 'en' ? 'ar' : 'en');
    }

    function setLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      var btn = document.getElementById('lang-switch-btn');
      if (btn) btn.textContent = lang === 'ar' ? 'English' : 'العربية';
      try { localStorage.setItem('zvpn_lang', lang); } catch (_) {}

      var t = translations[lang];
      document.querySelectorAll('[data-t]').forEach(function(el) {
        var k = el.getAttribute('data-t');
        if (t[k]) {
          if (k === 'hub_title') el.innerHTML = t[k];
          else el.textContent = t[k];
        }
      });
      renderCurrentPageUI();
    }

    async function fetchServerCatalog() {
      var spinner = document.getElementById('loading-spinner-small');
      var resultsText = document.getElementById('results-count-text');
      if (spinner) spinner.style.display = 'inline-block';
      if (resultsText) resultsText.textContent = currentLang === 'ar' ? 'جاري تحميل السيرفرات من الشبكة...' : 'Loading servers from edge network...';

      var url = '/api/v1/servers/catalog?page=' + currentPage +
        '&limit=' + currentLimit +
        '&protocol=' + encodeURIComponent(currentProtocol) +
        '&country=' + encodeURIComponent(currentCountry) +
        '&sort=' + encodeURIComponent(currentSort) +
        '&search=' + encodeURIComponent(currentSearch);

      try {
        var res = await fetch(url);
        var data = await res.json();
        if (spinner) spinner.style.display = 'none';

        if (data.success) {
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
      // Update Stat Counts if available
      if (data.total_all) {
        var elTotal = document.getElementById('stat-total-servers');
        if (elTotal) elTotal.textContent = Number(data.total_all).toLocaleString() + '+';
      }
      if (data.summary && data.summary.protocols) {
        var p = data.summary.protocols;
        if (p.openvpn) document.getElementById('count-openvpn').textContent = Number(p.openvpn).toLocaleString();
        if (p.vless) document.getElementById('count-vless').textContent = Number(p.vless).toLocaleString();
        if (p.shadowsocks) document.getElementById('count-shadowsocks').textContent = Number(p.shadowsocks).toLocaleString();
        if (p.vmess) document.getElementById('count-vmess').textContent = Number(p.vmess).toLocaleString();
        if (p.trojan) document.getElementById('count-trojan').textContent = Number(p.trojan).toLocaleString();
      }

      var resultsText = document.getElementById('results-count-text');
      if (resultsText) {
        var start = (data.page - 1) * data.limit + 1;
        var end = Math.min(data.page * data.limit, data.filtered_total);
        if (data.filtered_total === 0) {
          resultsText.textContent = currentLang === 'ar' ? 'لم يتم العثور على أي سيرفرات مطابقة' : 'No servers found matching criteria';
        } else {
          resultsText.textContent = currentLang === 'ar'
            ? 'عرض ' + start + '–' + end + ' من إجمالي ' + Number(data.filtered_total).toLocaleString() + ' سيرفر'
            : 'Showing ' + start + '–' + end + ' of ' + Number(data.filtered_total).toLocaleString() + ' servers';
        }
      }

      window.currentRenderedServers = data.servers || [];
      var grid = document.getElementById('servers-grid-container');
      if (!grid) return;

      if (!data.servers || data.servers.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">' +
          '<div style="font-size: 3rem; margin-bottom: 10px;">🔍</div>' +
          '<h3>' + (currentLang === 'ar' ? 'لا توجد سيرفرات مطابقة للبحث' : 'No Matching Servers Found') + '</h3>' +
          '<p>' + (currentLang === 'ar' ? 'جرب تغيير خيارات الفلترة أو البروتوكول' : 'Try adjusting your protocol or country filter') + '</p>' +
          '</div>';
        renderPagination(0, 1);
        return;
      }

      grid.innerHTML = data.servers.map(function(s) {
        var pingColor = s.latency_ms < 60 ? 'green' : '';
        var proto = (s.protocol || 'openvpn').toLowerCase();
        var protoClass = 'openvpn';
        if (proto.includes('vless')) protoClass = 'vless';
        else if (proto.includes('shadow') || proto === 'ss') protoClass = 'shadowsocks';
        else if (proto.includes('vmess')) protoClass = 'vmess';
        else if (proto.includes('trojan')) protoClass = 'trojan';
        else if (proto.includes('wireguard') || proto === 'wg') protoClass = 'wireguard';

        var actionBtnLabel = (protoClass === 'openvpn' || protoClass === 'wireguard')
          ? (currentLang === 'ar' ? '⬇️ تحميل التكوين' : '⬇️ Download Config')
          : (currentLang === 'ar' ? '⚡ جلب الرابط والتكوين' : '⚡ Get Link / Config');

        var actionBtnClass = protoClass === 'vless' ? 'action-btn purple' : 'action-btn';

        return '<div class="server-card">' +
          '<div>' +
            '<div class="card-top">' +
              '<div class="country-identity">' +
                '<span class="country-flag">' + (s.flag || '🌐') + '</span>' +
                '<div>' +
                  '<div class="country-name">' + (s.country || 'Global Node') + '</div>' +
                  '<div class="server-id-sub" title="' + s.name + '">' + (s.name || s.id) + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="badge-proto ' + protoClass + '">' + proto.toUpperCase() + '</span>' +
            '</div>' +
            '<div class="card-metrics">' +
              '<div class="metric-col">' +
                '<span class="metric-label">' + (currentLang === 'ar' ? 'الاستجابة' : 'Latency') + '</span>' +
                '<span class="metric-val ' + pingColor + '">⚡ ' + s.latency_ms + ' ms</span>' +
              '</div>' +
              '<div class="metric-col" style="margin-left: auto;">' +
                '<span class="metric-label">' + (currentLang === 'ar' ? 'السرعة' : 'Uplink') + '</span>' +
                '<span class="metric-val">' + (s.speed_mbps || 100) + ' Mbps</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card-actions">' +
            '<button class="' + actionBtnClass + '" data-id="' + s.id + '" onclick="openServerUnlockModalById(this.dataset.id)">' +
              actionBtnLabel +
            '</button>' +
          '</div>' +
        '</div>';
      }).join('');

      renderPagination(data.total_pages, data.page);
    }

    function renderPagination(totalPages, page) {
      var container = document.getElementById('pagination-container');
      var info = document.getElementById('pagination-info');
      var btnBox = document.getElementById('pagination-buttons');
      if (!container || !info || !btnBox) return;

      if (totalPages <= 1) {
        container.style.display = 'none';
        return;
      }
      container.style.display = 'flex';
      info.textContent = currentLang === 'ar'
        ? 'الصفحة ' + page + ' من ' + totalPages
        : 'Page ' + page + ' of ' + totalPages;

      var buttonsHtml = '';
      // Prev Button
      buttonsHtml += '<button class="pg-btn" onclick="goToPage(' + (page - 1) + ')" ' + (page <= 1 ? 'disabled' : '') + '>‹</button>';

      var startP = Math.max(1, page - 2);
      var endP = Math.min(totalPages, page + 2);

      if (startP > 1) {
        buttonsHtml += '<button class="pg-btn" onclick="goToPage(1)">1</button>';
        if (startP > 2) buttonsHtml += '<span style="color:var(--text-muted);">...</span>';
      }

      for (var i = startP; i <= endP; i++) {
        buttonsHtml += '<button class="pg-btn ' + (i === page ? 'active' : '') + '" onclick="goToPage(' + i + ')">' + i + '</button>';
      }

      if (endP < totalPages) {
        if (endP < totalPages - 1) buttonsHtml += '<span style="color:var(--text-muted);">...</span>';
        buttonsHtml += '<button class="pg-btn" onclick="goToPage(' + totalPages + ')">' + totalPages + '</button>';
      }

      // Next Button
      buttonsHtml += '<button class="pg-btn" onclick="goToPage(' + (page + 1) + ')" ' + (page >= totalPages ? 'disabled' : '') + '>›</button>';

      btnBox.innerHTML = buttonsHtml;
    }

    function goToPage(p) {
      currentPage = p;
      fetchServerCatalog();
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }

    function setProtocolFilter(proto) {
      currentProtocol = proto;
      currentPage = 1;
      document.querySelectorAll('.proto-tab').forEach(function(b) { b.classList.remove('active'); });
      var tab = document.getElementById('ptab-' + proto);
      if (tab) tab.classList.add('active');
      fetchServerCatalog();
    }

    function setCountryFilter(countryCode) {
      currentCountry = countryCode;
      currentPage = 1;
      var select = document.getElementById('country-select');
      if (select) select.value = countryCode;

      document.querySelectorAll('.chip-btn').forEach(function(b) {
        b.classList.toggle('active', b.textContent.includes(countryCode) || (countryCode === 'all' && b.textContent.includes('All')));
      });
      fetchServerCatalog();
    }

    function setSortFilter(sort) {
      currentSort = sort;
      currentPage = 1;
      fetchServerCatalog();
    }

    function handleSearchDebounced(val) {
      currentSearch = val.trim();
      currentPage = 1;
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(function() {
        fetchServerCatalog();
      }, 350);
    }

    function showEmptyGrid(msg) {
      var grid = document.getElementById('servers-grid-container');
      if (grid) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 50px;">' + msg + '</p>';
      }
    }

    /* Modal Unlock Logic */
    function openServerUnlockModalById(id) {
      var s = (window.currentRenderedServers || []).find(function(x) { return x.id === id; });
      if (!s) return;
      openServerUnlockModal(s.id, s.flag || '🌐', s.country || 'Global Node', s.protocol || 'openvpn', s.latency_ms || 30, s.speed_mbps || 100);
    }

    function openServerUnlockModal(id, flag, country, proto, latency, speed) {
      activeModalServer = { id: id, flag: flag, country: country, proto: proto, latency: latency, speed: speed };
      activeUnlockedData = null;

      document.getElementById('modal-flag').textContent = flag;
      document.getElementById('modal-name').textContent = country;
      document.getElementById('modal-proto').textContent = proto.toUpperCase();
      document.getElementById('modal-proto').className = 'badge-proto ' + proto;
      document.getElementById('modal-ping').textContent = '⚡ ' + latency + ' ms';
      document.getElementById('modal-speed').textContent = speed + ' Mbps';

      var userPts = currentUser ? (currentUser.total_points || 0) : 0;
      var ptsEl = document.getElementById('modal-user-points');
      if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'رصيدك: ' : 'Your Balance: ') + userPts + ' pts';

      var statusMsg = document.getElementById('modal-status-msg');
      if (statusMsg) { statusMsg.style.display = 'none'; statusMsg.textContent = ''; }

      var unlockedBox = document.getElementById('modal-unlocked-box');
      if (unlockedBox) unlockedBox.style.display = 'none';

      var btnAd = document.getElementById('modal-btn-ad');
      var btnPts = document.getElementById('modal-btn-pts');
      if (btnAd) {
        btnAd.disabled = false;
        document.getElementById('modal-btn-ad-text').textContent = currentLang === 'ar' ? 'مشاهدة إعلان الراعي والتحميل مجاناً (+10 نقاط)' : 'Watch Sponsor Ad & Unlock Free';
      }
      if (btnPts) {
        btnPts.disabled = false;
        btnPts.textContent = currentLang === 'ar' ? 'خصم 5 نقاط والتحميل الفوري' : 'Deduct 5 Points & Unlock Now';
      }

      var modal = document.getElementById('server-unlock-modal');
      if (modal) modal.classList.add('open');
    }

    function closeServerUnlockModal() {
      if (adTimerInterval) { clearInterval(adTimerInterval); adTimerInterval = null; }
      var modal = document.getElementById('server-unlock-modal');
      if (modal) modal.classList.remove('open');
      activeModalServer = null;
      activeUnlockedData = null;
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
        await executeUnlockServer(method);
        return;
      }

      if (method === 'ad') {
        if (btnAd) btnAd.disabled = true;
        if (btnPts) btnPts.disabled = true;

        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(198, 255, 0, 0.1)';
          statusMsg.style.color = '#C6FF00';
          statusMsg.style.border = '1px solid rgba(198, 255, 0, 0.3)';
        }

        var seconds = 5;
        var renderCountdown = function() {
          if (statusMsg) {
            statusMsg.innerHTML = currentLang === 'ar'
              ? '🎬 <b>جاري عرض إعلان الراعي...</b> يرجى الانتظار <span style="font-size:1.1rem; color:#fff; font-weight:800;">(' + seconds + ' ثوانٍ)</span> لفك القفل مجاناً وإضافة +10 نقاط لرصيدك.'
              : '🎬 <b>Watching Sponsor Ad...</b> Please wait <span style="font-size:1.1rem; color:#fff; font-weight:800;">(' + seconds + 's)</span> to unlock free & earn +10 bonus points.';
          }
          var btnText = document.getElementById('modal-btn-ad-text');
          if (btnText) {
            btnText.textContent = (currentLang === 'ar' ? 'جاري التحقق من الإعلان (' : 'Verifying Ad (') + seconds + 's)...';
          }
        };
        renderCountdown();

        adTimerInterval = setInterval(async function() {
          seconds--;
          if (seconds > 0) {
            renderCountdown();
          } else {
            clearInterval(adTimerInterval);
            adTimerInterval = null;
            if (statusMsg) {
              statusMsg.style.background = 'rgba(0, 229, 255, 0.15)';
              statusMsg.style.color = '#00e5ff';
              statusMsg.innerHTML = currentLang === 'ar'
                ? '✓ <b>تم التحقق بنجاح!</b> جاري فك تشفير السيرفر...'
                : '✓ <b>Ad verified!</b> Decrypting server configuration...';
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
          body: JSON.stringify({
            server_id: activeModalServer.id,
            unlock_method: method,
            account_id: accId
          })
        });
        var data = await res.json();
        if (!res.ok || !data.success) {
          if (statusMsg) {
            statusMsg.style.background = 'rgba(255, 71, 87, 0.15)';
            statusMsg.style.color = '#ff4757';
            statusMsg.textContent = data.error || 'Failed to unlock server.';
          }
          return;
        }

        activeUnlockedData = data;

        // Update local user points
        if (currentUser) {
          currentUser.total_points = data.remaining_points;
          localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser));
        }
        var ptsEl = document.getElementById('modal-user-points');
        if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'رصيدك: ' : 'Your Balance: ') + (data.remaining_points || 0) + ' pts';

        if (statusMsg) {
          statusMsg.style.background = 'rgba(46, 213, 115, 0.15)';
          statusMsg.style.color = '#2ed573';
          statusMsg.innerHTML = currentLang === 'ar'
            ? '✓ <b>تم فك قفل السيرفر بنجاح!</b> رصيدك الحالي: ' + (data.remaining_points || 0) + ' نقطة.'
            : '✓ <b>Config unlocked successfully!</b> Updated balance: ' + (data.remaining_points || 0) + ' pts.';
        }

        var unlockedBox = document.getElementById('modal-unlocked-box');
        var codeDisplay = document.getElementById('modal-code-display');
        var btnCopy = document.getElementById('btn-copy-uri');

        var proto = (data.protocol || '').toLowerCase();
        var isOvpn = proto === 'openvpn' || proto === 'wireguard';

        if (isOvpn) {
          // Trigger instant direct download for OpenVPN / Wireguard
          downloadModalFile();
          if (btnCopy) btnCopy.style.display = 'none';
          if (codeDisplay) codeDisplay.textContent = (data.config_data || '').slice(0, 300) + '...';
        } else {
          // Display URI for VLESS / Shadowsocks / VMess / Trojan
          if (btnCopy) btnCopy.style.display = 'inline-flex';
          var uriText = data.raw_uri || data.config_data || '';
          if (codeDisplay) codeDisplay.textContent = uriText;
        }

        if (unlockedBox) unlockedBox.style.display = 'block';

      } catch (err) {
        if (statusMsg) {
          statusMsg.style.background = 'rgba(255, 71, 87, 0.15)';
          statusMsg.style.color = '#ff4757';
          statusMsg.textContent = 'Error: ' + err.message;
        }
      }
    }

    function downloadModalFile() {
      if (!activeUnlockedData) return;
      var payload = activeUnlockedData.config_data || activeUnlockedData.raw_uri || '';
      var blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = activeUnlockedData.filename || 'zvpn-config.txt';
      document.body.appendChild(a);
      a.click();
      setTimeout(function() {
        try { document.body.removeChild(a); } catch (_) {}
        URL.revokeObjectURL(url);
      }, 200);
    }

    function copyModalUri() {
      if (!activeUnlockedData) return;
      var text = activeUnlockedData.raw_uri || activeUnlockedData.config_data || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      var btn = document.getElementById('btn-copy-uri');
      if (btn) {
        var old = btn.textContent;
        btn.textContent = currentLang === 'ar' ? '✓ تم النسخ إلى الحافظة!' : '✓ Link Copied!';
        setTimeout(function() { btn.textContent = old; }, 2000);
      }
    }

    // Cursor Trail Animation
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

    window.addEventListener('DOMContentLoaded', initPage);
  </script>
</body>
</html>`;
}
