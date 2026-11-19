/**
 * ZVPN Global Server Infrastructure & Direct Config Hub
 * Enterprise-Grade Standalone Page for 16,000+ High-Speed Encrypted Server Nodes.
 * Multi-Protocol Separation: OpenVPN, VLESS, Shadowsocks, VMess, Trojan, Gaming.
 * Real AdBlock / DNS Blocker Enforcement, Monetag MultiTag Ad Triggering,
 * Dual View Modes (Grid & Datacenter Table), QR Code Generator, and Full Bilingual Arabic/English Support.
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
  <script src="https://quge5.com/88/tag.min.js" data-zone="312177" async data-cfasync="false"></script>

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

    /* Header */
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
    }
    .logo-mark { width: 32px; height: 32px; filter: drop-shadow(0 0 10px var(--accent-glow)); }
    .nav-badge {
      font-size: 0.72rem; font-weight: 800; padding: 3px 9px; border-radius: 999px;
      background: rgba(198, 255, 0, 0.12); color: var(--accent); border: 1px solid var(--border-accent);
      letter-spacing: 0.04em; text-transform: uppercase;
    }

    .nav-links { display: flex; align-items: center; gap: 1.5rem; list-style: none; }
    .nav-links a { color: var(--text-muted); font-size: 0.9rem; font-weight: 600; transition: color 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: #fff; }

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
    .lang-btn {
      padding: 6px 14px; border-radius: 8px; font-size: 0.82rem; font-weight: 800;
      background: rgba(255, 255, 255, 0.05); color: #fff; border: 1px solid var(--border);
      cursor: pointer; transition: all 0.2s ease;
    }
    .lang-btn:hover { border-color: var(--accent-cyan); color: var(--accent-cyan); }

    /* Continents Heatmap Ticker */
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

    /* Hero */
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

    /* Protocol Navigation Tabs */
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
    .proto-tab:hover {
      background: rgba(255, 255, 255, 0.07); color: #fff; border-color: rgba(255, 255, 255, 0.2);
    }
    .proto-tab.active {
      background: rgba(198, 255, 0, 0.1); border-color: var(--accent); color: var(--accent);
      box-shadow: 0 0 16px rgba(198, 255, 0, 0.18);
    }
    .proto-tab.active.purple { background: rgba(157, 78, 221, 0.14); border-color: var(--accent-purple); color: #c77dff; }
    .proto-tab.active.cyan { background: rgba(0, 229, 255, 0.14); border-color: var(--accent-cyan); color: var(--accent-cyan); }
    .proto-tab.active.green { background: rgba(0, 245, 212, 0.14); border-color: var(--accent-green); color: var(--accent-green); }
    .proto-tab.active.blue { background: rgba(58, 134, 255, 0.14); border-color: var(--accent-blue); color: var(--accent-blue); }
    .proto-tab.active.crimson { background: rgba(255, 0, 110, 0.14); border-color: var(--accent-crimson); color: var(--accent-crimson); }
    .proto-count {
      font-size: 0.74rem; font-family: var(--font-mono); padding: 2px 8px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08); color: inherit;
    }

    /* Category Quick Presets */
    .category-pills {
      display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 1.8rem;
    }
    .cat-btn {
      padding: 7px 16px; border-radius: 999px; background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border); color: var(--text-muted); font-size: 0.82rem;
      font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.2s;
    }
    .cat-btn:hover, .cat-btn.active {
      border-color: var(--accent); background: rgba(198, 255, 0, 0.08); color: #fff;
    }

    /* Toolbar: Search, Country Dropdown, Sorter, View Switcher */
    .filter-bar {
      display: flex; gap: 14px; flex-wrap: wrap; align-items: center; justify-content: space-between;
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 16px 20px; margin-bottom: 2rem;
    }
    .search-input-box { flex: 1 1 320px; position: relative; }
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

    .filter-controls { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .filter-select {
      height: 44px; padding: 0 14px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      color: #fff; font-size: 0.88rem; outline: none; cursor: pointer; max-width: 240px;
    }
    .filter-select option { background: #0c0e14; color: #fff; }

    .view-mode-toggle {
      display: inline-flex; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
      border-radius: 10px; overflow: hidden;
    }
    .view-btn {
      padding: 10px 14px; color: var(--text-muted); font-size: 0.9rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center; transition: all 0.2s;
    }
    .view-btn.active { background: var(--accent); color: #000; }

    /* Server Cards Grid */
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
    .server-card:hover {
      border-color: var(--border-accent); transform: translateY(-3px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
    }
    .server-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: transparent; transition: background 0.3s;
    }
    .server-card:hover::before {
      background: linear-gradient(90deg, var(--accent), var(--accent-cyan));
    }

    .card-top {
      display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px;
    }
    .country-identity { display: flex; align-items: center; gap: 12px; }
    .country-flag { font-size: 2.2rem; line-height: 1; flex-shrink: 0; }
    .country-name { font-size: 1.05rem; font-weight: 800; color: #fff; line-height: 1.25; }
    .server-id-sub {
      font-size: 0.74rem; font-family: var(--font-mono); color: var(--text-muted);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;
    }

    /* Badges */
    .badge-proto {
      font-size: 0.7rem; font-weight: 900; font-family: var(--font-mono); padding: 3px 8px;
      border-radius: 6px; letter-spacing: 0.05em; text-transform: uppercase;
    }
    .badge-proto.openvpn { background: rgba(0, 229, 255, 0.12); color: var(--accent-cyan); border: 1px solid rgba(0, 229, 255, 0.3); }
    .badge-proto.vless { background: rgba(157, 78, 221, 0.15); color: #c77dff; border: 1px solid rgba(157, 78, 221, 0.4); }
    .badge-proto.shadowsocks { background: rgba(0, 245, 212, 0.12); color: var(--accent-green); border: 1px solid rgba(0, 245, 212, 0.3); }
    .badge-proto.vmess { background: rgba(58, 134, 255, 0.12); color: var(--accent-blue); border: 1px solid rgba(58, 134, 255, 0.3); }
    .badge-proto.trojan { background: rgba(255, 0, 110, 0.12); color: var(--accent-crimson); border: 1px solid rgba(255, 0, 110, 0.3); }

    /* Load Bar */
    .load-box { margin-bottom: 14px; }
    .load-header {
      display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted);
      font-weight: 600; margin-bottom: 4px;
    }
    .load-bar-wrap {
      width: 100%; height: 5px; background: rgba(255, 255, 255, 0.08); border-radius: 999px; overflow: hidden;
    }
    .load-bar-fill {
      height: 100%; border-radius: 999px; transition: width 0.3s ease;
      background: linear-gradient(90deg, #2ed573, var(--accent));
    }
    .load-bar-fill.heavy { background: linear-gradient(90deg, #ffa502, #ff4757); }

    .card-metrics {
      display: flex; gap: 12px; background: rgba(0, 0, 0, 0.25); border: 1px solid rgba(255, 255, 255, 0.04);
      border-radius: 10px; padding: 10px 14px; margin-bottom: 14px;
    }
    .metric-col { display: flex; flex-direction: column; gap: 2px; }
    .metric-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; }
    .metric-val { font-size: 0.9rem; font-weight: 800; font-family: var(--font-mono); color: #fff; }
    .metric-val.green { color: #2ed573; }

    .feature-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
    .ftag {
      font-size: 0.68rem; font-weight: 700; padding: 2px 7px; border-radius: 4px;
      background: rgba(255, 255, 255, 0.04); color: var(--text-muted); border: 1px solid rgba(255, 255, 255, 0.06);
    }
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

    /* Datacenter Table Mode */
    .table-container {
      width: 100%; overflow-x: auto; background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 16px; margin-bottom: 2.5rem; display: none;
    }
    .dc-table {
      width: 100%; border-collapse: collapse; text-align: start; font-size: 0.88rem;
    }
    .dc-table th {
      padding: 14px 16px; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid var(--border);
      color: var(--text-muted); font-size: 0.76rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;
    }
    .dc-table td {
      padding: 14px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.04); vertical-align: middle;
    }
    .dc-table tr:hover td { background: rgba(255, 255, 255, 0.02); }

    /* Pagination */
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

    /* Modals */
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

    /* Ad Progress Bar */
    .ad-progress-wrap {
      width: 100%; height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 999px;
      margin: 10px 0 6px; overflow: hidden;
    }
    .ad-progress-bar {
      height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent));
      transition: width 1s linear;
    }

    .code-box {
      background: #050608; border: 1px solid var(--border); border-radius: 10px;
      padding: 12px; margin: 14px 0; font-family: var(--font-mono); font-size: 0.78rem;
      color: #a0aec0; word-break: break-all; max-height: 120px; overflow-y: auto;
    }

    /* AdBlock Warning Modal */
    .adblock-card {
      background: #140d12; border: 1px solid #ff4757; border-radius: 20px;
      max-width: 520px; width: 100%; padding: 30px; text-align: center;
      box-shadow: 0 0 50px rgba(255, 71, 87, 0.3); animation: slideUp 0.25s;
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    @keyframes spin { 100% { transform: rotate(360deg); } }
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
          <li><a href="/servers" class="active" data-t="nav_servers">Server Hub (16k+)</a></li>
          <li><a href="/#download" data-t="nav_download">Clients</a></li>
          <li><a href="/#pricing" data-t="nav_pricing">VIP Access</a></li>
          <li><a href="mailto:itsbaask@gmail.com" data-t="nav_support">Support</a></li>
        </ul>

        <div class="nav-actions">
          <button class="lang-btn" onclick="toggleLanguage()" id="lang-switch-btn">العربية</button>
          <a href="/#download" class="btn" data-t="nav_get_app">Get App</a>
        </div>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hub-hero">
    <div class="container">
      
      <!-- Continents Heatmap Ticker -->
      <div class="continents-bar" id="continents-bar">
        <button class="continent-pill active" onclick="setCategoryFilter('all')">
          <span>🌐 Global Network</span>
          <span class="continent-num" id="cont-all-num">16,086</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('americas')">
          <span>🌎 Americas</span>
          <span class="continent-num" id="cont-americas-num">5,415</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('europe')">
          <span>🇪🇺 Europe</span>
          <span class="continent-num" id="cont-europe-num">4,870</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('asia')">
          <span>🌏 Asia Pacific</span>
          <span class="continent-num" id="cont-asia-num">4,520</span>
        </button>
        <button class="continent-pill" onclick="setCategoryFilter('arab')">
          <span>🕌 Middle East &amp; Arab</span>
          <span class="continent-num" id="cont-arab-num">890</span>
        </button>
      </div>

      <div class="hub-badge" data-t="hub_badge">
        ⚡ 16,000+ HIGH-SPEED NODES &bull; ZERO LOGS &bull; MULTI-PROTOCOL
      </div>
      <h1 class="hub-title" data-t="hub_title">
        Global Encrypted <span>Server Infrastructure</span>
      </h1>
      <p class="hub-desc" data-t="hub_desc">
        Explore, test, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.
      </p>

      <!-- Protocol Navigation Tabs (Multi-Protocol Separation) -->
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
      </div>

      <!-- Category Quick Filters -->
      <div class="category-pills" id="category-pills">
        <button class="cat-btn active" onclick="setCategoryFilter('all')">🌐 All Nodes</button>
        <button class="cat-btn" onclick="setCategoryFilter('gaming')">🎮 Ultra Low Ping (&lt;40ms)</button>
        <button class="cat-btn" onclick="setCategoryFilter('gigabit')">⚡ Gigabit Ports (&gt;400 Mbps)</button>
        <button class="cat-btn" onclick="setCategoryFilter('stealth')">🛡️ Stealth Reality (Anti-DPI)</button>
        <button class="cat-btn" onclick="setCategoryFilter('arab')">🕌 Arab &amp; Middle East</button>
        <button class="cat-btn" onclick="setCategoryFilter('europe')">🇪🇺 Europe Hub</button>
        <button class="cat-btn" onclick="setCategoryFilter('americas')">🇺🇸 North America</button>
        <button class="cat-btn" onclick="setCategoryFilter('asia')">🌏 Asia Pacific</button>
      </div>

      <!-- Filter & Search Toolbar -->
      <div class="filter-bar">
        <div class="search-input-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" id="server-search-input" class="search-input" placeholder="Search by country (English or العربية), code, city, protocol..." oninput="handleSearchDebounced(this.value)">
        </div>

        <div class="filter-controls">
          <!-- Dynamic Country Dropdown (Populated with all 104 countries) -->
          <select id="country-select" class="filter-select" onchange="setCountryFilter(this.value)">
            <option value="all">🌍 All Countries (104)</option>
          </select>

          <!-- Sorter -->
          <select id="sort-select" class="filter-select" onchange="setSortFilter(this.value)">
            <option value="ping">⚡ Lowest Ping (Fastest)</option>
            <option value="speed">🚀 Highest Speed (Mbps)</option>
            <option value="load">📊 Optimal Server Load</option>
            <option value="country">🔤 Country Name (A-Z)</option>
          </select>

          <!-- Page Limit Selector -->
          <select id="limit-select" class="filter-select" onchange="setLimitFilter(this.value)" style="max-width: 120px;">
            <option value="24">24 / page</option>
            <option value="48" selected>48 / page</option>
            <option value="96">96 / page</option>
            <option value="192">192 / page</option>
          </select>

          <!-- View Mode Toggle -->
          <div class="view-mode-toggle">
            <button class="view-btn active" id="btn-view-grid" onclick="setViewMode('grid')" title="Grid View">🔲</button>
            <button class="view-btn" id="btn-view-table" onclick="setViewMode('table')" title="Datacenter Table View">📋</button>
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

      <!-- Live Cards Grid View -->
      <div class="servers-grid" id="servers-grid-container"></div>

      <!-- Live Datacenter Table View -->
      <div class="table-container" id="servers-table-container">
        <table class="dc-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Country &amp; Flag</th>
              <th>Server Node &amp; Cipher</th>
              <th>Protocol &amp; Port</th>
              <th>Server Load</th>
              <th>Ping</th>
              <th>Bandwidth</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="servers-table-body"></tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <div class="pagination-bar" id="pagination-container">
        <div class="page-info" id="pagination-info">Page 1 of 1</div>
        <div class="page-buttons" id="pagination-buttons"></div>
      </div>

    </div>
  </section>

  <!-- Enterprise Footer -->
  <footer style="border-top: 1px solid var(--border); padding: 2.5rem 0; margin-top: 2rem; background: rgba(5,6,8,0.95);">
    <div class="container" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span style="font-weight: 800; font-size: 1.1rem; color: #fff;">ZVPN Global Network</span>
        <span style="color: var(--text-muted); font-size: 0.85rem;">&bull; 16,086+ Verified Encrypted Nodes</span>
      </div>
      <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
        <span style="color: var(--text-muted); font-size: 0.88rem;" data-t="support_label">24/7 Dedicated Support:</span>
        <a href="mailto:itsbaask@gmail.com" class="btn" style="padding: 7px 16px; font-size: 0.82rem; font-weight: 800; text-decoration: none;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <span>itsbaask@gmail.com</span>
        </a>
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
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 10px;" data-t="modal_ad_sub">
          Watch a quick sponsor ad to unlock and download this server configuration and earn +10 bonus points.
        </p>

        <!-- Animated Progress Bar during ad view -->
        <div id="modal-ad-progress-box" style="display: none;">
          <div class="ad-progress-wrap">
            <div id="modal-ad-progress-bar" class="ad-progress-bar"></div>
          </div>
        </div>

        <button id="modal-btn-ad" onclick="triggerServerUnlock('ad')" class="btn" style="width: 100%; justify-content: center; padding: 12px; font-weight: 800; font-size: 0.88rem; cursor: pointer;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span id="modal-btn-ad-text">Watch Sponsor Ad &amp; Unlock Free</span>
        </button>
      </div>

      <!-- Option 2: Instant Points Unlock -->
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
          ✓ Configuration Ready &amp; Decrypted:
        </div>
        <div id="modal-code-display" class="code-box"></div>
        <div style="display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap;">
          <button id="btn-copy-uri" onclick="copyModalUri()" class="btn" style="flex: 1 1 180px; padding: 10px; font-size: 0.84rem;">
            📋 Copy Connection Link
          </button>
          <button id="btn-download-file" onclick="downloadModalFile()" class="btn outline" style="flex: 1 1 180px; padding: 10px; font-size: 0.84rem;">
            ⬇️ Download Config File
          </button>
        </div>
      </div>

      <!-- Status Notification -->
      <div id="modal-status-msg" style="display: none; padding: 10px; border-radius: 8px; font-size: 0.85rem; text-align: center; margin-top: 12px;"></div>
    </div>
  </div>

  <!-- AdBlock Strict Enforce Modal -->
  <div class="modal-backdrop" id="adblock-modal">
    <div class="adblock-card">
      <div style="font-size: 3.5rem; margin-bottom: 12px;">🚫</div>
      <h2 style="font-size: 1.4rem; font-weight: 900; color: #ff4757; margin-bottom: 10px;" data-t="ab_title">
        AdBlocker / Blocking DNS Detected
      </h2>
      <p style="font-size: 0.92rem; color: #F1F3F7; line-height: 1.6; margin-bottom: 20px;" data-t="ab_desc">
        Free high-speed encrypted servers are 100% funded by sponsor ads. To download configuration profiles, please pause your AdBlocker (uBlock, AdGuard, Brave Shields) or whitelist <b>z-vpn.site</b>.
        <br><br>
        لتحميل ملفات وسيرفرات ZVPN المجانية، يرجى تعطيل مانع الإعلانات أو إلغاء حظر DNS الإعلانات لصفحة الموقع. الإعلانات هي ما يمول استضافة وتشغيل أكثر من 16 ألف سيرفر مجاناً.
      </p>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button onclick="recheckAdBlockAndProceed()" class="btn" style="padding: 12px 24px;">
          🔄 Recheck After Disabling / إعادة الفحص
        </button>
        <button onclick="unlockWithVipPoints()" class="btn outline" style="padding: 12px 24px;">
          ⚡ Unlock with VIP Points / الفك بالنقاط
        </button>
      </div>
    </div>
  </div>

  <!-- Client-side Logic Script -->
  <script>
    var currentLang = 'en';
    var currentPage = 1;
    var currentLimit = 48;
    var currentProtocol = 'all';
    var currentCountry = 'all';
    var currentCategory = 'all';
    var currentSort = 'ping';
    var currentSearch = '';
    var currentViewMode = 'grid';
    var searchDebounceTimer = null;
    var activeModalServer = null;
    var activeUnlockedData = null;
    var adTimerInterval = null;
    var currentUser = null;
    var isAdBlockDetected = false;

    var translations = {
      en: {
        nav_badge: "${formattedServers} NODES",
        nav_home: "Home",
        nav_servers: "Server Hub",
        nav_download: "Clients",
        nav_pricing: "VIP Access",
        nav_get_app: "Get App",
        nav_support: "Support",
        support_label: "24/7 Dedicated Support:",
        hub_badge: "⚡ 16,000+ HIGH-SPEED NODES • ZERO LOGS • MULTI-PROTOCOL",
        hub_title: "Global Encrypted <span>Server Infrastructure</span>",
        hub_desc: "Explore, test, and download standalone configurations and direct connection links for OpenVPN, VLESS, Shadowsocks, VMess, and Trojan across 104 countries. 100% free with sponsor unlock or reward points.",
        ab_title: "AdBlocker or Blocking DNS Detected",
        ab_desc: "Free high-speed encrypted servers are 100% funded by sponsor ads. To download configuration profiles, please pause your AdBlocker (uBlock, AdGuard, Brave Shields) or whitelist z-vpn.site.",
        download_btn: "Download Config",
        connect_btn: "Get Link / Config"
      },
      ar: {
        nav_badge: "${formattedServers} سيرفر",
        nav_home: "الرئيسية",
        nav_servers: "منصة السيرفرات (16 ألف+)",
        nav_download: "التطبيقات",
        nav_pricing: "باقات VIP",
        nav_get_app: "تحميل التطبيق",
        nav_support: "الدعم الفني",
        support_label: "الدعم الفني المباشر 24/7:",
        hub_badge: "⚡ أكثر من 16,000 سيرفر فائق السرعة • بدون سجلات • متعدد البروتوكولات",
        hub_title: "البنية التحتية <span>للسيرفرات المشفرة عالمياً</span>",
        hub_desc: "استكشف وفلتر وحمل ملفات الإعدادات والروابط المباشرة لبروتوكولات OpenVPN و VLESS و Shadowsocks و VMess و Trojan عبر 104 دولة. مجاناً 100% بمشاهدة إعلان الراعي أو بنقاط المكافآت.",
        ab_title: "تم اكتشاف مانع إعلانات أو DNS حظر",
        ab_desc: "لتحميل ملفات وسيرفرات ZVPN المجانية، يرجى تعطيل مانع الإعلانات (AdBlock / Brave Shields) أو إلغاء حظر DNS الإعلانات لصفحة الموقع. الإعلانات هي ما يمول تشغيل أكثر من 16 ألف سيرفر مجاناً.",
        download_btn: "تحميل التكوين",
        connect_btn: "جلب الرابط والتكوين"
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

      detectAdBlocker();
      fetchServerCatalog();
    }

    /* ── Strict AdBlock & DNS Blocker Detection ── */
    async function detectAdBlocker() {
      // 1. DOM Bait Test
      var bait = document.createElement('div');
      bait.className = 'ads-banner pub_300x250 pub_728x90 text-ad text_ad ad-placement sponsor-slot';
      bait.style.cssText = 'position:absolute;top:-9999px;left:-9999px;width:1px;height:1px;';
      document.body.appendChild(bait);
      var baitBlocked = (bait.offsetParent === null || bait.offsetHeight === 0 || bait.offsetLeft === 0 || window.getComputedStyle(bait).display === 'none');
      try { document.body.removeChild(bait); } catch(_) {}

      // 2. DNS / Network Probe to Monetag
      var networkBlocked = false;
      try {
        await fetch('https://quge5.com/88/tag.min.js', { mode: 'no-cors', cache: 'no-store' });
      } catch(e) {
        networkBlocked = true;
      }

      isAdBlockDetected = baitBlocked || networkBlocked;
      return isAdBlockDetected;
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
      fetchServerCatalog();
    }

    function setViewMode(mode) {
      currentViewMode = mode;
      document.getElementById('btn-view-grid').classList.toggle('active', mode === 'grid');
      document.getElementById('btn-view-table').classList.toggle('active', mode === 'table');
      document.getElementById('servers-grid-container').style.display = mode === 'grid' ? 'grid' : 'none';
      document.getElementById('servers-table-container').style.display = mode === 'table' ? 'block' : 'none';
      renderCurrentServers();
    }

    async function fetchServerCatalog() {
      var spinner = document.getElementById('loading-spinner-small');
      var resultsText = document.getElementById('results-count-text');
      if (spinner) spinner.style.display = 'inline-block';
      if (resultsText) resultsText.textContent = currentLang === 'ar' ? 'جاري فحص وتحديث التيليمتري الحية للسيرفرات...' : 'Loading verified telemetry from edge...';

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
      // 1. Populate Country Dropdown with all 104 Countries (First time or refresh)
      if (data.summary && data.summary.countries) {
        populateCountryDropdown(data.summary.countries);
      }

      // 2. Update Protocol Counts
      if (data.summary && data.summary.protocols) {
        var p = data.summary.protocols;
        if (p.all) document.getElementById('count-all').textContent = Number(p.all).toLocaleString();
        if (p.openvpn) document.getElementById('count-openvpn').textContent = Number(p.openvpn).toLocaleString();
        if (p.vless) document.getElementById('count-vless').textContent = Number(p.vless).toLocaleString();
        if (p.shadowsocks) document.getElementById('count-shadowsocks').textContent = Number(p.shadowsocks).toLocaleString();
        if (p.vmess) document.getElementById('count-vmess').textContent = Number(p.vmess).toLocaleString();
        if (p.trojan) document.getElementById('count-trojan').textContent = Number(p.trojan).toLocaleString();
      }

      // 3. Results Indicator Text
      var resultsText = document.getElementById('results-count-text');
      if (resultsText) {
        var start = (data.page - 1) * data.limit + 1;
        var end = Math.min(data.page * data.limit, data.filtered_total);
        if (data.filtered_total === 0) {
          resultsText.textContent = currentLang === 'ar' ? 'لم يتم العثور على أي سيرفرات مطابقة' : 'No servers found matching criteria';
        } else {
          resultsText.textContent = currentLang === 'ar'
            ? 'عرض ' + start + '–' + end + ' من إجمالي ' + Number(data.filtered_total).toLocaleString() + ' سيرفر نشط'
            : 'Showing ' + start + '–' + end + ' of ' + Number(data.filtered_total).toLocaleString() + ' verified servers';
        }
      }

      window.currentRenderedServers = data.servers || [];
      renderCurrentServers();
      renderPagination(data.total_pages, data.page);
    }

    function populateCountryDropdown(countries) {
      var select = document.getElementById('country-select');
      if (!select || select.options.length > 5) return;

      var currentVal = select.value || 'all';
      var html = '<option value="all">' + (currentLang === 'ar' ? '🌍 كل دول العالم (104 دولة)' : '🌍 All Countries (104)') + '</option>';

      countries.forEach(function(c) {
        var displayName = currentLang === 'ar' ? (c.ar_name || c.name) : c.name;
        html += '<option value="' + c.code + '">' + (c.flag || '🌐') + ' ' + displayName + ' (' + c.count + ')</option>';
      });
      select.innerHTML = html;
      select.value = currentVal;
    }

    function renderCurrentServers() {
      var servers = window.currentRenderedServers || [];
      if (currentViewMode === 'grid') {
        renderGridView(servers);
      } else {
        renderTableView(servers);
      }
    }

    function renderGridView(servers) {
      var grid = document.getElementById('servers-grid-container');
      if (!grid) return;

      if (!servers || servers.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">' +
          '<div style="font-size: 3rem; margin-bottom: 10px;">🔍</div>' +
          '<h3>' + (currentLang === 'ar' ? 'لا توجد سيرفرات مطابقة' : 'No Matching Servers Found') + '</h3>' +
          '</div>';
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

        var actionBtnLabel = (protoClass === 'openvpn')
          ? (currentLang === 'ar' ? '⬇️ تحميل التكوين' : '⬇️ Download Config')
          : (currentLang === 'ar' ? '⚡ جلب الرابط والتكوين' : '⚡ Get Link / Config');

        var actionBtnClass = protoClass === 'vless' ? 'action-btn purple' : 'action-btn';
        var loadHeavy = s.load_percent > 70 ? 'heavy' : '';
        var cName = currentLang === 'ar' ? (s.ar_country || s.country) : s.country;

        return '<div class="server-card">' +
          '<div>' +
            '<div class="card-top">' +
              '<div class="country-identity">' +
                '<span class="country-flag">' + (s.flag || '🌐') + '</span>' +
                '<div>' +
                  '<div class="country-name">' + cName + '</div>' +
                  '<div class="server-id-sub" title="' + s.name + '">' + (s.name || s.id) + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="badge-proto ' + protoClass + '">' + proto.toUpperCase() + '</span>' +
            '</div>' +

            '<div class="load-box">' +
              '<div class="load-header">' +
                '<span>' + (currentLang === 'ar' ? 'سعة السيرفر' : 'Server Load') + '</span>' +
                '<span style="font-family:var(--font-mono);">' + s.load_percent + '%</span>' +
              '</div>' +
              '<div class="load-bar-wrap">' +
                '<div class="load-bar-fill ' + loadHeavy + '" style="width:' + s.load_percent + '%;"></div>' +
              '</div>' +
            '</div>' +

            '<div class="card-metrics">' +
              '<div class="metric-col">' +
                '<span class="metric-label">' + (currentLang === 'ar' ? 'الاستجابة' : 'Latency') + '</span>' +
                '<span class="metric-val ' + pingColor + '">⚡ ' + s.latency_ms + ' ms</span>' +
              '</div>' +
              '<div class="metric-col" style="margin-left: auto;">' +
                '<span class="metric-label">' + (currentLang === 'ar' ? 'السرعة' : 'Uplink') + '</span>' +
                '<span class="metric-val">' + s.speed_mbps + ' Mbps</span>' +
              '</div>' +
            '</div>' +

            '<div class="feature-tags">' +
              '<span class="ftag lime">' + s.cipher + '</span>' +
              '<span class="ftag cyan">Port ' + s.port + '</span>' +
              '<span class="ftag">P2P Ready</span>' +
            '</div>' +
          '</div>' +

          '<div class="card-actions">' +
            '<button class="' + actionBtnClass + '" data-id="' + s.id + '" onclick="openServerUnlockModalById(this.dataset.id)">' +
              actionBtnLabel +
            '</button>' +
          '</div>' +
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
          '<td><span style="color:#2ed573;">● Online</span></td>' +
          '<td><b>' + (s.flag || '🌐') + ' ' + cName + '</b></td>' +
          '<td><div style="font-weight:700;">' + (s.name || s.id) + '</div><div style="font-size:0.74rem;color:var(--text-muted);">' + s.cipher + '</div></td>' +
          '<td><span class="badge-proto ' + protoClass + '">' + proto.toUpperCase() + '</span> :' + s.port + '</td>' +
          '<td><span style="font-family:var(--font-mono);">' + s.load_percent + '%</span></td>' +
          '<td><span style="color:#2ed573;font-family:var(--font-mono);font-weight:800;">⚡ ' + s.latency_ms + ' ms</span></td>' +
          '<td><span style="font-family:var(--font-mono);font-weight:700;">' + s.speed_mbps + ' Mbps</span></td>' +
          '<td>' +
            '<button class="btn" style="padding:6px 14px;font-size:0.8rem;" data-id="' + s.id + '" onclick="openServerUnlockModalById(this.dataset.id)">' +
              (protoClass === 'openvpn' ? '⬇️ Download' : '⚡ Connect') +
            '</button>' +
          '</td>' +
        '</tr>';
      }).join('');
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

      buttonsHtml += '<button class="pg-btn" onclick="goToPage(' + (page + 1) + ')" ' + (page >= totalPages ? 'disabled' : '') + '>›</button>';
      btnBox.innerHTML = buttonsHtml;
    }

    function goToPage(p) {
      currentPage = p;
      fetchServerCatalog();
      window.scrollTo({ top: 450, behavior: 'smooth' });
    }

    function setProtocolFilter(proto) {
      currentProtocol = proto;
      currentPage = 1;
      document.querySelectorAll('.proto-tab').forEach(function(b) { b.classList.remove('active'); });
      var tab = document.getElementById('ptab-' + proto);
      if (tab) tab.classList.add('active');
      fetchServerCatalog();
    }

    function setCategoryFilter(cat) {
      currentCategory = cat;
      currentPage = 1;
      document.querySelectorAll('.cat-btn').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + cat + "'"));
      });
      document.querySelectorAll('.continent-pill').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + cat + "'"));
      });
      fetchServerCatalog();
    }

    function setCountryFilter(countryCode) {
      currentCountry = countryCode;
      currentPage = 1;
      var select = document.getElementById('country-select');
      if (select) select.value = countryCode;
      fetchServerCatalog();
    }

    function setSortFilter(sort) {
      currentSort = sort;
      currentPage = 1;
      fetchServerCatalog();
    }

    function setLimitFilter(limit) {
      currentLimit = parseInt(limit);
      currentPage = 1;
      fetchServerCatalog();
    }

    function handleSearchDebounced(val) {
      currentSearch = val.trim();
      currentPage = 1;
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(function() {
        fetchServerCatalog();
      }, 300);
    }

    function showEmptyGrid(msg) {
      var grid = document.getElementById('servers-grid-container');
      if (grid) grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 50px;">' + msg + '</p>';
    }

    /* Modal Unlock Logic */
    function openServerUnlockModalById(id) {
      var s = (window.currentRenderedServers || []).find(function(x) { return x.id === id; });
      if (!s) return;
      openServerUnlockModal(s);
    }

    function openServerUnlockModal(s) {
      activeModalServer = s;
      activeUnlockedData = null;

      document.getElementById('modal-flag').textContent = s.flag || '🌐';
      var cName = currentLang === 'ar' ? (s.ar_country || s.country) : s.country;
      document.getElementById('modal-name').textContent = cName + ' – ' + (s.name || s.id);
      document.getElementById('modal-proto').textContent = (s.protocol || 'openvpn').toUpperCase();
      document.getElementById('modal-proto').className = 'badge-proto ' + s.protocol;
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
      if (btnAd) {
        btnAd.disabled = false;
        document.getElementById('modal-btn-ad-text').textContent = currentLang === 'ar' ? 'مشاهدة إعلان الراعي والتحميل مجاناً (+10 نقاط)' : 'Watch Sponsor Ad & Unlock Free (+10 Pts)';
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

    /* AdBlock Blocker Alert */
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
        alert(currentLang === 'ar'
          ? '⚠️ ما زال مانع الإعلانات أو DNS الحظر مفعل! يرجى تعطيله بالكامل للمتابعة.'
          : '⚠️ AdBlocker or blocking DNS is still active! Please disable it completely to continue.');
      } else {
        closeAdBlockWarning();
        if (activeModalServer) { openServerUnlockModal(activeModalServer); }
      }
    }

    function unlockWithVipPoints() {
      closeAdBlockWarning();
      if (activeModalServer) {
        openServerUnlockModal(activeModalServer);
        triggerServerUnlock('points');
      }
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
        // Strict AdBlock Verification
        var blocked = await detectAdBlocker();
        if (blocked) {
          showAdBlockWarning();
          return;
        }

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

        // Trigger Monetag OnClick Popunder / Sponsor Link
        try {
          var pop = window.open('https://quge5.com/88/tag.min.js', '_blank');
          if (pop) { pop.blur(); window.focus(); }
        } catch (_) {}

        var totalSeconds = 8;
        var seconds = totalSeconds;

        var renderCountdown = function() {
          var pct = Math.round(((totalSeconds - seconds) / totalSeconds) * 100);
          if (progressBar) progressBar.style.width = pct + '%';

          if (statusMsg) {
            statusMsg.innerHTML = currentLang === 'ar'
              ? '🎬 <b>جاري عرض إعلان الراعي...</b> يرجى الانتظار <span style="font-size:1.15rem; color:#fff; font-weight:800;">(' + seconds + ' ثوانٍ)</span> لفك القفل مجاناً وربح +10 نقاط.'
              : '🎬 <b>Viewing Sponsor Ad...</b> Please wait <span style="font-size:1.15rem; color:#fff; font-weight:800;">(' + seconds + 's)</span> to unlock free & claim +10 bonus points.';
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
            if (progressBar) progressBar.style.width = '100%';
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
            ? '✓ <b>تم فك قفل السيرفر بنجاح!</b> تم إضافة +10 نقاط لرصيدك (الرصيد: ' + (data.remaining_points || 0) + ' نقطة).'
            : '✓ <b>Config unlocked successfully!</b> +10 bonus points added (Balance: ' + (data.remaining_points || 0) + ' pts).';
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
        btn.textContent = currentLang === 'ar' ? '✓ تم النسخ بنجاح!' : '✓ Link Copied!';
        setTimeout(function() { btn.textContent = old; }, 2000);
      }
    }

    // Cursor Animation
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
