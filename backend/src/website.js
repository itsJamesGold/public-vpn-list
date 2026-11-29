/**
 * ZVPN World-Class Web Landing Page & Payment Portal
 * Ultra High-End Dark UI, 3D Canvas Globe, Live AES-256 WebCrypto Demo,
 * Integrated Stripe, PayPal & NOWPayments Crypto Checkout Modal,
 * Instant License Key Generation & Verification, Full Arabic / English Bilingual Support.
 */

import { ZVPN_LOGO_PATH, ZVPN_FAVICON_DATA_URI } from './logo.js';

export function getWebsiteHtml(config = {}) {
  const stripePublishableKey = config.stripePublishableKey || '';
  const totalServers = config.totalServers || 12613;
  const totalCountries = config.totalCountries || 82;
  const serversFormatted = Number(totalServers).toLocaleString();
  
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Z VPN â€“ Next-Gen Privacy, Tor, Gaming & Enterprise Encryption</title>
<meta name="description" content="Z VPN provides unblockable censorship-resistant protocols (VLESS Reality, Hysteria 2, WireGuard, Tor Onion) with zero-logs policy, esports gaming mode, and instant crypto & card checkout.">
<link rel="icon" type="image/svg+xml" href="${ZVPN_FAVICON_DATA_URI}">
<link rel="alternate icon" href="/favicon.svg">
<link rel="apple-touch-icon" href="${ZVPN_FAVICON_DATA_URI}">
<meta name="theme-color" content="#050507">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://accounts.google.com/gsi/client" async defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<style>
/* Anti-Copy, Anti-Theft & UI Protection */
html, body {
  -webkit-user-select: none !important;
  -moz-user-select: none !important;
  -ms-user-select: none !important;
  user-select: none !important;
  -webkit-touch-callout: none !important;
}
input, textarea, .allow-select, #cli-cmd-display, #license-input {
  -webkit-user-select: text !important;
  -moz-user-select: text !important;
  user-select: text !important;
}
img, svg {
  -webkit-user-drag: none !important;
  user-drag: none !important;
  pointer-events: auto;
}

:root {
  --bg: #060608;
  --bg-card: #0d0d12;
  --bg-elevated: #14141c;
  --text: #f0f0f5;
  --text-muted: #8e8ea0;
  --accent: #c6ff00;
  --accent-glow: rgba(198, 255, 0, 0.08);
  --accent-cyan: #00e5ff;
  --border: #1f1f2e;
  --border-active: #3a3a52;
  --danger: #ff4757;
  --success: #2ed573;
  --font-sans: "Plus Jakarta Sans", "IBM Plex Sans Arabic", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

[dir="rtl"] {
  --font-sans: "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif;
}

/* Custom ZVPN Cybernetic Cursors */
*, *::before, *::after {
  box-sizing: border-box; margin: 0; padding: 0;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cpath d='M3 3 L3 22 L8 17 L12 24 L15 22 L11 15 L18 15 Z' fill='%23C6FF00' stroke='%23050508' stroke-width='2' stroke-linejoin='round'/%3E%3Ccircle cx='6.5' cy='7.5' r='1.5' fill='%23ffffff'/%3E%3C/svg%3E") 3 3, auto;
}

a, button, input, select, textarea, [role="button"], .btn, .lang-opt, .cli-tab-btn, .dl-card, .plan-card, .faq-item, .method-opt, .qr-close, .logo {
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cpath d='M3 3 L3 22 L8 17 L12 24 L15 22 L11 15 L18 15 Z' fill='%2300E5FF' stroke='%23050508' stroke-width='2' stroke-linejoin='round'/%3E%3Ccircle cx='6.5' cy='7.5' r='1.5' fill='%23C6FF00'/%3E%3C/svg%3E") 3 3, pointer !important;
}

#zvpn-cursor-trail {
  position: fixed; top: 0; left: 0; width: 34px; height: 34px; border-radius: 50%;
  border: 1.5px solid rgba(198, 255, 0, 0.5); box-shadow: 0 0 12px rgba(198, 255, 0, 0.25);
  pointer-events: none; z-index: 999999; transform: translate(-50%, -50%);
  transition: width 0.2s cubic-bezier(0.2,0,0.2,1), height 0.2s cubic-bezier(0.2,0,0.2,1), border-color 0.2s, background 0.2s, box-shadow 0.2s;
  will-change: transform;
}
@media (pointer: coarse) { #zvpn-cursor-trail { display: none !important; } }

html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--text);
  font: 400 1.05rem/1.65 var(--font-sans);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
button { font-family: inherit; }

.container { max-width: 1220px; margin: 0 auto; padding: 0 1.5rem; }
.badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(198, 255, 0, 0.1); border: 1px solid var(--accent);
  color: var(--accent); padding: 4px 12px; border-radius: 999px;
  font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;
}
.badge.cyan { background: rgba(0, 229, 255, 0.1); border-color: var(--accent-cyan); color: var(--accent-cyan); }

/* Navigation */
header {
  position: sticky; top: 0; z-index: 100;
  background: rgba(6, 6, 8, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  width: 100%;
}
header .container {
  max-width: 1440px;
  width: 100%;
  padding: 0 1.5rem;
}
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4.25rem;
  gap: 1rem;
}
.logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
  text-decoration: none;
  flex-shrink: 0;
  margin-inline-end: 0.5rem;
}
.logo-mark {
  width: 32px;
  height: 32px;
  display: inline-block;
  vertical-align: middle;
  filter: none;
  transition: transform 0.25s ease;
  flex-shrink: 0;
}
.logo:hover .logo-mark { transform: scale(1.08) rotate(-3deg); }
.logo-text { color: #fff; font-weight: 800; letter-spacing: -0.02em; }

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-shrink: 1;
}
.nav-links li {
  white-space: nowrap;
}
.nav-links a {
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  padding: 6px 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
  display: inline-block;
  line-height: 1.2;
}
.nav-links a:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.05);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.nav-actions .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: var(--accent);
  color: #000;
  border: 1px solid var(--accent);
  font-weight: 800;
  font-size: 0.85rem;
  padding: 0 16px;
  height: 38px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  line-height: 1;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: all 0.2s ease;
  text-decoration: none;
}
.nav-actions .btn:hover {
  background: #d7ff33;
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  background: var(--accent); color: #000; border: 1px solid var(--accent);
  font-weight: 700; font-size: 0.95rem; padding: 11px 22px; border-radius: 10px;
  cursor: pointer; transition: all 0.25s ease; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}
.btn:hover { background: #d4ff33; color: #000; transform: translateY(-2px); box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35); }
.btn.outline {
  background: transparent; color: #fff; border: 1px solid var(--border-active);
  box-shadow: none;
}
.btn.outline:hover { background: var(--bg-elevated); border-color: var(--accent); color: var(--accent); }
.btn.cyan {
  background: var(--accent-cyan); border-color: var(--accent-cyan); color: #000;
  box-shadow: 0 0 16px rgba(0, 229, 255, 0.3);
}
.btn.cyan:hover { background: #33ecff; box-shadow: 0 0 26px rgba(0, 229, 255, 0.4); }

.lang-btn {
  background: var(--bg-elevated);
  border: 1px solid var(--border-active);
  color: var(--text);
  padding: 0 12px;
  height: 38px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.lang-btn:hover {
  border-color: var(--accent);
  color: #fff;
  background: rgba(255, 255, 255, 0.04);
}

/* Language Dropdown Menu */
.lang-dropdown-wrapper {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
}
.lang-arrow {
  font-size: 0.75rem;
  opacity: 0.7;
  transition: transform 0.2s ease;
  margin-inline-start: 2px;
}
.lang-dropdown-wrapper.open .lang-arrow {
  transform: rotate(180deg);
}
.lang-dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: #0d0d14;
  border: 1px solid var(--border-active);
  border-radius: 14px;
  padding: 6px;
  min-width: 155px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.65), 0 0 20px rgba(198, 255, 0, 0.08);
  display: none;
  flex-direction: column;
  gap: 2px;
  z-index: 250;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
[dir="rtl"] .lang-dropdown-menu {
  right: auto;
  left: 0;
}
.lang-dropdown-wrapper.open .lang-dropdown-menu {
  display: flex;
}
.lang-opt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}
.lang-opt:hover {
  background: var(--bg-elevated);
  color: #fff;
}
.lang-opt.active {
  background: rgba(198, 255, 0, 0.12);
  color: var(--accent);
  font-weight: 700;
}
.lang-flag {
  font-size: 1.05rem;
  line-height: 1;
}

@media (max-width: 1280px) {
  .nav-links { gap: 0.85rem; }
  .nav-links a { font-size: 0.82rem; padding: 4px 6px; }
  .user-pill-name { max-width: 70px; }
  .nav-actions .btn { padding: 0 14px; font-size: 0.82rem; }
}
@media (max-width: 1200px) {
  .nav-links { gap: 0.35rem; }
  .nav-links a { font-size: 0.78rem; padding: 4px 5px; }
  .nav-links li.nav-secondary { display: none; }
  .nav-actions { gap: 6px; }
  .nav-actions .btn { padding: 0 11px; font-size: 0.79rem; }
  .lang-btn { padding: 0 9px; font-size: 0.79rem; }
}
@media (max-width: 960px) {
  .nav-links { display: none; }
}
@media (max-width: 600px) {
  header .container { padding: 0 0.75rem; }
  .logo-text { display: none; }
  .user-pill-name { display: none; }
  .nav-actions .btn { padding: 0 12px; font-size: 0.8rem; height: 36px; }
  .lang-btn { padding: 0 10px; font-size: 0.78rem; height: 36px; }
  .user-pill-btn { height: 36px; padding: 3px 8px; }
}

/* Hero Section */
.hero {
  position: relative; min-height: 90vh; display: flex; align-items: center;
  overflow: hidden; padding: 5rem 0 3rem;
}
.hero-glow {
  position: absolute; top: 15%; right: 10%; width: 450px; height: 450px;
  background: radial-gradient(circle, rgba(198, 255, 0, 0.12) 0%, transparent 70%);
  filter: blur(80px); pointer-events: none; z-index: 0;
}
[dir="rtl"] .hero-glow {
  right: auto;
  left: 10%;
}
#gl-canvas {
  position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none;
}
.hero .container { position: relative; z-index: 2; width: 100%; }
.hero-content { max-width: 680px; }
.hero h1 {
  font-size: clamp(2.6rem, 5.8vw, 4.8rem); font-weight: 800;
  line-height: 1.08; letter-spacing: -0.04em; margin: 18px 0;
}
.hero h1 .highlight { color: var(--accent); }
.hero p.sub {
  font-size: 1.25rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 2.2rem; max-width: 580px;
}
.hero-cta { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }

.stats-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem;
  margin-top: 5rem; padding: 2.2rem; background: rgba(13, 13, 18, 0.7);
  backdrop-filter: blur(12px); border: 1px solid var(--border); border-radius: 18px;
}
.stat-box b { font-size: clamp(1.8rem, 3.2vw, 2.6rem); font-weight: 800; color: #fff; display: block; line-height: 1.1; }
.stat-box span { color: var(--text-muted); font-size: 0.9rem; font-weight: 500; }
.stat-box .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-inline-end: 6px; box-shadow: 0 0 8px var(--accent); }

/* Live WebCrypto AES Demo */
.crypto-demo { padding: 5rem 0; border-top: 1px solid var(--border); background: #08080c; }
.demo-card {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 20px; padding: 2.5rem; margin-top: 2rem;
}
.demo-input {
  width: 100%; background: var(--bg-elevated); border: 1px solid var(--border);
  color: #fff; padding: 14px 20px; border-radius: 12px; font-size: 1.25rem; font-weight: 600;
  outline: none; transition: border-color 0.2s; margin: 1.2rem 0;
}
.demo-input:focus { border-color: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }
.demo-panes { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.demo-pane {
  background: var(--bg); border: 1px solid var(--border); border-radius: 14px; padding: 1.5rem; min-height: 150px;
}
.demo-pane.secure { border-color: var(--accent); background: rgba(198, 255, 0, 0.02); }
.demo-pane h4 { font-size: 0.88rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.8rem; font-weight: 700; letter-spacing: 0.05em; }
.demo-pane.secure h4 { color: var(--accent); }
.demo-pane p { font-family: var(--font-mono); font-size: 0.95rem; word-break: break-all; color: var(--text-muted); line-height: 1.5; }
.demo-pane.secure p { color: #a4f000; }

/* Protocol Matrix */
.protocols-section { padding: 6rem 0; border-top: 1px solid var(--border); }
.section-head { text-align: center; max-width: 720px; margin: 0 auto 3.5rem; }
.section-head h2 { font-size: clamp(2rem, 3.8vw, 3rem); font-weight: 800; letter-spacing: -0.03em; margin: 12px 0; }
.section-head p { color: var(--text-muted); font-size: 1.15rem; }
.proto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.proto-pill {
  background: var(--bg-card); border: 1px solid var(--border); color: #c0c0d8;
  padding: 6px 14px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;
  display: inline-flex; align-items: center; gap: 6px; transition: all 0.25s ease;
}
.proto-pill:hover {
  border-color: var(--accent); color: #fff; transform: translateY(-2px);
  box-shadow: 0 0 12px var(--accent-glow);
}
.proto-pill span { color: var(--accent); }
.proto-card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 18px;
  padding: 2rem; transition: all 0.3s ease; position: relative; overflow: hidden;
}
.proto-card:hover { transform: translateY(-4px); border-color: var(--border-active); }
.proto-card::before {
  content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--accent), transparent); opacity: 0; transition: opacity 0.3s;
}
.proto-card:hover::before { opacity: 1; }

/* Icon Dimension & Sizing Standardization */
.proto-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(198, 255, 0, 0.08);
  border: 1px solid rgba(198, 255, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  transition: all 0.3s ease;
}
.proto-card:hover .proto-icon {
  background: rgba(198, 255, 0, 0.16);
  border-color: var(--accent);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transform: translateY(-2px);
}
.proto-icon svg {
  width: 28px !important;
  height: 28px !important;
  display: block;
}
.proto-pill svg {
  width: 14px !important;
  height: 14px !important;
  vertical-align: -2px;
  flex-shrink: 0;
}
.eco-icon-box {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: rgba(198, 255, 0, 0.08);
  border: 1px solid rgba(198, 255, 0, 0.2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.6rem;
  transition: all 0.3s ease;
}
.economy-card:hover .eco-icon-box {
  background: rgba(198, 255, 0, 0.16);
  border-color: var(--accent);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transform: translateY(-2px);
}
.eco-icon-box svg {
  width: 32px !important;
  height: 32px !important;
  display: block;
}
.gaming-features li span.icon svg {
  width: 16px !important;
  height: 16px !important;
  display: inline-block;
  vertical-align: -2px;
}
.download-section .btn svg,
.download-section .btn.outline svg {
  width: 18px !important;
  height: 18px !important;
  display: inline-block;
  vertical-align: -3px;
  margin-inline-end: 8px;
  flex-shrink: 0;
}
#btn-copy-cli svg {
  width: 14px !important;
  height: 14px !important;
  vertical-align: -2px;
  margin-inline-end: 4px;
}
.lang-btn .lang-icon svg {
  width: 16px !important;
  height: 16px !important;
  vertical-align: -2px;
}
.lang-opt .lang-flag svg {
  width: 18px !important;
  height: 18px !important;
  border-radius: 50%;
  display: inline-block;
  vertical-align: -3px;
  margin-inline-end: 6px;
}
.radar-name svg {
  width: 20px !important;
  height: 20px !important;
  border-radius: 50%;
  vertical-align: -3px;
  flex-shrink: 0;
}

.proto-card h3 { font-size: 1.3rem; font-weight: 700; margin-bottom: 8px; }
.proto-card p { font-size: 0.92rem; color: var(--text-muted); line-height: 1.6; }

/* Gaming Section */
.gaming-section {
  padding: 6rem 0; border-top: 1px solid var(--border);
  background: radial-gradient(circle at 80% 50%, rgba(0, 229, 255, 0.06), transparent 50%), #07070b;
}
.gaming-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3rem; align-items: center; }
.gaming-features { list-style: none; margin-top: 1.8rem; display: flex; flex-direction: column; gap: 14px; }
.gaming-features li { display: flex; align-items: flex-start; gap: 12px; font-size: 1rem; color: #e2e2ec; }
.gaming-features li span.icon { color: var(--accent-cyan); font-weight: 800; font-size: 1.2rem; line-height: 1; }
.radar-box {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 20px; padding: 2rem;
}
.radar-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.radar-head h4 { font-size: 1rem; font-weight: 700; color: #fff; }
.radar-list { display: flex; flex-direction: column; gap: 12px; }
.radar-item {
  display: flex; justify-content: space-between; align-items: center; padding: 12px 16px;
  background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 10px;
}
.radar-name { display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 0.95rem; }
.radar-ping { font-family: var(--font-mono); font-size: 0.9rem; font-weight: 700; color: var(--accent); }

/* Economy & Free Points */
.economy-section { padding: 6rem 0; border-top: 1px solid var(--border); }
.economy-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 2rem; }
.economy-card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 18px;
  padding: 2.2rem; text-align: center;
}
.economy-card .pts-badge {
  font-size: 2.4rem; font-weight: 800; color: var(--accent); font-family: var(--font-mono); margin: 12px 0 6px;
}
.economy-card h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 8px; }
.economy-card p { font-size: 0.92rem; color: var(--text-muted); }

/* Pricing */
.pricing-section { padding: 6rem 0; border-top: 1px solid var(--border); background: #07070a; }
.pricing-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.price-card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 20px;
  padding: 2.5rem 1.8rem; display: flex; flex-direction: column; justify-content: space-between;
  position: relative; transition: all 0.3s ease;
}
.price-card:hover { transform: translateY(-5px); border-color: var(--border-active); }
.price-card.featured {
  border-color: var(--accent); background: linear-gradient(180deg, rgba(198, 255, 0, 0.06) 0%, var(--bg-card) 60%);
  box-shadow: 0 0 35px rgba(198, 255, 0, 0.12);
}
.price-tag-badge {
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
  background: var(--accent); color: #000; font-size: 0.75rem; font-weight: 800;
  padding: 3px 14px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.05em;
}
.price-title { font-size: 1.2rem; font-weight: 700; margin-bottom: 4px; }
.price-desc { font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1.5rem; min-height: 42px; }
.price-amount { font-size: 2.8rem; font-weight: 800; color: #fff; line-height: 1; margin-bottom: 4px; }
.price-amount small { font-size: 0.95rem; font-weight: 500; color: var(--text-muted); }
.price-period { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.8rem; }
.price-features { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-bottom: 2rem; }
.price-features li { display: flex; align-items: center; gap: 8px; font-size: 0.92rem; color: #d0d0e0; }
.price-features li span { color: var(--accent); font-weight: 700; }

/* Point Packs Row */
.point-packs { margin-top: 4rem; padding-top: 3rem; border-top: 1px solid var(--border); }
.point-packs h3 { text-align: center; font-size: 1.6rem; font-weight: 700; margin-bottom: 1.5rem; }
.packs-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; max-width: 950px; margin: 0 auto; }
.pack-card {
  background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 16px;
  padding: 1.8rem; text-align: center; transition: border-color 0.2s;
}
.pack-card:hover { border-color: var(--accent); }
.pack-pts { font-size: 2rem; font-weight: 800; color: var(--accent); margin: 6px 0; font-family: var(--font-mono); }
.pack-price { font-size: 1.4rem; font-weight: 700; color: #fff; margin-bottom: 1rem; }

/* License Activation Center */
.activation-section { padding: 5rem 0; border-top: 1px solid var(--border); }
.activation-box {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 20px;
  padding: 3rem 2rem; max-width: 780px; margin: 0 auto; text-align: center;
}
.activation-box h3 { font-size: 1.8rem; font-weight: 800; margin-bottom: 10px; }
.activation-box p { color: var(--text-muted); font-size: 1.05rem; margin-bottom: 1.8rem; }
.key-input-row { display: flex; gap: 10px; max-width: 540px; margin: 0 auto; }
.key-input {
  flex: 1; background: var(--bg-elevated); border: 1px solid var(--border);
  color: #fff; padding: 12px 18px; border-radius: 10px; font-family: var(--font-mono);
  font-size: 1.1rem; text-transform: uppercase; outline: none; letter-spacing: 0.05em;
}
.key-input:focus { border-color: var(--accent); }
#license-result { margin-top: 1.5rem; display: none; padding: 1.2rem; border-radius: 10px; }

/* Checkout Modal */
/* ===== PROFESSIONAL CHECKOUT MODAL ===== */
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,0.82);
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  z-index: 1000; display: none; align-items: center; justify-content: center; padding: 1rem;
}
.modal-backdrop.open { display: flex; }
.modal-card {
  background: linear-gradient(155deg, #111424 0%, #0b0d1a 100%);
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 22px; width: 100%; max-width: 500px;
  max-height: 92vh; overflow-y: auto;
  padding: 1.5rem 1.75rem 1.5rem;
  box-shadow: 0 30px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(198,255,0,0.03);
  position: relative; animation: modalPop 0.22s cubic-bezier(0.34,1.56,0.64,1);
}
.modal-card::-webkit-scrollbar { width: 4px; }
.modal-card::-webkit-scrollbar-track { background: transparent; }
.modal-card::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius:2px; }
@keyframes modalPop {
  0% { transform: scale(0.94) translateY(10px); opacity: 0; }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}
.modal-close {
  position: absolute; top: 15px; right: 16px;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
  color: rgba(255,255,255,0.45); font-size: 1rem; cursor: pointer;
  transition: all 0.2s; z-index: 10; width: 28px; height: 28px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center; line-height:1;
}
[dir="rtl"] .modal-close { right: auto; left: 16px; }
.modal-close:hover { color: #fff; background: rgba(255,255,255,0.11); }
.modal-title { font-size: 1.25rem; font-weight: 800; margin-bottom: 3px; color: #fff; }
.modal-sub { color: rgba(255,255,255,0.42); font-size: 0.83rem; margin-bottom: 1rem; line-height: 1.4; }

/* Payment Methods: Row 1 = 3 global | Row 2 = 2 wallets */
.payment-methods-grid { display:flex; flex-direction:column; gap:9px; margin-bottom:12px; }
.pm-row { display:grid; gap:9px; }
.pm-row-global { grid-template-columns: repeat(3,1fr); }
.pm-row-wallet { grid-template-columns: repeat(2,1fr); }

.method-choice {
  position: relative; border-radius: 14px;
  background: rgba(255,255,255,0.03);
  border: 1.5px solid rgba(255,255,255,0.08);
  padding: 12px 10px 10px;
  text-align: center; cursor: pointer;
  transition: all 0.22s ease; user-select: none;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  min-height: 90px; box-sizing: border-box;
}
.method-choice:hover {
  background: rgba(255,255,255,0.065);
  border-color: rgba(255,255,255,0.22);
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(0,0,0,0.4);
}

/* Logo containers */
.method-logo-wrap {
  height: 32px; display:flex; align-items:center; justify-content:center;
  border-radius: 8px; overflow:hidden; flex-shrink:0; box-sizing:border-box;
}
.method-logo-wrap.ml-stripe  { background:transparent; padding:0; min-width:28px; width:28px; height:28px; border-radius:10px; overflow:visible; }
.method-logo-wrap.ml-paypal  { background:#fff; padding:4px 7px; min-width:52px; }
.method-logo-wrap.ml-crypto  { background:#0a2d24; border:1px solid rgba(38,161,123,0.3); min-width:36px; padding:5px; }
.method-logo-wrap.ml-vf      { background:#fff; padding:3px; min-width:44px; border-radius:10px; }
.method-logo-wrap.ml-or      { background:#FF7900; padding:0; border-radius:10px; min-width:44px; width:44px; height:32px; }
.method-logo-wrap img { display:block; max-width:100%; max-height:100%; object-fit:contain; }
.method-logo-wrap.ml-or img  { object-fit:contain; width:40px; height:28px; border-radius:8px; }

.method-name { font-size:0.8rem; font-weight:700; color:#fff; line-height:1.2; white-space:nowrap; }
.method-hint { font-size:0.65rem; color:rgba(255,255,255,0.38); line-height:1.1; white-space:nowrap; }

/* Checkmark badge */
.method-check {
  position: absolute; top: 6px; right: 6px;
  width: 15px; height: 15px; border-radius: 50%;
  background: #C6FF00; color: #000; font-size: 9px; font-weight: 900;
  display: none; align-items: center; justify-content: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.5); z-index: 2;
}
[dir="rtl"] .method-check { right: auto; left: 6px; }
.method-choice.active .method-check { display: flex; }

/* Active border colours per method */
.method-choice#method-stripe.active  { border-color:#635BFF; background:rgba(99,91,255,0.08); box-shadow:0 0 0 1px rgba(99,91,255,0.3),0 6px 18px rgba(0,0,0,0.4); }
.method-choice#method-paypal.active  { border-color:#0070BA; background:rgba(0,112,186,0.08); box-shadow:0 0 0 1px rgba(0,112,186,0.3),0 6px 18px rgba(0,0,0,0.4); }
.method-choice#method-crypto.active  { border-color:#26A17B; background:rgba(38,161,123,0.08); box-shadow:0 0 0 1px rgba(38,161,123,0.3),0 6px 18px rgba(0,0,0,0.4); }
.method-choice#method-vfcash.active  { border-color:#E60000; background:rgba(230,0,0,0.07); box-shadow:0 0 0 1px rgba(230,0,0,0.25),0 6px 18px rgba(0,0,0,0.4); }
.method-choice#method-orcash.active  { border-color:#FF7900; background:rgba(255,121,0,0.07); box-shadow:0 0 0 1px rgba(255,121,0,0.25),0 6px 18px rgba(0,0,0,0.4); }

/* Spotlight/info ribbon */
.method-info-note {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 11px; padding: 10px 13px; margin-bottom: 12px;
  display: flex; align-items: center; gap: 10px;
  font-size: 0.81rem; color: rgba(255,255,255,0.72); line-height: 1.4;
  min-height: 42px; transition: border-color 0.25s, background 0.25s;
}

.checkout-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 0.8rem;
}

@media (max-width: 540px) {
  .payment-methods-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .payment-methods-grid .method-choice:nth-child(4),
  .payment-methods-grid .method-choice:nth-child(5) {
    grid-column: span 1;
  }
  .checkout-form-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
.form-group { margin-bottom: 0.8rem; text-align: left; }
[dir="rtl"] .form-group { text-align: right; }
.form-label { display: block; font-size: 0.82rem; font-weight: 600; color: var(--text-muted); margin-bottom: 5px; }
.form-input {
  width: 100%; background: var(--bg-elevated); border: 1px solid var(--border);
  color: #fff; padding: 10px 14px; border-radius: 9px; font-size: 0.92rem; outline: none;
}
.form-input:focus { border-color: var(--accent); }
.modal-summary {
  background: var(--bg-elevated); border-radius: 12px; padding: 10px 14px;
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;
}
.modal-summary span { font-weight: 600; font-size: 0.95rem; }
.modal-summary b { color: var(--accent); font-size: 1.3rem; }

/* Success License Banner */
.license-success-card {
  background: rgba(198, 255, 0, 0.05); border: 2px dashed var(--accent);
  border-radius: 16px; padding: 2rem; margin: 2rem 0; text-align: center;
}
.license-code {
  font-family: var(--font-mono); font-size: clamp(1.3rem, 2.8vw, 1.8rem);
  font-weight: 800; color: var(--accent); letter-spacing: 0.08em;
  padding: 12px 18px; background: #000; border-radius: 10px; display: inline-block;
  margin: 12px 0; border: 1px solid var(--accent);
}

/* Footer */
footer { border-top: 1px solid var(--border); padding: 4rem 0 2rem; background: #050507; color: var(--text-muted); }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
.footer-logo { display: inline-flex; align-items: center; gap: 8px; font-size: 1.45rem; font-weight: 800; color: #fff; margin-bottom: 12px; }
.footer-logo .logo-mark { width: 30px; height: 30px; display: inline-block; vertical-align: middle; filter: drop-shadow(0 0 8px var(--accent-glow)); }
.footer-col h5 { font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 1rem; }
.footer-links { list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; }
.footer-links a:hover { color: #fff; }
.footer-bottom { border-top: 1px solid var(--border); padding-top: 2rem; display: flex; justify-content: space-between; align-items: center; font-size: 0.88rem; }
.pay-badge {
  display: inline-flex;
  align-items: center;
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
  backdrop-filter: blur(4px);
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  cursor: default;
  gap: 5px;
}
.pay-badge:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 6px 24px rgba(0,0,0,0.4);
  border-color: rgba(198,255,0,0.3);
}

/* Responsive */
@media (max-width: 1024px) {
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
  .proto-grid { grid-template-columns: repeat(2, 1fr); }
  .gaming-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .pricing-grid { grid-template-columns: 1fr; }
  .proto-grid { grid-template-columns: 1fr; }
  .economy-grid { grid-template-columns: 1fr; }
  .packs-grid { grid-template-columns: 1fr; }
  .demo-panes { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: 1fr 1fr; padding: 1.5rem; gap: 1rem; }
  .footer-grid { grid-template-columns: 1fr; }
  .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
  .key-input-row { flex-direction: column; }
}

/* User Auth & Account Modal */
.user-nav-box { display: flex; align-items: center; }
.btn-google-nav {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--bg-card); border: 1px solid var(--border);
  color: #fff; font-size: 0.84rem; font-weight: 600;
  padding: 0 14px; height: 38px; border-radius: 999px; cursor: pointer;
  white-space: nowrap; flex-shrink: 0;
  transition: all 0.25s ease;
}
.btn-google-nav:hover {
  border-color: #4285F4; box-shadow: 0 0 14px rgba(66, 133, 244, 0.25);
}
.user-pill-btn {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--bg-elevated); border: 1px solid var(--border-active);
  padding: 4px 10px; height: 38px; border-radius: 999px; cursor: pointer;
  white-space: nowrap; flex-shrink: 0; box-sizing: border-box;
  transition: all 0.2s ease;
}
.user-pill-btn:hover { border-color: var(--accent); box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35); }
.user-pill-avatar { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--accent); flex-shrink: 0; }
.user-pill-name { font-size: 0.84rem; font-weight: 700; color: #fff; max-width: 85px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.user-pill-pts {
  font-family: var(--font-mono); font-size: 0.74rem; font-weight: 800;
  background: rgba(198, 255, 0, 0.12); color: var(--accent);
  border: 1px solid rgba(198, 255, 0, 0.3); padding: 3px 8px;
  border-radius: 999px; letter-spacing: 0.02em; white-space: nowrap;
}

.account-modal-card { max-width: 580px; width: 95%; max-height: 90vh; overflow-y: auto; }
.account-header { display: flex; align-items: center; gap: 16px; margin-bottom: 1.5rem; padding-bottom: 1.2rem; border-bottom: 1px solid var(--border); }
.acc-avatar-large { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent); box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35); }
.account-stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 1.2rem; }
.acc-stat-box { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 12px; padding: 12px; text-align: center; }
.acc-stat-box .stat-lbl { font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; margin-bottom: 4px; }
.acc-stat-box .stat-val { font-size: 1.15rem; font-weight: 800; font-family: var(--font-mono); }
.acc-key-row {
  display: flex; justify-content: space-between; align-items: center;
  background: var(--bg-elevated); border: 1px solid var(--border);
  padding: 10px 14px; border-radius: 10px; font-family: var(--font-mono); font-size: 0.85rem;
}
.btn-sm { padding: 4px 10px; font-size: 0.75rem; border-radius: 6px; font-weight: 700; cursor: pointer; background: var(--accent); color: #000; border: none; }
.btn-sm.outline { background: transparent; color: var(--text); border: 1px solid var(--border); }
.btn-sm.outline:hover { border-color: var(--accent); color: var(--accent); }

/* Crypto Donation Section */
.donate-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.donate-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.donate-card:hover {
  border-color: var(--accent);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
  transform: translateY(-3px);
}
.donate-card-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 1.2rem;
}
.donate-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 800;
}
.donate-addr-box {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 12px;
  margin-bottom: 1.2rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: #c0c0d8;
  word-break: break-all;
  user-select: all;
}
.donate-actions {
  display: flex;
  gap: 8px;
}

/* Downloads Section */
.downloads-section { padding: 6rem 0; border-top: 1px solid var(--border); background: #07070a; }
.downloads-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 2.5rem;
}
@media (max-width: 1000px) { .downloads-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 540px)  { .downloads-grid { grid-template-columns: 1fr; } }

.dl-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 2rem 1.5rem 1.75rem;
  display: flex; flex-direction: column; align-items: center; gap: 0.9rem;
  transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.dl-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--dl-accent, rgba(198,255,0,0.3)), transparent);
  opacity: 0;
  transition: opacity 0.25s;
}
.dl-card:hover { border-color: var(--dl-accent, var(--accent)); transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
.dl-card:hover::before { opacity: 1; }

.dl-os-icon {
  width: 68px; height: 68px;
  background: var(--dl-icon-bg, rgba(255,255,255,0.05));
  border: 1px solid var(--dl-icon-border, rgba(255,255,255,0.1));
  border-radius: 18px;
  display: flex; align-items: center; justify-content: center;
  transition: transform 0.2s, box-shadow 0.2s;
}
.dl-card:hover .dl-os-icon { transform: scale(1.08); box-shadow: 0 8px 30px var(--dl-icon-glow, rgba(0,0,0,0.4)); }

.dl-platform { font-size: 1.1rem; font-weight: 800; color: var(--text); letter-spacing: -0.2px; }
.dl-formats  { font-size: 0.8rem; color: var(--text-muted); line-height: 1.5; }
.dl-version  { font-size: 0.75rem; color: var(--accent); font-family: var(--font-mono); font-weight: 600;
  background: rgba(198,255,0,0.08); padding: 2px 10px; border-radius: 999px; border: 1px solid rgba(198,255,0,0.2); }
.dl-soon-badge { font-size: 0.75rem; color: var(--text-muted); font-style: italic;
  background: rgba(255,255,255,0.05); padding: 2px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.1); }

.dl-btns { display: flex; flex-direction: column; gap: 8px; width: 100%; margin-top: 4px; }
.dl-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  background: var(--accent); color: #000; font-weight: 700; font-size: 0.85rem;
  padding: 10px 20px; border-radius: 12px; border: none; cursor: pointer;
  transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
  text-decoration: none; width: 100%;
}
.dl-btn svg { flex-shrink: 0; }
.dl-btn:hover { opacity: 0.9; transform: scale(1.02); box-shadow: 0 4px 20px rgba(198,255,0,0.3); }
.dl-btn.ghost {
  background: transparent; color: var(--text); border: 1px solid var(--border);
  font-weight: 600;
}
.dl-btn.ghost:hover { border-color: rgba(198,255,0,0.4); color: var(--accent); background: rgba(198,255,0,0.05); box-shadow: none; }
.dl-btn.store-gplay {
  background: #1a1a2e; border: 1px solid rgba(52,168,83,0.4); color: #fff;
}
.dl-btn.store-gplay:hover { border-color: #34a853; background: #1f2937; }
.dl-btn.store-astore {
  background: #1a1a2e; border: 1px solid rgba(255,255,255,0.15); color: #fff;
}
.dl-btn.store-astore:hover { border-color: rgba(255,255,255,0.4); background: #1f2937; }
.dl-btn.store-chrome {
  background: #1a1a2e; border: 1px solid rgba(66,133,244,0.4); color: #fff;
}
.dl-btn.store-chrome:hover { border-color: #4285F4; background: #1f2937; }

/* â”€â”€ Server Configs Hub & Monetized Downloads â”€â”€ */
.server-hub-section {
  padding: 6rem 0;
  border-top: 1px solid var(--border);
  background: radial-gradient(circle at 50% 0%, rgba(0, 229, 255, 0.05) 0%, transparent 60%), #060609;
  position: relative;
}
.config-filter-tabs {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  margin: 2rem 0 2.5rem;
}
.config-tab-btn {
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-muted);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.config-tab-btn:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
}
.config-tab-btn.active {
  background: rgba(198, 255, 0, 0.12);
  color: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 0 16px rgba(198, 255, 0, 0.25);
}
.config-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}
.config-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
}
.config-card:hover {
  border-color: rgba(0, 229, 255, 0.4);
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0, 229, 255, 0.12);
}
.config-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}
.config-country-box {
  display: flex;
  align-items: center;
  gap: 10px;
}
.config-flag {
  font-size: 1.8rem;
  line-height: 1;
}
.config-country-title {
  font-weight: 800;
  font-size: 1.05rem;
  color: #fff;
}
.config-country-sub {
  font-size: 0.78rem;
  color: var(--text-muted);
}
.config-proto-badge {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(0, 229, 255, 0.1);
  color: var(--accent-cyan);
  border: 1px solid rgba(0, 229, 255, 0.25);
}
.config-stats-row {
  display: flex;
  gap: 16px;
  margin: 14px 0 18px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.config-stat-item {
  display: flex;
  flex-direction: column;
}
.config-stat-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  font-weight: 600;
}
.config-stat-value {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 800;
  color: #fff;
}
.config-stat-value.ping-good { color: #2ed573; }
.config-actions {
  display: flex;
  gap: 8px;
}
.config-dl-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--accent);
  color: #000;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 10px 16px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}
.config-dl-btn:hover {
  opacity: 0.92;
  box-shadow: 0 0 18px var(--accent-glow);
  transform: scale(1.02);
}
.unlock-modal-card {
  max-width: 580px;
  width: 95%;
  background: #0b0c13;
  border: 1px solid rgba(198, 255, 0, 0.35);
  box-shadow: 0 20px 60px rgba(0,0,0,0.8), 0 0 30px rgba(198, 255, 0, 0.15);
  border-radius: 20px;
  padding: 28px;
  position: relative;
  text-align: left;
}
@media (max-width: 600px) {
  .config-grid { grid-template-columns: 1fr; }
  .unlock-modal-card { padding: 20px; }
}

  /* === Cyber Icon & Flag Styles === */
  .cyber-flag-img {
    width: 20px; height: 14px; border-radius: 3px; object-fit: cover;
    display: inline-block; vertical-align: middle; box-shadow: 0 1px 3px rgba(0,0,0,0.5);
    border: 1px solid rgba(255,255,255,0.18); flex-shrink: 0;
  }
  .cyber-flag-img.flag-lg {
    width: 38px; height: 26px; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,0.6);
  }
  .cyber-flag-badge {
    display: inline-flex; align-items: center; justify-content: center;
    width: 20px; height: 14px; vertical-align: middle;
  }
  .cyber-flag-fallback {
    display: inline-flex; align-items: center; justify-content: center;
    font-family: var(--font-mono); font-size: 0.65rem; font-weight: 900;
    color: var(--accent-cyan); background: rgba(0, 229, 255, 0.12);
    border: 1px solid rgba(0, 229, 255, 0.3); border-radius: 3px;
    padding: 1px 4px; line-height: 1; vertical-align: middle;
  }
  .cyber-svg-icon {
    display: inline-block; vertical-align: middle; line-height: 1; flex-shrink: 0;
  }
</style>
</head>
<body>
<div id="zvpn-cursor-trail"></div>

<header>
  <div class="container">
    <nav>
      <a href="#top" class="logo" aria-label="ZVPN Home">
        <svg class="logo-mark" viewBox="0 0 1254 1254" aria-hidden="true">
          <path fill="#C6FF00" fill-rule="evenodd" d="${ZVPN_LOGO_PATH}"></path>
        </svg>
        <span class="logo-text">VPN</span>
      </a>
      <ul class="nav-links">
        <li><a href="#protocols" data-t="nav_protocols">Protocols</a></li>
        <li><a href="#gaming" data-t="nav_gaming">Gaming</a></li>
        <li><a href="/servers" data-t="nav_configs">Server Hub</a></li>
        <li><a href="#economy" data-t="nav_economy">Free Points</a></li>
        <li><a href="#pricing" data-t="nav_pricing">Pricing</a></li>
        <li><a href="#downloads" data-t="nav_downloads">Downloads</a></li>
        <li><a href="#activate" data-t="nav_activate">Activate Key</a></li>
        <li class="nav-secondary"><a href="#donate" data-t="nav_donate">Support</a></li>
      </ul>
      <div class="nav-actions">
        <div id="nav-user-container" class="user-nav-box">
          <button class="btn-google-nav" id="nav-login-btn" onclick="openLoginModal()">
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
            <span data-t="nav_signin">Sign In</span>
          </button>
          <div id="nav-user-profile" style="display: none;" class="user-pill-btn" onclick="openAccountModal()">
            <img id="nav-avatar" src="" alt="User" class="user-pill-avatar" />
            <span id="nav-username" class="user-pill-name">User</span>
            <span id="nav-points" class="user-pill-pts"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> 0 PTS</span>
          </div>
        </div>
        <div class="lang-dropdown-wrapper" id="lang-dropdown">
          <button class="lang-btn" id="lang-btn" onclick="toggleLangDropdown(event)" aria-label="Select Language">
            <span class="lang-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="currentColor" stroke-width="1"/><path d="M3 12h18" stroke="currentColor" stroke-width="1"/><path d="M3.5 8h17M3.5 16h17" stroke="currentColor" stroke-width="0.7" opacity="0.6"/></svg></span>
            <span id="lang-current-label">English</span>
            <span class="lang-arrow">â–¾</span>
          </button>
          <div class="lang-dropdown-menu" id="lang-menu">
            <div class="lang-opt" onclick="selectLanguage('en')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-gb"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-gb)"><rect width="32" height="32" fill="#012169"/><path d="M0 0l32 32M32 0L0 32" stroke="#fff" stroke-width="5.5"/><path d="M0 0l32 32M32 0L0 32" stroke="#C8102E" stroke-width="3.5"/><path d="M16 0v32M0 16h32" stroke="#fff" stroke-width="9"/><path d="M16 0v32M0 16h32" stroke="#C8102E" stroke-width="5.5"/></g></svg></span> English</div>
            <div class="lang-opt" onclick="selectLanguage('ar')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-sa"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-sa)"><rect width="32" height="32" fill="#006C35"/><path d="M7 16h18M11 13h10M14 19h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#fff"/></g></svg></span> Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©</div>
            <div class="lang-opt" onclick="selectLanguage('es')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-es"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-es)"><rect width="32" height="8" fill="#AA151B"/><rect y="8" width="32" height="16" fill="#F1BF00"/><rect y="24" width="32" height="8" fill="#AA151B"/><circle cx="10" cy="16" r="3" fill="#AA151B"/></g></svg></span> EspaÃ±ol</div>
            <div class="lang-opt" onclick="selectLanguage('fr')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-fr"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-fr)"><rect width="11" height="32" fill="#002395"/><rect x="11" width="10" height="32" fill="#fff"/><rect x="21" width="11" height="32" fill="#ED2939"/></g></svg></span> FranÃ§ais</div>
            <div class="lang-opt" onclick="selectLanguage('de')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-de"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-de)"><rect width="32" height="11" fill="#000"/><rect y="11" width="32" height="10" fill="#DD0000"/><rect y="21" width="32" height="11" fill="#FFCE00"/></g></svg></span> Deutsch</div>
            <div class="lang-opt" onclick="selectLanguage('ru')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-ru"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-ru)"><rect width="32" height="11" fill="#fff"/><rect y="11" width="32" height="10" fill="#0039A6"/><rect y="21" width="32" height="11" fill="#D52B1E"/></g></svg></span> Ð ÑƒÑÑÐºÐ¸Ð¹</div>
            <div class="lang-opt" onclick="selectLanguage('zh')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-cn"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-cn)"><rect width="32" height="32" fill="#DE2910"/><polygon points="9,6 10,9 13,9 10.5,11 11.5,14 9,12 6.5,14 7.5,11 5,9 8,9" fill="#FFDE00"/></g></svg></span> ç®€ä½“ä¸­æ–‡</div>
            <div class="lang-opt" onclick="selectLanguage('fa')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-ir"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-ir)"><rect width="32" height="11" fill="#239F40"/><rect y="11" width="32" height="10" fill="#fff"/><rect y="21" width="32" height="11" fill="#DA0000"/><circle cx="16" cy="16" r="2.5" fill="#DA0000"/></g></svg></span> ÙØ§Ø±Ø³ÛŒ</div>
          </div>
        </div>
        <a href="#pricing" class="btn" data-t="btn_get_zvpn">Get Z VPN</a>
      </div>
    </nav>
  </div>
</header>

<main id="top">
  <!-- Hero -->
  <section class="hero">
    <div class="hero-glow"></div>
    <canvas id="gl-canvas"></canvas>
    <script>
    function renderCyberFlag(code, size) {
      if (!code || code === 'all' || code === 'XX' || code === 'GLOBAL' || code === 'ðŸŒ') {
        return '<span class="cyber-flag-badge"><svg class="cyber-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>';
      }
      var c = String(code).toLowerCase();
      var isLg = (size === 'lg');
      return '<img class="cyber-flag-img ' + (isLg ? 'flag-lg' : '') + '" src="https://flagcdn.com/' + (isLg ? 'w80' : 'w40') + '/' + c + '.png" srcset="https://flagcdn.com/' + (isLg ? 'w160' : 'w80') + '/' + c + '.png 2x" width="' + (isLg ? 38 : 20) + '" height="' + (isLg ? 26 : 14) + '" alt="' + code + '" loading="lazy" onerror="this.hidden=true" />';
    }

    (function initHeroGlobe() {
      var canvas = document.getElementById('gl-canvas');
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. High-Density Fibonacci Surface Particles (4,200 points)
      var N = 4200, pts = [];
      for (var i = 0; i < N; i++) {
        var y0 = 1 - 2 * (i + 0.5) / N;
        var r0 = Math.sqrt(Math.max(0, 1 - y0 * y0));
        var phi0 = i * 2.3999632;
        pts.push([Math.cos(phi0) * r0, y0, Math.sin(phi0) * r0]);
      }

      // 2. Global Server Nodes (60 high-priority nodes with radar phases)
      var nds = [];
      for (var k = 0; k < 60; k++) {
        var yn = Math.random() * 1.6 - 0.8;
        var rn = Math.sqrt(Math.max(0, 1 - yn * yn));
        var pn = Math.random() * Math.PI * 2;
        nds.push({
          p: [Math.cos(pn) * rn, yn, Math.sin(pn) * rn],
          col: (k % 3 === 0) ? '#00e5ff' : '#c6ff00',
          phase: Math.random() * Math.PI * 2
        });
      }

      // 3. Encrypted Data Transmission Arcs (Connecting server hubs)
      var arcs = [];
      for (var a = 0; a < 14; a++) {
        var idx1 = Math.floor(Math.random() * nds.length);
        var idx2 = (idx1 + 1 + Math.floor(Math.random() * 10)) % nds.length;
        arcs.push({ from: idx1, to: idx2, speed: 0.0012 + Math.random() * 0.001 });
      }

      // 4. Orbital Cyber Satellite Ring (Tilted at 22 degrees)
      var ringPts = [];
      var numRing = 180;
      for (var r = 0; r < numRing; r++) {
        var ang = (r / numRing) * Math.PI * 2;
        var radR = 1.35;
        var rx0 = Math.cos(ang) * radR;
        var ry0 = Math.sin(ang) * radR * Math.sin(0.38);
        var rz0 = Math.sin(ang) * radR * Math.cos(0.38);
        ringPts.push([rx0, ry0, rz0, (r % 20 === 0)]);
      }

      var W = 0, H = 0, DEV = 1, R = 0;
      function resize() {
        DEV = Math.min(window.devicePixelRatio || 1, 2);
        var rect = canvas.getBoundingClientRect();
        var heroEl = canvas.closest('.hero');
        var heroRect = heroEl ? heroEl.getBoundingClientRect() : null;
        var w = (rect && rect.width > 0) ? rect.width : ((heroRect && heroRect.width > 0) ? heroRect.width : (window.innerWidth || 1200));
        var h = (rect && rect.height > 0) ? rect.height : ((heroRect && heroRect.height > 0) ? heroRect.height : Math.max(window.innerHeight * 0.9, 650));
        W = canvas.width = Math.floor(w * DEV);
        H = canvas.height = Math.floor(h * DEV);
        R = Math.min(W, H) * 0.42;
      }
      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('load', resize);

      var mx = 0, my = 0, sx = 0, sy = 0;
      window.addEventListener('pointermove', function(e) {
        mx = (e.clientX / window.innerWidth - 0.5);
        my = (e.clientY / window.innerHeight - 0.5);
      });

      function rot(p, ry, rx) {
        var cy = Math.cos(ry), sy2 = Math.sin(ry);
        var cx = Math.cos(rx), sx2 = Math.sin(rx);
        var x1 = p[0] * cy + p[2] * sy2;
        var z1 = -p[0] * sy2 + p[2] * cy;
        return [x1, p[1] * cx - z1 * sx2, p[1] * sx2 + z1 * cx];
      }

      function frame(ts) {
        if (!W || !H || W <= 0 || H <= 0) resize();
        sx += (mx - sx) * 0.05;
        sy += (my - sy) * 0.05;
        var ry = ts * 0.00009 + sx * 0.65;
        var rx = 0.32 + sy * 0.28;

        ctx.clearRect(0, 0, W, H);
        var mob = window.innerWidth < 860;
        var rtl = document.documentElement.dir === 'rtl';
        var cx2 = mob ? W * 0.5 : W * (rtl ? 0.32 : 0.68);
        var cy2 = mob ? H * 0.75 : H * 0.52;
        var rad = mob ? W * 0.55 : R;

        // A. Subtle Atmospheric Planet Glow on Canvas
        var atmGrad = ctx.createRadialGradient(cx2, cy2, rad * 0.85, cx2, cy2, rad * 1.35);
        atmGrad.addColorStop(0, 'rgba(198, 255, 0, 0.09)');
        atmGrad.addColorStop(0.7, 'rgba(0, 229, 255, 0.04)');
        atmGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = atmGrad;
        ctx.fillRect(0, 0, W, H);

        // B. Orbital Satellite Ring
        for (var r = 0; r < ringPts.length; r++) {
          var rp = rot(ringPts[r], ry, rx);
          var isFront = rp[2] > -0.15;
          ctx.globalAlpha = isFront ? 0.45 : 0.12;
          ctx.fillStyle = ringPts[r][3] ? '#00e5ff' : 'rgba(198, 255, 0, 0.6)';
          var rsz = ringPts[r][3] ? DEV * 2.8 : DEV * 1.2;
          ctx.fillRect(cx2 + rp[0] * rad, cy2 - rp[1] * rad, rsz, rsz);
        }

        // C. 3D Surface Fibonacci Points (Layered depth & perspective)
        for (var i = 0; i < pts.length; i++) {
          var p = rot(pts[i], ry, rx);
          if (p[2] > -0.2) {
            var zDepth = p[2] + 0.2;
            var alpha = Math.max(0.08, 0.75 * Math.pow(zDepth, 1.4));
            ctx.globalAlpha = Math.min(alpha, 0.95);

            if (p[2] > 0.4) {
              ctx.fillStyle = '#ffffff';
            } else if (p[2] > 0.1) {
              ctx.fillStyle = '#e2faff';
            } else {
              ctx.fillStyle = '#a0e7f5';
            }
            var sz = DEV * (p[2] > 0.4 ? 2.5 : (p[2] > 0.1 ? 1.8 : 1.2));
            ctx.fillRect(cx2 + p[0] * rad, cy2 - p[1] * rad, sz, sz);
          }
        }

        // D. Encrypted Connection Arcs between Server Nodes
        for (var a = 0; a < arcs.length; a++) {
          var nA = nds[arcs[a].from];
          var nB = nds[arcs[a].to];
          var pA = rot(nA.p, ry, rx);
          var pB = rot(nB.p, ry, rx);

          if (pA[2] > -0.15 && pB[2] > -0.15) {
            var midX = (nA.p[0] + nB.p[0]) * 0.62;
            var midY = (nA.p[1] + nB.p[1]) * 0.62;
            var midZ = (nA.p[2] + nB.p[2]) * 0.62;
            var lenM = Math.sqrt(midX*midX + midY*midY + midZ*midZ) || 1;
            var arcElevation = 1.18;
            var pMid = rot([midX/lenM * arcElevation, midY/lenM * arcElevation, midZ/lenM * arcElevation], ry, rx);

            var xA = cx2 + pA[0] * rad, yA = cy2 - pA[1] * rad;
            var xM = cx2 + pMid[0] * rad, yM = cy2 - pMid[1] * rad;
            var xB = cx2 + pB[0] * rad, yB = cy2 - pB[1] * rad;

            ctx.beginPath();
            ctx.moveTo(xA, yA);
            ctx.quadraticCurveTo(xM, yM, xB, yB);
            ctx.strokeStyle = 'rgba(0, 229, 255, 0.28)';
            ctx.lineWidth = DEV * 1.1;
            ctx.stroke();

            var arcT = ((ts * arcs[a].speed) % 1);
            var pktX = (1 - arcT) * (1 - arcT) * xA + 2 * (1 - arcT) * arcT * xM + arcT * arcT * xB;
            var pktY = (1 - arcT) * (1 - arcT) * yA + 2 * (1 - arcT) * arcT * yM + arcT * arcT * yB;
            ctx.globalAlpha = 0.95;
            ctx.fillStyle = '#C6FF00';
            ctx.beginPath();
            ctx.arc(pktX, pktY, DEV * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // E. 60 Server Nodes with Pulsing Radar Waves
        for (var j = 0; j < nds.length; j++) {
          var n = rot(nds[j].p, ry, rx);
          if (n[2] > 0) {
            var sX = cx2 + n[0] * rad;
            var sY = cy2 - n[1] * rad;

            var pulseProgress = ((ts * 0.0018 + nds[j].phase) % 1);
            var pulseR = DEV * (3.5 + pulseProgress * 14);
            var pulseAlpha = Math.max(0, 0.7 * (1 - pulseProgress));
            ctx.globalAlpha = pulseAlpha;
            ctx.strokeStyle = nds[j].col;
            ctx.lineWidth = DEV * 1.2;
            ctx.beginPath();
            ctx.arc(sX, sY, pulseR, 0, Math.PI * 2);
            ctx.stroke();

            ctx.globalAlpha = 0.95;
            ctx.fillStyle = nds[j].col;
            ctx.beginPath();
            ctx.arc(sX, sY, DEV * 3.4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(sX, sY, DEV * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();
    </script>
    <div class="container">
      <div class="hero-content">
        <div class="badge"><span class="dot"></span> <span id="hero-badge-text" data-t="hero_badge">${serversFormatted}+ Edge Nodes Active</span></div>
        <h1 id="hero-title">Total Digital Immunity. <br><span class="highlight">Zero Logs. Guaranteed.</span></h1>
        <p class="sub" data-t="hero_sub">
          Enterprise-grade stealth tunneling powered by Tor Onion, VLESS Reality, and Hysteria 2. Ultra-low ping esports routing with our revolutionary zero-fee points economy.
        </p>
        <div class="hero-cta">
          <a href="#pricing" class="btn" data-t="hero_cta_buy">Buy Instant License</a>
          <a href="#protocols" class="btn outline" data-t="hero_cta_explore">Explore Tech Stack</a>
          <a href="#activate" class="btn outline" data-t="hero_cta_activate">Activate License Key</a>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <span class="dot"></span><b id="stat-servers">${serversFormatted}+</b>
          <span data-t="stat_servers_lbl">Global Edge Servers</span>
        </div>
        <div class="stat-box">
          <b id="stat-countries">${totalCountries}+</b>
          <span data-t="stat_countries_lbl">Countries Covered</span>
        </div>
        <div class="stat-box">
          <b>10 Gbps</b>
          <span data-t="stat_speed_lbl">Server Port Uplink</span>
        </div>
        <div class="stat-box">
          <b style="direction: ltr; unicode-bidi: isolate;">&lt; 20 ms</b>
          <span data-t="stat_latency_lbl">Average Gaming Latency</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Live Payment Success Notification (if returning from Stripe, PayPal or NOWPayments) -->
  <div class="container" id="payment-success-container" style="display: none;">
    <div class="license-success-card">
      <div class="badge" style="background: rgba(46, 213, 115, 0.15); border-color: var(--success); color: var(--success);">
        âœ“ Payment Verified Successfully
      </div>
      <h2 style="margin: 14px 0 6px;" data-t="lic_issued_title">Your ZVPN Lifetime / Subscription License Key</h2>
      <p style="color: var(--text-muted); font-size: 1.05rem;" data-t="lic_issued_sub">
        Copy this key and enter it inside the ZVPN Android or Desktop App to unlock unlimited VIP access.
      </p>
      <div>
        <div class="license-code" id="issued-key">ZVPN-XXXX-XXXX-XXXX-XXXX</div>
      </div>
      <div style="margin-top: 14px; display: flex; gap: 12px; justify-content: center;">
        <button class="btn" onclick="copyLicenseKey()" data-t="lic_btn_copy">Copy License Key</button>
        <a href="#activate" class="btn outline" data-t="lic_btn_verify">Verify License Status</a>
      </div>
    </div>
  </div>

  <!-- Real WebCrypto AES-256 Demo -->
  <section class="crypto-demo">
    <div class="container">
      <div class="section-head" style="margin-bottom: 1.5rem;">
        <div class="badge cyan" data-t="demo_badge">Hardware WebCrypto Engine</div>
        <h2 data-t="demo_title">Type Any Text. Watch Live Hardware AES-256 Encryption.</h2>
        <p data-t="demo_sub">Your browser generates an ephemeral 256-bit AES key in isolated WebCrypto memory and encrypts your keystrokes in real time.</p>
      </div>

      <div class="demo-card">
        <input type="text" id="demo-input" class="demo-input" oninput="window.updateDemoCiphertext &amp;&amp; window.updateDemoCiphertext()" onkeyup="window.updateDemoCiphertext &amp;&amp; window.updateDemoCiphertext()" value="Classified Financial &amp; Privacy Transmission #9421" placeholder="Type secret message..." autocomplete="off">
        <div class="demo-panes">
          <div class="demo-pane">
            <h4 data-t="demo_raw_lbl">Plaintext (Exposed to ISP / Snoopers)</h4>
            <p id="demo-plaintext">Classified Financial & Privacy Transmission #9421</p>
          </div>
          <div class="demo-pane secure">
            <h4 data-t="demo_enc_lbl">Sealed Ciphertext (AES-256-GCM + Random IV)</h4>
            <p id="demo-ciphertext">Calculating cryptographic hash...</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Protocol Showcase -->
  <section class="protocols-section" id="protocols">
    <div class="container">
      <div class="section-head">
        <div class="badge" data-t="proto_badge">Unstoppable Infrastructure</div>
        <h2 data-t="proto_title">Censorship-Proof Next-Gen Protocols</h2>
        <p data-t="proto_sub">Standard VPN protocols get blocked by modern Deep Packet Inspection (DPI). ZVPN utilizes advanced cloaking, multi-hop cascades, and kernel-speed cryptography.</p>
      </div>

      <!-- Protocol Capability Pills Bar -->
      <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 3rem;">
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> VLESS Reality</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2C9 5 6 10 6 14l3 3h6l3-3c0-4-3-9-6-12z" fill="#C6FF00"/><path d="M9 17v2a3 3 0 006 0v-2" fill="#8ba600"/><circle cx="12" cy="10" r="2" fill="#0a0a0a"/></svg> Hysteria 2</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> TUIC</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2L4 5v5c0 5.5 3.4 10.3 8 12 4.6-1.7 8-6.5 8-12V5l-8-3z" fill="none" stroke="#C6FF00" stroke-width="1.8"/><path d="M9 12l2 2 4-4" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> WireGuard</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2L4 5v5c0 5.5 3.4 10.3 8 12 4.6-1.7 8-6.5 8-12V5l-8-3z" fill="none" stroke="#C6FF00" stroke-width="1.8"/><path d="M9 12l2 2 4-4" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> AmneziaWG</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><ellipse cx="12" cy="14" rx="8" ry="8" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.4"/><ellipse cx="12" cy="14" rx="5.5" ry="5.5" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.65"/><ellipse cx="12" cy="14" rx="3" ry="3" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.9"/><circle cx="12" cy="14" r="1" fill="#C6FF00"/></svg> Tor Onion</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l8 6-8 14-8-14 8-6z" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h16M12 2v20" stroke="#C6FF00" stroke-width="1" opacity="0.5"/></svg> VMess</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l8 6-8 14-8-14 8-6z" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h16M12 2v20" stroke="#C6FF00" stroke-width="1" opacity="0.5"/></svg> Trojan gRPC</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="10" r="7" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M5 10h14" stroke="#C6FF00" stroke-width="2"/><circle cx="9" cy="10" r="1.5" fill="#C6FF00"/><circle cx="15" cy="10" r="1.5" fill="#C6FF00"/></svg> Shadowsocks-2022</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="12" r="9" fill="none" stroke="#C6FF00" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="#C6FF00" stroke-width="1" opacity="0.6"/><path d="M3 12h18M3 8h18M3 16h18" stroke="#C6FF00" stroke-width="0.8" opacity="0.4"/></svg> Psiphon</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="12" r="9" fill="none" stroke="#C6FF00" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="#C6FF00" stroke-width="1" opacity="0.6"/><path d="M3 12h18M3 8h18M3 16h18" stroke="#C6FF00" stroke-width="0.8" opacity="0.4"/></svg> DNS Tunnel (DNSTT)</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="4" y="6" width="16" height="16" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><rect x="8" y="2" width="8" height="6" rx="1" fill="none" stroke="#C6FF00" stroke-width="1.5"/><rect x="8" y="10" width="3" height="3" fill="#C6FF00" opacity="0.6"/><rect x="13" y="10" width="3" height="3" fill="#C6FF00" opacity="0.6"/><rect x="10" y="17" width="4" height="5" fill="#C6FF00" opacity="0.4"/></svg> OpenConnect</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="6" y="11" width="12" height="10" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke="#C6FF00" stroke-width="1.5"/><circle cx="12" cy="16" r="1.5" fill="#C6FF00"/></svg> OpenVPN</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="6" y="11" width="12" height="10" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke="#C6FF00" stroke-width="1.5"/><circle cx="12" cy="16" r="1.5" fill="#C6FF00"/></svg> IKEv2 / IPsec</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M17 2l4 4-4 4M7 22l-4-4 4-4" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 6H9a4 4 0 000 8h6a4 4 0 010 8H3" stroke="#C6FF00" stroke-width="1.5" fill="none"/></svg> SOCKS5 / HTTP</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M6 9l3 3-3 3M12 16h6" stroke="#C6FF00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg> SSH Tunnel</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 4c-4 0-8 3-9 5 1 2 5 5 9 5s8-3 9-5c-1-2-5-5-9-5z" fill="none" stroke="#C6FF00" stroke-width="1.5"/><circle cx="9" cy="9" r="2" fill="#C6FF00" opacity="0.8"/><circle cx="15" cy="9" r="2" fill="#C6FF00" opacity="0.8"/><path d="M8 14c2 2 6 2 8 0" stroke="#C6FF00" stroke-width="1.2" fill="none"/></svg> SNI Spoofing</span>
        <span class="proto-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg> Multi-Hop Chains</span>
      </div>

      <div class="proto-grid">
        <!-- 1. VLESS Reality & Vision -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg></div>
          <h3 data-t="proto_vless_title">VLESS XTLS Reality &amp; Vision</h3>
          <p data-t="proto_vless_desc">Camouflages VPN traffic as legitimate TLS 1.3 handshakes to major global targets without CDN latency. Immune to state-level Deep Packet Inspection.</p>
        </div>

        <!-- 2. Hysteria 2 & TUIC -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2C9 5 6 10 6 14l3 3h6l3-3c0-4-3-9-6-12z" fill="#C6FF00"/><path d="M9 17v2a3 3 0 006 0v-2" fill="#8ba600"/><circle cx="12" cy="10" r="2" fill="#0a0a0a"/></svg></div>
          <h3 data-t="proto_hy2_title">Hysteria 2 &amp; TUIC (Brutal QUIC)</h3>
          <p data-t="proto_hy2_desc">UDP-based custom congestion control. Eliminates ISP throttling and sustains 4K streams on up to 30% packet loss.</p>
        </div>

        <!-- 3. Tor Onion Multi-Hop -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><ellipse cx="12" cy="14" rx="8" ry="8" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.4"/><ellipse cx="12" cy="14" rx="5.5" ry="5.5" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.65"/><ellipse cx="12" cy="14" rx="3" ry="3" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.9"/><circle cx="12" cy="14" r="1" fill="#C6FF00"/></svg></div>
          <h3 data-t="proto_tor_title">Tor Onion Multi-Hop Circuit</h3>
          <p data-t="proto_tor_desc">Routes encrypted traffic through three decentralized volunteer nodes. Unlocks .onion hidden services with ultimate identity shielding.</p>
        </div>

        <!-- 4. WireGuard & AmneziaWG -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2L4 5v5c0 5.5 3.4 10.3 8 12 4.6-1.7 8-6.5 8-12V5l-8-3z" fill="none" stroke="#C6FF00" stroke-width="1.8"/><path d="M9 12l2 2 4-4" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
          <h3 data-t="proto_wg_title">WireGuard &amp; AmneziaWG</h3>
          <p data-t="proto_wg_desc">State-of-the-art ChaCha20-Poly1305 cryptography running at kernel speeds. Modified header padding prevents pattern recognition.</p>
        </div>

        <!-- 5. VMess & Trojan gRPC -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l8 6-8 14-8-14 8-6z" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h16M12 2v20" stroke="#C6FF00" stroke-width="1" opacity="0.5"/></svg></div>
          <h3 data-t="proto_vmess_title">VMess &amp; Trojan (gRPC / WebSocket)</h3>
          <p data-t="proto_vmess_desc">Multiplexed encrypted tunnels disguised behind WebSocket and gRPC CDN pipes with automated multi-fallback routing.</p>
        </div>

        <!-- 6. Shadowsocks & SS-2022 -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="10" r="7" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M5 10h14" stroke="#C6FF00" stroke-width="2"/><circle cx="9" cy="10" r="1.5" fill="#C6FF00"/><circle cx="15" cy="10" r="1.5" fill="#C6FF00"/></svg></div>
          <h3 data-t="proto_ss_title">Shadowsocks &amp; Shadowsocks-2022</h3>
          <p data-t="proto_ss_desc">Ultra-fast AEAD cryptographic proxy optimized for extreme throughput and negligible CPU overhead, fully compliant with the modern SS-2022 specification.</p>
        </div>

        <!-- 7. Psiphon & DNS Tunnel -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="12" r="9" fill="none" stroke="#C6FF00" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="#C6FF00" stroke-width="1" opacity="0.6"/><path d="M3 12h18M3 8h18M3 16h18" stroke="#C6FF00" stroke-width="0.8" opacity="0.4"/></svg></div>
          <h3 data-t="proto_psiphon_title">Psiphon &amp; DNS Tunnel (DNSTT)</h3>
          <p data-t="proto_psiphon_desc">Emergency anti-censorship protocols routing data over port 53 DNS queries when firewalls cut off all standard VPN ports.</p>
        </div>

        <!-- 8. OpenConnect & AnyConnect -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="4" y="6" width="16" height="16" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><rect x="8" y="2" width="8" height="6" rx="1" fill="none" stroke="#C6FF00" stroke-width="1.5"/><rect x="8" y="10" width="3" height="3" fill="#C6FF00" opacity="0.6"/><rect x="13" y="10" width="3" height="3" fill="#C6FF00" opacity="0.6"/><rect x="10" y="17" width="4" height="5" fill="#C6FF00" opacity="0.4"/></svg></div>
          <h3 data-t="proto_openconnect_title">OpenConnect &amp; Cisco AnyConnect</h3>
          <p data-t="proto_openconnect_desc">Enterprise SSL VPN protocol with full hardware token authentication, custom client certs, and institutional firewall traversal.</p>
        </div>

        <!-- 9. OpenVPN & IKEv2 / IPsec -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="6" y="11" width="12" height="10" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke="#C6FF00" stroke-width="1.5"/><circle cx="12" cy="16" r="1.5" fill="#C6FF00"/></svg></div>
          <h3 data-t="proto_openvpn_title">OpenVPN (.ovpn) &amp; IKEv2 / IPsec</h3>
          <p data-t="proto_openvpn_desc">Battle-tested OpenVPN over TCP/UDP and hardware-accelerated IKEv2/IPsec for instantaneous handover on mobile and cellular networks.</p>
        </div>

        <!-- 10. Proxy Chains & Cross-Chains -->
        <div class="proto-card">
          <div class="proto-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg></div>
          <h3 data-t="proto_chain_title">Proxy Chains &amp; Multi-Hop Routing</h3>
          <p data-t="proto_chain_desc">Cascade connection hops across multiple protocols and countries consecutively (e.g. WireGuard to Tor to VLESS exit).</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Gaming Mode -->
  <section class="gaming-section" id="gaming">
    <div class="container">
      <div class="gaming-grid">
        <div>
          <div class="badge cyan" data-t="game_badge">Esports Low-Latency Routing</div>
          <h2 data-t="game_title">Pro Gaming Mode: Zero Bufferbloat &amp; Locked Pings</h2>
          <p style="color: var(--text-muted); font-size: 1.15rem; margin-top: 10px;" data-t="game_sub">
            Engineered specifically for competitive gamers. Bypasses routing hops, enforces Dynamic MTU (1380 on Mobile / 1420 on Wi-Fi), and prioritizes game UDP packets.
          </p>
          <ul class="gaming-features">
            <li>
              <span class="icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#C6FF00"/></svg></span>
              <span data-t="game_f1"><b>UDP Direct Fast-Path:</b> Bypasses userspace overhead for instantaneous hit registration in FPS games.</span>
            </li>
            <li>
              <span class="icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#C6FF00"/></svg></span>
              <span data-t="game_f2"><b>Dynamic MTU Auto-Tuning:</b> Prevents packet fragmentation on mobile 5G/LTE and Wi-Fi networks.</span>
            </li>
            <li>
              <span class="icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#C6FF00"/></svg></span>
              <span data-t="game_f3"><b>Anti-Bufferbloat Jitter Minimizer:</b> Smooths out packet variance to eliminate game micro-stutters.</span>
            </li>
            <li>
              <span class="icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#C6FF00"/></svg></span>
              <span data-t="game_f4"><b>Full Support For 18+ Titles:</b> Valorant, PUBG, CS2, Warzone, Fortnite, FreeFire, Roblox, LoL, Apex, FIFA, and more.</span>
            </li>
          </ul>
        </div>

        <div class="radar-box">
          <div class="radar-head">
            <h4 data-t="game_cluster_title">Live Game Cluster Latency</h4>
            <span class="badge" style="font-size: 0.72rem;" data-t="game_ping_badge">Live TCP Ping</span>
          </div>
          <div class="radar-list">
            <div class="radar-item">
              <div class="radar-name"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-de"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-de)"><rect width="32" height="11" fill="#000"/><rect y="11" width="32" height="10" fill="#DD0000"/><rect y="21" width="32" height="11" fill="#FFCE00"/></g></svg> <span data-t="cluster_frankfurt">Frankfurt EU Central</span></div>
              <div class="radar-ping">18 ms</div>
            </div>
            <div class="radar-item">
              <div class="radar-name"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-ae"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-ae)"><rect width="32" height="11" fill="#00732f"/><rect y="11" width="32" height="10" fill="#fff"/><rect y="21" width="32" height="11" fill="#000"/><rect width="9" height="32" fill="#ff0000"/></g></svg> <span data-t="cluster_dubai">Dubai MENA Gaming Hub</span></div>
              <div class="radar-ping">12 ms</div>
            </div>
            <div class="radar-item">
              <div class="radar-name"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-sg"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-sg)"><rect width="32" height="16" fill="#ED2939"/><rect y="16" width="32" height="16" fill="#fff"/><circle cx="9" cy="8" r="4.5" fill="#fff"/><circle cx="10.5" cy="8" r="4" fill="#ED2939"/></g></svg> <span data-t="cluster_singapore">Singapore SEA Cluster</span></div>
              <div class="radar-ping">24 ms</div>
            </div>
            <div class="radar-item">
              <div class="radar-name"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-us"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-us)"><rect width="32" height="32" fill="#B22234"/><rect y="4.5" width="32" height="4.5" fill="#fff"/><rect y="13.5" width="32" height="4.5" fill="#fff"/><rect y="22.5" width="32" height="4.5" fill="#fff"/><rect width="14" height="16" fill="#3C3B6E"/><circle cx="7" cy="8" r="3" fill="#fff"/></g></svg> <span data-t="cluster_useast">US East (Virginia)</span></div>
              <div class="radar-ping">29 ms</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Free Points Economy -->
  <section class="economy-section" id="economy">
    <div class="container">
      <div class="section-head">
        <div class="badge" data-t="eco_badge">100% Free Forever Option</div>
        <h2 data-t="eco_title">No Money? No Problem. Earn Free Points!</h2>
        <p data-t="eco_sub">We believe privacy is a fundamental human right. Use ZVPN completely free by earning non-expiring server points in the app.</p>
      </div>

      <div class="economy-grid">
        <div class="economy-card">
          <div class="eco-icon-box"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
          <div class="pts-badge">+15 Pts</div>
          <h3 data-t="eco_ad_title">Shorten Sponsor Links</h3>
          <p data-t="eco_ad_desc">Visit and shorten sponsor links. Return to the site after completion to receive +15 instant points added to your balance.</p>
        </div>
        <div class="economy-card">
          <div class="eco-icon-box"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 23c-4.4 0-8-3.6-8-8 0-3.5 2.6-6.5 4-8 .5 2 2 3 2 3s.5-3 3-6c1.5 2 2.5 3.5 3 6 1-1.5 2-3 2-3s4 4.5 4 8c0 4.4-3.6 8-8 8z" fill="none" stroke="#C6FF00" stroke-width="2"/><path d="M12 23c-2 0-4-2-4-5 0-2 1.5-3.5 2-4.5.5 1 1 1.5 1 1.5s.5-1.5 1.5-3c.5 1 1 2 1 3 .5-.5 1-1.5 1-1.5s1.5 2.5 1.5 4.5c0 3-2 5-4 5z" fill="#C6FF00" opacity="0.3"/></svg></div>
          <div class="pts-badge">+50 Pts</div>
          <h3 data-t="eco_streak_title">Daily Login Streaks</h3>
          <p data-t="eco_streak_desc">Open the app daily to compound your streak. Earn increasing rewards up to 50 points every single day.</p>
        </div>
        <div class="economy-card">
          <div class="eco-icon-box"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 14l4-4 4 2 4-4 4 2 4-4" stroke="#C6FF00" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v8M18 6v12" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/><circle cx="6" cy="10" r="2" fill="#C6FF00" opacity="0.8"/><circle cx="10" cy="12" r="1.5" fill="#C6FF00" opacity="0.6"/><circle cx="14" cy="10" r="1.5" fill="#C6FF00" opacity="0.6"/><circle cx="18" cy="6" r="2" fill="#C6FF00" opacity="0.8"/></svg></div>
          <div class="pts-badge">+50 Pts</div>
          <h3 data-t="eco_ref_title">Viral Invite Referrals</h3>
          <p data-t="eco_ref_desc">Share your personal referral code with friends. Both of you receive 50 bonus points immediately upon activation.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing Plans -->
  <section class="pricing-section" id="pricing">
    <div class="container">
      <div class="section-head">
        <div class="badge" data-t="price_badge">Flexible Billing</div>
        <h2 data-t="price_title">Choose Your VIP Protection Plan</h2>
        <p data-t="price_sub">All plans unlock 100% of our ${serversFormatted}+ servers, 18+ next-gen protocols, gaming mode, and unlimited devices with a 30-day money-back guarantee.</p>
      </div>

      <div class="pricing-grid">
        <!-- Weekly -->
        <div class="price-card">
          <div>
            <div class="price-title" data-t="plan_w_title">Weekly Pro</div>
            <div class="price-desc" data-t="plan_w_desc">Short-term high speed trial. Ideal for travel or events.</div>
            <div class="price-amount">$2.99<small>/wk</small></div>
            <div class="price-period" data-t="plan_w_sub">Billed every 7 days</div>
            <ul class="price-features">
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_all_servers">All ${serversFormatted}+ Global Servers</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_unlimited">Unlimited High-Speed Data</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_gaming">Esports Low-Latency Gaming Mode</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_vless">18+ Protocols: VLESS, Hy2, WireGuard</span></li>
            </ul>
          </div>
          <button class="btn outline" onclick="openCheckout('weekly', 'Weekly Pro', 2.99)" data-t="btn_choose">Choose Weekly</button>
        </div>

        <!-- Monthly -->
        <div class="price-card">
          <div>
            <div class="price-title" data-t="plan_m_title">Monthly VIP</div>
            <div class="price-desc" data-t="plan_m_desc">Full flexibility without long-term commitment.</div>
            <div class="price-amount">$7.99<small>/mo</small></div>
            <div class="price-period" data-t="plan_m_sub">Was <s style="opacity:0.6;">$9.99</s> â€” Save 20%</div>
            <ul class="price-features">
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_all_servers">All ${serversFormatted}+ Global Servers</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_devices">Unlimited Simultaneous Devices</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_tor">Tor Multi-Hop &amp; 18+ Protocol Cloaking</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_support">24/7 Priority Support</span></li>
            </ul>
          </div>
          <button class="btn outline" onclick="openCheckout('monthly', 'Monthly VIP', 7.99)" data-t="btn_choose">Choose Monthly</button>
        </div>

        <!-- Yearly Ultimate (Featured) -->
        <div class="price-card featured">
          <div class="price-tag-badge" data-t="plan_best_tag">Most Popular Â· Save 58%</div>
          <div>
            <div class="price-title" data-t="plan_y_title">Yearly Ultimate</div>
            <div class="price-desc" data-t="plan_y_desc">Our flagship tier for serious privacy &amp; pro esports.</div>
            <div class="price-amount">$39.99<small>/yr</small></div>
            <div class="price-period" data-t="plan_y_sub">Equivalent to just $3.33/month</div>
            <ul class="price-features">
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_all_servers">All ${serversFormatted}+ Global Servers</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_gaming_vip">VIP Low-Latency Gaming Clusters</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_tor_full">Full 18+ Suite: VLESS, Hy2, TUIC, Tor, WG</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_adblock">Proxy Chains &amp; In-App Browser AdBlock</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_guarantee">30-Day Money-Back Guarantee</span></li>
            </ul>
          </div>
          <button class="btn" onclick="openCheckout('yearly', 'Yearly Ultimate', 39.99)" data-t="btn_get_yearly">Get Yearly Ultimate</button>
        </div>

        <!-- Yearly Plus (Family) -->
        <div class="price-card">
          <div>
            <div class="price-title" data-t="plan_yp_title">Yearly Plus (Family)</div>
            <div class="price-desc" data-t="plan_yp_desc">Designed for entire families and power users.</div>
            <div class="price-amount">$59.99<small>/yr</small></div>
            <div class="price-period" data-t="plan_yp_sub">Includes 5 Dedicated License Keys</div>
            <ul class="price-features">
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_all_servers">All ${serversFormatted}+ Global Servers</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_family">5 Independent Sub-Licenses</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_amnezia">AmneziaWG + Full 18+ Protocols for All 5 Users</span></li>
              <li><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M5 13l4 4L19 7" stroke="#C6FF00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> <span data-t="feat_audit">Zero-Logs Cryptographic Guarantee</span></li>
            </ul>
          </div>
          <button class="btn outline" onclick="openCheckout('yearly_plus', 'Yearly Plus Family', 59.99)" data-t="btn_choose">Choose Yearly Plus</button>
        </div>
      </div>

      <!-- Point Packs -->
      <div class="point-packs">
        <h3 data-t="packs_title">Need On-Demand Server Points Instead?</h3>
        <p style="text-align: center; color: var(--text-muted); margin-bottom: 2rem;" data-t="packs_sub">
          Buy non-expiring point balances without recurring subscriptions. Use them anytime to unlock top-tier servers.
        </p>
        <div class="packs-grid">
          <div class="pack-card">
            <div style="font-size: 1.1rem; font-weight: 700;" data-t="pack_starter_title">Starter Pack</div>
            <div class="pack-pts">500 PTS</div>
            <div class="pack-price">$1.99</div>
            <button class="btn outline" style="width: 100%;" onclick="openCheckout('pts_500', '500 Points Pack', 1.99)" data-t="btn_buy_pts">Buy 500 Pts</button>
          </div>
          <div class="pack-card" style="border-color: var(--accent);">
            <div style="font-size: 1.1rem; font-weight: 700;" data-t="pack_pro_title">Pro Booster</div>
            <div class="pack-pts">1,200 PTS</div>
            <div class="pack-price">$3.99</div>
            <button class="btn" style="width: 100%;" onclick="openCheckout('pts_1200', '1,200 Points Pack', 3.99)" data-t="btn_buy_pts">Buy 1,200 Pts</button>
          </div>
          <div class="pack-card">
            <div style="font-size: 1.1rem; font-weight: 700;" data-t="pack_ultra_title">Ultra Vault</div>
            <div class="pack-pts">3,000 PTS</div>
            <div class="pack-price">$7.99</div>
            <button class="btn outline" style="width: 100%;" onclick="openCheckout('pts_3000', '3,000 Points Pack', 7.99)" data-t="btn_buy_pts">Buy 3,000 Pts</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- License Verification & Activation Section -->
  <section class="activation-section" id="activate">
    <div class="container">
      <div class="activation-box">
        <div class="badge" data-t="act_badge">License Portal</div>
        <h3 data-t="act_title">Verify or Activate Your License Key</h3>
        <p data-t="act_sub">Already purchased on the web or received a key from a reseller? Check your plan expiration and points status here.</p>
        <div class="key-input-row">
          <input type="text" id="license-input" class="key-input" placeholder="ZVPN-XXXX-XXXX-XXXX-XXXX" maxlength="24">
          <button class="btn" onclick="verifyLicenseKey()" data-t="btn_verify_key">Verify Key</button>
        </div>
        <div id="license-result"></div>
      </div>
    </div>
  </section>

  <!-- â•â•â•â• Server Configs Hub & Monetized Downloads â•â•â•â• -->
  <section class="server-hub-section" id="server-configs">
    <div class="container">
      <div class="section-head" style="text-align: center; margin-bottom: 2.5rem;">
        <div class="badge" style="background: rgba(0, 229, 255, 0.12); border-color: var(--accent-cyan); color: var(--accent-cyan);" data-t="hub_badge">
          <svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> DIRECT CONFIG PROFILES (.OVPN / WIREGUARD)
        </div>
        <h2 style="font-size: clamp(2rem, 3.8vw, 3rem); font-weight: 800; margin: 12px 0;" data-t="hub_title">
          Download High-Speed Server Configs
        </h2>
        <p style="color: var(--text-muted); font-size: 1.15rem; max-width: 680px; margin: 0 auto;" data-t="hub_sub">
          Download standalone profiles to use in official OpenVPN, WireGuard, and VLESS clients. Unlock any server instantly using 5 reward points or watch a quick sponsor ad.
        </p>
      </div>

      <!-- Live Configs Grid (Top 6 Only) -->
      <div id="configs-grid-container" class="config-grid">
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
          <div style="display: inline-block; width: 32px; height: 32px; border: 3px solid rgba(198, 255, 0, 0.2); border-top-color: #C6FF00; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
          <p style="margin-top: 14px; font-weight: 600;">Loading high-speed server profiles from Cloudflare Edge...</p>
        </div>
      </div>

      <!-- Jump to Full Hub (${serversFormatted} Servers) -->
      <div style="text-align: center; margin-top: 2.5rem;">
        <a href="/servers" style="padding: 15px 36px; font-size: 1.05rem; font-weight: 800; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; background: linear-gradient(135deg, rgba(0,229,255,0.18), rgba(198,255,0,0.18)); border: 1.5px solid #00E5FF; color: #fff; border-radius: 14px; box-shadow: 0 0 32px rgba(0,229,255,0.25); transition: all 0.3s ease;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00E5FF" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span data-t="hub_open_all">Explore All ${serversFormatted} Servers in Server Hub â†’</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
      </div>
    </div>
  </section>

  <!-- Download Section -->
  <section class="download-section" id="download" style="padding: 6rem 0; border-top: 1px solid var(--border);">
    <div class="container" style="text-align: center;">
      <div class="badge cyan" data-t="dl_badge">Multi-Platform</div>
      <h2 style="font-size: clamp(2rem, 3.8vw, 3rem); font-weight: 800; margin: 12px 0;" data-t="dl_title">Download ZVPN Client</h2>
      <p style="color: var(--text-muted); font-size: 1.15rem; max-width: 600px; margin: 0 auto 2.5rem;" data-t="dl_sub">
        Production stable for Android with one-tap connection. Desktop clients are in public beta.
      </p>
      <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 2.5rem;">
        <button type="button" onclick="triggerDownload('android')" class="btn" style="padding: 14px 28px; font-size: 1.05rem; cursor: pointer;" data-t="btn_dl_android">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path fill="#3DDC84" d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.85 1.23 12.95 1 12 1c-.96 0-1.86.23-2.66.63L7.85.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.31C6.97 3.26 6 5.01 6 7h12c0-1.99-.97-3.75-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/></svg> Download Android (APK)
        </a>
        <button type="button" onclick="triggerDownload('windows')" class="btn outline" style="padding: 14px 24px; cursor: pointer;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path fill="#0078D4" d="M3 5l7-1v7H3zM11 4l9-2v9h-9zM3 13h7v7l-7-1zM11 13h9v9l-9-2z"/></svg> <span data-t="dl_btn_win_msi">Windows (MSI Installer)</span>
        </a>
        <button type="button" onclick="triggerDownload('chrome')" class="btn outline" style="padding: 14px 24px; cursor: pointer;">
          <svg width="15" height="15" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px; flex-shrink:0;">
  <circle cx="24" cy="24" r="12" fill="#FFFFFF"/>
  <path d="M24 12h20.781A23.994 23.994 0 0 0 3.217 12.003L13.608 30l.009-.002A11.985 11.985 0 0 1 24 12z" fill="#EA4335"/>
  <circle cx="24" cy="24" r="9.5" fill="#1A73E8"/>
  <path d="M34.391 30.003L24 48a23.994 23.994 0 0 0 20.78-35.997H23.999l-.003.009A11.985 11.985 0 0 1 34.391 30.003z" fill="#FBBC04"/>
  <path d="M13.609 30.003L3.218 12.006A23.994 23.994 0 0 0 24.003 48l10.39-17.997-.007-.007a11.985 11.985 0 0 1-20.377.007z" fill="#34A853"/>
</svg> <span data-t="dl_btn_chrome_ext">Chrome Web Extension</span>
        </a>
        <button type="button" onclick="triggerDownload('mac')" class="btn outline" style="padding: 14px 24px; cursor: pointer;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path fill="#c8c8d2" d="M18.7 10.6c-.1.1-2.5 1.4-2.5 4.4 0 3.4 3 4.6 3.1 4.6-.1 0-.4 1.6-1.6 3.3-1 1.4-2 2.8-3.6 2.8s-2-1-3.8-1c-1.7 0-2.4.9-3.8.9s-2.4-.9-3.6-2.9c-1-1.9-1.8-4.8-1.8-7.6 0-4.5 2.9-6.9 5.8-6.9 1.5 0 2.8 1 3.7 1 .9 0 2.3-1.1 4.1-1.1.7 0 3 .1 4.6 2.3zm-5.4-4.2c.7-.9 1.2-2 1.2-3.2 0-.2 0-.3-.1-.5-1.2 0-2.6.8-3.4 1.7-.6.7-1.3 1.9-1.3 3.1 0 .2 0 .3.1.4h.3c1 0 2.4-.7 3.1-1.6z"/></svg> <span data-t="dl_btn_mac_dmg">macOS (DMG Package)</span>
        </a>
        <button type="button" onclick="triggerDownload('linux')" class="btn outline" style="padding: 14px 24px; cursor: pointer;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="8" r="6" fill="#f5a623" opacity="0.9"/><circle cx="10" cy="7" r="1.3" fill="#111"/><circle cx="14" cy="7" r="1.3" fill="#111"/><ellipse cx="12" cy="10" rx="2.5" ry="1.2" fill="#fff" opacity="0.8"/><ellipse cx="12" cy="17" rx="7" ry="6" fill="#f5a623"/><ellipse cx="12" cy="17" rx="4.5" ry="5" fill="#fff" opacity="0.7"/></svg> <span data-t="dl_btn_linux_pkg">Linux (DEB Package)</span>
        </a>
      </div>

      <!-- Autonomous CLI One-Liner Quick Installer -->
      <div style="max-width: 760px; margin: 0 auto; background: #0c0d14; border: 1px solid rgba(198, 255, 0, 0.25); border-radius: 16px; padding: 24px; text-align: left; box-shadow: 0 8px 32px rgba(0,0,0,0.4);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #C6FF00; box-shadow: 0 0 10px #C6FF00;"></span>
            <span style="font-weight: 700; font-size: 0.95rem; color: #fff;" data-t="cli_quick_install_title">Terminal Quick Install (CMD / PowerShell / Bash)</span>
          </div>
          <span style="font-size: 0.78rem; color: var(--text-muted); background: rgba(255,255,255,0.06); padding: 4px 10px; border-radius: 20px;" data-t="cli_no_browser">No browser download required</span>
        </div>

        <div style="display: flex; gap: 8px; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 10px; flex-wrap: wrap;">
          <button id="tab-btn-ps" onclick="selectCliTab('ps')" style="background: rgba(198, 255, 0, 0.15); color: #C6FF00; border: 1px solid rgba(198, 255, 0, 0.3); border-radius: 6px; padding: 6px 12px; font-size: 0.8rem; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
            <svg width="12" height="12" viewBox="0 0 88 88" fill="#0078D4"><path d="M0 12.4L36 7v29H0zM40 6.5L88 0v36H40zM0 46.5h36v29L0 70zM40 46.5h48v35L40 88z"/></svg>
            Windows (PowerShell)
          </button>
          <button id="tab-btn-cmd" onclick="selectCliTab('cmd')" style="background: transparent; color: var(--text-muted); border: 1px solid transparent; border-radius: 6px; padding: 6px 12px; font-size: 0.8rem; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 9l3 3-3 3M12 16h6"/></svg>
            Windows (CMD)
          </button>
          <button id="tab-btn-linux" onclick="selectCliTab('linux')" style="background: transparent; color: var(--text-muted); border: 1px solid transparent; border-radius: 6px; padding: 6px 12px; font-size: 0.8rem; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
            <svg width="12" height="12" viewBox="0 0 48 48" fill="#f5a623"><circle cx="24" cy="12" r="10"/><circle cx="24" cy="30" r="14"/></svg>
            Linux (Ubuntu / Debian)
          </button>
          <button id="tab-btn-mac" onclick="selectCliTab('mac')" style="background: transparent; color: var(--text-muted); border: 1px solid transparent; border-radius: 6px; padding: 6px 12px; font-size: 0.8rem; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
            <svg width="10" height="12" viewBox="0 0 814 1000" fill="#c8c8d2"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-127.5c-43-82-77.5-209.4-77.5-330.6 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/></svg>
            macOS (Terminal)
          </button>
        </div>

        <div style="position: relative; background: #050508; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 12px 60px 12px 14px; font-family: monospace; font-size: 0.9rem; color: #e0e0e0; overflow-x: auto; white-space: nowrap;">
          <span id="cli-cmd-display" style="color: #79c0ff;">irm https://z-vpn.site/install.ps1 | iex</span>
          <button onclick="copyCliCommand()" id="btn-copy-cli" style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: #1f242c; border: 1px solid rgba(255,255,255,0.2); color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 0.75rem; cursor: pointer; font-weight: 600;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy
          </button>
        </div>
        <div style="margin-top: 10px; font-size: 0.8rem; color: var(--text-muted); display: flex; align-items: center; gap: 6px;">
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M9 21h6M12 2a7 7 0 00-4 12.7V17a1 1 0 001 1h6a1 1 0 001-1v-2.3A7 7 0 0012 2z" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M10 21h4" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round"/></svg></span> <span data-t="cli_desc">Downloads, verifies checksums, and launches ZVPN automatically via Cloudflare Edge Network.</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Crypto Donation & Community Support Section -->
  <section class="donate-section" id="donate" style="padding: 5rem 0; border-top: 1px solid var(--border);">
    <div class="container">
      <div class="section-head" style="text-align: center; margin-bottom: 3.5rem;">
        <div class="badge cyan" data-t="donate_badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 21C12 21 3 13 3 8c0-3 2.5-5 5-5 1.7 0 3.4 1 4 2.6C12.6 4 14.3 3 16 3c2.5 0 5 2 5 5 0 5-9 13-9 13z" fill="#ff6b9d"/></svg> COMMUNITY FUND</div>
        <h2 style="font-size: clamp(2rem, 3.5vw, 2.8rem); font-weight: 800; margin: 12px 0;" data-t="donate_title">Support &amp; Fund ZVPN Infrastructure</h2>
        <p style="color: var(--text-muted); font-size: 1.1rem; max-width: 680px; margin: 0 auto;" data-t="donate_sub">
          Help fund our high-speed server bandwidth, VLESS Reality cloaking nodes, and zero-logs open privacy network. You can support our project directly via any of these cryptocurrency addresses:
        </p>
      </div>

      <div class="donate-grid">
        <!-- USDT (Tether) -->
        <div class="donate-card">
          <div class="donate-card-header">
            <div class="donate-icon" style="background: rgba(38, 161, 123, 0.15); color: #26a17b; border: 1px solid rgba(38, 161, 123, 0.3);">â‚®</div>
            <div>
              <h3 style="margin: 0; font-size: 1.2rem; font-weight: 800;">Tether (USDT)</h3>
              <span class="badge" style="font-size: 0.72rem; background: rgba(38, 161, 123, 0.12); color: #26a17b; border-color: rgba(38, 161, 123, 0.3);">BSC (BEP-20)</span>
            </div>
          </div>
          <div class="donate-addr-box" id="addr-usdt">0xd625b3681dcf424a906b11cf6c0aa957ee3a16d4</div>
          <div class="donate-actions">
            <button class="btn-sm" style="flex: 1; padding: 9px;" onclick="copyCryptoAddr('0xd625b3681dcf424a906b11cf6c0aa957ee3a16d4', 'USDT (BEP-20)')" data-t="btn_copy_addr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy Address</button>
            <button class="btn-sm outline" style="padding: 9px 14px;" onclick="showQrModal('0xd625b3681dcf424a906b11cf6c0aa957ee3a16d4', 'Tether USDT (BEP-20)')" data-t="btn_show_qr">QR</button>
          </div>
        </div>

        <!-- Ethereum (ETH) -->
        <div class="donate-card">
          <div class="donate-card-header">
            <div class="donate-icon" style="background: rgba(98, 126, 234, 0.15); color: #627eea; border: 1px solid rgba(98, 126, 234, 0.3);">Îž</div>
            <div>
              <h3 style="margin: 0; font-size: 1.2rem; font-weight: 800;">Ethereum (ETH)</h3>
              <span class="badge" style="font-size: 0.72rem; background: rgba(98, 126, 234, 0.12); color: #627eea; border-color: rgba(98, 126, 234, 0.3);">BSC (BEP-20)</span>
            </div>
          </div>
          <div class="donate-addr-box" id="addr-eth">0xd625b3681dcf424a906b11cf6c0aa957ee3a16d4</div>
          <div class="donate-actions">
            <button class="btn-sm" style="flex: 1; padding: 9px;" onclick="copyCryptoAddr('0xd625b3681dcf424a906b11cf6c0aa957ee3a16d4', 'ETH (BEP-20)')" data-t="btn_copy_addr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy Address</button>
            <button class="btn-sm outline" style="padding: 9px 14px;" onclick="showQrModal('0xd625b3681dcf424a906b11cf6c0aa957ee3a16d4', 'Ethereum ETH (BEP-20)')" data-t="btn_show_qr">QR</button>
          </div>
        </div>

        <!-- Tron (TRX) -->
        <div class="donate-card">
          <div class="donate-card-header">
            <div class="donate-icon" style="background: rgba(235, 0, 41, 0.15); color: #eb0029; border: 1px solid rgba(235, 0, 41, 0.3);">â—ˆ</div>
            <div>
              <h3 style="margin: 0; font-size: 1.2rem; font-weight: 800;">Tron (TRX)</h3>
              <span class="badge" style="font-size: 0.72rem; background: rgba(235, 0, 41, 0.12); color: #eb0029; border-color: rgba(235, 0, 41, 0.3);">Tron (TRC-20)</span>
            </div>
          </div>
          <div class="donate-addr-box" id="addr-trx">TPTAUsVeAaiQCLjLkGnj4iQkLmDVgkwNF6</div>
          <div class="donate-actions">
            <button class="btn-sm" style="flex: 1; padding: 9px;" onclick="copyCryptoAddr('TPTAUsVeAaiQCLjLkGnj4iQkLmDVgkwNF6', 'Tron TRX (TRC-20)')" data-t="btn_copy_addr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy Address</button>
            <button class="btn-sm outline" style="padding: 9px 14px;" onclick="showQrModal('TPTAUsVeAaiQCLjLkGnj4iQkLmDVgkwNF6', 'Tron TRX (TRC-20)')" data-t="btn_show_qr">QR</button>
          </div>
        </div>

        <!-- Solana (SOL) -->
        <div class="donate-card">
          <div class="donate-card-header">
            <div class="donate-icon" style="background: rgba(20, 241, 149, 0.15); color: #14f195; border: 1px solid rgba(20, 241, 149, 0.3);">â—Ž</div>
            <div>
              <h3 style="margin: 0; font-size: 1.2rem; font-weight: 800;">Solana (SOL)</h3>
              <span class="badge" style="font-size: 0.72rem; background: rgba(20, 241, 149, 0.12); color: #14f195; border-color: rgba(20, 241, 149, 0.3);">Solana Native</span>
            </div>
          </div>
          <div class="donate-addr-box" id="addr-sol">9sviCGuGfRMAPxSGUWQpakHZd9fhXyBY1Mk7Tzwmqsjr</div>
          <div class="donate-actions">
            <button class="btn-sm" style="flex: 1; padding: 9px;" onclick="copyCryptoAddr('9sviCGuGfRMAPxSGUWQpakHZd9fhXyBY1Mk7Tzwmqsjr', 'Solana (SOL)')" data-t="btn_copy_addr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy Address</button>
            <button class="btn-sm outline" style="padding: 9px 14px;" onclick="showQrModal('9sviCGuGfRMAPxSGUWQpakHZd9fhXyBY1Mk7Tzwmqsjr', 'Solana (SOL)')" data-t="btn_show_qr">QR</button>
          </div>
        </div>

        <!-- Bitcoin (BTC) -->
        <div class="donate-card">
          <div class="donate-card-header">
            <div class="donate-icon" style="background: rgba(247, 147, 26, 0.15); color: #f7931a; border: 1px solid rgba(247, 147, 26, 0.3);">â‚¿</div>
            <div>
              <h3 style="margin: 0; font-size: 1.2rem; font-weight: 800;">Bitcoin (BTC)</h3>
              <span class="badge" style="font-size: 0.72rem; background: rgba(247, 147, 26, 0.12); color: #f7931a; border-color: rgba(247, 147, 26, 0.3);">BTC Native</span>
            </div>
          </div>
          <div class="donate-addr-box" id="addr-btc">bc1qyqw0pkg0fwttcddymdw2j283vn6pjy5h3yc3xc</div>
          <div class="donate-actions">
            <button class="btn-sm" style="flex: 1; padding: 9px;" onclick="copyCryptoAddr('bc1qyqw0pkg0fwttcddymdw2j283vn6pjy5h3yc3xc', 'Bitcoin (BTC)')" data-t="btn_copy_addr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy Address</button>
            <button class="btn-sm outline" style="padding: 9px 14px;" onclick="showQrModal('bc1qyqw0pkg0fwttcddymdw2j283vn6pjy5h3yc3xc', 'Bitcoin (BTC)')" data-t="btn_show_qr">QR</button>
          </div>
        </div>
      </div>

      <div style="text-align: center; margin-top: 1.8rem; margin-bottom: 0.8rem;">
        <div onclick="openExternalLink('nowpayments')" role="button" tabindex="0" style="display: inline-block; cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
          <img src="https://nowpayments.io/images/embeds/donation-button-black.svg" alt="Crypto donation button by NOWPayments" style="height: 48px; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.4);">
        </div>
      </div>

      <div style="text-align: center; margin-top: 2.5rem; font-size: 0.88rem; color: var(--text-muted);" data-t="donate_footer_note">
        All crypto donations directly fund server uplinks and censorship-proof tunneling infrastructure. Thank you for your support!
      </div>
    </div>
  </section>
</main>

<!-- Crypto QR Modal -->
<div class="modal-backdrop" id="qr-modal">
  <div class="modal-card" style="max-width: 380px; text-align: center;">
    <button class="modal-close" onclick="closeQrModal()">&times;</button>
    <div class="badge" id="qr-coin-badge" style="margin-bottom: 10px;">CRYPTO DONATION</div>
    <h3 id="qr-coin-title" style="font-size: 1.3rem; font-weight: 800; margin-bottom: 1rem;">Wallet QR Code</h3>
    <div style="background: #ffffff; padding: 16px; border-radius: 14px; display: inline-block; box-shadow: 0 4px 20px rgba(0,0,0,0.5); margin-bottom: 1.2rem;">
      <div id="qr-img" style="width:200px;height:200px;display:inline-block;"></div>
    </div>
    <div class="donate-addr-box" id="qr-addr-display" style="font-size: 0.78rem; margin-bottom: 1.2rem;"></div>
    <button class="btn" style="width: 100%; padding: 12px;" onclick="copyQrAddr()">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy Address
    </button>
  </div>
</div>

<!-- Checkout Modal -->
<div class="modal-backdrop" id="checkout-modal">
  <div class="modal-card">
    <button class="modal-close" onclick="closeCheckout()">&times;</button>
    <div class="badge" id="modal-plan-badge" data-t="modal_plan_badge">PLAN CHECKOUT</div>
    <h3 class="modal-title" id="modal-plan-title">Selected Plan</h3>
    <p class="modal-sub" data-t="modal_sub">Select your preferred payment gateway to receive your license key instantly.</p>

        <!-- Payment Gateway Cards: Row 1 = 3 Global | Row 2 = 2 Wallets -->
    <div class="payment-methods-grid">

      <!-- Row 1: Global Gateways -->
      <div class="pm-row pm-row-global">

        <!-- Stripe -->
        <div class="method-choice active" id="method-stripe" onclick="selectPaymentMethod('stripe')">
          <span class="method-check">&#10003;</span>
          <div class="method-logo-wrap ml-stripe">
            <svg viewBox="0 0 48 48" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="10" fill="#635BFF"/><path d="M24.1 14.5c-5.1 0-7.6 2.5-7.6 5.6 0 6.9 10.7 5.8 10.7 9 0 1.2-1.1 1.9-2.9 1.9-2.6 0-5.5-1-7.6-2.5v7c2.1 1 4.4 1.6 7.6 1.6 5.4 0 9.1-2.7 9.1-7.7 0-7.5-10.8-6.4-10.8-9.1 0-1 .9-1.6 2.5-1.6 2.3 0 4.8.7 6.9 1.9v-6.9c-2-1-4.3-1.2-7.9-1.2z" fill="white"/></svg>
          </div>
          <div class="method-name" data-t="method_stripe_title">Credit Card</div>
          <div class="method-hint" data-t="method_stripe_sub">Visa Â· MC</div>
        </div>

        <!-- PayPal -->
        <div class="method-choice" id="method-paypal" onclick="selectPaymentMethod('paypal')">
          <span class="method-check">&#10003;</span>
          <div class="method-logo-wrap ml-paypal">
            <svg viewBox="0 0 65 17" width="58" height="17" xmlns="http://www.w3.org/2000/svg"><path d="M8.4 1H3.1a.7.7 0 00-.69.59L.1 15.4a.42.42 0 00.42.49h2.5a.7.7 0 00.68-.59l.57-3.6a.7.7 0 01.69-.59h1.69c3.59 0 5.66-1.74 6.2-5.19.24-1.5.01-2.68-.7-3.51C11.47 1.5 10.17 1 8.4 1zm.65 5.12c-.3 1.95-1.78 1.95-3.22 1.95H5l.58-3.66a.42.42 0 01.41-.35h.37c.98 0 1.9 0 2.38.56.28.33.37.82.31 1.5zM21.9 6.12h-2.5a.42.42 0 00-.41.36l-.11.7-.18-.27c-.59-.84-1.9-1.12-3.22-1.12-3.01 0-5.58 2.28-6.08 5.47-.26 1.6.11 3.12 1.01 4.19.83.97 2.02 1.37 3.44 1.37 2.43 0 3.78-1.56 3.78-1.56l-.12.75a.42.42 0 00.41.49h2.26a.7.7 0 00.69-.59l1.44-9.11a.42.42 0 00-.41-.68zm-3.75 5.29c-.27 1.55-1.5 2.59-3.07 2.59-.79 0-1.42-.25-1.82-.73-.4-.48-.55-1.16-.42-1.92.25-1.54 1.5-2.6 3.04-2.6.77 0 1.4.26 1.81.74.42.49.58 1.17.46 1.92zM33.9 6.12h-2.5a.7.7 0 00-.58.3l-3.4 5.01-1.44-4.82a.7.7 0 00-.67-.49h-2.46a.42.42 0 00-.4.56l2.72 7.98-2.56 3.61a.42.42 0 00.34.66h2.5a.7.7 0 00.57-.3l8.22-11.86a.42.42 0 00-.34-.65z" fill="#003087"/><path d="M43.2 1h-5.3a.7.7 0 00-.7.59L34.9 15.4a.42.42 0 00.41.49h2.68a.49.49 0 00.49-.42l.6-3.78a.7.7 0 01.69-.59h1.69c3.6 0 5.67-1.74 6.2-5.19.25-1.5.01-2.68-.7-3.51C46.08 1.5 44.78 1 43.2 1zm.64 5.12c-.29 1.95-1.78 1.95-3.22 1.95h-.82l.58-3.66a.42.42 0 01.41-.35h.38c.97 0 1.9 0 2.37.56.28.33.37.82.3 1.5zM56.73 6.12h-2.5a.42.42 0 00-.41.36l-.11.7-.18-.27c-.59-.84-1.9-1.12-3.22-1.12-3.01 0-5.58 2.28-6.08 5.47-.26 1.6.1 3.12 1 4.19.84.97 2.02 1.37 3.44 1.37 2.43 0 3.78-1.56 3.78-1.56l-.12.75a.42.42 0 00.42.49h2.25a.7.7 0 00.69-.59l1.44-9.11a.42.42 0 00-.4-.68zm-3.75 5.29c-.27 1.55-1.5 2.59-3.06 2.59-.8 0-1.43-.25-1.83-.73-.4-.48-.55-1.16-.42-1.92.25-1.54 1.5-2.6 3.04-2.6.77 0 1.4.26 1.81.74.42.49.59 1.17.46 1.92zM61.14 1.26l-2.63 16.67a.42.42 0 00.42.47h2.16a.7.7 0 00.69-.59L64.1 2.09a.42.42 0 00-.41-.49H61.5a.42.42 0 00-.37.35v-.69z" fill="#009cde"/></svg>
          </div>
          <div class="method-name" data-t="method_paypal_title">PayPal</div>
          <div class="method-hint" data-t="method_paypal_sub">Safe &amp; Fast</div>
        </div>

        <!-- USDT / Crypto -->
        <div class="method-choice" id="method-crypto" onclick="selectPaymentMethod('crypto')">
          <span class="method-check">&#10003;</span>
          <div class="method-logo-wrap ml-crypto">
            <svg role="img" fill="#26A17B" width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.75 10.52c0 .62-2.24 1.15-5.24 1.28v2.04c.2.01.76.05 1.54.05.93 0 1.4-.04 1.48-.05V9.24c3 .13 5.24.66 5.24 1.28zm5.19.55L12.12 22.39a.18.18 0 01-.25 0L.06 11.06a.18.18 0 01-.04-.21l4.38-9.19A.18.18 0 014.56 1.5h14.89a.18.18 0 01.16.1l4.38 9.19a.18.18 0 01-.04.21zm-4.48-.4c0-.81-2.55-1.48-5.95-1.64V7.2h4.19V4.4H6.31V7.2h4.18v1.83c-3.4.16-5.96.83-5.96 1.64 0 .81 2.56 1.48 5.96 1.64v5.86h3.02v-5.86c3.4-.16 5.95-.83 5.95-1.64z"/></svg>
          </div>
          <div class="method-name" data-t="method_crypto_title">USDT</div>
          <div class="method-hint" data-t="method_crypto_sub">TRC20 Â· TON</div>
        </div>

      </div>

      <!-- Row 2: Egyptian Mobile Wallets -->
      <div class="pm-row pm-row-wallet">

        <!-- Vodafone Cash -->
        <div class="method-choice" id="method-vfcash" onclick="selectPaymentMethod('vfcash')">
          <span class="method-check">&#10003;</span>
          <div class="method-logo-wrap ml-vf">
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAQAElEQVR4AeydCXwcZf3/P89s0paz2d2UJpsUKAKCCAIC3ogIf0BAEeQSEBUPUMQDBI8fIHhyqaioCOLBoQKKiAqogIogcnlwqBwWaLKbtsluyt0mO8//M20pPZLN7s7M7hyfeT2TuZ7ne7yfZ+b5zjOzEweaREAEREAEREAEUkdAAUDqqlwOi4AIiIAIiACgAECtQAREQAREQARSSEABQAorXS6LgAiIgAikm4DnvQIAj4JmERABERABEUgZAQUAKatwuSsCIiACIpB2Asv9VwCwnIP+ioAIiIAIiECqCCgASFV1y1kREAEREIG0E3jBfwUAL5DQUgREQAREQARSREABQIoqW66KgAiIgAikncCL/isAeJGF1kRABERABEQgNQQUAKSmquWoCIiACIhA2gms6r8CgFVpaF0EREAEREAEUkJAAUBKKlpuioAIiIAIpJ3A6v4rAFidh7ZEQAREQAREIBUEFACkoprlpAiIgAiIQNoJrOm/AoA1iWhbBERABERABFJAQAFACipZLoqACIiACKSdwNr+KwBYm4n2iIAIiIAIiEDiCSgASHwVy0EREAEREIG0E5jIfwUAE1HRPhEQAREQARFIOAEFAAmvYLknAiIgAiKQdgIT+68AYGIu2isCIiACIiACiSagACDR1SvnREAEREAE0k5gMv8VAExGRvtFQAREQAREIMEEFAAkuHLlmgiIgAiIQNoJTO6/AoDJ2eiICIiACIiACCSWgAKAxFatHBMBERABEUg7gVr+KwCoRUfHREAEREAERCChBBQAJLRi5ZYIiIAIiEDaCdT2XwFAbT46KgIiIAIiIAKJJKAAIJHVKqdEQAREQATSTmAq/xUATEVIx0VABERABEQggQQUACSwUuWSCIiACIhA2glM7b8CgKkZKYcIiIAIiIAIJI6AAoDEVakcEgEREAERSDuBevxXAFAPJeURAREQAREQgYQRUACQsAqVOyIgAiIgAmknUJ//CgDq46RcIiACIiACIpAoAgoAElWdckYEREAERCDtBOr1XwFAvaSUTwREQAREQAQSREABQIIqU66IgAiIgAiknUD9/isAqJ+VcoqACIiACIhAYggoAEhMVcoRERABERCBtBNoxH8FAI3QUl4REAEREAERSAgBBQAJqUi5IQIiIAIikHYCjfmvAKAxXsotAiIgAiIgAokgoAAgEdUoJ0RABERABNJOoFH/FQA0Skz5RUAEREAERCABBBQAJKAS5YIIiIAIiEDaCTTuvwKAxpmphAiIgAiIgAjEnoACgNhXoRwQAREQARFIO4Fm/FcA0Aw1lREBERABERCBmBNQABDzCpT5IiACIiACaSfQnP8KAJrjplIiIAIiIAIiEGsCCgBiXX0yXgREQAREIO0EmvVfAUCz5FROBERABERABGJMQAFAjCtPpouACIiACKSdQPP+KwBonp1KioAIiIAIiEBsCSgAiG3VyXAREAEREIG0E/DjvwIAP/RUVgREQAREQARiSkABQEwrTmaLgAiIgAiknYA//xUA+OOn0iIgAiIgAiIQSwIKAGJZbTJaBERABEQg7QT8+q8AwC9BlRcBERABERCBGBJQABDDSpPJIiACIiACaSfg338FAP4ZSoIIiIAIiIAIxI6AAoDYVZkMFgEREAERSDuBIPxXABAERckQAREQAREQgZgRUAAQswqTuSIgAiIgAmknEIz/CgCC4SgpIiACIiACIhArAgoAYlVdMlYEREAERCDtBILyXwFAUCQlRwREQAREQARiREABQIwqS6aKgAiIgAiknUBw/isACI6lJImACIiACIhAbAgoAIhNVclQERABERCBtBMI0n8FAEHSlCwREAEREAERiAkBBQAxqSiZKQIiIAIikHYCwfqvACBYnpImAiIgAiIgArEgoAAgFtUkI0VABERABNJOIGj/FQAETVTyREAEREAERCAGBBQAxKCSZKIIiIAIiEDaCQTvvwKA4JlKogiIgAiIgAhEnoACgMhXkQwUAREQARFIO4Ew/FcAEAZVyRQBERABERCBiBNQABDxCpJ5IiACIiACaScQjv8KAMLhKqkiIAIiIAIiEGkCCgAiXT0yTgREQAREIO0EwvJfAUBYZCVXBERABERABCJMQAFAhCtHpomACIiACKSdQHj+KwAIj60ki4AIiIAIiEBkCSgAiGzVyDAREAEREIG0EwjTfwUAYdKVbBEQAREQARGIKAEFABGtGJklAiIgAiKQdgLh+q8AIFy+ki4CIiACIiACkSSgACCS1SKjREAEREAE0k4gbP8VAIRNWPJFQAREQAREIIIEFABEsFJkkgiIgAiIQNoJhO+/AoDwGUuDCLSNgAXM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oAAgqTUrv0RABERABESgBgEFADXg6JAIiIAIpJ2A/E8uAQUAya1beSYCIiACIiACkxJQADApGh0QAREQgbQTkP9JJqAAIMm1K99EQAREQAREYBICCgAmAaPdIiACIpB2AvI/2QQUACS7fuWdCIiACIiACExIQAHAhFi0UwREQATSTkD+J52AAoCk17D8EwEREAEREIEJCCgAmACKdomACIhA2gnI/+QTUACQ/DqWhyIgAiIgAiKwFgEFAGsh0Q4REAERSDsB+Z8GAgoA0lDL8lEEREAEREAE1iCgAGANINoUAREQgbQTkP/pIKAAIB31LC9FQAREQAREYDUCCgBWw6ENERABEUg7AfmfFgIKANJS0/JTBERABERABFYhoABgFRhaFQEREIG0E5D/6SGgACA9dS1PRUAEREAERGAlAQUAK1FoRQREQATSTkD+p4mAAoA01bZ8FQEREAEREIEVBBQArAChhQiIgAiknYD8TxcBBQDpqm95KwIiIAIiIALLCCgAWIZBf0RABEQg7QTkf9oIKABIW43LXxEQAREQAREgAQUAhKAkAiIgAmknIP/TR0ABQPrqXB6LgAiIgAiIABQAqBGIgAiIQOoJCEAaCSgASGOty2cREAEREIHUE1AAkPomIAAiIAJpJyD/00lAAUA6611ei4AIiIAIpJyAAoCUNwC5LwIikHYC8j+tBBQApLXm5bcIiIAIiECqCSgASHX1y3kREIG0E5D/6SWgACC9dS/PRUAEREAEUkxAAUCKK1+ui4AIpJ2A/E8zAQUAaa59+S4CIiACIpBaAgoAUlv1clwERCDtBOR/ugn8fwAAAP//vH56yAAAAAZJREFUAwDaNfx4O/xCVwAAAABJRU5ErkJggg==" alt="Vodafone" width="38" height="26" style="width:38px;height:26px;object-fit:contain;">
          </div>
          <div class="method-name" data-t="method_vfcash_title">Vodafone Cash</div>
          <div class="method-hint" data-t="method_vfcash_sub">010 Wallet</div>
        </div>

        <!-- Orange Cash -->
        <div class="method-choice" id="method-orcash" onclick="selectPaymentMethod('orcash')">
          <span class="method-check">&#10003;</span>
          <div class="method-logo-wrap ml-or">
            <img src="data:image/webp;base64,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" alt="Orange" width="44" height="30" style="width:42px;height:28px;object-fit:contain;">
          </div>
          <div class="method-name" data-t="method_orcash_title">Orange Cash</div>
          <div class="method-hint" data-t="method_orcash_sub">012 Wallet</div>
        </div>

      </div>
    </div>

<!-- Clean contextual helper note -->
    <div id="checkout-method-spotlight" class="method-info-note">
      <span id="spotlight-icon" style="font-size: 1rem; flex-shrink: 0;">ðŸ’³</span>
      <span id="spotlight-text" style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.35;"></span>
    </div>

    <!-- Phone input for Vodafone Cash / Orange Cash -->
    <div class="form-group" id="group-wallet-phone" style="display: none; margin-bottom: 0.8rem;">
      <label class="form-label" id="lbl-wallet-phone" data-t="lbl_wallet_phone_vf">Vodafone Cash Number (010xxxxxxxx):</label>
      <input type="tel" id="checkout-wallet-phone" class="form-input" data-t-placeholder="ph_wallet_phone_vf" placeholder="010xxxxxxxx (or leave blank for payment link)" style="padding: 10px 12px; font-size: 0.9rem;">
      <small id="wallet-phone-hint" style="color: #00E5FF; display: block; margin-top: 4px; font-size: 0.8rem;" data-t="hint_wallet_phone_vf">Direct debit: dial *9*1# on your phone and enter your PIN to approve.</small>
    </div>

    <!-- 2-Column Inputs: Email & Account ID -->
    <div class="checkout-form-row">
      <div class="form-group" style="margin-bottom: 0;">
        <label class="form-label" data-t="form_email_lbl">Email Address:</label>
        <input type="email" id="checkout-email" class="form-input" data-t-placeholder="ph_email" placeholder="your-email@example.com" required style="padding: 10px 12px; font-size: 0.9rem;">
      </div>
      <div class="form-group" style="margin-bottom: 0;">
        <label class="form-label" data-t="form_account_lbl">Account ID (Optional):</label>
        <input type="text" id="checkout-account" class="form-input" data-t-placeholder="ph_account" placeholder="e.g. dev_xxxx or blank" style="padding: 10px 12px; font-size: 0.9rem;">
      </div>
    </div>

    <!-- Summary Box -->
    <div class="modal-summary" style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 10px 14px; margin-bottom: 0.8rem;">
      <div>
        <span style="font-size: 0.85rem; color: var(--text-muted);" data-t="summary_total">Total Due:</span>
        <b id="modal-total-price" style="font-size: 1.3rem; color: #C6FF00; margin-inline-start: 8px;">$0.00</b>
      </div>
      <div id="checkout-egp-rate-row" style="display: none; font-size: 0.8rem; color: #00E5FF; background: rgba(0,229,255,0.08); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(0,229,255,0.2);">
        <span id="checkout-egp-rate-text">Live Rate: $1 â‰ˆ 54.82 EGP</span>
      </div>
    </div>

    <!-- Action Button -->
    <button class="btn" style="width: 100%; padding: 12px; font-size: 0.98rem; font-weight: 800; border-radius: 12px;" id="checkout-submit-btn" onclick="processCheckout()" data-t="btn_proceed_payment">
      Proceed to Secure Payment
    </button>
    <p style="font-size: 0.76rem; color: var(--text-muted); text-align: center; margin-top: 8px; margin-bottom: 0;" data-t="modal_security_notice">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="6" y="11" width="12" height="10" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke="#C6FF00" stroke-width="1.5"/><circle cx="12" cy="16" r="1.5" fill="#C6FF00"/></svg> 256-bit SSL encrypted checkout. No sensitive card data touches our servers.
    </p>
  </div>
</div>

<!-- Server Config Unlock Modal -->
<div class="modal-backdrop" id="unlock-config-modal">
  <div class="unlock-modal-card">
    <button class="modal-close" onclick="closeConfigUnlockModal()">&times;</button>
    
    <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 16px;">
      <span id="modal-cfg-flag" style="font-size: 2.4rem; line-height: 1;">ðŸŒ</span>
      <div>
        <h3 id="modal-cfg-name" style="font-size: 1.2rem; font-weight: 800; color: #fff; margin: 0 0 4px;" data-t="cfg_profile_title">Server Profile</h3>
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span id="modal-cfg-proto" class="config-proto-badge">OPENVPN</span>
          <span id="modal-cfg-ping" style="font-size: 0.78rem; color: #2ed573; font-weight: 700; font-family: var(--font-mono);">âš¡ 20 ms</span>
          <span id="modal-cfg-speed" style="font-size: 0.78rem; color: var(--text-muted); font-family: var(--font-mono);">980 Mbps</span>
        </div>
      </div>
    </div>

    <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 18px;" data-t="modal_cfg_desc">
      Choose how you want to unlock this high-speed encrypted configuration file:
    </p>

    <!-- Option 1: Watch Sponsor Ad (Highest Revenue for Publisher) -->
    <div style="background: rgba(198, 255, 0, 0.05); border: 1px solid rgba(198, 255, 0, 0.3); border-radius: 14px; padding: 16px; margin-bottom: 14px; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        <span style="font-weight: 800; font-size: 0.92rem; color: #C6FF00; display: flex; align-items: center; gap: 6px;">
          <svg class="cyber-svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> <span data-t="cfg_unlock_ad_title">Free Unlock via Sponsor Ad</span>
        </span>
        <span style="font-size: 0.7rem; background: #C6FF00; color: #000; font-weight: 800; padding: 2px 8px; border-radius: 999px;" data-t="cfg_unlock_ad_bonus">
          +10 BONUS POINTS
        </span>
      </div>
      <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;" data-t="cfg_unlock_ad_desc">
        Watch a short sponsor ad to immediately unlock and download this server config and receive +10 bonus points.
      </p>
      <button id="btn-unlock-ad" onclick="confirmConfigUnlock('ad')" class="btn" style="width: 100%; justify-content: center; padding: 12px; font-weight: 800; font-size: 0.88rem; cursor: pointer;" data-t="btn_unlock_ad">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        Watch Sponsor Ad &amp; Download Free
      </button>
    </div>

    <!-- Option 2: Unlock with Points -->
    <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 16px; margin-bottom: 14px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        <span style="font-weight: 700; font-size: 0.9rem; color: #fff;">
          <svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> <span data-t="cfg_unlock_pts_title">Instant Points Unlock</span>
        </span>
        <span id="modal-cfg-user-pts" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); font-weight: 700;">
          Your Balance: 0 pts
        </span>
      </div>
      <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;" data-t="cfg_unlock_pts_desc">
        Deduct 5 points from your ZVPN account balance to download without waiting.
      </p>
      <button id="btn-unlock-pts" onclick="confirmConfigUnlock('points')" class="btn outline" style="width: 100%; justify-content: center; padding: 12px; font-weight: 700; font-size: 0.88rem; cursor: pointer;" data-t="btn_unlock_pts">
        Deduct 5 Points &amp; Download Now
      </button>
    </div>

    <!-- Status Feedback Notification -->
    <div id="modal-cfg-status" style="display: none; padding: 10px; border-radius: 8px; font-size: 0.85rem; text-align: center; margin-top: 10px;"></div>
  </div>
</div>

<!-- Google Login Modal -->
<div class="modal-backdrop" id="login-modal">
  <div class="modal-card" style="max-width: 440px; text-align: center;">
    <button class="modal-close" onclick="closeLoginModal()">&times;</button>
    <div class="badge" style="margin-bottom: 12px;" data-t="login_google_badge">GOOGLE IDENTITY</div>
    <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 8px;" data-t="login_title">Sign in with Google</h3>
    <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 1.8rem;" data-t="login_sub">
      Sign in to sync points across Android and PC, view active licenses, claim daily login bonuses, and manage your subscriptions.
    </p>
    <div id="google-signin-btn-box" style="display: flex; justify-content: center; margin-bottom: 0.8rem; min-height: 44px;"></div>
    
    <div style="display: flex; align-items: center; margin: 1.2rem 0 1rem; gap: 10px;">
      <div style="flex: 1; height: 1px; background: var(--border);"></div>
      <span style="font-size: 0.74rem; color: var(--text-muted); text-transform: uppercase;" data-t="login_or_alt">OR ACCESS VIA ACCOUNT / KEY</span>
      <div style="flex: 1; height: 1px; background: var(--border);"></div>
    </div>

    <div style="display: flex; gap: 8px;">
      <input type="text" id="login-alt-input" class="form-input" placeholder="Account ID or ZVPN-XXXX Key" style="font-size: 0.85rem;" />
      <button class="btn outline" id="login-alt-btn" style="white-space: nowrap; padding: 8px 16px; font-size: 0.85rem;" onclick="loginWithAltId()" data-t="btn_access">Open</button>
    </div>
    <div id="login-alt-error" style="display: none; color: var(--danger); font-size: 0.8rem; margin-top: 6px; text-align: start;"></div>

    <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 1.2rem;" data-t="login_guarantee">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="6" y="11" width="12" height="10" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke="#C6FF00" stroke-width="1.5"/><circle cx="12" cy="16" r="1.5" fill="#C6FF00"/></svg> 100% Encrypted &amp; Zero-Knowledge. We never request or store sensitive passwords.
    </p>
  </div>
</div>

<!-- Account Dashboard Modal -->
<div class="modal-backdrop" id="account-modal">
  <div class="modal-card account-modal-card">
    <button class="modal-close" onclick="closeAccountModal()">&times;</button>
    
    <!-- User Profile Header -->
    <div class="account-header">
      <img id="acc-avatar" src="" alt="Avatar" class="acc-avatar-large">
      <div class="acc-info" style="flex: 1;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <h3 id="acc-name" style="margin: 0; font-size: 1.25rem; font-weight: 800;">User Name</h3>
          <span class="badge" style="background: rgba(66, 133, 244, 0.15); color: #4285F4; border-color: #4285F4; font-size: 0.72rem;" data-t="acc_google_linked">Google Linked</span>
        </div>
        <div id="acc-email" style="font-size: 0.88rem; color: var(--text-muted); margin-top: 3px;">user@example.com</div>
        <div style="margin-top: 6px; font-family: var(--font-mono); font-size: 0.8rem; color: #a0a0b8; display: flex; align-items: center; gap: 8px;">
          <span>ID:</span> <b id="acc-id" style="color: #fff;">user_...</b>
          <button class="btn-sm outline" onclick="copyAccountId()" style="padding: 2px 8px; font-size: 0.7rem;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><rect x="8" y="2" width="12" height="14" rx="2" fill="none" stroke="#C6FF00" stroke-width="1.5"/><path d="M4 8h2v12h10v2H6a2 2 0 01-2-2V8z" fill="#C6FF00" opacity="0.3"/></svg> Copy</button>
        </div>
      </div>
    </div>

    <!-- 3 Core Stats (Points, Streak, Tier) -->
    <div class="account-stat-grid">
      <div class="acc-stat-box">
        <div class="stat-lbl" data-t="acc_pts_lbl">Point Balance</div>
        <div class="stat-val" id="acc-pts" style="color: var(--accent);">0 PTS</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);" data-t="acc_pts_note">Never Expiring</div>
        <button class="btn-sm" id="acc-watch-ad-btn" onclick="watchAdForPointsWeb()" style="margin-top: 6px; background: linear-gradient(135deg, #00E5FF, #00B0FF); color: #000; font-weight: 800; border: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px; width: 100%; border-radius: 8px; padding: 4px 8px; font-size: 0.75rem;" data-t="btn_watch_ad_pts">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span data-t="watch_ad_pts_txt">Watch Ad (+10 Pts)</span>
        </button>
      </div>
      <div class="acc-stat-box">
        <div class="stat-lbl" data-t="acc_streak_lbl">Daily Streak</div>
        <div class="stat-val" id="acc-streak" style="color: #ff9f43;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 23c-4.4 0-8-3.6-8-8 0-3.5 2.6-6.5 4-8 .5 2 2 3 2 3s.5-3 3-6c1.5 2 2.5 3.5 3 6 1-1.5 2-3 2-3s4 4.5 4 8c0 4.4-3.6 8-8 8z" fill="#ff9f43" opacity="0.9"/></svg> Day 1</div>
        <button class="btn-sm" id="acc-claim-streak-btn" onclick="claimDailyStreakWeb()" style="margin-top: 4px;" data-t="btn_claim_streak">Claim Bonus</button>
      </div>
      <div class="acc-stat-box">
        <div class="stat-lbl" data-t="acc_tier_lbl">Active Tier</div>
        <div class="stat-val" id="acc-tier" style="color: var(--accent-cyan); font-size: 0.95rem;">FREE TIER</div>
        <div id="acc-tier-exp" style="font-size: 0.72rem; color: var(--text-muted);" data-t="acc_tier_no_exp">No Expiration</div>
      </div>
    </div>

    <!-- Referral Link Box -->
    <div style="margin-top: 1rem; background: var(--bg-elevated); padding: 12px 16px; border-radius: 12px; border: 1px solid var(--border);">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 0.85rem; font-weight: 700;" data-t="acc_ref_lbl">Your Referral Code (+50 Pts each):</span>
        <b id="acc-ref-code" style="font-family: var(--font-mono); color: var(--accent); font-size: 1rem;">ZVPN-XXXX</b>
      </div>
      <div style="display: flex; gap: 8px; margin-top: 8px;">
        <input type="text" id="acc-ref-link" readonly class="form-input" style="padding: 6px 10px; font-size: 0.8rem;" />
        <button class="btn outline" style="padding: 6px 14px; font-size: 0.8rem; white-space: nowrap;" onclick="copyReferralLink()" data-t="btn_copy">Copy</button>
      </div>
    </div>

    <!-- My License Keys List -->
    <div style="margin-top: 1.4rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <h4 style="margin: 0; font-size: 0.95rem; font-weight: 700;" data-t="acc_my_keys_title"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M21 2l-2 2m-7.6 7.6a5.5 5.5 0 11-7.8 7.8 5.5 5.5 0 017.8-7.8zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg> My License Keys (for Desktop &amp; Android)</h4>
        <button class="btn-sm outline" onclick="refreshAccountData()" style="padding: 3px 8px; font-size: 0.72rem;" data-t="acc_btn_refresh">â†» Refresh</button>
      </div>
      <div id="acc-licenses-container" style="max-height: 160px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;">
        <div style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 12px;" data-t="acc_keys_empty">No purchased license keys yet.</div>
      </div>
    </div>

    <!-- Quick Redeem License Form -->
    <div style="margin-top: 1.4rem; border-top: 1px solid var(--border); padding-top: 1rem;">
      <h5 style="margin: 0 0 8px 0; font-size: 0.88rem;" data-t="acc_redeem_title">Have a License Key? Bind to this Account:</h5>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="acc-redeem-input" class="form-input" placeholder="ZVPN-XXXX-XXXX-XXXX-XXXX" style="text-transform: uppercase;">
        <button class="btn" style="white-space: nowrap; padding: 8px 16px; font-size: 0.9rem;" id="acc-redeem-btn" onclick="redeemKeyToAccount()" data-t="btn_redeem">Redeem</button>
      </div>
      <div id="acc-redeem-msg" style="display: none; margin-top: 6px; font-size: 0.82rem;"></div>
    </div>

    <!-- Modal Actions -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.6rem; padding-top: 1rem; border-top: 1px solid var(--border);">
      <button class="btn outline" style="color: var(--danger); border-color: rgba(255, 71, 87, 0.4); padding: 8px 16px; font-size: 0.88rem;" onclick="signOutWeb()" data-t="btn_signout">Sign Out</button>
      <a href="#pricing" class="btn" onclick="closeAccountModal()" style="padding: 8px 18px; font-size: 0.88rem;" data-t="btn_upgrade_account">Upgrade Plan</a>
    </div>
  </div>
</div>

<!-- Legal Dialog -->
<dialog id="legal-dialog" style="max-width: 680px; width: 90%; background: var(--bg-card); color: var(--text); border: 1px solid var(--border); border-radius: 20px; padding: 2.5rem; margin: auto;">
  <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem;" data-t="legal_title">ZVPN Strict Privacy Policy &amp; Terms</h2>
  <div style="max-height: 60vh; overflow-y: auto; font-size: 0.95rem; color: #b0b0c2; line-height: 1.7; padding-inline-end: 10px;">
    <h4 style="color: #fff; margin: 16px 0 6px;" data-t="legal_sec1_title">1. Absolute Zero-Logs Guarantee</h4>
    <p data-t="legal_sec1_desc">ZVPN operates purely on RAM-based edge servers. We do NOT record, log, or store: source IP addresses, destination IP addresses, browsing queries, DNS traffic, metadata, or bandwidth volume.</p>
    
    <h4 style="color: #fff; margin: 16px 0 6px;" data-t="legal_sec2_title">2. Cryptographic Security Standards</h4>
    <p data-t="legal_sec2_desc">All connections are protected by authenticated ciphers including ChaCha20-Poly1305 and AES-256-GCM with perfect forward secrecy.</p>

    <h4 style="color: #fff; margin: 16px 0 6px;" data-t="legal_sec3_title">3. 30-Day Money-Back Guarantee</h4>
    <p data-t="legal_sec3_desc">If you are not 100% satisfied with our global speeds, gaming latency, or security, contact our 24/7 billing desk at itsbaask@gmail.com within 30 days for a full refund.</p>

    <h4 style="color: #fff; margin: 16px 0 6px;" data-t="legal_sec4_title">4. Acceptable Use Policy</h4>
    <p data-t="legal_sec4_desc">Users must not engage in distributed denial-of-service (DDoS) attacks, automated spam relays, or illegal intrusions.</p>
  </div>
  <button class="btn" style="margin-top: 1.5rem; width: 100%;" onclick="document.getElementById('legal-dialog').close()" data-t="btn_close">Close</button>
</dialog>

  <!-- Downloads Section -->
  <section class="downloads-section" id="downloads">
    <div class="container">
      <div class="section-head">
        <div class="badge" data-t="dl_badge">Free Download</div>
        <h2 id="dl-title" data-t="dl_title">Download Z VPN</h2>
        <p id="dl-sub"><span data-t="dl_sub_platforms">Available on all major platforms. Version</span> <span id="dl-version-badge" style="color:var(--accent);font-family:var(--font-mono)">loading...</span></p>
      </div>

      <div class="downloads-grid">

        <!-- â•â•â• Windows â•â•â• -->
        <div class="dl-card" style="--dl-accent:rgba(0,120,212,0.6); --dl-icon-bg:rgba(0,120,212,0.08); --dl-icon-border:rgba(0,120,212,0.25); --dl-icon-glow:rgba(0,120,212,0.3);">
          <div class="dl-os-icon">
            <!-- Windows logo SVG -->
            <svg width="36" height="36" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-label="Windows">
              <path d="M0 12.4L36 7v29H0z" fill="#0078D4"/>
              <path d="M40 6.5L88 0v36H40z" fill="#0078D4"/>
              <path d="M0 46.5h36v29L0 70z" fill="#0078D4"/>
              <path d="M40 46.5h48v35L40 88z" fill="#0078D4"/>
            </svg>
          </div>
          <div class="dl-platform">Windows</div>
          <div class="dl-formats" data-t="dl_win_desc">Windows 10 / 11 â€” 64-bit</div>
          <div class="dl-version" id="dl-ver-win">v1.0.4</div>
          <div class="dl-btns">
            <button type="button" id="dl-link-win" onclick="triggerDownload('windows')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              <span data-t="dl_btn_win_msi">Download .MSI Installer</span>
            </button>
            <div style="font-size: 0.72rem; color: var(--text-muted); text-align: center; margin-top: 4px; line-height: 1.3;" data-t="win_smartscreen_tip">
              ðŸ›¡ï¸ Windows SmartScreen? Click <b>More info</b> âž” <b>Run anyway</b>
            </div>
          </div>
        </div>

        <!-- â•â•â• Linux â•â•â• -->
        <div class="dl-card" style="--dl-accent:rgba(255,165,0,0.6); --dl-icon-bg:rgba(255,165,0,0.07); --dl-icon-border:rgba(255,165,0,0.22); --dl-icon-glow:rgba(255,165,0,0.25);">
          <div class="dl-os-icon">
            <!-- Tux penguin silhouette SVG -->
            <svg width="36" height="36" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-label="Linux">
              <ellipse cx="24" cy="12" rx="10" ry="11" fill="#f5a623"/>
              <ellipse cx="20" cy="10" rx="2.5" ry="3" fill="#fff"/>
              <ellipse cx="28" cy="10" rx="2.5" ry="3" fill="#fff"/>
              <circle cx="20" cy="10" r="1.4" fill="#111"/>
              <circle cx="28" cy="10" r="1.4" fill="#111"/>
              <ellipse cx="24" cy="14.5" rx="3.5" ry="2" fill="#f7c97e"/>
              <ellipse cx="24" cy="30" rx="13" ry="15" fill="#f5a623"/>
              <ellipse cx="24" cy="31" rx="8" ry="11" fill="#fff"/>
              <rect x="16" y="42" width="5" height="5" rx="2" fill="#f5a623"/>
              <rect x="27" y="42" width="5" height="5" rx="2" fill="#f5a623"/>
            </svg>
          </div>
          <div class="dl-platform">Linux</div>
          <div class="dl-formats" data-t="dl_linux_desc">Ubuntu Â· Debian Â· Fedora Â· Universal</div>
          <div class="dl-version" id="dl-ver-linux">v1.0.4</div>
          <div class="dl-btns">
            <button type="button" id="dl-link-deb" onclick="triggerDownload('deb')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              <span data-t="dl_btn_linux_deb">Download .DEB</span>
            </button>
            <button type="button" id="dl-link-appimage" onclick="triggerDownload('appimage')" class="dl-btn ghost" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              <span data-t="dl_btn_linux_tar">Portable (.tar.gz)</span>
            </button>
          </div>
        </div>

        <!-- â•â•â• macOS â•â•â• -->
        <div class="dl-card" style="--dl-accent:rgba(200,200,210,0.4); --dl-icon-bg:rgba(200,200,210,0.07); --dl-icon-border:rgba(200,200,210,0.18); --dl-icon-glow:rgba(200,200,210,0.2);">
          <div class="dl-os-icon">
            <!-- Apple logo SVG -->
            <svg width="32" height="38" viewBox="0 0 814 1000" xmlns="http://www.w3.org/2000/svg" aria-label="macOS">
              <path fill="#c8c8d2" d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-127.5c-43-82-77.5-209.4-77.5-330.6 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
            </svg>
          </div>
          <div class="dl-platform">macOS</div>
          <div class="dl-formats" data-t="dl_mac_desc">macOS 12 Monterey and later</div>
          <div class="dl-soon-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><circle cx="12" cy="12" r="10" fill="none" stroke="#C6FF00" stroke-width="1.5" opacity="0.6"/><path d="M12 6v6l4 2" stroke="#C6FF00" stroke-width="1.8" stroke-linecap="round"/></svg> <span data-t="badge_coming_soon">Coming Soon</span></div>
          <div class="dl-btns">
            <a id="dl-link-mac" href="javascript:void(0);" onclick="alert(getI18nMsg('msg_macos_soon', 'ZVPN for macOS is undergoing final packaging. Available very soon!'))" class="dl-btn ghost" style="opacity:0.65; cursor:not-allowed;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span data-t="btn_notify_ready">Notify Me When Ready</span>
            </a>
          </div>
        </div>

        <!-- â•â•â• Android â•â•â• -->
        <div class="dl-card" style="--dl-accent:rgba(61,220,132,0.6); --dl-icon-bg:rgba(61,220,132,0.08); --dl-icon-border:rgba(61,220,132,0.25); --dl-icon-glow:rgba(61,220,132,0.3);">
          <div class="dl-os-icon">
            <!-- Android robot SVG -->
            <svg width="36" height="36" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-label="Android">
              <path fill="#3DDC84" d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.85 1.23 12.95 1 12 1c-.96 0-1.86.23-2.66.63L7.85.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.31C6.97 3.26 6 5.01 6 7h12c0-1.99-.97-3.75-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/>
            </svg>
          </div>
          <div class="dl-platform">Android</div>
          <div class="dl-formats" data-t="dl_android_desc">Android 8.0+ Â· ARM64 / x86_64</div>
          <div class="dl-version" id="dl-ver-apk">v1.0.4</div>
          <div class="dl-btns">
            <button type="button" id="dl-link-apk" onclick="triggerDownload('apk')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              <span data-t="btn_dl_apk">Download APK (Sideload)</span>
            </button>
            <button type="button" onclick="openExternalLink('gplay')" class="dl-btn store-gplay" style="cursor:pointer;">
              <!-- Google Play icon -->
              <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="gp-a" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#00C3FF"/><stop offset="100%" stop-color="#2AF598"/></linearGradient>
                  <linearGradient id="gp-b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFD000"/><stop offset="100%" stop-color="#FF8C00"/></linearGradient>
                  <linearGradient id="gp-c" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FF4B6E"/><stop offset="100%" stop-color="#C2185B"/></linearGradient>
                </defs>
                <path d="M3 1.5L14.5 12 3 22.5V1.5z" fill="url(#gp-a)"/>
                <path d="M3 1.5l11.5 10.5L20 8.5 3 1.5z" fill="url(#gp-b)"/>
                <path d="M3 22.5l11.5-10.5L20 15.5 3 22.5z" fill="url(#gp-c)"/>
                <path d="M20 8.5L14.5 12 20 15.5l3-3.5-3-3.5z" fill="#FF8C00"/>
              </svg>
              Google Play Store
            </button>
          </div>
        </div>

        <!-- â•â•â• iOS / iPadOS â•â•â• -->
        <div class="dl-card" style="--dl-accent:rgba(200,200,210,0.4); --dl-icon-bg:rgba(200,200,210,0.07); --dl-icon-border:rgba(200,200,210,0.18); --dl-icon-glow:rgba(200,200,210,0.2);">
          <div class="dl-os-icon">
            <!-- iPhone frame SVG -->
            <svg width="30" height="38" viewBox="0 0 60 90" xmlns="http://www.w3.org/2000/svg" aria-label="iOS">
              <rect x="2" y="2" width="56" height="86" rx="12" ry="12" fill="none" stroke="#c8c8d2" stroke-width="4"/>
              <rect x="20" y="6" width="20" height="4" rx="2" fill="#c8c8d2"/>
              <rect x="10" y="77" width="40" height="6" rx="3" fill="#c8c8d2" opacity="0.4"/>
              <text x="30" y="52" text-anchor="middle" font-family="-apple-system,Arial" font-size="20" font-weight="700" fill="#c8c8d2">iOS</text>
            </svg>
          </div>
          <div class="dl-platform">iOS / iPadOS</div>
          <div class="dl-formats" data-t="dl_ios_desc">iPhone Â· iPad Â· iOS 15+</div>
          <div class="dl-soon-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M15 2H9v0a3 3 0 013 3v13a3 3 0 01-6 0V7M9 2h0a3 3 0 00-3 3v13a5 5 0 0010 0V5a3 3 0 00-3-3z" fill="none" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round"/></svg> <span data-t="badge_app_store_review">App Store Review</span></div>
          <div class="dl-btns">
            <a id="dl-link-ios" href="javascript:void(0);" onclick="alert(getI18nMsg('msg_ios_soon', 'ZVPN for iOS is undergoing Apple App Store review. Available very soon!'))" class="dl-btn store-astore" style="opacity:0.65; cursor:not-allowed;">
              <!-- Apple logo mini -->
              <svg width="15" height="15" viewBox="0 0 814 1000" xmlns="http://www.w3.org/2000/svg" fill="#fff">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-127.5c-43-82-77.5-209.4-77.5-330.6 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
              </svg>
              App Store â€” Coming Soon
            </a>
          </div>
        </div>

        <!-- â•â•â• Chrome Extension â•â•â• -->
        <div class="dl-card" style="--dl-accent:rgba(66,133,244,0.6); --dl-icon-bg:rgba(66,133,244,0.08); --dl-icon-border:rgba(66,133,244,0.25); --dl-icon-glow:rgba(66,133,244,0.3);">
          <div class="dl-os-icon">
            <!-- Official Authentic Google Chrome Logo SVG -->
            <svg width="42" height="42" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-label="Chrome Extension">
              <defs>
                <linearGradient id="ch-icon-red" x1="3.2173" y1="15" x2="44.7812" y2="15" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stop-color="#D93025"/>
                  <stop offset="1" stop-color="#EA4335"/>
                </linearGradient>
                <linearGradient id="ch-icon-yellow" x1="20.7219" y1="47.6791" x2="41.5039" y2="11.6837" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stop-color="#FCC934"/>
                  <stop offset="1" stop-color="#FBBC04"/>
                </linearGradient>
                <linearGradient id="ch-icon-green" x1="26.5981" y1="46.5015" x2="5.8161" y2="10.506" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stop-color="#1E8E3E"/>
                  <stop offset="1" stop-color="#34A853"/>
                </linearGradient>
              </defs>
              <!-- 3 Outer Segments -->
              <path d="M24 12h20.781A23.994 23.994 0 0 0 3.217 12.003L13.608 30l.009-.002A11.985 11.985 0 0 1 24 12z" fill="url(#ch-icon-red)"/>
              <path d="M34.391 30.003L24.001 48A23.994 23.994 0 0 0 44.78 12.003H23.999l-.003.009A11.985 11.985 0 0 1 34.391 30.003z" fill="url(#ch-icon-yellow)"/>
              <path d="M13.609 30.003L3.218 12.006A23.994 23.994 0 0 0 24.003 48l10.39-17.997-.007-.007a11.985 11.985 0 0 1-20.377.007z" fill="url(#ch-icon-green)"/>
              <!-- Pure White Ring -->
              <circle cx="24" cy="24" r="12" fill="#FFFFFF"/>
              <!-- Vibrant Center Core -->
              <circle cx="24" cy="24" r="9.5" fill="#1A73E8"/>
            </svg>
          </div>
          <div class="dl-platform">Chrome Extension</div>
          <div class="dl-formats" data-t="dl_chrome_desc">Chrome Â· Edge Â· Brave â€” MV3</div>
          <div class="dl-version" id="dl-ver-ext">v1.0.4</div>
          <div class="dl-btns">
            <button type="button" id="dl-link-ext" onclick="triggerDownload('chrome')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              <span data-t="dl_btn_chrome_zip">Download Extension (.zip)</span>
            </button>
            <button type="button" onclick="openExternalLink('cstore')" class="dl-btn store-chrome" style="cursor:pointer;">
              <!-- Chrome Web Store puzzle icon -->
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4285F4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
              Chrome Web Store
            </button>
          </div>
        </div>

      </div><!-- .downloads-grid -->

      <p style="text-align:center;margin-top:2.5rem;color:var(--text-muted);font-size:0.84rem;line-height:1.8;">
        All desktop builds are self-contained. No root required for Linux AppImage.<br>
        Open-source core powered by <strong>Sing-Box</strong> &amp; <strong>Xray</strong>.
      </p>
    </div>
  </section>

<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-logo">
          <svg class="logo-mark" viewBox="0 0 1254 1254" aria-hidden="true">
            <path fill="#C6FF00" fill-rule="evenodd" d="${ZVPN_LOGO_PATH}"></path>
          </svg>
          <span class="logo-text">VPN</span>
        </div>
        <p style="font-size: 0.92rem; line-height: 1.6; max-width: 320px;" data-t="footer_brand_desc">
          The ultimate privacy, Tor onion, and esports VPN infrastructure. Built on zero-knowledge edge networking and censorship-proof cryptographic tunnels.
        </p>
      </div>
      <div class="footer-col">
        <h5 data-t="footer_col_proto">Protocols</h5>
        <ul class="footer-links">
          <li><a href="#protocols">VLESS Reality &amp; Vision</a></li>
          <li><a href="#protocols">Hysteria 2 &amp; TUIC</a></li>
          <li><a href="#protocols">Tor Onion Multi-Hop</a></li>
          <li><a href="#protocols">WireGuard &amp; AmneziaWG</a></li>
          <li><a href="#protocols">VMess &amp; Trojan gRPC</a></li>
          <li><a href="#protocols">Shadowsocks 2022</a></li>
          <li><a href="#protocols">Psiphon &amp; DNS Tunnel</a></li>
          <li><a href="#protocols">OpenConnect &amp; OpenVPN</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5 data-t="footer_col_feat">Features</h5>
        <ul class="footer-links">
          <li><a href="#gaming" data-t="footer_link_gaming">Pro Gaming Mode</a></li>
          <li><a href="#economy" data-t="footer_link_economy">Free Points System</a></li>
          <li><a href="#activate" data-t="footer_link_activate">License Verification</a></li>
          <li><a href="#pricing" data-t="footer_link_pricing">VIP Subscriptions</a></li>
          <li><a href="#downloads"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> <span data-t="footer_link_download">Download App</span></a></li>
          <li><a href="#donate" data-t="nav_donate"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M12 21C12 21 3 13 3 8c0-3 2.5-5 5-5 1.7 0 3.4 1 4 2.6C12.6 4 14.3 3 16 3c2.5 0 5 2 5 5 0 5-9 13-9 13z" fill="#ff6b9d"/></svg> Support &amp; Donate</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5 data-t="footer_col_legal">Legal &amp; Trust</h5>
        <ul class="footer-links">
          <li><a href="javascript:void(0)" onclick="document.getElementById('legal-dialog').showModal()" data-t="footer_link_zerologs">Zero-Logs Policy</a></li>
          <li><a href="javascript:void(0)" onclick="document.getElementById('legal-dialog').showModal()" data-t="footer_link_terms">Terms of Service</a></li>
          <li><a href="javascript:void(0)" onclick="document.getElementById('legal-dialog').showModal()">Refund Policy</a></li>
          <li><a href="mailto:itsbaask@gmail.com" style="color:var(--accent); font-weight:700;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> itsbaask@gmail.com</a></li>
        </ul>
      </div>
    </div>
    <!-- All Accepted Payment Methods & Security Standards â€” Professional SVG Logos -->
    <div style="border-top: 1px solid var(--border); padding-top: 2.5rem; margin-top: 2rem; text-align: center;">
      <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); margin-bottom: 1.5rem; letter-spacing: 1.5px; text-transform: uppercase;" data-t="footer_accepted_pay">
        Accepted Secure Payment Methods &amp; Cryptocurrencies
      </div>

      <!-- Payment Badges Row -->
      <div style="display:flex; justify-content:center; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:1.5rem;">

        <!-- VISA -->
        <div class="pay-badge" title="Visa" style="background:#1A1F71; border-color:rgba(26,31,113,0.6);">
          <svg viewBox="0 0 48 16" height="18" aria-label="Visa" xmlns="http://www.w3.org/2000/svg">
            <text x="0" y="13" font-family="Arial,sans-serif" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="-0.5">VISA</text>
          </svg>
        </div>

        <!-- MASTERCARD -->
        <div class="pay-badge" title="Mastercard" style="background:#252525; border-color:rgba(255,255,255,0.15);">
          <svg viewBox="0 0 48 30" height="22" xmlns="http://www.w3.org/2000/svg" aria-label="Mastercard">
            <circle cx="17" cy="15" r="13" fill="#EB001B"/>
            <circle cx="31" cy="15" r="13" fill="#F79E1B"/>
            <path d="M24 5.3a13 13 0 0 1 0 19.4A13 13 0 0 1 24 5.3z" fill="#FF5F00"/>
          </svg>
        </div>

        <!-- AMEX -->
        <div class="pay-badge" title="American Express" style="background:#007BC1; border-color:rgba(0,123,193,0.5);">
          <svg viewBox="0 0 60 20" height="18" xmlns="http://www.w3.org/2000/svg" aria-label="American Express">
            <text x="1" y="15" font-family="Arial,sans-serif" font-size="12" font-weight="900" fill="#ffffff" letter-spacing="0.5">AMEX</text>
          </svg>
        </div>

        <!-- PAYPAL -->
        <div class="pay-badge" title="PayPal" style="background:#003087; border-color:rgba(0,48,135,0.5);">
          <svg viewBox="0 0 80 24" height="22" xmlns="http://www.w3.org/2000/svg" aria-label="PayPal">
            <text x="2" y="17" font-family="Arial,sans-serif" font-size="14" font-weight="900" fill="#009cde">Pay</text>
            <text x="28" y="17" font-family="Arial,sans-serif" font-size="14" font-weight="900" fill="#ffffff">Pal</text>
          </svg>
        </div>

        <!-- APPLE PAY -->
        <div class="pay-badge" title="Apple Pay" style="background:#000000; border-color:rgba(255,255,255,0.18);">
          <svg viewBox="0 0 70 24" height="22" xmlns="http://www.w3.org/2000/svg" aria-label="Apple Pay">
            <text x="2" y="17" font-family="-apple-system,Arial,sans-serif" font-size="13" font-weight="600" fill="#ffffff"> Pay</text>
          </svg>
        </div>

        <!-- GOOGLE PAY -->
        <div class="pay-badge" title="Google Pay" style="background:#ffffff; border-color:rgba(0,0,0,0.12);">
          <svg viewBox="0 0 72 24" height="22" xmlns="http://www.w3.org/2000/svg" aria-label="Google Pay">
            <text x="1" y="17" font-family="Arial,sans-serif" font-size="13" font-weight="500">
              <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC04">o</tspan><tspan fill="#34A853">g</tspan><tspan fill="#4285F4">le</tspan>
              <tspan fill="#5F6368" font-weight="700"> Pay</tspan>
            </text>
          </svg>
        </div>

        <!-- GOOGLE PLAY -->
        <div class="pay-badge" title="Google Play In-App" style="background:#0d1117; border-color:rgba(52,168,83,0.4);">
          <svg viewBox="0 0 24 24" height="20" xmlns="http://www.w3.org/2000/svg" aria-label="Google Play">
            <defs>
              <linearGradient id="gp1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#00C3FF"/><stop offset="100%" style="stop-color:#2AF598"/></linearGradient>
              <linearGradient id="gp2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#FFD000"/><stop offset="100%" style="stop-color:#FF8C00"/></linearGradient>
              <linearGradient id="gp3" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#FF4B6E"/><stop offset="100%" style="stop-color:#C2185B"/></linearGradient>
            </defs>
            <path d="M3 1.5L14.5 12 3 22.5V1.5z" fill="url(#gp1)"/>
            <path d="M3 1.5l11.5 10.5L20 8.5 3 1.5z" fill="url(#gp2)"/>
            <path d="M3 22.5l11.5-10.5L20 15.5 3 22.5z" fill="url(#gp3)"/>
            <path d="M20 8.5L14.5 12 20 15.5l3-3.5-3-3.5z" fill="#FF8C00"/>
          </svg>
          <span style="font-size:0.72rem; font-weight:700; color:#34a853; margin-left:4px;">In-App</span>
        </div>

        <!-- VODAFONE CASH -->
        <div class="pay-badge" title="Vodafone Cash (ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´)" style="background:#200202; border-color:rgba(230,0,0,0.5);">
          <img src="data:image/png;base64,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" alt="Vodafone Cash" style="height:20px; width:20px; object-fit:contain; vertical-align:middle;" />
          <span style="font-size:0.75rem; font-weight:800; color:#ff4d4d; margin-left:5px;" data-t="footer_vodafone_cash">Vodafone Cash</span>
        </div>

        <!-- ORANGE CASH -->
        <div class="pay-badge" title="Orange Cash (Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´)" style="background:#261200; border-color:rgba(255,121,0,0.5);">
          <img src="data:image/png;base64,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" alt="Orange Cash" style="height:20px; width:20px; border-radius:4px; object-fit:cover; vertical-align:middle;" />
          <span style="font-size:0.75rem; font-weight:800; color:#ff9f43; margin-left:5px;" data-t="footer_orange_cash">Orange Cash</span>
        </div>

        <!-- BITCOIN -->
        <div class="pay-badge" title="Bitcoin (BTC)" style="background:#1a1000; border-color:rgba(247,147,26,0.4);">
          <svg viewBox="0 0 24 24" height="20" xmlns="http://www.w3.org/2000/svg" aria-label="Bitcoin">
            <path fill="#F7931A" d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.546zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.415-.614.32.015.02-.96-.24-.96-.24L4.03 15.65l1.75.44-.54 2.166 1.32.33.54-2.166c.36.1.705.19 1.05.273l-.54 2.154 1.32.33.54-2.165c2.21.42 3.88.252 4.58-1.747.57-1.635-.03-2.58-1.217-3.195.854-.193 1.5-.76 1.68-1.93h-.007zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.09z"/>
          </svg>
          <span style="font-size:0.72rem; font-weight:700; color:#F7931A; margin-left:3px;">BTC</span>
        </div>

        <!-- ETHEREUM -->
        <div class="pay-badge" title="Ethereum (ETH)" style="background:#0d0f1a; border-color:rgba(98,126,234,0.4);">
          <svg viewBox="0 0 24 24" height="20" xmlns="http://www.w3.org/2000/svg" aria-label="Ethereum">
            <path fill="#627EEA" d="M12 1.75l-6.25 10.5L12 15.5l6.25-3.25L12 1.75z"/>
            <path fill="#C0CBF6" d="M5.75 13.5L12 22.25l6.25-8.75L12 17.25 5.75 13.5z"/>
          </svg>
          <span style="font-size:0.72rem; font-weight:700; color:#627EEA; margin-left:3px;">ETH</span>
        </div>

        <!-- USDT -->
        <div class="pay-badge" title="Tether (USDT)" style="background:#0a1a14; border-color:rgba(38,161,123,0.4);">
          <svg viewBox="0 0 24 24" height="20" xmlns="http://www.w3.org/2000/svg" aria-label="Tether USDT">
            <circle cx="12" cy="12" r="11" fill="#26A17B"/>
            <path fill="#ffffff" d="M13.4 10.1V8.5h3.4V6.5H7.2v2h3.4v1.6C7.2 10.3 5 11 5 12s2.2 1.7 5.6 1.9V18h2.8v-4.1c3.4-.2 5.6-.9 5.6-1.9s-2.2-1.7-5.6-1.9zm0 3.1v.1c-.4.1-.9.1-1.4.1s-1 0-1.4-.1v-.1c-2.8-.1-4.9-.6-4.9-1.2s2.1-1.1 4.9-1.2v1.6h2.8V11c2.8.1 4.9.6 4.9 1.2s-2.1 1.1-4.9 1.2v-.2z"/>
          </svg>
          <span style="font-size:0.72rem; font-weight:700; color:#26A17B; margin-left:3px;">USDT</span>
        </div>

        <!-- SOLANA -->
        <div class="pay-badge" title="Solana (SOL)" style="background:#0d0920; border-color:rgba(153,69,255,0.4);">
          <svg viewBox="0 0 24 24" height="20" xmlns="http://www.w3.org/2000/svg" aria-label="Solana">
            <defs>
              <linearGradient id="sol1" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#9945FF"/><stop offset="100%" style="stop-color:#14F195"/></linearGradient>
            </defs>
            <path fill="url(#sol1)" d="M4 16.5h13.5l2.5-3H6.5L4 16.5zM4 10.5h13.5l2.5-3H6.5L4 10.5zM6.5 7.5h13.5L17.5 4.5H4L6.5 7.5z"/>
          </svg>
          <span style="font-size:0.72rem; font-weight:700; color:#9945FF; margin-left:3px;">SOL</span>
        </div>

      </div>

      <!-- Trust & Security Seals -->
      <div style="display:flex; justify-content:center; align-items:center; gap:18px; flex-wrap:wrap; font-size:0.76rem; color:var(--text-muted); margin-bottom:1.5rem;">
        <span style="display:flex; align-items:center; gap:5px;">
          <svg viewBox="0 0 20 20" height="14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2L4 5v5c0 4 2.7 7.4 6 8.9C13.3 17.4 16 14 16 10V5L10 2z" fill="#C6FF00" fill-opacity="0.8"/></svg>
          <strong style="color:#C6FF00;">256-Bit SSL</strong> Encrypted
        </span>
        <span style="color:var(--border);">|</span>
        <span style="display:flex; align-items:center; gap:5px;">
          <svg viewBox="0 0 20 20" height="14" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="8" fill="none" stroke="#C6FF00" stroke-width="1.5" stroke-opacity="0.7"/><path d="M6 10l3 3 5-5" stroke="#C6FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <strong style="color:#C6FF00;">PCI-DSS</strong> Level 1
        </span>
        <span style="color:var(--border);">|</span>
        <span style="display:flex; align-items:center; gap:5px;">
          <svg viewBox="0 0 20 20" height="14" xmlns="http://www.w3.org/2000/svg"><path d="M10 2v16M2 10h16" stroke="#C6FF00" stroke-width="2" stroke-opacity="0.7" stroke-linecap="round"/></svg>
          <strong style="color:#C6FF00;">Instant</strong> Key Delivery
        </span>
        <span style="color:var(--border);">|</span>
        <span style="display:flex; align-items:center; gap:5px;">
          <svg viewBox="0 0 20 20" height="14" xmlns="http://www.w3.org/2000/svg"><path d="M5 10c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5z" fill="none" stroke="#C6FF00" stroke-opacity="0.7" stroke-width="1.5"/><circle cx="10" cy="10" r="2" fill="#C6FF00" fill-opacity="0.7"/></svg>
          <strong style="color:#C6FF00;">Zero-Logs</strong> Verified
        </span>
      </div>
    </div>

    <div class="footer-bottom">
      <div>Â© 2026 ZVPN Network. All rights reserved. &bull; 24/7 Support: <a href="mailto:itsbaask@gmail.com" style="color:var(--accent); font-weight:700;">itsbaask@gmail.com</a></div>
      <div data-t="footer_cloudflare_edge">Edge Protected by Cloudflare Â· Encrypted by WebCrypto</div>
    </div>
  </div>
</footer>

<script>
// Always enforce official canonical domain (z-vpn.site) - never reveal workers.dev to users
if (window.location.hostname && window.location.hostname.includes('workers.dev')) {
  window.location.replace('https://z-vpn.site' + window.location.pathname + window.location.search + window.location.hash);
}
var currentUser = null;

// â”€â”€ ZVPN Autonomous Shield: Anti-Copy, Anti-DevTools & Stealth Download Engine â”€â”€
(function initZvpnShield() {
  'use strict';

  // 1. Disable Right-Click Context Menu
  document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
  }, { capture: true });

  // 2. Disable Key Combinations (F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I/J/C)
  document.addEventListener('keydown', function(e) {
    // F12
    if (e.keyCode === 123 || e.key === 'F12') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    // Ctrl+Shift+I / J / C (DevTools inspector)
    if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67 || e.key === 'I' || e.key === 'J' || e.key === 'C')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    // Ctrl+U (View Source)
    if (e.ctrlKey && (e.keyCode === 85 || e.key === 'u' || e.key === 'U')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    // Ctrl+S (Save Page)
    if (e.ctrlKey && (e.keyCode === 83 || e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, { capture: true });

  // 3. Disable Dragging of Assets / Images
  document.addEventListener('dragstart', function(e) {
    e.preventDefault();
    return false;
  });

  // 4. Disable Selection Copying (except code/inputs)
  document.addEventListener('copy', function(e) {
    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.id === 'cli-cmd-display')) {
      return; // allow copy in terminal / license input
    }
    e.preventDefault();
  });

  // 5. Console Scrambler
  setInterval(function() {
    try {
      console.clear();
      console.log("%c[ZVPN ACTIVE SECURITY DEFENSE]", "color:#C6FF00;font-size:22px;font-weight:900;text-shadow:0 0 10px rgba(198,255,0,0.5);");
      console.log("%cUnauthorized source extraction, decompilation, or scraping is strictly blocked by Cloudflare Edge Protection.", "color:#ff5555;font-size:12px;font-weight:700;");
    } catch (_) {}
  }, 3000);
})();

// Stealth Download Engine (Zero Hover URL Exposure)
function triggerDownload(target) {
  var dlMap = {
    windows:  '/dl/windows',
    android:  '/dl/android',
    apk:      '/dl/android',
    chrome:   '/dl/chrome',
    mac:      '/dl/mac',
    linux:    '/dl/linux',
    deb:      '/dl/linux',
    appimage: 'https://gitlab.com/api/v4/projects/88705469/packages/generic/zvpn/1.0.4/ZVPN-1.0.4-linux-x86_64.tar.gz'
  };
  var targetUrl = dlMap[target] || ('/dl/' + target);
  var hiddenAnchor = document.createElement('a');
  hiddenAnchor.style.display = 'none';
  hiddenAnchor.href = targetUrl;
  hiddenAnchor.setAttribute('download', '');
  document.body.appendChild(hiddenAnchor);
  hiddenAnchor.click();
  setTimeout(function() {
    try { document.body.removeChild(hiddenAnchor); } catch (_) {}
  }, 100);
}

function openExternalLink(target) {
  var extMap = {
    gplay: 'https://play.google.com/store/apps/details?id=com.zvpn',
    cstore: 'https://chrome.google.com/webstore',
    nowpayments: 'https://nowpayments.io/donation?api_key=d234f3fd-94b7-4fb5-b39f-47690aa35202'
  };
  var url = extMap[target];
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

// Fetch latest release info and populate download links
(function syncReleases() {
  fetch('/api/v1/releases/latest')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      var ver = data.version || '1.0.4';
      var f   = data.files || {};

      var badge = document.getElementById('dl-version-badge');
      if (badge) badge.textContent = 'v' + ver;

      var bindDl = function(id, url) {
        var el = document.getElementById(id);
        if (!el || !url || url === '#') return;
        el.onclick = function() {
          var a = document.createElement('a');
          a.style.display = 'none';
          a.href = url;
          a.setAttribute('download', '');
          document.body.appendChild(a);
          a.click();
          setTimeout(function() { try { document.body.removeChild(a); } catch(_) {} }, 100);
        };
      };
      bindDl('dl-link-win',      f.windows);
      bindDl('dl-link-deb',      f.linux_deb);
      bindDl('dl-link-appimage', f.linux_appimage);
      bindDl('dl-link-mac',      f.macos);
      bindDl('dl-link-apk',      f.android);

      var setVer = function(id) {
        var el = document.getElementById(id);
        if (el) el.textContent = 'v' + ver;
      };
      ['dl-ver-win','dl-ver-linux','dl-ver-mac','dl-ver-apk'].forEach(setVer);
    })
    .catch(function() {
      var badge = document.getElementById('dl-version-badge');
      if (badge) badge.textContent = 'v1.0.4';
    });
})();

// Multilingual Translations Dictionary
const I18N = {
  "en": {
    "nav_protocols": "Protocols",
    "nav_gaming": "Gaming",
    "nav_configs": "Server Hub",
    "nav_economy": "Free Points",
    "nav_pricing": "Pricing",
    "nav_downloads": "Downloads",
    "nav_activate": "Activate Key",
    "nav_donate": "Support",
    "hub_badge": "âš¡ DIRECT CONFIG PROFILES (.OVPN / WIREGUARD)",
    "hub_title": "Download High-Speed Server Configs",
    "hub_sub": "Download standalone profiles for OpenVPN, WireGuard, and VLESS clients. Unlock any server instantly using 5 reward points or watch a quick sponsor ad.",
    "hub_open_all": "Explore All ${serversFormatted} Servers in Dedicated Server Hub â†’",
    "modal_cfg_desc": "Choose how you want to unlock this high-speed encrypted configuration file:",
    "btn_get_zvpn": "Get ZVPN",
    "hero_badge": "${serversFormatted}+ Edge Nodes Active",
    "hero_title": "Total Digital Immunity. <br><span class='highlight'>Zero Logs. Guaranteed.</span>",
    "hero_sub": "Enterprise-grade stealth tunneling powered by Tor Onion, VLESS Reality, and Hysteria 2. Ultra-low ping esports routing with our revolutionary zero-fee points economy.",
    "hero_cta_buy": "Buy Instant License",
    "hero_cta_explore": "Explore Tech Stack",
    "hero_cta_activate": "Activate License Key",
    "stat_servers_lbl": "Global Edge Servers",
    "stat_countries_lbl": "Countries Covered",
    "stat_speed_lbl": "Server Port Uplink",
    "stat_latency_lbl": "Average Gaming Latency",
    "lic_issued_title": "Your ZVPN Lifetime / Subscription License Key",
    "lic_issued_sub": "Copy this key and enter it inside the ZVPN Android or Desktop App to unlock unlimited VIP access.",
    "lic_btn_copy": "Copy License Key",
    "lic_btn_verify": "Verify License Status",
    "demo_badge": "Hardware WebCrypto Engine",
    "demo_title": "Type Any Text. Watch Live Hardware AES-256 Encryption.",
    "demo_sub": "Your browser generates an ephemeral 256-bit AES key in isolated WebCrypto memory and encrypts your keystrokes in real time.",
    "demo_raw_lbl": "Plaintext (Exposed to ISP / Snoopers)",
    "demo_enc_lbl": "Sealed Ciphertext (AES-256-GCM + Random IV)",
    "proto_badge": "Unstoppable Infrastructure",
    "proto_title": "Censorship-Proof Next-Gen Protocols",
    "proto_sub": "Standard VPN protocols get blocked by modern Deep Packet Inspection (DPI). ZVPN utilizes advanced cloaking, multi-hop cascades, and kernel-speed cryptography.",
    "proto_vless_title": "VLESS XTLS Reality &amp; Vision",
    "proto_vless_desc": "Camouflages VPN traffic as legitimate TLS 1.3 handshakes to major global targets without CDN latency. Immune to state-level Deep Packet Inspection.",
    "proto_hy2_title": "Hysteria 2 &amp; TUIC (Brutal QUIC)",
    "proto_hy2_desc": "UDP-based custom congestion control. Eliminates ISP throttling and sustains 4K streams on up to 30% packet loss.",
    "proto_tor_title": "Tor Onion Multi-Hop Circuit",
    "proto_tor_desc": "Routes encrypted traffic through three decentralized volunteer nodes. Unlocks .onion hidden services with ultimate identity shielding.",
    "proto_wg_title": "WireGuard &amp; AmneziaWG",
    "proto_wg_desc": "State-of-the-art ChaCha20-Poly1305 cryptography running at kernel speeds. Modified header padding prevents pattern recognition.",
    "proto_vmess_title": "VMess &amp; Trojan (gRPC / WebSocket)",
    "proto_vmess_desc": "Multiplexed encrypted tunnels disguised behind WebSocket and gRPC CDN pipes with automated multi-fallback routing.",
    "proto_ss_title": "Shadowsocks &amp; Shadowsocks-2022",
    "proto_ss_desc": "Ultra-fast AEAD cryptographic proxy optimized for extreme throughput and negligible CPU overhead, fully compliant with the modern SS-2022 specification.",
    "proto_psiphon_title": "Psiphon &amp; DNS Tunnel (DNSTT)",
    "proto_psiphon_desc": "Emergency anti-censorship protocols routing data over port 53 DNS queries when firewalls cut off all standard VPN ports.",
    "proto_openconnect_title": "OpenConnect &amp; Cisco AnyConnect",
    "proto_openconnect_desc": "Enterprise SSL VPN protocol with full hardware token authentication, custom client certs, and institutional firewall traversal.",
    "proto_openvpn_title": "OpenVPN (.ovpn) &amp; IKEv2 / IPsec",
    "proto_openvpn_desc": "Battle-tested OpenVPN over TCP/UDP and hardware-accelerated IKEv2/IPsec for instantaneous handover on mobile and cellular networks.",
    "proto_chain_title": "Proxy Chains &amp; Multi-Hop Routing",
    "proto_chain_desc": "Cascade connection hops across multiple protocols and countries consecutively (e.g. WireGuard to Tor to VLESS exit).",
    "game_badge": "Esports Low-Latency Routing",
    "game_title": "Pro Gaming Mode: Zero Bufferbloat & Locked Pings",
    "game_sub": "Engineered specifically for competitive gamers. Bypasses routing hops, enforces Dynamic MTU (1380 on Mobile / 1420 on Wi-Fi), and prioritizes game UDP packets.",
    "game_f1": "<b>UDP Direct Fast-Path:</b> Bypasses userspace overhead for instantaneous hit registration in FPS games.",
    "game_f2": "<b>Dynamic MTU Auto-Tuning:</b> Prevents packet fragmentation on mobile 5G/LTE and Wi-Fi networks.",
    "game_f3": "<b>Anti-Bufferbloat Jitter Minimizer:</b> Smooths out packet variance to eliminate game micro-stutters.",
    "game_f4": "<b>Full Support For 18+ Titles:</b> Valorant, PUBG, CS2, Warzone, Fortnite, FreeFire, Roblox, LoL, Apex, FIFA, and more.",
    "eco_badge": "100% Free Forever Option",
    "eco_title": "No Money? No Problem. Earn Free Points!",
    "eco_sub": "We believe privacy is a fundamental human right. Use ZVPN completely free by earning non-expiring server points in the app.",
    "eco_ad_title": "Shorten Sponsor Links",
    "eco_ad_desc": "Visit and shorten sponsor links. Return to the site after completion to receive +15 instant points added to your balance.",
    "eco_streak_title": "Daily Login Streaks",
    "eco_streak_desc": "Open the app daily to compound your streak. Earn increasing rewards up to 50 points every single day.",
    "eco_ref_title": "Viral Invite Referrals",
    "eco_ref_desc": "Share your personal referral code with friends. Both of you receive 50 bonus points immediately upon activation.",
    "price_badge": "Flexible Billing",
    "price_title": "Choose Your VIP Protection Plan",
    "price_sub": "All plans unlock 100% of our ${serversFormatted}+ servers, 18+ next-gen protocols, gaming mode, and unlimited devices with a 30-day money-back guarantee.",
    "plan_w_title": "Weekly Pro",
    "plan_w_desc": "Short-term high speed trial. Ideal for travel or events.",
    "plan_w_sub": "Billed every 7 days",
    "plan_m_title": "Monthly VIP",
    "plan_m_desc": "Full flexibility without long-term commitment.",
    "plan_m_sub": "Was $9.99 â€” Save 20%",
    "plan_y_title": "Yearly Ultimate",
    "plan_y_desc": "Our flagship tier for serious privacy & pro esports.",
    "plan_y_sub": "Equivalent to just $3.33/month",
    "plan_best_tag": "Most Popular Â· Save 58%",
    "plan_yp_title": "Yearly Plus (Family)",
    "plan_yp_desc": "Designed for entire families and power users.",
    "plan_yp_sub": "Includes 5 Dedicated License Keys",
    "feat_all_servers": "All ${serversFormatted}+ Global Servers",
    "feat_unlimited": "Unlimited High-Speed Data",
    "feat_gaming": "Esports Low-Latency Gaming Mode",
    "feat_vless": "18+ Protocols: VLESS, Hy2, WireGuard",
    "feat_devices": "Unlimited Simultaneous Devices",
    "feat_tor": "Tor Multi-Hop & 18+ Protocol Cloaking",
    "feat_support": "24/7 Priority Support",
    "feat_gaming_vip": "VIP Low-Latency Gaming Clusters",
    "feat_tor_full": "Full 18+ Suite: VLESS, Hy2, TUIC, Tor, WG",
    "feat_adblock": "Proxy Chains & In-App Browser AdBlock",
    "feat_guarantee": "30-Day Money-Back Guarantee",
    "feat_family": "5 Independent Sub-Licenses",
    "feat_amnezia": "AmneziaWG + Full 18+ Protocols for All 5 Users",
    "feat_audit": "Zero-Logs Cryptographic Guarantee",
    "btn_choose": "Choose Plan",
    "btn_get_yearly": "Get Yearly Ultimate",
    "packs_title": "Need On-Demand Server Points Instead?",
    "packs_sub": "Buy non-expiring point balances without recurring subscriptions. Use them anytime to unlock top-tier servers.",
    "btn_buy_pts": "Buy Points",
    "act_badge": "License Portal",
    "act_title": "Verify or Activate Your License Key",
    "act_sub": "Already purchased on the web or received a key from a reseller? Check your plan expiration and points status here.",
    "btn_verify_key": "Verify Key",
    "dl_badge": "Multi-Platform",
    "dl_title": "Download ZVPN Client",
    "dl_sub": "Production stable for Android with one-tap connection. Desktop clients are in public beta.",
    "btn_dl_android": "Download Android APK",
    "modal_sub": "Select your preferred payment gateway to receive your license key instantly.",
    "form_email_lbl": "Email Address (to receive license receipt):",
    "form_account_lbl": "ZVPN Account ID or Device ID (Optional):",
    "summary_total": "Total Due:",
    "modal_security_notice": "256-bit SSL encrypted checkout. No sensitive card data touches our servers.",
    "method_stripe_title": "Credit Card",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Fast & Secure",
    "method_crypto_title": "Crypto / USDT",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Direct Mobile Wallets (EGP)",
    "lbl_wallet_phone": "Mobile Wallet Number (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx or 012xxxxxxxx (or leave blank for unified link)",
    "hint_wallet_phone": "Direct live debit: Vodafone Cash dial *9*1# to approve, or tap notification in Orange Cash app.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "PLAN CHECKOUT",
    "btn_proceed_payment": "Proceed to Secure Payment",
    "footer_col_proto": "Protocols",
    "footer_col_feat": "Features",
    "footer_col_legal": "Legal & Trust",
    "footer_accepted_pay": "Accepted Secure Payment Methods & Cryptocurrencies",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "010 Mobile Wallet (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "012 Mobile Wallet (EGP)",
    "lbl_wallet_phone_vf": "Vodafone Cash Number (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (or leave blank for unified link)",
    "hint_wallet_phone_vf": "Direct live debit: dial *9*1# on your phone and enter your PIN to approve.",
    "lbl_wallet_phone_or": "Orange Cash Number (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (or leave blank for unified link)",
    "hint_wallet_phone_or": "Direct live debit: open Orange Cash app and approve the pending debit request.",
    "nav_signin": "Sign In",
    "login_title": "Sign in with Google",
    "login_sub": "Sign in to sync points across Android and PC, view active licenses, claim daily login bonuses, and manage your subscriptions.",
    "login_guarantee": "100% Encrypted & Zero-Knowledge. We never request or store sensitive passwords.",
    "acc_id_lbl": "Account ID:",
    "acc_pts_lbl": "Point Balance",
    "acc_pts_note": "Never Expiring",
    "btn_watch_ad_pts": "Watch Ad (+10 Pts)",
    "watch_ad_pts_txt": "Watch Ad (+10 Pts)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ Windows SmartScreen? Click <b>More info</b> âž” <b>Run anyway</b>",
    "acc_streak_lbl": "Daily Streak",
    "acc_tier_lbl": "Active Tier",
    "acc_ref_lbl": "Your Referral Code (+50 Pts each):",
    "acc_my_keys_title": "My License Keys (for Desktop & Android)",
    "acc_redeem_title": "Have a License Key? Bind to this Account:",
    "btn_claim_streak": "Claim Bonus",
    "btn_signout": "Sign Out",
    "btn_upgrade_account": "Upgrade Plan",
    "btn_copy": "Copy",
    "btn_redeem": "Redeem",
    "login_or_alt": "OR ACCESS VIA ACCOUNT / KEY",
    "btn_access": "Open",
    "donate_badge": "COMMUNITY FUND",
    "donate_title": "Support &amp; Fund ZVPN Infrastructure",
    "donate_sub": "Help fund our high-speed server bandwidth, VLESS Reality cloaking nodes, and zero-logs open privacy network. You can support our project directly via any of these cryptocurrency addresses:",
    "btn_copy_addr": "Copy Address",
    "btn_show_qr": "QR Code",
    "donate_footer_note": "All crypto donations directly fund server uplinks and censorship-proof tunneling infrastructure. Thank you for your support!",
    "legal_title": "ZVPN Strict Privacy Policy & Terms",
    "dl_sub_platforms": "Available on all major platforms. Version",
    "dl_win_desc": "Windows 10 / 11 â€” 64-bit",
    "dl_btn_win_msi": "Download .MSI Installer",
    "dl_linux_desc": "Ubuntu Â· Debian Â· Fedora Â· Universal",
    "dl_btn_linux_deb": "Download .DEB",
    "dl_btn_linux_tar": "Portable (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey and later",
    "badge_coming_soon": "Coming Soon",
    "btn_notify_ready": "Notify Me When Ready",
    "dl_android_desc": "Android 8.0+ Â· ARM64 / x86_64",
    "btn_dl_apk": "Download APK (Sideload)",
    "dl_ios_desc": "iPhone Â· iPad Â· iOS 15+",
    "badge_app_store_review": "App Store Review",
    "dl_chrome_desc": "Chrome Â· Edge Â· Brave â€” MV3",
    "dl_btn_chrome_zip": "Download Extension (.zip)",
    "dl_btn_chrome_ext": "Chrome Web Extension",
    "dl_btn_mac_dmg": "macOS (DMG Package)",
    "dl_btn_linux_pkg": "Linux (DEB Package)",
    "cli_quick_install_title": "Terminal Quick Install (CMD / PowerShell / Bash)",
    "cli_no_browser": "No browser download required",
    "cli_desc": "Downloads, verifies checksums, and launches ZVPN automatically via Cloudflare Edge Network.",
    "pack_starter_title": "Starter Pack",
    "pack_pro_title": "Pro Booster",
    "pack_ultra_title": "Ultra Vault",
    "cfg_profile_title": "Server Profile",
    "cfg_unlock_ad_title": "Free Unlock via Sponsor Ad",
    "cfg_unlock_ad_bonus": "+10 BONUS POINTS",
    "cfg_unlock_ad_desc": "Watch a short sponsor ad to immediately unlock and download this server config and receive +10 bonus points.",
    "btn_unlock_ad": "Watch Sponsor Ad & Download Free",
    "cfg_unlock_pts_title": "Instant Points Unlock",
    "cfg_unlock_pts_balance": "Your Balance: 0 pts",
    "cfg_unlock_pts_desc": "Deduct 5 points from your ZVPN account balance to download without waiting.",
    "btn_unlock_pts": "Deduct 5 Points & Download Now",
    "legal_sec1_title": "1. Absolute Zero-Logs Guarantee",
    "legal_sec1_desc": "ZVPN operates purely on RAM-based edge servers. We do NOT record, log, or store: source IP addresses, destination IP addresses, browsing queries, DNS traffic, metadata, or bandwidth volume.",
    "legal_sec2_title": "2. Cryptographic Security Standards",
    "legal_sec2_desc": "All connections are protected by authenticated ciphers including ChaCha20-Poly1305 and AES-256-GCM with perfect forward secrecy.",
    "legal_sec3_title": "3. 30-Day Money-Back Guarantee",
    "legal_sec3_desc": "If you are not 100% satisfied with our global speeds, gaming latency, or security, contact our 24/7 billing desk at itsbaask@gmail.com within 30 days for a full refund.",
    "legal_sec4_title": "4. Acceptable Use Policy",
    "legal_sec4_desc": "Users must not engage in distributed denial-of-service (DDoS) attacks, automated spam relays, or illegal intrusions.",
    "btn_close": "Close",
    "game_cluster_title": "Live Game Cluster Latency",
    "game_ping_badge": "Live TCP Ping",
    "cluster_frankfurt": "Frankfurt EU Central",
    "cluster_dubai": "Dubai MENA Gaming Hub",
    "cluster_singapore": "Singapore SEA Cluster",
    "cluster_useast": "US East (Virginia)",
    "login_google_badge": "GOOGLE IDENTITY",
    "acc_google_linked": "Google Linked",
    "acc_keys_empty": "No purchased license keys yet.",
    "acc_tier_free": "FREE TIER",
    "acc_tier_no_exp": "No Expiration",
    "acc_btn_refresh": "â†» Refresh",
    "footer_brand_desc": "The ultimate privacy, Tor onion, and esports VPN infrastructure. Built on zero-knowledge edge networking and censorship-proof cryptographic tunnels.",
    "footer_cloudflare_edge": "Edge Protected by Cloudflare Â· Encrypted by WebCrypto",
    "footer_link_zerologs": "Zero-Logs Policy",
    "footer_link_terms": "Terms of Service",
    "footer_link_refund": "Refund Policy",
    "msg_key_copied": "Key copied to clipboard!",
    "msg_acc_refreshed": "Account data refreshed!",
    "msg_ad_pts_success": "ðŸŽ‰ Congratulations! +10 Points added to your balance!",
    "msg_streak_success": "ðŸŽ‰ Congratulations! Daily streak bonus claimed!",
    "msg_streak_already": "Streak already claimed today. Check back tomorrow!",
    "msg_enter_license": "Please enter a license key.",
    "msg_acc_id_copied": "Account ID copied to clipboard!",
    "msg_ref_copied": "Referral link copied to clipboard!",
    "msg_signed_out": "Signed out successfully.",
    "msg_invalid_email": "Please enter a valid email address.",
    "msg_vf_invalid": "Vodafone Cash number must start with 010 and be 11 digits.",
    "msg_or_invalid": "Orange Cash number must start with 012 and be 11 digits.",
    "msg_wallet_pending": "Payment submitted! Transaction will be confirmed automatically within minutes.",
    "msg_checkout_err": "Checkout error: ",
    "msg_gateway_err": "Payment gateway request failed: ",
    "msg_addr_copied": "Wallet address copied to clipboard!",
    "msg_macos_soon": "ZVPN for macOS is undergoing final packaging. Available very soon!",
    "msg_ios_soon": "ZVPN for iOS is undergoing Apple App Store review. Available very soon!",
    "doc_title": "Z VPN â€“ Next-Gen Privacy, Tor, Gaming & Enterprise Encryption",
    "pay_verified_badge": "âœ“ Payment Verified Successfully",
    "spot_stripe_desc": "Global Credit/Debit Cards (Visa, Mastercard, Apple Pay, Google Pay) secured with Stripe 256-bit SSL",
    "spot_paypal_desc": "Instant 1-click checkout with official PayPal Buyer Protection guarantee",
    "spot_crypto_desc": "Direct crypto checkout with USDT (TRC20/TON), Bitcoin & ETH via NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) â€¢ Instant direct debit in EGP at live bank rate (Authorize via *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) â€¢ Instant direct debit in EGP at live bank rate (Authorize in Orange app)",
    "spot_egp_rate_prefix": "ðŸ¦ Live Central Bank Rate:",
    "ph_email": "you@example.com",
    "ph_account": "e.g. dev_xxxx or leave blank",
    "footer_link_gaming": "Pro Gaming Mode",
    "footer_link_economy": "Free Points System",
    "footer_link_activate": "License Verification",
    "footer_link_pricing": "VIP Subscriptions",
    "footer_link_download": "Download App",
    "footer_link_privacy": "Privacy Policy",
    "footer_link_canary": "Warrant Canary",
    "dl_ios_coming_soon": "App Store â€” Coming Soon"
  },
  "ar": {
    "nav_protocols": "Ø§Ù„Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª",
    "nav_gaming": "Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨",
    "nav_configs": "Ù…Ø±ÙƒØ² Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª",
    "nav_economy": "Ù†Ù‚Ø§Ø· Ù…Ø¬Ø§Ù†ÙŠØ©",
    "nav_pricing": "Ø§Ù„Ø£Ø³Ø¹Ø§Ø±",
    "nav_downloads": "Ø§Ù„ØªØ­Ù…ÙŠÙ„",
    "nav_activate": "ØªÙØ¹ÙŠÙ„ Ø§Ù„ØªØ±Ø®ÙŠØµ",
    "nav_donate": "Ø¯Ø¹Ù… ÙˆØªØ¨Ø±Ø¹",
    "hub_badge": "âš¡ Ù…Ù„ÙØ§Øª Ø§Ù„ØªÙƒÙˆÙŠÙ† Ø§Ù„Ù…Ø¨Ø§Ø´Ø±Ø© (.OVPN / WIREGUARD)",
    "hub_title": "ØªØ­Ù…ÙŠÙ„ Ù…Ù„ÙØ§Øª ØªÙƒÙˆÙŠÙ† Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª ÙØ§Ø¦Ù‚Ø© Ø§Ù„Ø³Ø±Ø¹Ø©",
    "hub_sub": "Ù‚Ù… Ø¨ØªØ­Ù…ÙŠÙ„ Ù…Ù„ÙØ§Øª Ù…Ø³ØªÙ‚Ù„Ø© Ù„Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… ÙÙŠ ØªØ·Ø¨ÙŠÙ‚Ø§Øª OpenVPN ÙˆWireGuard ÙˆVLESS Ø§Ù„Ø±Ø³Ù…ÙŠØ©. Ø§ÙØªØ­ Ø£ÙŠ Ø³ÙŠØ±ÙØ± ÙÙˆØ±ÙŠØ§Ù‹ Ø¨Ù†Ù‚Ø§Ø· Ø§Ù„Ù…ÙƒØ§ÙØ£Ø© Ø£Ùˆ Ø´Ø§Ù‡Ø¯ Ø¥Ø¹Ù„Ø§Ù†Ø§Ù‹ Ù‚ØµÙŠØ±Ø§Ù‹.",
    "hub_open_all": "Ø§Ø³ØªÙƒØ´Ù Ø£ÙƒØ«Ø± Ù…Ù† ${serversFormatted} Ø³ÙŠØ±ÙØ± ÙÙŠ Ù…Ø±ÙƒØ² Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª Ø§Ù„Ù…Ø®ØµØµ â†",
    "modal_cfg_desc": "Ø§Ø®ØªØ± Ø·Ø±ÙŠÙ‚Ø© ÙØªØ­ ÙˆØªØ­Ù…ÙŠÙ„ Ù…Ù„Ù Ø§Ù„ØªÙƒÙˆÙŠÙ† Ø§Ù„Ù…Ø´ÙØ± ÙØ§Ø¦Ù‚ Ø§Ù„Ø³Ø±Ø¹Ø©:",
    "btn_get_zvpn": "Ø§Ø¨Ø¯Ø£ Ø§Ù„Ø¢Ù†",
    "hero_badge": "Ø£ÙƒØ«Ø± Ù…Ù† ${serversFormatted} Ø®Ø§Ø¯Ù… Ù†Ø´Ø·",
    "hero_title": "Ø­ØµØ§Ù†Ø© Ø±Ù‚Ù…ÙŠØ© Ù…Ø·Ù„Ù‚Ø©. <br><span class='highlight'>Ø¨Ø¯ÙˆÙ† Ø³Ø¬Ù„Ø§Øª Ø¥Ø·Ù„Ø§Ù‚Ø§Ù‹.</span>",
    "hero_sub": "Ø£Ù†ÙØ§Ù‚ ØªØ´ÙÙŠØ± ÙØ§Ø¦Ù‚Ø© Ø§Ù„ØªØ®ÙÙŠ Ù…Ø¯Ø¹ÙˆÙ…Ø© Ø¨Ø´Ø¨ÙƒØ© Tor OnionØŒ ÙˆVLESS RealityØŒ ÙˆHysteria 2. ØªÙˆØ¬ÙŠÙ‡ ÙØ§Ø¦Ù‚ Ø§Ù„Ø³Ø±Ø¹Ø© Ù„Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ© Ù…Ø¹ Ù†Ø¸Ø§Ù… Ù†Ù‚Ø§Ø· Ù…Ø¬Ø§Ù†ÙŠ Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ Ø¨Ø¯ÙˆÙ† Ø¯ÙØ¹ Ø³Ù†Øª ÙˆØ§Ø­Ø¯.",
    "hero_cta_buy": "Ø´Ø±Ø§Ø¡ ØªØ±Ø®ÙŠØµ ÙÙˆØ±ÙŠ",
    "hero_cta_explore": "Ø§Ø³ØªÙƒØ´Ù Ø§Ù„ØªÙ‚Ù†ÙŠØ§Øª",
    "hero_cta_activate": "ØªÙØ¹ÙŠÙ„ Ù…ÙØªØ§Ø­ Ø§Ù„ØªØ±Ø®ÙŠØµ",
    "stat_servers_lbl": "Ø®ÙˆØ§Ø¯Ù… Ø¹Ø§Ù„Ù…ÙŠØ© ÙØ§Ø¦Ù‚Ø© Ø§Ù„Ø³Ø±Ø¹Ø©",
    "stat_countries_lbl": "Ø¯ÙˆÙ„Ø© Ø­ÙˆÙ„ Ø§Ù„Ø¹Ø§Ù„Ù…",
    "stat_speed_lbl": "Ø³Ø±Ø¹Ø© Ù…Ù†Ø§ÙØ° Ø§Ù„Ø®ÙˆØ§Ø¯Ù…",
    "stat_latency_lbl": "Ù…ØªÙˆØ³Ø· Ø¨Ù†Ø¬ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ (Ping)",
    "lic_issued_title": "Ù…ÙØªØ§Ø­ ØªØ±Ø®ÙŠØµ ZVPN Ø§Ù„Ø®Ø§Øµ Ø¨Ùƒ",
    "lic_issued_sub": "Ø§Ù†Ø³Ø® Ù‡Ø°Ø§ Ø§Ù„Ù…ÙØªØ§Ø­ ÙˆØ£Ø¯Ø®Ù„Ù‡ ÙÙŠ ØªØ·Ø¨ÙŠÙ‚ ZVPN Ø¹Ù„Ù‰ Ø£Ù†Ø¯Ø±ÙˆÙŠØ¯ Ø£Ùˆ Ø§Ù„ÙƒÙ…Ø¨ÙŠÙˆØªØ± Ù„ÙØªØ­ ÙˆØµÙˆÙ„ VIP ØºÙŠØ± Ø§Ù„Ù…Ø­Ø¯ÙˆØ¯ ÙÙˆØ±Ø§Ù‹.",
    "lic_btn_copy": "Ù†Ø³Ø® Ù…ÙØªØ§Ø­ Ø§Ù„ØªØ±Ø®ÙŠØµ",
    "lic_btn_verify": "Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø­Ø§Ù„Ø© Ø§Ù„ØªØ±Ø®ÙŠØµ",
    "demo_badge": "Ù…Ø­Ø±Ùƒ WebCrypto Ø§Ù„Ù…Ø§Ø¯ÙŠ Ø§Ù„Ø­Ù‚ÙŠÙ‚ÙŠ",
    "demo_title": "Ø§ÙƒØªØ¨ Ø£ÙŠ Ù†Øµ ÙˆØ´Ø§Ù‡Ø¯ Ø§Ù„ØªØ´ÙÙŠØ± Ø§Ù„Ø¹ØªØ§Ø¯ÙŠ Ø§Ù„Ø­ÙŠ Ø¨ØªÙ‚Ù†ÙŠØ© AES-256.",
    "demo_sub": "ÙŠÙ‚ÙˆÙ… Ù…ØªØµÙØ­Ùƒ Ø¨ØªÙˆÙ„ÙŠØ¯ Ù…ÙØªØ§Ø­ AES Ø¨Ø­Ø¬Ù… 256 Ø¨Øª ÙÙŠ Ø°Ø§ÙƒØ±Ø© Ù…Ø´ÙØ±Ø© Ù…Ø¹Ø²ÙˆÙ„Ø©ØŒ ÙˆÙŠØ´ÙØ± ÙƒØªØ§Ø¨ØªÙƒ Ù„Ø­Ø¸Ø© Ø¨Ù„Ø­Ø¸Ø©.",
    "demo_raw_lbl": "Ø§Ù„Ù†Øµ Ø§Ù„Ø¹Ø§Ø¯ÙŠ (Ù…ÙƒØ´ÙˆÙ Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„Ø§ØªØµØ§Ù„Ø§Øª ÙˆØ§Ù„Ù…ØªÙ„ØµØµÙŠÙ†)",
    "demo_enc_lbl": "Ø§Ù„Ù†Øµ Ø§Ù„Ù…Ø´ÙØ± Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ (AES-256-GCM + IV Ø¹Ø´ÙˆØ§Ø¦ÙŠ)",
    "proto_badge": "Ø¨Ù†ÙŠØ© ØªØ­ØªÙŠØ© Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø­Ø¬Ø¨Ù‡Ø§",
    "proto_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª Ø§Ù„Ø¬ÙŠÙ„ Ø§Ù„Ù‚Ø§Ø¯Ù… Ø§Ù„Ù…Ù‚Ø§ÙˆÙ…Ø© Ù„Ù„Ø±Ù‚Ø§Ø¨Ø©",
    "proto_sub": "Ø§Ù„Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª Ø§Ù„ØªÙ‚Ù„ÙŠØ¯ÙŠØ© ÙŠØªÙ… Ø­Ø¬Ø¨Ù‡Ø§ Ø¨Ø³Ù‡ÙˆÙ„Ø© Ø¨ÙˆØ§Ø³Ø·Ø© Ø£Ù†Ø¸Ù…Ø© Ø§Ù„ØªÙØªÙŠØ´ Ø§Ù„Ø¹Ù…ÙŠÙ‚ (DPI). ÙŠØ³ØªØ®Ø¯Ù… ZVPN ØªÙ‚Ù†ÙŠØ§Øª ØªÙ…ÙˆÙŠÙ‡ Ù…ØªØ·ÙˆØ±Ø©ØŒ ÙˆØ³Ù„Ø§Ø³Ù„ Ù‚ÙØ² Ù…Ø²Ø¯ÙˆØ¬ØŒ ÙˆØªØ´ÙÙŠØ± ÙØ§Ø¦Ù‚ Ø¨Ø³Ø±Ø¹Ø© Ø§Ù„Ù†ÙˆØ§Ø©.",
    "proto_vless_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ VLESS XTLS Reality Ùˆ Vision",
    "proto_vless_desc": "ÙŠÙ…ÙˆÙ‡ Ø§ØªØµØ§Ù„ VPN Ù„ÙŠØ¸Ù‡Ø± ÙƒØ£Ù†Ù‡ ØªØµÙØ­ Ø¹Ø§Ø¯ÙŠ Ø¹Ø¨Ø± TLS 1.3 Ù„ÙƒØ¨Ø±Ù‰ Ø§Ù„Ù…ÙˆØ§Ù‚Ø¹ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©ØŒ Ù…Ù…Ø§ ÙŠØ¬Ø¹Ù„Ù‡ Ù…Ø­ØµÙ†Ø§Ù‹ Ø¶Ø¯ Ø£Ù‚ÙˆÙ‰ Ø¬Ø¯Ø±Ø§Ù† Ø§Ù„Ø­Ù…Ø§ÙŠØ© ÙˆØ§Ù„ØªÙØªÙŠØ´ Ø§Ù„Ø¹Ù…ÙŠÙ‚ (DPI).",
    "proto_hy2_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ Hysteria 2 Ùˆ TUIC (QUIC)",
    "proto_hy2_desc": "ØªÙˆØ¬ÙŠÙ‡ ÙØ§Ø¦Ù‚ Ø§Ù„Ø­Ø¯Ø§Ø«Ø© Ø¹Ø¨Ø± UDP Ùˆ QUIC Ù…Ø¹ ØªØ­ÙƒÙ… Ù‡Ø¬ÙˆÙ…ÙŠ ÙÙŠ Ø§Ù„Ø§Ø²Ø¯Ø­Ø§Ù…. ÙŠØªØºÙ„Ø¨ Ø¹Ù„Ù‰ Ø®Ù†Ù‚ Ù…Ø²ÙˆØ¯ÙŠ Ø§Ù„Ø¥Ù†ØªØ±Ù†Øª ÙˆÙŠØ¨Ø« Ø¨Ø¯Ù‚Ø© 4K Ø­ØªÙ‰ Ù…Ø¹ ÙÙ‚Ø¯Ø§Ù† 30% Ù…Ù† Ø§Ù„Ø­Ø²Ù….",
    "proto_tor_title": "ØªÙˆØ¬ÙŠÙ‡ Tor Onion Ø«Ù„Ø§Ø«ÙŠ Ø§Ù„Ø·Ø¨Ù‚Ø§Øª",
    "proto_tor_desc": "ÙŠÙ…Ø±Ø± Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø¹Ø¨Ø± Ø«Ù„Ø§Ø« Ø¹Ù‚Ø¯ Ù„Ø§ Ù…Ø±ÙƒØ²ÙŠØ© Ø¹Ø§Ù„Ù…ÙŠØ© ØªØ¹Ø²Ù„ Ù‡ÙˆÙŠØ© Ø§Ù„Ø¯Ø®ÙˆÙ„ ÙˆØ§Ù„Ø®Ø±ÙˆØ¬. ÙŠØªÙŠØ­ ØªØµÙØ­ Ø®Ø¯Ù…Ø§Øª .onion Ø§Ù„Ù…Ø¸Ù„Ù…Ø© Ù…Ø¹ Ø­Ø¬Ø¨ Ø¬ØºØ±Ø§ÙÙŠ Ù„Ø§ ÙŠÙ…ÙƒÙ† ØªØ¹Ù‚Ø¨Ù‡.",
    "proto_wg_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ WireGuard Ùˆ AmneziaWG",
    "proto_wg_desc": "ØªØ´ÙÙŠØ± ÙØ§Ø¦Ù‚ Ø§Ù„Ø³Ø±Ø¹Ø© Ø¹Ø¨Ø± ChaCha20-Poly1305 Ø¨Ø³Ø±Ø¹Ø© Ø§Ù„Ù†ÙˆØ§Ø©ØŒ Ù…Ø¯Ù…Ø¬ Ù…Ø¹ Ø­Ø²Ù… AmneziaWG Ø§Ù„Ø¹Ø´ÙˆØ§Ø¦ÙŠØ© Ù„Ø¥Ù„ØºØ§Ø¡ Ø¨ØµÙ…Ø§Øª Ø§Ù„Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ ÙˆØªÙØ§Ø¯ÙŠ Ø§Ù„Ø­Ø¬Ø¨.",
    "proto_vmess_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ VMess Ùˆ Trojan (gRPC)",
    "proto_vmess_desc": "Ø£Ù†ÙØ§Ù‚ Ù…Ø´ÙØ±Ø© Ù…ØªØ¹Ø¯Ø¯Ø© Ø§Ù„Ù…Ø³Ø§Ø±Ø§Øª Ø¹Ø¨Ø± Ù…Ø³Ø§Ø±Ø§Øª WebSocket Ùˆ gRPC Ùˆ HTTP/2 Ù„ØªÙ…ÙˆÙŠÙ‡ Ø§Ù„Ø­Ø±ÙƒØ© ÙƒØ­Ø±ÙƒØ© Ø¨ÙŠØ§Ù†Ø§Øª Ø³Ø­Ø§Ø¨ÙŠØ© Ø¹Ø§Ø¯ÙŠØ© Ù…Ø¹ ØªÙˆØ¬ÙŠÙ‡ Ø§Ø­ØªÙŠØ§Ø·ÙŠ Ø°ÙƒÙŠ.",
    "proto_ss_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ Shadowsocks Ùˆ SS-2022",
    "proto_ss_desc": "Ø¨Ø±ÙˆÙƒØ³ÙŠ Ù…Ø´ÙØ± Ø®ÙÙŠÙ ÙˆØ³Ø±ÙŠØ¹ Ù„Ù„ØºØ§ÙŠØ© Ø¨ÙØ¶Ù„ Ø®ÙˆØ§Ø±Ø²Ù…ÙŠØ§Øª AEAD Ø§Ù„Ø­Ø¯ÙŠØ«Ø© ÙˆÙ…Ø¹ÙŠØ§Ø± Shadowsocks-2022 Ø§Ù„Ù…Ø·ÙˆØ± Ù„Ø§Ø³ØªÙ‡Ù„Ø§Ùƒ Ù…ÙˆØ§Ø±Ø¯ Ù…Ù†Ø®ÙØ¶ ÙˆØ³Ø±Ø¹Ø© Ù‚ÙŠØ§Ø³ÙŠØ©.",
    "proto_psiphon_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ Psiphon ÙˆÙ†ÙÙ‚ DNS (SlowDNS)",
    "proto_psiphon_desc": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª Ø·ÙˆØ§Ø±Ø¦ ØªØªØ¬Ø§ÙˆØ² Ø£Ø¹ØªÙ‰ Ø¬Ø¯Ø±Ø§Ù† Ø§Ù„Ø¹Ø²Ù„ Ø¹Ø¨Ø± ØªØ­ÙˆÙŠÙ„ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø¥Ù„Ù‰ Ø§Ø³ØªØ¹Ù„Ø§Ù…Ø§Øª DNS (SlowDNS/DNSTT) Ø¹Ù„Ù‰ Ø§Ù„Ù…Ù†ÙØ° 53 Ø¹Ù†Ø¯ Ø­Ø¬Ø¨ ÙƒØ§ÙØ© Ø§Ù„Ù…Ù†Ø§ÙØ°.",
    "proto_openconnect_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ OpenConnect Ùˆ Cisco AnyConnect",
    "proto_openconnect_desc": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ Ø§Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„Ù…Ø¹ØªÙ…Ø¯ SSL VPN Ø§Ù„Ù…ØªÙˆØ§ÙÙ‚ Ù…Ø¹ Ø¨ÙˆØ§Ø¨Ø§Øª Cisco AnyConnect ÙˆØ¯Ø¹Ù… Ø§Ù„Ù…ØµØ§Ø¯Ù‚Ø© Ø§Ù„Ù…Ø²Ø¯ÙˆØ¬Ø© Ù„ØªØ¬Ø§ÙˆØ² Ø§Ù„Ø´Ø¨ÙƒØ§Øª Ø§Ù„Ù…Ù‚ÙŠØ¯Ø© ÙˆØ§Ù„Ù…Ø¤Ø³Ø³ÙŠØ©.",
    "proto_openvpn_title": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ OpenVPN Ùˆ IKEv2 / IPsec",
    "proto_openvpn_desc": "Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„ OpenVPN Ø§Ù„Ø¹Ø±ÙŠÙ‚ Ø¹Ø¨Ø± Ù…Ù†Ø§ÙØ° TCP/UDP Ù…Ø¯Ø¹ÙˆÙ…Ø§Ù‹ Ø¨Ù€ IKEv2/IPsec Ø¹Ø§Ù„ÙŠ Ø§Ù„ÙƒÙØ§Ø¡Ø© ÙÙŠ Ø§Ù„ØªÙ†Ù‚Ù„ Ø§Ù„Ø³Ù„Ø³ Ø¨ÙŠÙ† Ø´Ø¨ÙƒØ§Øª Ø§Ù„Ø¬ÙˆØ§Ù„ ÙˆØ§Ù„ÙˆØ§ÙŠ ÙØ§ÙŠ.",
    "proto_chain_title": "Ø³Ù„Ø§Ø³Ù„ Ø§Ù„Ø¨Ø±ÙˆÙƒØ³ÙŠ ÙˆØ§Ù„Ù‚ÙØ² Ø§Ù„Ù…Ø²Ø¯ÙˆØ¬ (Chains)",
    "proto_chain_desc": "ØªÙ‚Ù†ÙŠØ© Ø§Ù„ØªÙˆØ¬ÙŠÙ‡ Ø§Ù„Ù…ØªØ³Ù„Ø³Ù„ Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©: ØªÙ…Ø±ÙŠØ± Ø§ØªØµØ§Ù„Ùƒ Ø¹Ø¨Ø± Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª ÙˆØ®ÙˆØ§Ø¯Ù… Ù…ØªØ¹Ø¯Ø¯Ø© ÙÙŠ Ø¯ÙˆÙ„ Ù…Ø®ØªÙ„ÙØ© ØªØ¨Ø§Ø¹Ø§Ù‹ Ù‚Ø¨Ù„ Ø§Ù„ÙˆØµÙˆÙ„ Ù„Ù„Ø¥Ù†ØªØ±Ù†Øª Ù„Ù…Ø¶Ø§Ø¹ÙØ© Ø§Ù„ØªØ®ÙÙŠ.",
    "game_badge": "ØªÙˆØ¬ÙŠÙ‡ Esports Ù…Ù†Ø®ÙØ¶ Ø§Ù„Ø¨Ù†Ø¬",
    "game_title": "ÙˆØ¶Ø¹ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠ: Ø¨Ù†Ø¬ Ø«Ø§Ø¨Øª ÙˆØ¨Ø¯ÙˆÙ† ØªÙ‚Ø·ÙŠØ¹",
    "game_sub": "Ù…ØµÙ…Ù… Ø®ØµÙŠØµØ§Ù‹ Ù„Ø¹Ø´Ø§Ù‚ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„ØªÙ†Ø§ÙØ³ÙŠØ©. ÙŠØªØ¬Ø§ÙˆØ² Ù‚ÙØ²Ø§Øª Ø§Ù„ØªÙˆØ¬ÙŠÙ‡ ØºÙŠØ± Ø§Ù„Ø¶Ø±ÙˆØ±ÙŠØ©ØŒ ÙˆÙŠØ¶Ø¨Ø· Ø§Ù„Ù€ MTU Ø¯ÙŠÙ†Ø§Ù…ÙŠÙƒÙŠØ§Ù‹ (1380 Ø¹Ù„Ù‰ Ø´Ø¨ÙƒØ§Øª Ø§Ù„Ø¬ÙˆØ§Ù„ / 1420 Ø¹Ù„Ù‰ Ø§Ù„ÙˆØ§ÙŠ ÙØ§ÙŠ).",
    "game_f1": "<b>Ù…Ø³Ø§Ø± UDP Ø§Ù„Ù…Ø¨Ø§Ø´Ø±:</b> ÙŠØªØ¬Ø§ÙˆØ² ØªØ£Ø®ÙŠØ±Ø§Øª Ø§Ù„Ù†Ø¸Ø§Ù… Ù„ØªØ³Ø¬ÙŠÙ„ ÙÙˆØ±ÙŠ Ù„Ø¶Ø±Ø¨Ø§Øª Ø§Ù„Ø±ØµØ§Øµ ÙÙŠ Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„ØªØµÙˆÙŠØ¨.",
    "game_f2": "<b>Ø§Ù„Ø¶Ø¨Ø· Ø§Ù„ØªÙ„Ù‚Ø§Ø¦ÙŠ Ù„Ù€ MTU:</b> ÙŠÙ…Ù†Ø¹ ØªØ¬Ø²Ø¦Ø© Ø§Ù„Ø­Ø²Ù… ÙÙŠ Ø´Ø¨ÙƒØ§Øª 5G/4G ÙˆØ´Ø¨ÙƒØ§Øª Ø§Ù„ÙˆØ§ÙŠ ÙØ§ÙŠ Ø§Ù„Ù…Ù†Ø²Ù„ÙŠØ©.",
    "game_f3": "<b>ØªÙ‚Ù„ÙŠÙ„ Ø§Ù„Ø§Ø±ØªØ¹Ø§Ø´ ÙˆØ§Ù„ØªØ°Ø¨Ø°Ø¨ (Jitter):</b> ÙŠØ«Ø¨Øª ØªØ¯ÙÙ‚ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ù„Ø¥Ù„ØºØ§Ø¡ Ø£ÙŠ Ù„Ø§Ø¬ Ù…ÙØ§Ø¬Ø¦ Ø£Ùˆ ØªØ¬Ù…ÙŠØ¯ ÙÙŠ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨.",
    "game_f4": "<b>Ø¯Ø¹Ù… ÙƒØ§Ù…Ù„ Ù„Ø£ÙƒØ«Ø± Ù…Ù† 18 Ù„Ø¹Ø¨Ø©:</b> Ø¨Ø¨Ø¬ÙŠØŒ ÙØ§Ù„ÙˆØ±Ø§Ù†ØªØŒ ÙÙˆØ±ØªÙ†Ø§ÙŠØªØŒ ÙƒÙˆÙ„ Ø£ÙˆÙ Ø¯ÙŠÙˆØªÙŠØŒ ÙØ±ÙŠ ÙØ§ÙŠØ±ØŒ Ø±ÙˆØ¨Ù„ÙˆÙƒØ³ØŒ Ù„ÙŠØ¬ØŒ Ø£Ø¨ÙŠÙƒØ³ØŒ ÙÙŠÙØ§ØŒ ÙˆØºÙŠØ±Ù‡Ø§.",
    "eco_badge": "Ø®ÙŠØ§Ø± Ù…Ø¬Ø§Ù†ÙŠ 100% Ù…Ø¯Ù‰ Ø§Ù„Ø­ÙŠØ§Ø©",
    "eco_title": "Ù„Ø§ ØªÙ…Ù„Ùƒ Ø§Ù„Ù…Ø§Ù„ØŸ Ø§ÙƒØ³Ø¨ Ù†Ù‚Ø§Ø·Ùƒ Ù…Ø¬Ø§Ù†Ø§Ù‹ ÙˆØ§Ø³ØªÙ…ØªØ¹ Ø¨Ø§Ù„Ø®Ø¯Ù…Ø©!",
    "eco_sub": "Ù†Ø¤Ù…Ù† Ø¨Ø£Ù† Ø§Ù„Ø®ØµÙˆØµÙŠØ© Ø­Ù‚ Ø£ØµÙŠÙ„ Ù„ÙƒÙ„ Ø¥Ù†Ø³Ø§Ù†. Ø§Ø³ØªØ®Ø¯Ù… ZVPN Ù…Ø¬Ø§Ù†Ø§Ù‹ Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ Ø¹Ø¨Ø± ØªØ¬Ù…ÙŠØ¹ Ø§Ù„Ù†Ù‚Ø§Ø· Ø§Ù„ÙŠÙˆÙ…ÙŠØ© Ø§Ù„ØªÙŠ Ù„Ø§ ØªÙ†ØªÙ‡ÙŠ ØµÙ„Ø§Ø­ÙŠØªÙ‡Ø§ Ø£Ø¨Ø¯Ø§Ù‹.",
    "eco_ad_title": "Ø§Ø®ØªØµØ§Ø± Ø±ÙˆØ§Ø¨Ø· Ø§Ù„Ø±Ø¹Ø§Ø©",
    "eco_ad_desc": "Ù‚Ù… Ø¨Ø§Ø®ØªØµØ§Ø± Ø£Ùˆ Ø²ÙŠØ§Ø±Ø© Ø±Ø§Ø¨Ø· Ø§Ù„Ø±Ø§Ø¹ÙŠ ÙˆØ§ÙƒØ³Ø¨ +15 Ù†Ù‚Ø·Ø© Ù…Ø¬Ø§Ù†ÙŠØ© ØªÙØ¶Ø§Ù Ù„Ø±ØµÙŠØ¯Ùƒ ÙÙˆØ± Ø§Ù„Ø¹ÙˆØ¯Ø© Ù„Ù„Ù…ÙˆÙ‚Ø¹.",
    "eco_streak_title": "Ù…ÙƒØ§ÙØ£Ø© Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§Ù„ÙŠÙˆÙ…ÙŠ Ø§Ù„Ù…ØªØªØ§Ù„ÙŠ",
    "eco_streak_desc": "Ø§ÙØªØ­ Ø§Ù„ØªØ·Ø¨ÙŠÙ‚ ÙŠÙˆÙ…ÙŠØ§Ù‹ Ù„Ù…Ø¶Ø§Ø¹ÙØ© Ø­ÙˆØ§ÙØ²Ùƒ. Ø§Ø±Ø¨Ø­ Ù…Ø§ ÙŠØµÙ„ Ø¥Ù„Ù‰ 50 Ù†Ù‚Ø·Ø© ÙƒÙ„ ÙŠÙˆÙ… Ù…Ø¬Ø§Ù†Ø§Ù‹.",
    "eco_ref_title": "Ø¯Ø¹ÙˆØ© Ø§Ù„Ø£ØµØ¯Ù‚Ø§Ø¡ Ø§Ù„ÙÙŠØ±ÙˆØ³ÙŠØ©",
    "eco_ref_desc": "Ø´Ø§Ø±Ùƒ ÙƒÙˆØ¯ Ø§Ù„Ø¥Ø­Ø§Ù„Ø© Ø§Ù„Ø®Ø§Øµ Ø¨Ùƒ Ù…Ø¹ Ø£ØµØ¯Ù‚Ø§Ø¦Ùƒ. Ø³ØªØ­ØµÙ„ Ø£Ù†Øª ÙˆØµØ¯ÙŠÙ‚Ùƒ Ø¹Ù„Ù‰ 50 Ù†Ù‚Ø·Ø© Ù…ÙƒØ§ÙØ£Ø© ÙÙˆØ±ÙŠØ© Ø¹Ù†Ø¯ Ø§Ù„ØªÙØ¹ÙŠÙ„.",
    "price_badge": "Ø®Ø·Ø· Ø¯ÙØ¹ Ù…Ø±Ù†Ø©",
    "price_title": "Ø§Ø®ØªØ± Ø¨Ø§Ù‚Ø© Ø­Ù…Ø§ÙŠØ© Ø§Ù„Ù€ VIP Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø© Ù„Ùƒ",
    "price_sub": "Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø¨Ø§Ù‚Ø§Øª ØªØªÙŠØ­ Ù„Ùƒ Ø§Ù„ÙˆØµÙˆÙ„ Ø§Ù„ÙƒØ§Ù…Ù„ Ù„Ù€ ${serversFormatted}+ Ø®Ø§Ø¯Ù…ØŒ ÙˆØ£ÙƒØ«Ø± Ù…Ù† 18 Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Ù‹ ÙØ§Ø¦Ù‚ Ø§Ù„ØªØ®ÙÙŠØŒ ÙˆÙˆØ¶Ø¹ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ØŒ Ø¨Ø¯ÙˆÙ† Ù‚ÙŠÙˆØ¯ ÙˆÙ…Ø¹ Ø¶Ù…Ø§Ù† Ø§Ø³ØªØ±Ø¬Ø§Ø¹ 30 ÙŠÙˆÙ…Ø§Ù‹.",
    "plan_w_title": "Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹ÙŠ Pro",
    "plan_w_desc": "ØªØ¬Ø±Ø¨Ø© Ø³Ø±ÙŠØ¹Ø© Ø¹Ø§Ù„ÙŠØ© Ø§Ù„Ø£Ø¯Ø§Ø¡ØŒ Ù…Ø«Ø§Ù„ÙŠØ© Ù„Ù„Ø³ÙØ± Ø£Ùˆ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø§Øª Ø§Ù„Ø®Ø§ØµØ©.",
    "plan_w_sub": "ØªÙØ¬Ø¯Ø¯ ÙƒÙ„ 7 Ø£ÙŠØ§Ù…",
    "plan_m_title": "Ø§Ù„Ø´Ù‡Ø±ÙŠ VIP",
    "plan_m_desc": "Ù…Ø±ÙˆÙ†Ø© ÙƒØ§Ù…Ù„Ø© ÙˆØ¨Ø¯ÙˆÙ† Ø£ÙŠ Ø§Ù„ØªØ²Ø§Ù…Ø§Øª Ø³Ù†ÙˆÙŠØ© Ø·ÙˆÙŠÙ„Ø© Ø§Ù„Ø£Ø¬Ù„.",
    "plan_m_sub": "ÙƒØ§Ù†Øª $9.99 â€” ÙˆÙØ± 20%",
    "plan_y_title": "Ø§Ù„Ø³Ù†ÙˆÙŠ Ultimate",
    "plan_y_desc": "Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ù„ÙƒÙŠØ© Ø§Ù„Ø£ÙƒØ«Ø± Ø·Ù„Ø¨Ø§Ù‹ Ù„Ù„Ø£Ù…Ø§Ù† Ø§Ù„Ù…Ø·Ù„Ù‚ ÙˆÙ„Ø§Ø¹Ø¨ÙŠ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ù…Ø­ØªØ±ÙÙŠÙ†.",
    "plan_y_sub": "Ù…Ø§ ÙŠØ¹Ø§Ø¯Ù„ 3.33$ Ø´Ù‡Ø±ÙŠØ§Ù‹ ÙÙ‚Ø·!",
    "plan_best_tag": "Ø§Ù„Ø£ÙƒØ«Ø± Ø·Ù„Ø¨Ø§Ù‹ Â· ÙˆÙØ± 58%",
    "plan_yp_title": "Ø§Ù„Ø³Ù†ÙˆÙŠ Ø§Ù„Ø¹Ø§Ø¦Ù„ÙŠ Plus",
    "plan_yp_desc": "Ù…Ø®ØµØµØ© Ù„Ù„Ø¹Ø§Ø¦Ù„Ø§Øª ÙˆÙØ±Ù‚ Ø§Ù„Ø¹Ù…Ù„ ÙˆØ§Ù„Ù…Ø³ØªØ®Ø¯Ù…ÙŠÙ† Ø§Ù„Ù…ØªÙ‚Ø¯Ù…ÙŠÙ†.",
    "plan_yp_sub": "ØªØªØ¶Ù…Ù† 5 Ù…ÙØ§ØªÙŠØ­ ØªØ±Ø®ÙŠØµ Ù…Ø³ØªÙ‚Ù„Ø©",
    "feat_all_servers": "Ø£ÙƒØ«Ø± Ù…Ù† ${serversFormatted} Ø®Ø§Ø¯Ù… Ø¹Ø§Ù„Ù…ÙŠ ÙØ§Ø¦Ù‚ Ø§Ù„Ø³Ø±Ø¹Ø©",
    "feat_unlimited": "Ø¨ÙŠØ§Ù†Ø§Øª ÙˆØªØ¯ÙÙ‚ ÙØ§Ø¦Ù‚ Ø§Ù„Ø³Ø±Ø¹Ø© Ø¨Ø¯ÙˆÙ† Ø£ÙŠ Ø­Ø¯ÙˆØ¯",
    "feat_gaming": "ÙˆØ¶Ø¹ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠ Esports ÙˆØ¨Ù†Ø¬ Ù…Ù†Ø®ÙØ¶",
    "feat_vless": "ÙƒØ§ÙØ© Ø§Ù„Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª: VLESS Reality Ùˆ Hy2 Ùˆ WireGuard Ùˆ 18+ Ù†ÙÙ‚Ø§Ù‹",
    "feat_devices": "Ø£Ø¬Ù‡Ø²Ø© Ù…ØªØ²Ø§Ù…Ù†Ø© ØºÙŠØ± Ù…Ø­Ø¯ÙˆØ¯Ø©",
    "feat_tor": "ØªÙˆØ¬ÙŠÙ‡ Tor Onion Ø§Ù„Ù…Ø²Ø¯ÙˆØ¬ ÙˆØªÙ…ÙˆÙŠÙ‡ ÙƒØ§Ù…Ù„ Ø¶Ø¯ Ø§Ù„Ù€ DPI",
    "feat_support": "Ø¯Ø¹Ù… ÙÙ†ÙŠ Ù…Ø¨Ø§Ø´Ø± Ø¹Ù„Ù‰ Ù…Ø¯Ø§Ø± Ø§Ù„Ø³Ø§Ø¹Ø©",
    "feat_gaming_vip": "Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø®ÙˆØ§Ø¯Ù… VIP ÙØ§Ø¦Ù‚Ø© Ø§Ù„Ù‚Ø±Ø¨ Ù„Ù„Ø£Ù„Ø¹Ø§Ø¨",
    "feat_tor_full": "Ø§Ù„ØªØ±Ø³Ø§Ù†Ø© Ø§Ù„ÙƒØ§Ù…Ù„Ø©: VLESS Reality + Hy2 + WireGuard + Tor",
    "feat_adblock": "Ø³Ù„Ø§Ø³Ù„ Ø§Ù„Ø¨Ø±ÙˆÙƒØ³ÙŠ Ø§Ù„Ù…Ø²Ø¯ÙˆØ¬Ø© + Ù…Ø§Ù†Ø¹ Ø¥Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…ØªØµÙØ­",
    "feat_guarantee": "Ø¶Ù…Ø§Ù† Ø§Ø³ØªØ±Ø¯Ø§Ø¯ Ø§Ù„Ø£Ù…ÙˆØ§Ù„ Ù„Ù…Ø¯Ø© 30 ÙŠÙˆÙ…Ø§Ù‹",
    "feat_family": "5 ØªØ±Ø§Ø®ÙŠØµ ÙˆØ­Ø³Ø§Ø¨Ø§Øª Ù…Ø³ØªÙ‚Ù„Ø© Ù„Ù„Ø¹Ø§Ø¦Ù„Ø©",
    "feat_amnezia": "Ø§Ù„ÙˆØµÙˆÙ„ Ù„ÙƒØ§ÙØ© Ø§Ù„Ù€ 18+ Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Ù‹ Ù„Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø­Ø³Ø§Ø¨Ø§Øª Ø§Ù„Ù€ 5",
    "feat_audit": "Ø­Ø²Ù… AmneziaWG Ù„Ù„ØªÙ…ÙˆÙŠÙ‡ Ø§Ù„ÙƒØ§Ù…Ù„ ÙˆØªØ¹Ù‡Ø¯ Ø¹Ø¯Ù… Ø§Ù„Ø³Ø¬Ù„Ø§Øª",
    "btn_choose": "Ø§Ø®ØªØ± Ø§Ù„Ø¨Ø§Ù‚Ø©",
    "btn_get_yearly": "Ø§Ø­ØµÙ„ Ø¹Ù„Ù‰ Ø§Ù„Ø³Ù†ÙˆÙŠ Ultimate",
    "packs_title": "Ù‡Ù„ ØªÙØ¶Ù„ Ø´Ø­Ù† Ø±ØµÙŠØ¯ Ù†Ù‚Ø§Ø· ÙÙ‚Ø· Ø¨Ø¯ÙˆÙ† Ø§Ø´ØªØ±Ø§ÙƒØŸ",
    "packs_sub": "Ø§Ø´ØªØ±Ù Ø¨Ø§Ù‚Ø§Øª Ù†Ù‚Ø§Ø· Ø±ØµÙŠØ¯ Ù„Ø§ ØªÙ†ØªÙ‡ÙŠ ØµÙ„Ø§Ø­ÙŠØªÙ‡Ø§ Ø£Ø¨Ø¯Ø§Ù‹ Ø¨Ø¯ÙˆÙ† Ø¯ÙØ¹Ø§Øª Ø´Ù‡Ø±ÙŠØ© Ù…ØªÙƒØ±Ø±Ø©ØŒ ÙˆØ§Ø³ØªØ®Ø¯Ù…Ù‡Ø§ ÙˆÙ‚ØªÙ…Ø§ ØªØ´Ø§Ø¡.",
    "btn_buy_pts": "Ø´Ø±Ø§Ø¡ Ø§Ù„Ù†Ù‚Ø§Ø·",
    "act_badge": "Ø¨ÙˆØ§Ø¨Ø© Ø§Ù„ØªØ±Ø§Ø®ÙŠØµ",
    "act_title": "Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† ØªØ±Ø®ÙŠØµÙƒ Ø£Ùˆ ØªÙØ¹ÙŠÙ„Ù‡",
    "act_sub": "Ù‡Ù„ Ù‚Ù…Øª Ø¨Ø§Ù„Ø´Ø±Ø§Ø¡ Ù…Ø³Ø¨Ù‚Ø§Ù‹ Ø£Ùˆ ØªÙ…Ù„Ùƒ Ù…ÙØªØ§Ø­Ø§Ù‹ØŸ Ø£Ø¯Ø®Ù„ Ù…ÙØªØ§Ø­Ùƒ Ù‡Ù†Ø§ Ù„Ù„Ø§Ø·Ù„Ø§Ø¹ Ø¹Ù„Ù‰ ØµÙ„Ø§Ø­ÙŠØªÙ‡ ÙˆØ±ØµÙŠØ¯ Ø§Ù„Ù†Ù‚Ø§Ø·.",
    "btn_verify_key": "ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ù…ÙØªØ§Ø­",
    "dl_badge": "Ù…ØªØ¹Ø¯Ø¯ Ø§Ù„Ù…Ù†ØµØ§Øª",
    "dl_title": "ØªØ­Ù…ÙŠÙ„ ØªØ·Ø¨ÙŠÙ‚ ZVPN",
    "dl_sub": "Ø§Ù„Ø¥ØµØ¯Ø§Ø± Ø§Ù„Ø±Ø³Ù…ÙŠ Ø§Ù„Ù…Ø³ØªÙ‚Ø± Ù…ØªØ§Ø­ Ø§Ù„Ø¢Ù† Ù„Ù„Ø£Ù†Ø¯Ø±ÙˆÙŠØ¯ Ø¨Ù†Ù‚Ø±Ø© ÙˆØ§Ø­Ø¯Ø©. ØªØ·Ø¨ÙŠÙ‚Ø§Øª Ø§Ù„ÙƒÙ…Ø¨ÙŠÙˆØªØ± ÙÙŠ Ù…Ø±Ø­Ù„Ø© ØªØ¬Ø±ÙŠØ¨ÙŠØ© Ø¹Ø§Ù…Ø©.",
    "btn_dl_android": "ØªØ­Ù…ÙŠÙ„ Ù…Ù„Ù Ø£Ù†Ø¯Ø±ÙˆÙŠØ¯ (APK)",
    "modal_sub": "Ø§Ø®ØªØ± ÙˆØ³ÙŠÙ„Ø© Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ù…ÙØ¶Ù„Ø© Ù„Ø¯ÙŠÙƒ Ù„Ø§Ø³ØªÙ„Ø§Ù… Ù…ÙØªØ§Ø­ Ø§Ù„ØªØ±Ø®ÙŠØµ Ø§Ù„ÙÙˆØ±ÙŠ Ø§Ù„Ø¢Ù†.",
    "form_email_lbl": "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ (Ù„Ø§Ø³ØªÙ„Ø§Ù… Ø¥ÙŠØµØ§Ù„ ÙˆØ¨ÙŠØ§Ù†Ø§Øª Ø§Ù„ØªØ±Ø®ÙŠØµ):",
    "form_account_lbl": "Ù…Ø¹Ø±Ù Ø§Ù„Ø­Ø³Ø§Ø¨ Ø£Ùˆ Ø§Ù„Ø¬Ù‡Ø§Ø² ÙÙŠ ØªØ·Ø¨ÙŠÙ‚ ZVPN (Ø§Ø®ØªÙŠØ§Ø±ÙŠ):",
    "summary_total": "Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ù…Ø³ØªØ­Ù‚:",
    "modal_security_notice": "Ø§ØªØµØ§Ù„ Ù…Ø´ÙØ± 256-bit SSL Ø¢Ù…Ù† Ø¨Ø§Ù„ÙƒØ§Ù…Ù„. Ù„Ø§ Ù†Ù‚ÙˆÙ… Ø¨ØªØ®Ø²ÙŠÙ† Ø£ÙŠ Ø¨ÙŠØ§Ù†Ø§Øª Ø¨Ù†ÙƒÙŠØ©.",
    "method_stripe_title": "Ø¨Ø·Ø§Ù‚Ø© Ø¨Ù†ÙƒÙŠØ©",
    "method_stripe_sub": "ÙÙŠØ²Ø§ØŒ Ù…Ø§Ø³ØªØ±ÙƒØ§Ø±Ø¯ØŒ Apple Pay",
    "method_paypal_title": "Ø¨Ø§ÙŠØ¨Ø§Ù„ (PayPal)",
    "method_paypal_sub": "Ø¯ÙØ¹ ÙÙˆØ±ÙŠ ÙˆØ¢Ù…Ù†",
    "method_crypto_title": "Ø¹Ù…Ù„Ø§Øª Ø±Ù‚Ù…ÙŠØ© (USDT)",
    "method_crypto_sub": "Ø´Ø¨ÙƒØ§Øª TRC20 Ùˆ TON",
    "method_wallets_title": "ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´ & Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´",
    "method_wallets_sub": "Ù…Ø­Ø§ÙØ¸ Ù…ØµØ± Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ© (Ø¬.Ù…)",
    "lbl_wallet_phone": "Ø±Ù‚Ù… Ù…Ø­ÙØ¸Ø© ÙƒØ§Ø´ (ÙÙˆØ¯Ø§ÙÙˆÙ† 010 Ø£Ùˆ Ø£ÙˆØ±Ù†Ø¬ 012):",
    "ph_wallet_phone": "010xxxxxxxx Ø£Ùˆ 012xxxxxxxx (Ø£Ùˆ Ø§ØªØ±ÙƒÙ‡ ÙØ§Ø±ØºØ§Ù‹ Ù„ÙØªØ­ Ø±Ø§Ø¨Ø· Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ù…ÙˆØ­Ø¯)",
    "hint_wallet_phone": "Ø³Ø­Ø¨ ÙÙˆØ±ÙŠ Ù…Ø¨Ø§Ø´Ø±: ØªØ£ÙƒÙŠØ¯ Ø¨Ø·Ù„Ø¨ ÙƒÙˆØ¯ *9*1# Ù„ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´ØŒ Ø£Ùˆ Ø¥Ø´Ø¹Ø§Ø± ØªØ·Ø¨ÙŠÙ‚ Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´.",
    "footer_vodafone_cash": "ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´",
    "footer_orange_cash": "Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´",
    "modal_plan_badge": "Ø¥ØªÙ…Ø§Ù… Ø§Ù„Ø§Ø´ØªØ±Ø§Ùƒ ÙˆØ§Ù„Ø¯ÙØ¹",
    "btn_proceed_payment": "Ø§Ù„Ù…ØªØ§Ø¨Ø¹Ø© Ø¥Ù„Ù‰ Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ø¢Ù…Ù†",
    "footer_col_proto": "Ø§Ù„Ø¨Ø±ÙˆØªÙˆÙƒÙˆÙ„Ø§Øª Ø§Ù„Ù…Ø¯Ø¹ÙˆÙ…Ø©",
    "footer_col_feat": "Ø§Ù„Ù…Ù…ÙŠØ²Ø§Øª Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©",
    "footer_col_legal": "Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆØ§Ù„Ù…ÙˆØ«ÙˆÙ‚ÙŠØ©",
    "footer_accepted_pay": "ÙˆØ³Ø§Ø¦Ù„ Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ø¢Ù…Ù†Ø© ÙˆØ§Ù„Ø¹Ù…Ù„Ø§Øª Ø§Ù„Ø±Ù‚Ù…ÙŠØ© Ø§Ù„Ù…Ù‚Ø¨ÙˆÙ„Ø©",
    "method_vfcash_title": "ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´",
    "method_vfcash_sub": "Ù…Ø­ÙØ¸Ø© 010 (Ø¯ÙØ¹ Ù„Ø­Ø¸ÙŠ Ø¬.Ù…)",
    "method_orcash_title": "Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´",
    "method_orcash_sub": "Ù…Ø­ÙØ¸Ø© 012 (Ø¯ÙØ¹ Ù„Ø­Ø¸ÙŠ Ø¬.Ù…)",
    "lbl_wallet_phone_vf": "Ø±Ù‚Ù… Ù…Ø­ÙØ¸Ø© ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´ (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (Ø£Ùˆ Ø§ØªØ±ÙƒÙ‡ ÙØ§Ø±ØºØ§Ù‹ Ù„ÙØªØ­ Ø±Ø§Ø¨Ø· Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ù…ÙˆØ­Ø¯)",
    "hint_wallet_phone_vf": "Ø³Ø­Ø¨ ÙÙˆØ±ÙŠ Ù…Ø¨Ø§Ø´Ø±: Ø§Ø·Ù„Ø¨ ÙƒÙˆØ¯ *9*1# Ù…Ù† Ø®Ø· ÙÙˆØ¯Ø§ÙÙˆÙ† ÙˆØ£Ø¯Ø®Ù„ Ø§Ù„Ø±Ù‚Ù… Ø§Ù„Ø³Ø±ÙŠ Ù„ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø©.",
    "lbl_wallet_phone_or": "Ø±Ù‚Ù… Ù…Ø­ÙØ¸Ø© Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´ (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (Ø£Ùˆ Ø§ØªØ±ÙƒÙ‡ ÙØ§Ø±ØºØ§Ù‹ Ù„ÙØªØ­ Ø±Ø§Ø¨Ø· Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ù…ÙˆØ­Ø¯)",
    "hint_wallet_phone_or": "Ø³Ø­Ø¨ ÙÙˆØ±ÙŠ Ù…Ø¨Ø§Ø´Ø±: Ø§ÙØªØ­ ØªØ·Ø¨ÙŠÙ‚ Orange Cash Ø¹Ù„Ù‰ Ù‡Ø§ØªÙÙƒ ÙˆÙ‚Ù… Ø¨ØªØ£ÙƒÙŠØ¯ Ø·Ù„Ø¨ Ø§Ù„Ø³Ø­Ø¨ Ø§Ù„Ù…Ø¹Ù„Ù‚.",
    "nav_signin": "ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„",
    "login_title": "ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø¬ÙˆØ¬Ù„",
    "login_sub": "Ø³Ø¬Ù„ Ø¯Ø®ÙˆÙ„Ùƒ Ù„Ù…Ø²Ø§Ù…Ù†Ø© Ù†Ù‚Ø§Ø·Ùƒ Ø¨ÙŠÙ† Ø§Ù„Ø£Ù†Ø¯Ø±ÙˆÙŠØ¯ ÙˆØ§Ù„ÙƒÙ…Ø¨ÙŠÙˆØªØ±ØŒ ÙˆØ¹Ø±Ø¶ Ù…ÙØ§ØªÙŠØ­ Ø§Ø´ØªØ±Ø§ÙƒØ§ØªÙƒØŒ ÙˆØ§Ù„Ø­ØµÙˆÙ„ Ø¹Ù„Ù‰ Ù…ÙƒØ§ÙØ¢Øª Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§Ù„ÙŠÙˆÙ…ÙŠ.",
    "login_guarantee": "ØªØ´ÙÙŠØ± ÙƒØ§Ù…Ù„ 100% Ø¨Ø¯ÙˆÙ† Ø£ÙŠ Ø³Ø¬Ù„Ø§Øª. Ù„Ø§ Ù†Ø·Ù„Ø¨ ÙˆÙ„Ø§ Ù†Ø®Ø²Ù† Ø£ÙŠ ÙƒÙ„Ù…Ø§Øª Ù…Ø±ÙˆØ± Ø­Ø³Ø§Ø³Ø©.",
    "acc_id_lbl": "Ù…Ø¹Ø±Ù Ø§Ù„Ø­Ø³Ø§Ø¨:",
    "acc_pts_lbl": "Ø±ØµÙŠØ¯ Ø§Ù„Ù†Ù‚Ø§Ø·",
    "acc_pts_note": "ØµÙ„Ø§Ø­ÙŠØ© Ø¯Ø§Ø¦Ù…Ø© Ù„Ø§ ØªÙ†ØªÙ‡ÙŠ",
    "btn_watch_ad_pts": "Ø§Ø®ØªØµØ§Ø± Ø±Ø§Ø¨Ø· (+15 Ù†Ù‚Ø·Ø©)",
    "watch_ad_pts_txt": "Ø§Ø®ØªØµØ§Ø± Ø±Ø§Ø¨Ø· (+15 Ù†Ù‚Ø·Ø©)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ Ø¸Ù‡Ø±Øª Ù†Ø§ÙØ°Ø© Ø­Ù…Ø§ÙŠØ© ÙˆÙŠÙ†Ø¯ÙˆØ²ØŸ Ø§Ø¶ØºØ· <b>More info</b> Ø«Ù… <b>Run anyway</b>",
    "acc_streak_lbl": "ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§Ù„Ù…ØªØªØ§Ù„ÙŠ",
    "acc_tier_lbl": "Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø´Ø·Ø©",
    "acc_ref_lbl": "ÙƒÙˆØ¯ Ø§Ù„Ø¥Ø­Ø§Ù„Ø© Ø§Ù„Ø®Ø§Øµ Ø¨Ùƒ (+50 Ù†Ù‚Ø·Ø© Ù„ÙƒÙ„ ØµØ¯ÙŠÙ‚):",
    "acc_my_keys_title": "Ù…ÙØ§ØªÙŠØ­ Ø§Ù„ØªÙØ¹ÙŠÙ„ Ø§Ù„Ø®Ø§ØµØ© Ø¨ÙŠ (Ù„Ù„Ø£Ù†Ø¯Ø±ÙˆÙŠØ¯ ÙˆØ§Ù„ÙƒÙ…Ø¨ÙŠÙˆØªØ±)",
    "acc_redeem_title": "Ù„Ø¯ÙŠÙƒ Ù…ÙØªØ§Ø­ ØªØ±Ø®ÙŠØµØŸ Ø§Ø±Ø¨Ø·Ù‡ Ø¨Ù‡Ø°Ø§ Ø§Ù„Ø­Ø³Ø§Ø¨:",
    "btn_claim_streak": "Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„Ù…ÙƒØ§ÙØ£Ø©",
    "btn_signout": "ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø®Ø±ÙˆØ¬",
    "btn_upgrade_account": "ØªØ±Ù‚ÙŠØ© Ø§Ù„Ø¨Ø§Ù‚Ø©",
    "btn_copy": "Ù†Ø³Ø®",
    "btn_redeem": "ØªÙØ¹ÙŠÙ„ Ø§Ù„ÙƒÙˆØ¯",
    "login_or_alt": "Ø£Ùˆ Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§Ù„Ø³Ø±ÙŠØ¹ Ø¹Ø¨Ø± Ù…Ø¹Ø±Ù Ø§Ù„Ø­Ø³Ø§Ø¨ Ø£Ùˆ ÙƒÙˆØ¯ Ø§Ù„ØªØ±Ø®ÙŠØµ",
    "btn_access": "Ø¯Ø®ÙˆÙ„",
    "donate_badge": "ØµÙ†Ø¯ÙˆÙ‚ Ø¯Ø¹Ù… Ø§Ù„Ù…Ø¬ØªÙ…Ø¹",
    "donate_title": "Ø³Ø§Ù‡Ù… ÙÙŠ Ø¯Ø¹Ù… Ø®ÙˆØ§Ø¯Ù… ÙˆØªØ·ÙˆÙŠØ± Ø´Ø¨ÙƒØ© ZVPN",
    "donate_sub": "Ø³Ø§Ø¹Ø¯Ù†Ø§ ÙÙŠ ØªÙ…ÙˆÙŠÙ„ Ø§Ù„Ø¨Ù†ÙŠØ© Ø§Ù„ØªØ­ØªÙŠØ©ØŒ ÙˆØ³Ø±Ø¹Ø§Øª Ø§Ù„Ø®ÙˆØ§Ø¯Ù… Ø§Ù„Ø¹Ø§Ù„ÙŠØ©ØŒ ÙˆØ®ÙˆØ§Ø¯Ù… VLESS Reality Ø§Ù„Ø®ÙÙŠØ©ØŒ ÙˆØ­Ù…Ø§ÙŠØ© Ø§Ù„Ø®ØµÙˆØµÙŠØ© Ù„Ù„Ø¬Ù…ÙŠØ¹ Ø¨Ø¯ÙˆÙ† Ø³Ø¬Ù„Ø§Øª. ÙŠÙ…ÙƒÙ†Ùƒ Ø¥Ø±Ø³Ø§Ù„ Ø§Ù„Ø¯Ø¹Ù… Ù…Ø¨Ø§Ø´Ø±Ø© Ø¥Ù„Ù‰ Ø£ÙŠ Ù…Ù† Ø¹Ù†Ø§ÙˆÙŠÙ† Ø§Ù„Ø¹Ù…Ù„Ø§Øª Ø§Ù„Ø±Ù‚Ù…ÙŠØ© Ø§Ù„ØªØ§Ù„ÙŠØ©:",
    "btn_copy_addr": "Ù†Ø³Ø® Ø§Ù„Ø¹Ù†ÙˆØ§Ù†",
    "btn_show_qr": "Ø±Ù…Ø² Ø§Ù„Ø¨Ø§Ø±ÙƒÙˆØ¯ (QR)",
    "donate_footer_note": "Ø¬Ù…ÙŠØ¹ Ø§Ù„ØªØ¨Ø±Ø¹Ø§Øª Ø¨Ø§Ù„Ø¹Ù…Ù„Ø§Øª Ø§Ù„Ø±Ù‚Ù…ÙŠØ© ØªØ°Ù‡Ø¨ Ù…Ø¨Ø§Ø´Ø±Ø© Ù„ØªØºØ·ÙŠØ© ØªÙƒØ§Ù„ÙŠÙ Ø§Ù„Ø®ÙˆØ§Ø¯Ù… ÙˆØªØ·ÙˆÙŠØ± Ø´Ø¨ÙƒØ© Ø§Ù„ØªØ®ÙÙŠ Ø¶Ø¯ Ø§Ù„Ø±Ù‚Ø§Ø¨Ø©. Ø´ÙƒØ±Ø§Ù‹ Ù„Ø¯Ø¹Ù…ÙƒÙ… Ø§Ù„Ù…Ø³ØªÙ…Ø±!",
    "legal_title": "Ø³ÙŠØ§Ø³Ø© Ø§Ù„Ø®ØµÙˆØµÙŠØ© Ø§Ù„ØµØ§Ø±Ù…Ø© ÙˆØ§Ù„Ø´Ø±ÙˆØ· Ù„Ù€ ZVPN",
    "dl_sub_platforms": "Ù…ØªÙˆÙØ± Ø¹Ù„Ù‰ ÙƒØ§ÙØ© Ø§Ù„Ù…Ù†ØµØ§Øª Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©. Ø§Ù„Ø¥ØµØ¯Ø§Ø±",
    "dl_win_desc": "ÙˆÙŠÙ†Ø¯ÙˆØ² 10 / 11 â€” 64 Ø¨Øª",
    "dl_btn_win_msi": "ØªØ­Ù…ÙŠÙ„ Ù…Ø«Ø¨Øª ÙˆÙŠÙ†Ø¯ÙˆØ² (.MSI)",
    "dl_linux_desc": "Ø£ÙˆØ¨ÙˆÙ†ØªÙˆ Â· Ø¯Ø¨ÙŠØ§Ù† Â· ÙÙŠØ¯ÙˆØ±Ø§ Â· Ø´Ø§Ù…Ù„",
    "dl_btn_linux_deb": "ØªØ­Ù…ÙŠÙ„ Ø­Ø²Ù…Ø© (.DEB)",
    "dl_btn_linux_tar": "Ù†Ø³Ø®Ø© Ù…Ø­Ù…ÙˆÙ„Ø© (.tar.gz)",
    "dl_mac_desc": "Ù…Ø§Ùƒ macOS 12 Monterey ÙˆØ§Ù„Ø¥ØµØ¯Ø§Ø±Ø§Øª Ø§Ù„Ø£Ø­Ø¯Ø«",
    "badge_coming_soon": "Ù‚Ø±ÙŠØ¨Ø§Ù‹",
    "btn_notify_ready": "Ø£Ø¨Ù„ØºÙ†ÙŠ Ø¹Ù†Ø¯ Ø§Ù„ØªÙˆÙØ±",
    "dl_android_desc": "Ø£Ù†Ø¯Ø±ÙˆÙŠØ¯ 8.0 ÙÙ…Ø§ ÙÙˆÙ‚ Â· ARM64 / x86_64",
    "btn_dl_apk": "ØªØ­Ù…ÙŠÙ„ Ù…Ù„Ù APK Ù…Ø¨Ø§Ø´Ø±",
    "dl_ios_desc": "Ø¢ÙŠÙÙˆÙ† Â· Ø¢ÙŠØ¨Ø§Ø¯ Â· iOS 15+",
    "badge_app_store_review": "Ù‚ÙŠØ¯ Ù…Ø±Ø§Ø¬Ø¹Ø© Ø¢Ø¨Ù„",
    "dl_chrome_desc": "ÙƒØ±ÙˆÙ… Â· Ø¥ÙŠØ¯Ø¬ Â· Ø¨Ø±ÙŠÙ â€” ØªÙ‚Ù†ÙŠØ© MV3",
    "dl_btn_chrome_zip": "ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø¥Ø¶Ø§ÙØ© (.zip)",
    "dl_btn_chrome_ext": "Ø¥Ø¶Ø§ÙØ© Ù…ØªØµÙØ­ ÙƒØ±ÙˆÙ…",
    "dl_btn_mac_dmg": "Ù†Ø³Ø®Ø© Ø§Ù„Ù…Ø§Ùƒ (DMG)",
    "dl_btn_linux_pkg": "Ù†Ø³Ø®Ø© Ù„ÙŠÙ†ÙƒØ³ (DEB)",
    "cli_quick_install_title": "Ø§Ù„ØªØ«Ø¨ÙŠØª Ø§Ù„Ø³Ø±ÙŠØ¹ Ø¹Ø¨Ø± Ø§Ù„Ø·Ø±ÙÙŠØ© (CMD / PowerShell / Bash)",
    "cli_no_browser": "Ø¨Ø¯ÙˆÙ† Ø§Ù„Ø­Ø§Ø¬Ø© Ù„ÙØªØ­ Ø§Ù„Ù…ØªØµÙØ­",
    "cli_desc": "ÙŠÙ‚ÙˆÙ… Ø¨Ø§Ù„ØªØ­Ù…ÙŠÙ„ Ø§Ù„ØªÙ„Ù‚Ø§Ø¦ÙŠ ÙˆØ§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„ØªÙˆÙ‚ÙŠØ¹ Ø§Ù„Ø±Ù‚Ù…ÙŠ ÙˆØªØ´ØºÙŠÙ„ ZVPN ÙÙˆØ±Ø§Ù‹ Ø¹Ø¨Ø± Ø´Ø¨ÙƒØ© Cloudflare.",
    "pack_starter_title": "Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø¨ØªØ¯Ø¦ÙŠÙ†",
    "pack_pro_title": "Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø­ØªØ±ÙÙŠÙ†",
    "pack_ultra_title": "Ø§Ù„Ø®Ø²Ù†Ø© Ø§Ù„ÙØ§Ø¦Ù‚Ø©",
    "cfg_profile_title": "Ù…Ù„Ù Ø§Ù„Ø³ÙŠØ±ÙØ±",
    "cfg_unlock_ad_title": "ÙØªØ­ Ù…Ø¬Ø§Ù†ÙŠ Ø¹Ø¨Ø± Ø¥Ø¹Ù„Ø§Ù† Ø±Ø§Ø¹ÙŠ",
    "cfg_unlock_ad_bonus": "+10 Ù†Ù‚Ø§Ø· Ø¨ÙˆÙ†Øµ",
    "cfg_unlock_ad_desc": "Ø´Ø§Ù‡Ø¯ Ø¥Ø¹Ù„Ø§Ù†Ø§Ù‹ Ù‚ØµÙŠØ±Ø§Ù‹ Ù„ÙØªØ­ ÙˆØªØ­Ù…ÙŠÙ„ Ù…Ù„Ù ØªÙƒÙˆÙŠÙ† Ø§Ù„Ø³ÙŠØ±ÙØ± ÙÙˆØ±Ø§Ù‹ ÙˆØ§Ù„Ø­ØµÙˆÙ„ Ø¹Ù„Ù‰ 10 Ù†Ù‚Ø§Ø· Ù…ÙƒØ§ÙØ£Ø©.",
    "btn_unlock_ad": "Ù…Ø´Ø§Ù‡Ø¯Ø© Ø§Ù„Ø¥Ø¹Ù„Ø§Ù† ÙˆØ§Ù„ØªØ­Ù…ÙŠÙ„ Ù…Ø¬Ø§Ù†Ø§Ù‹",
    "cfg_unlock_pts_title": "ÙØªØ­ ÙÙˆØ±ÙŠ Ø¨Ø§Ù„Ù†Ù‚Ø§Ø·",
    "cfg_unlock_pts_balance": "Ø±ØµÙŠØ¯Ùƒ Ø§Ù„Ø­Ø§Ù„ÙŠ: 0 Ù†Ù‚Ø·Ø©",
    "cfg_unlock_pts_desc": "Ø®ØµÙ… 5 Ù†Ù‚Ø§Ø· ÙÙ‚Ø· Ù…Ù† Ø±ØµÙŠØ¯Ùƒ ÙÙŠ ZVPN Ù„Ù„ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ù…Ø¨Ø§Ø´Ø± Ø¨Ø¯ÙˆÙ† Ø£ÙŠ Ø§Ù†ØªØ¸Ø§Ø±.",
    "btn_unlock_pts": "Ø®ØµÙ… 5 Ù†Ù‚Ø§Ø· ÙˆØ§Ù„ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø¢Ù†",
    "legal_sec1_title": "1. Ø¶Ù…Ø§Ù† Ø§Ù†Ø¹Ø¯Ø§Ù… Ø§Ù„Ø³Ø¬Ù„Ø§Øª Ø§Ù„Ù…Ø·Ù„Ù‚ (Zero-Logs)",
    "legal_sec1_desc": "ØªØ¹Ù…Ù„ ZVPN Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ Ø¹Ø¨Ø± Ø³ÙŠØ±ÙØ±Ø§Øª Ø·Ø±ÙÙŠØ© ØªØ¹ØªÙ…Ø¯ Ø¹Ù„Ù‰ Ø§Ù„Ø°Ø§ÙƒØ±Ø© Ø§Ù„Ø¹Ø´ÙˆØ§Ø¦ÙŠØ© (RAM). Ù†Ø­Ù† Ù„Ø§ Ù†Ø³Ø¬Ù„ ÙˆÙ„Ø§ Ù†Ø®Ø²Ù†: Ø¹Ù†Ø§ÙˆÙŠÙ† IPØŒ Ø·Ù„Ø¨Ø§Øª Ø§Ù„ØªØµÙØ­ØŒ Ø§Ø³ØªØ¹Ù„Ø§Ù…Ø§Øª DNSØŒ Ø£Ùˆ ÙƒÙ…ÙŠØ© Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª.",
    "legal_sec2_title": "2. Ù…Ø¹Ø§ÙŠÙŠØ± Ø§Ù„Ø£Ù…Ø§Ù† ÙˆØ§Ù„ØªØ´ÙÙŠØ± Ø§Ù„Ø¹Ø³ÙƒØ±ÙŠ",
    "legal_sec2_desc": "ØªØªÙ… Ø­Ù…Ø§ÙŠØ© Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø§ØªØµØ§Ù„Ø§Øª Ø¨Ø£Ù‚ÙˆÙ‰ Ø´ÙØ±Ø§Øª Ø§Ù„Ù…ØµØ§Ø¯Ù‚Ø© Ø¨Ù…Ø§ ÙÙŠ Ø°Ù„Ùƒ ChaCha20-Poly1305 Ùˆ AES-256-GCM Ù…Ø¹ Ø§Ù„Ø³Ø±ÙŠØ© Ø§Ù„Ø£Ù…Ø§Ù…ÙŠØ© Ø§Ù„ØªØ§Ù…Ø© (PFS).",
    "legal_sec3_title": "3. Ø¶Ù…Ø§Ù† Ø§Ø³ØªØ±Ø¯Ø§Ø¯ Ø§Ù„Ø£Ù…ÙˆØ§Ù„ Ù„Ù…Ø¯Ø© 30 ÙŠÙˆÙ…Ø§Ù‹",
    "legal_sec3_desc": "Ø¥Ø°Ø§ Ù„Ù… ØªÙƒÙ† Ø±Ø§Ø¶ÙŠØ§Ù‹ Ø¨Ù†Ø³Ø¨Ø© 100% Ø¹Ù† Ø§Ù„Ø³Ø±Ø¹Ø© Ø£Ùˆ Ø§Ù„Ø­Ù…Ø§ÙŠØ©ØŒ ØªÙˆØ§ØµÙ„ Ù…Ø¹ ÙØ±ÙŠÙ‚ Ø§Ù„Ø¯Ø¹Ù… Ù„Ø¯ÙŠÙ†Ø§ Ø¹Ø¨Ø± itsbaask@gmail.com Ø®Ù„Ø§Ù„ 30 ÙŠÙˆÙ…Ø§Ù‹ Ù„Ø§Ø³ØªØ±Ø¯Ø§Ø¯ Ø£Ù…ÙˆØ§Ù„Ùƒ Ø¨Ø§Ù„ÙƒØ§Ù…Ù„.",
    "legal_sec4_title": "4. Ø³ÙŠØ§Ø³Ø© Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø§Ù„Ø¹Ø§Ø¯Ù„",
    "legal_sec4_desc": "ÙŠÙØ­Ø¸Ø± Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø§Ù„Ø®Ø¯Ù…Ø© ÙÙŠ Ù‡Ø¬Ù…Ø§Øª Ø­Ø¬Ø¨ Ø§Ù„Ø®Ø¯Ù…Ø© Ø§Ù„Ù…ÙˆØ²Ø¹Ø© (DDoS)ØŒ Ø¥Ø±Ø³Ø§Ù„ Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¹Ø´ÙˆØ§Ø¦ÙŠ Ø§Ù„ØªÙ„Ù‚Ø§Ø¦ÙŠØŒ Ø£Ùˆ Ø£ÙŠ Ø£Ù†Ø´Ø·Ø© Ø§Ø®ØªØ±Ø§Ù‚ ØºÙŠØ± Ù‚Ø§Ù†ÙˆÙ†ÙŠØ©.",
    "btn_close": "Ø¥ØºÙ„Ø§Ù‚",
    "game_cluster_title": "Ø²Ù…Ù† Ø§Ø³ØªØ¬Ø§Ø¨Ø© Ù…Ø¬Ù…Ø¹Ø§Øª Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ù„Ø­Ø¸ÙŠ",
    "game_ping_badge": "Ø¨ÙŠÙ†Ø¬ TCP Ù…Ø¨Ø§Ø´Ø±",
    "cluster_frankfurt": "ÙØ±Ø§Ù†ÙƒÙÙˆØ±Øª (ÙˆØ³Ø· Ø£ÙˆØ±ÙˆØ¨Ø§)",
    "cluster_dubai": "Ø¯Ø¨ÙŠ (Ù…Ø±ÙƒØ² Ø§Ù„Ø´Ø±Ù‚ Ø§Ù„Ø£ÙˆØ³Ø·)",
    "cluster_singapore": "Ø³Ù†ØºØ§ÙÙˆØ±Ø© (Ø¬Ù†ÙˆØ¨ Ø´Ø±Ù‚ Ø¢Ø³ÙŠØ§)",
    "cluster_useast": "Ø´Ø±Ù‚ Ø§Ù„ÙˆÙ„Ø§ÙŠØ§Øª Ø§Ù„Ù…ØªØ­Ø¯Ø© (ÙÙŠØ±Ø¬ÙŠÙ†ÙŠØ§)",
    "login_google_badge": "Ù‡ÙˆÙŠØ© Ø¬ÙˆØ¬Ù„ Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©",
    "acc_google_linked": "Ù…Ø±ØªØ¨Ø· Ø¨Ø­Ø³Ø§Ø¨ Ø¬ÙˆØ¬Ù„",
    "acc_keys_empty": "Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…ÙØ§ØªÙŠØ­ Ø§Ø´ØªØ±Ø§Ùƒ Ù…Ø´ØªØ±Ø§Ø© Ø­ØªÙ‰ Ø§Ù„Ø¢Ù†.",
    "acc_tier_free": "Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø¬Ø§Ù†ÙŠØ©",
    "acc_tier_no_exp": "Ø¨Ø¯ÙˆÙ† ØªØ§Ø±ÙŠØ® Ø§Ù†ØªÙ‡Ø§Ø¡",
    "acc_btn_refresh": "â†» ØªØ­Ø¯ÙŠØ« Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª",
    "footer_brand_desc": "Ø§Ù„Ø¨Ù†ÙŠØ© Ø§Ù„ØªØ­ØªÙŠØ© Ø§Ù„Ø£Ù‚ÙˆÙ‰ Ù„Ø­Ù…Ø§ÙŠØ© Ø§Ù„Ø®ØµÙˆØµÙŠØ©ØŒ Ø´Ø¨ÙƒØ§Øª TorØŒ ÙˆØ£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ø±ÙŠØ§Ø¶Ø§Øª Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ©. Ù…Ø¨Ù†ÙŠØ© Ø¹Ù„Ù‰ Ø´Ø¨ÙƒØ© Ø·Ø±ÙÙŠØ© Ø¨Ø¯ÙˆÙ† Ø³Ø¬Ù„Ø§Øª ÙˆØªØ´ÙÙŠØ± Ø¹ØµÙŠ Ø¹Ù„Ù‰ Ø§Ù„Ø­Ø¬Ø¨.",
    "footer_cloudflare_edge": "Ù…Ø­Ù…ÙŠ Ø¹Ø¨Ø± Ø´Ø¨ÙƒØ© Cloudflare Ø§Ù„Ø·Ø±ÙÙŠØ© Â· Ù…Ø´ÙØ± Ø¨ØªÙ‚Ù†ÙŠØ© WebCrypto",
    "footer_link_zerologs": "Ø³ÙŠØ§Ø³Ø© Ø¹Ø¯Ù… Ø§Ù„Ø§Ø­ØªÙØ§Ø¸ Ø¨Ø§Ù„Ø³Ø¬Ù„Ø§Øª",
    "footer_link_terms": "Ø´Ø±ÙˆØ· Ø§Ù„Ø®Ø¯Ù…Ø©",
    "footer_link_refund": "Ø³ÙŠØ§Ø³Ø© Ø§Ù„Ø§Ø³ØªØ±Ø¬Ø§Ø¹",
    "msg_key_copied": "ØªÙ… Ù†Ø³Ø® Ù…ÙØªØ§Ø­ Ø§Ù„ØªØ±Ø®ÙŠØµ Ø¨Ù†Ø¬Ø§Ø­!",
    "msg_acc_refreshed": "ØªÙ… ØªØ­Ø¯ÙŠØ« Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø­Ø³Ø§Ø¨ Ø¨Ù†Ø¬Ø§Ø­!",
    "msg_ad_pts_success": "ðŸŽ‰ Ù…Ø¨Ø±ÙˆÙƒ! ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© +10 Ù†Ù‚Ø§Ø· Ù„Ø±ØµÙŠØ¯Ùƒ Ø¨Ù†Ø¬Ø§Ø­!",
    "msg_streak_success": "ðŸŽ‰ ØªÙ‡Ø§Ù†ÙŠÙ†Ø§! Ø­ØµÙ„Øª Ø¹Ù„Ù‰ Ù…ÙƒØ§ÙØ£Ø© Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§Ù„Ù…ØªØªØ§Ù„ÙŠ!",
    "msg_streak_already": "ØªÙ…Øª Ø§Ù„Ù…Ø·Ø§Ù„Ø¨Ø© Ø¨Ù…ÙƒØ§ÙØ£Ø© Ø§Ù„ÙŠÙˆÙ… Ø¨Ø§Ù„ÙØ¹Ù„. Ø¹ÙØ¯ ØºØ¯Ø§Ù‹!",
    "msg_enter_license": "ÙŠØ±Ø¬Ù‰ Ø¥Ø¯Ø®Ø§Ù„ Ù…ÙØªØ§Ø­ Ø§Ù„ØªØ±Ø®ÙŠØµ.",
    "msg_acc_id_copied": "ØªÙ… Ù†Ø³Ø® Ù…Ø¹Ø±Ù Ø§Ù„Ø­Ø³Ø§Ø¨ Ø¨Ù†Ø¬Ø§Ø­!",
    "msg_ref_copied": "ØªÙ… Ù†Ø³Ø® Ø±Ø§Ø¨Ø· Ø§Ù„Ø¥Ø­Ø§Ù„Ø© Ø§Ù„Ø®Ø§Øµ Ø¨Ùƒ Ø¨Ù†Ø¬Ø§Ø­!",
    "msg_signed_out": "ØªÙ… ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø®Ø±ÙˆØ¬ Ø¨Ù†Ø¬Ø§Ø­.",
    "msg_invalid_email": "ÙŠØ±Ø¬Ù‰ Ø¥Ø¯Ø®Ø§Ù„ Ø¨Ø±ÙŠØ¯ Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ ØµØ§Ù„Ø­.",
    "msg_vf_invalid": "Ø±Ù‚Ù… Ù…Ø­ÙØ¸Ø© ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´ ÙŠØ¬Ø¨ Ø£Ù† ÙŠØ¨Ø¯Ø£ Ø¨Ù€ 010 ÙˆÙ…ÙƒÙˆÙ† Ù…Ù† 11 Ø±Ù‚Ù…Ø§Ù‹.",
    "msg_or_invalid": "Ø±Ù‚Ù… Ù…Ø­ÙØ¸Ø© Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´ ÙŠØ¬Ø¨ Ø£Ù† ÙŠØ¨Ø¯Ø£ Ø¨Ù€ 012 ÙˆÙ…ÙƒÙˆÙ† Ù…Ù† 11 Ø±Ù‚Ù…Ø§Ù‹.",
    "msg_wallet_pending": "ØªÙ… Ø¥Ø±Ø³Ø§Ù„ Ø§Ù„Ø·Ù„Ø¨! Ø³ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø© ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹ Ø®Ù„Ø§Ù„ Ø¯Ù‚Ø§Ø¦Ù‚ Ø¨Ù…Ø¬Ø±Ø¯ Ø®ØµÙ… Ø§Ù„Ù…Ø¨Ù„Øº.",
    "msg_checkout_err": "Ø®Ø·Ø£ ÙÙŠ Ø¹Ù…Ù„ÙŠØ© Ø§Ù„Ø¯ÙØ¹: ",
    "msg_gateway_err": "ÙØ´Ù„ Ø§Ù„Ø§ØªØµØ§Ù„ Ø¨Ø¨ÙˆØ§Ø¨Ø© Ø§Ù„Ø¯ÙØ¹: ",
    "msg_addr_copied": "ØªÙ… Ù†Ø³Ø® Ø¹Ù†ÙˆØ§Ù† Ø§Ù„Ù…Ø­ÙØ¸Ø© Ø¨Ù†Ø¬Ø§Ø­!",
    "msg_macos_soon": "ØªØ·Ø¨ÙŠÙ‚ ZVPN Ù„Ù†Ø¸Ø§Ù… Ù…Ø§Ùƒ ÙÙŠ Ù…Ø±Ø­Ù„Ø© Ø§Ù„ØªØ¬Ù‡ÙŠØ² Ø§Ù„Ù†Ù‡Ø§Ø¦ÙŠ. Ø³ÙŠØªÙˆÙØ± Ù‚Ø±ÙŠØ¨Ø§Ù‹ Ø¬Ø¯Ø§Ù‹!",
    "msg_ios_soon": "ØªØ·Ø¨ÙŠÙ‚ ZVPN Ù„Ù†Ø¸Ø§Ù… iOS Ù‚ÙŠØ¯ Ù…Ø±Ø§Ø¬Ø¹Ø© Ù…ØªØ¬Ø± Ø¢Ø¨Ù„. Ø³ÙŠØªÙˆÙØ± Ù‚Ø±ÙŠØ¨Ø§Ù‹ Ø¬Ø¯Ø§Ù‹!",
    "doc_title": "Ø²Ø¯ ÙÙŠ Ø¨ÙŠ Ø¥Ù† â€“ Ø®ØµÙˆØµÙŠØ© ÙØ§Ø¦Ù‚Ø©ØŒ Ø´Ø¨ÙƒØ§Øª TorØŒ ÙˆØ£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ø±ÙŠØ§Ø¶Ø§Øª Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ©",
    "pay_verified_badge": "âœ“ ØªÙ… ØªØ£ÙƒÙŠØ¯ Ø¹Ù…Ù„ÙŠØ© Ø§Ù„Ø¯ÙØ¹ Ø¨Ù†Ø¬Ø§Ø­",
    "spot_stripe_desc": "Ø¨Ø·Ø§Ù‚Ø© Ø¨Ù†ÙƒÙŠØ© Ù…Ø¹ØªÙ…Ø¯Ø© Ø¯ÙˆÙ„ÙŠØ§Ù‹ (Visa, Mastercard, Apple Pay, Google Pay) Ù…Ø´ÙØ±Ø© ÙˆÙ…Ø¤Ù…Ù†Ø© Ø¹Ø¨Ø± Ø¨ÙˆØ§Ø¨Ø© Stripe Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©",
    "spot_paypal_desc": "Ø¯ÙØ¹ ÙÙˆØ±ÙŠ Ø³Ø±ÙŠØ¹ ÙˆØ¢Ù…Ù† Ø¹Ø¨Ø± Ø­Ø³Ø§Ø¨ Ø¨Ø§ÙŠØ¨Ø§Ù„ (PayPal) Ø¨Ø¶Ù…Ø§Ù† ÙˆØ­Ù…Ø§ÙŠØ© Ø§Ù„Ù…Ø´ØªØ±ÙŠ Ø§Ù„ÙƒØ§Ù…Ù„Ø©",
    "spot_crypto_desc": "Ø¯ÙØ¹ Ù…Ø¨Ø§Ø´Ø± Ø¨Ø§Ù„Ø¹Ù…Ù„Ø§Øª Ø§Ù„Ø±Ù‚Ù…ÙŠØ© (USDT TRC20/TON, Bitcoin, ETH) Ø¹Ø¨Ø± NOWPayments Ø¨Ø¯ÙˆÙ† Ù‚ÙŠÙˆØ¯ Ø¨Ù†ÙƒÙŠØ©",
    "spot_vfcash_desc": "Ù…Ø­ÙØ¸Ø© ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´ (010) â€¢ Ø³Ø­Ø¨ ÙÙˆØ±ÙŠ Ù…Ø¨Ø§Ø´Ø± Ø¨Ø§Ù„Ø¬Ù†ÙŠÙ‡ Ø§Ù„Ù…ØµØ±ÙŠ Ø¨Ø³Ø¹Ø± Ø§Ù„Ø¨Ù†Ùƒ Ø§Ù„Ù„Ø­Ø¸ÙŠ (ØªØ£ÙƒÙŠØ¯ Ø¨ÙƒÙˆØ¯ *9*1#)",
    "spot_orcash_desc": "Ù…Ø­ÙØ¸Ø© Ø£ÙˆØ±Ù†Ø¬ ÙƒØ§Ø´ (012) â€¢ Ø³Ø­Ø¨ ÙÙˆØ±ÙŠ Ù…Ø¨Ø§Ø´Ø± Ø¨Ø§Ù„Ø¬Ù†ÙŠÙ‡ Ø§Ù„Ù…ØµØ±ÙŠ Ø¨Ø³Ø¹Ø± Ø§Ù„Ø¨Ù†Ùƒ Ø§Ù„Ù„Ø­Ø¸ÙŠ (ØªØ£ÙƒÙŠØ¯ Ø¹Ø¨Ø± ØªØ·Ø¨ÙŠÙ‚ Orange Cash)",
    "spot_egp_rate_prefix": "ðŸ¦ Ø³Ø¹Ø± Ø§Ù„ØµØ±Ù Ø§Ù„Ø¨Ù†ÙƒÙŠ Ø§Ù„Ù„Ø­Ø¸ÙŠ:",
    "ph_email": "name@example.com",
    "ph_account": "dev_xxxx Ø£Ùˆ Ø§ØªØ±ÙƒÙ‡ ÙØ§Ø±ØºØ§Ù‹",
    "footer_link_gaming": "ÙˆØ¶Ø¹ Ø§Ù„Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠ",
    "footer_link_economy": "Ù†Ø¸Ø§Ù… Ø§Ù„Ù†Ù‚Ø§Ø· Ø§Ù„Ù…Ø¬Ø§Ù†ÙŠØ©",
    "footer_link_activate": "Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„ØªØ±Ø§Ø®ÙŠØµ",
    "footer_link_pricing": "Ø§Ø´ØªØ±Ø§ÙƒØ§Øª Ø§Ù„Ù€ VIP",
    "footer_link_download": "ØªØ­Ù…ÙŠÙ„ Ø§Ù„ØªØ·Ø¨ÙŠÙ‚",
    "footer_link_privacy": "Ø³ÙŠØ§Ø³Ø© Ø§Ù„Ø®ØµÙˆØµÙŠØ©",
    "footer_link_canary": "Ø¨ÙŠØ§Ù† Ø§Ù„Ø´ÙØ§ÙÙŠØ© (Warrant Canary)",
    "dl_ios_coming_soon": "Ù…ØªØ¬Ø± App Store â€” Ù‚Ø±ÙŠØ¨Ø§Ù‹"
  },
  "es": {
    "nav_protocols": "Protocolos",
    "nav_gaming": "Gaming",
    "nav_economy": "Puntos Gratis",
    "nav_pricing": "Precios",
    "nav_downloads": "Descargas",
    "nav_activate": "Activar Clave",
    "nav_donate": "Donar",
    "btn_get_zvpn": "Comenzar",
    "hero_badge": "${serversFormatted}+ Nodos Activos",
    "hero_title": "Inmunidad Digital Total. <br><span class='highlight'>Cero Registros. Garantizado.</span>",
    "hero_sub": "TÃºneles de sigilo de nivel empresarial impulsados por Tor Onion, VLESS Reality y Hysteria 2. Enrutamiento de esports con latencia ultrabaja y economÃ­a de puntos sin costo.",
    "hero_cta_buy": "Comprar Licencia",
    "hero_cta_explore": "Ver TecnologÃ­as",
    "hero_cta_activate": "Activar Licencia",
    "stat_servers_lbl": "Nodos de Alta Velocidad",
    "stat_countries_lbl": "PaÃ­ses y Regiones",
    "stat_speed_lbl": "Velocidad de Enlace",
    "stat_latency_lbl": "Latencia Esports (Ping)",
    "lic_issued_title": "Tu Clave de Licencia ZVPN",
    "lic_issued_sub": "Copia esta clave e ingrÃ©sala en la app ZVPN en Android o PC para desbloquear acceso VIP ilimitado de inmediato.",
    "lic_btn_copy": "Copiar Clave",
    "lic_btn_verify": "Verificar Estado",
    "demo_badge": "Motor WebCrypto en Tiempo Real",
    "demo_title": "Escribe y Observa el Cifrado AES-256",
    "demo_sub": "Prueba en vivo la criptografÃ­a de grado militar que protege cada paquete de datos antes de salir de tu dispositivo.",
    "demo_raw_lbl": "Texto Sin Formato",
    "demo_enc_lbl": "Cifrado AES-256-GCM",
    "proto_badge": "Pila de Protocolos",
    "proto_title": "DiseÃ±ado para Vencer Cualquier Cortafuegos",
    "proto_sub": "Supera la censura mÃ¡s estricta con protocolos resistentes a la inspecciÃ³n profunda de paquetes (DPI).",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Imita el trÃ¡fico TLS legÃ­timo hacia servidores populares, haciÃ©ndolo indistinguible del trÃ¡fico web normal.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Protocolo basado en QUIC optimizado para conexiones inestables o con alta pÃ©rdida de paquetes.",
    "proto_tor_title": "Enrutamiento Onion Tor",
    "proto_tor_desc": "TÃºneles de triple salto con soporte para puentes Snowflake y obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Rendimiento criptogrÃ¡fico moderno con encabezados ofuscados para prevenir el bloqueo por DPI.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "DiseÃ±ado para pasar a travÃ©s de CDN globales como Cloudflare sin revelar la IP del servidor.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "EstÃ¡ndar moderno de cifrado AEAD con soporte para plugins SIP003.",
    "proto_psiphon_title": "TÃºnel Psiphon Multicapa",
    "proto_psiphon_desc": "Red de conmutaciÃ³n por error automatizada que alterna entre SSH, OSSH y HTTP ofuscado.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "EmulaciÃ³n SSL VPN de nivel corporativo para compatibilidad total con redes restringidas.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "AceleraciÃ³n de desbordamiento en el kernel de Linux para mÃ¡xima velocidad.",
    "proto_chain_title": "Cadenas de Proxy Multi-Salto",
    "proto_chain_desc": "Encadena mÃºltiples protocolos para mÃ¡xima redundancia y anonimato.",
    "game_badge": "Acelerador de Deportes ElectrÃ³nicos",
    "game_title": "Latencia Ultrabaja para Gaming",
    "game_sub": "Enrutamiento de paquetes optimizado para gamers competitivos con afinidad de nÃºcleo y bÃºferes UDP dedicados.",
    "game_f1": "PriorizaciÃ³n Kernel UDP",
    "game_f2": "Enrutamiento Directo a Servidores de Juegos",
    "game_f3": "ProtecciÃ³n contra DDoS en Tiempo Real",
    "game_f4": "TelemetrÃ­a de Ping y Jitter en Vivo",
    "eco_badge": "EconomÃ­a Sin Costo",
    "eco_title": "Puntos Gratuitos Ilimitados",
    "eco_sub": "Disfruta de protecciÃ³n VPN de alta gama sin gastar un centavo acumulando puntos diarios.",
    "eco_ad_title": "Recompensas por Anuncios",
    "eco_ad_desc": "Mira anuncios opcionales y recibe 20 puntos por cada uno de inmediato.",
    "eco_streak_title": "Rachas Diarias",
    "eco_streak_desc": "Inicia sesiÃ³n todos los dÃ­as para multiplicar tus recompensas hasta 50 puntos diarios.",
    "eco_ref_title": "Programa de Referidos",
    "eco_ref_desc": "Invita a tus amigos y gana 50 puntos cada vez que uno use tu cÃ³digo.",
    "price_badge": "Planes Flexibles",
    "price_title": "Elige Tu Plan VIP",
    "price_sub": "Desbloquea todos los servidores, protocolos de Ãºltima generaciÃ³n y velocidad ilimitada con garantÃ­a de 30 dÃ­as.",
    "plan_w_title": "Semanal Pro",
    "plan_w_desc": "Prueba de alta velocidad a corto plazo. Ideal para viajes o eventos.",
    "plan_w_sub": "Facturado semanalmente",
    "plan_m_title": "Mensual VIP",
    "plan_m_desc": "La opciÃ³n mÃ¡s popular para navegaciÃ³n segura y streaming diario.",
    "plan_m_sub": "Facturado mensualmente",
    "plan_y_title": "Anual Ultimate",
    "plan_y_desc": "El mejor valor para protecciÃ³n continua en todos tus dispositivos.",
    "plan_y_sub": "Facturado anualmente ($39.99/aÃ±o)",
    "plan_best_tag": "Mejor Valor",
    "plan_yp_title": "Anual Plus Familiar",
    "plan_yp_desc": "Acceso total para toda la familia con soporte premium 24/7.",
    "plan_yp_sub": "Facturado anualmente ($59.99/aÃ±o)",
    "feat_all_servers": "Acceso a ${serversFormatted} Servidores Globales",
    "feat_unlimited": "Ancho de Banda y Velocidad Ilimitados",
    "feat_gaming": "Modo Gaming y AceleraciÃ³n Esports",
    "feat_vless": "Protocolos VLESS, Hysteria 2 y WireGuard",
    "feat_devices": "Dispositivos Ilimitados SimultÃ¡neos",
    "feat_tor": "Puentes Tor y Enrutamiento Onion",
    "feat_support": "Soporte TÃ©cnico Prioritario 24/7",
    "feat_gaming_vip": "Servidores de Gaming VIP Dedicados",
    "feat_tor_full": "Modo Tor Completo con Puentes Snowflake",
    "feat_adblock": "Bloqueador de Anuncios y Rastreadores",
    "feat_guarantee": "GarantÃ­a de DevoluciÃ³n de 30 DÃ­as",
    "feat_family": "Hasta 10 Conexiones Familiares",
    "feat_amnezia": "Soporte Exclusivo AmneziaWG",
    "feat_audit": "Reporte Semanal de Seguridad Personalizado",
    "btn_choose": "Elegir Plan",
    "btn_get_yearly": "Obtener Plan Anual",
    "packs_title": "Paquetes de Puntos Adicionales",
    "packs_sub": "Recarga puntos al instante para desbloquear funciones avanzadas.",
    "btn_buy_pts": "Comprar Puntos",
    "act_badge": "VerificaciÃ³n InstantÃ¡nea",
    "act_title": "Activar Clave de Licencia",
    "act_sub": "Â¿Compraste una clave o recibiste un cÃ³digo promocional? IngrÃ©salo aquÃ­ para verificarlo.",
    "btn_verify_key": "Verificar y Activar",
    "dl_badge": "Descarga Gratuita",
    "dl_title": "Descargar Z VPN",
    "dl_sub": "Disponible para todas las plataformas principales.",
    "btn_dl_android": "Descargar APK",
    "modal_sub": "Pago Seguro Cifrado de Extremo a Extremo",
    "form_email_lbl": "Correo ElectrÃ³nico (para recibir la clave)",
    "form_account_lbl": "ID de Cuenta / Dispositivo (Opcional)",
    "summary_total": "Total a Pagar:",
    "Due": "Pago inmediato",
    "modal_security_notice": "Cifrado SSL de 256 bits. Licencia generada al instante tras la confirmaciÃ³n.",
    "method_stripe_title": "Tarjeta Bancaria",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Pago Seguro",
    "method_crypto_title": "Criptomonedas (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Billeteras MÃ³viles de Egipto (EGP)",
    "lbl_wallet_phone": "NÃºmero de Billetera MÃ³vil (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx o 012xxxxxxxx (o dÃ©jalo en blanco)",
    "hint_wallet_phone": "DÃ©bito directo: Vodafone marca *9*1#, o confirma en la app de Orange Cash.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "PAGO DE SUSCRIPCIÃ“N",
    "btn_proceed_payment": "Proceder al Pago Seguro",
    "footer_col_proto": "Protocolos",
    "footer_col_feat": "CaracterÃ­sticas",
    "footer_col_legal": "Legal y Confianza",
    "footer_accepted_pay": "MÃ©todos de Pago Seguros Aceptados",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "Billetera MÃ³vil (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "Billetera MÃ³vil (EGP)",
    "lbl_wallet_phone_vf": "NÃºmero de Vodafone Cash (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (o dÃ©jalo en blanco)",
    "hint_wallet_phone_vf": "DÃ©bito directo: marca *9*1# e ingresa tu PIN para autorizar.",
    "lbl_wallet_phone_or": "NÃºmero de Orange Cash (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (o dÃ©jalo en blanco)",
    "hint_wallet_phone_or": "DÃ©bito directo: abre la app de Orange Cash y aprueba la solicitud.",
    "nav_signin": "Iniciar SesiÃ³n",
    "login_title": "Accede a Tu Cuenta ZVPN",
    "login_sub": "Sincroniza tus licencias, puntos y favoritos en todos tus dispositivos.",
    "login_guarantee": "Privacidad garantizada bajo estricta polÃ­tica de cero registros.",
    "acc_id_lbl": "ID de Cuenta:",
    "ID": "ID",
    "acc_pts_lbl": "Balance de Puntos:",
    "acc_pts_note": "Usa puntos para conectar o desbloquear funciones exclusivas.",
    "acc_streak_lbl": "Racha Diaria:",
    "acc_tier_lbl": "Nivel de MembresÃ­a:",
    "acc_ref_lbl": "CÃ³digo de Referido:",
    "acc_my_keys_title": "Mis Claves de Licencia:",
    "acc_redeem_title": "Canjear CÃ³digo:",
    "Account": "Cuenta",
    "btn_claim_streak": "Reclamar Racha Diaria",
    "btn_signout": "Cerrar SesiÃ³n",
    "btn_upgrade_account": "Actualizar a VIP",
    "btn_copy": "Copiar",
    "btn_redeem": "Canjear",
    "login_or_alt": "O ACCEDE MEDIANTE CUENTA / CLAVE",
    "btn_access": "Acceder",
    "donate_badge": "Apoya la Red",
    "donate_title": "Donaciones en Criptomonedas",
    "donate_sub": "Tus donaciones financian directamente nuestros enlaces de servidores globales.",
    "addresses": "direcciones",
    "btn_copy_addr": "Copiar DirecciÃ³n",
    "btn_show_qr": "CÃ³digo QR",
    "donate_footer_note": "Todas las donaciones en criptomonedas se destinan al mantenimiento de la infraestructura.",
    "legal_title": "PolÃ­tica de Privacidad Estricta y TÃ©rminos",
    "hub_badge": "âš¡ PERFILES DE CONFIGURACIÃ“N DIRECTOS (.OVPN / WIREGUARD)",
    "hub_title": "Descargar Configuraciones de Servidores de Alta Velocidad",
    "hub_sub": "Descargue perfiles independientes para OpenVPN, WireGuard y clientes VLESS. Desbloquee cualquier servidor con puntos o viendo un anuncio.",
    "hub_open_all": "Explorar todos los ${serversFormatted} servidores en el Hub dedicado â†’",
    "nav_configs": "Servidores",
    "modal_cfg_desc": "Elija cÃ³mo desea desbloquear este archivo de configuraciÃ³n cifrado:",
    "watch_ad_pts_txt": "Ver Anuncio (+10 Pts)",
    "btn_watch_ad_pts": "Ver Anuncio (+10 Pts)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ Â¿Aparece Windows SmartScreen? Haga clic en <b>MÃ¡s informaciÃ³n</b> âž” <b>Ejecutar de todas formas</b>",
    "dl_sub_platforms": "Disponible en todas las plataformas principales. VersiÃ³n",
    "dl_win_desc": "Windows 10 / 11 â€” 64 bits",
    "dl_btn_win_msi": "Descargar Instalador .MSI",
    "dl_linux_desc": "Ubuntu Â· Debian Â· Fedora Â· Universal",
    "dl_btn_linux_deb": "Descargar .DEB",
    "dl_btn_linux_tar": "Portable (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey y posterior",
    "badge_coming_soon": "PrÃ³ximamente",
    "btn_notify_ready": "Avisarme cuando estÃ© listo",
    "dl_android_desc": "Android 8.0+ Â· ARM64 / x86_64",
    "btn_dl_apk": "Descargar APK Directo",
    "dl_ios_desc": "iPhone Â· iPad Â· iOS 15+",
    "badge_app_store_review": "En RevisiÃ³n de App Store",
    "dl_chrome_desc": "Chrome Â· Edge Â· Brave â€” MV3",
    "dl_btn_chrome_zip": "Descargar ExtensiÃ³n (.zip)",
    "dl_btn_chrome_ext": "ExtensiÃ³n Web de Chrome",
    "dl_btn_mac_dmg": "macOS (Paquete DMG)",
    "dl_btn_linux_pkg": "Linux (Paquete DEB)",
    "cli_quick_install_title": "InstalaciÃ³n RÃ¡pida por Terminal (CMD / PowerShell / Bash)",
    "cli_no_browser": "Sin necesidad de navegador",
    "cli_desc": "Descarga, verifica sumas de comprobaciÃ³n e inicia ZVPN automÃ¡ticamente mediante Cloudflare.",
    "pack_starter_title": "Paquete Inicial",
    "pack_pro_title": "Impulso Pro",
    "pack_ultra_title": "BÃ³veda Ultra",
    "cfg_profile_title": "Perfil de Servidor",
    "cfg_unlock_ad_title": "Desbloqueo Gratis con Anuncio",
    "cfg_unlock_ad_bonus": "+10 PUNTOS DE BONO",
    "cfg_unlock_ad_desc": "Mire un breve anuncio para desbloquear de inmediato este servidor y recibir 10 puntos extra.",
    "btn_unlock_ad": "Ver Anuncio y Descargar Gratis",
    "cfg_unlock_pts_title": "Desbloqueo InstantÃ¡neo con Puntos",
    "cfg_unlock_pts_balance": "Su Saldo: 0 pts",
    "cfg_unlock_pts_desc": "Deduce 5 puntos de su saldo ZVPN para descargar sin esperas.",
    "btn_unlock_pts": "Deducir 5 Puntos y Descargar",
    "legal_sec1_title": "1. GarantÃ­a Absoluta de Cero Registros",
    "legal_sec1_desc": "ZVPN opera puramente en servidores RAM. NO registramos ni guardamos direcciones IP, consultas DNS ni trÃ¡fico.",
    "legal_sec2_title": "2. EstÃ¡ndares de Seguridad CriptogrÃ¡fica",
    "legal_sec2_desc": "Todas las conexiones estÃ¡n protegidas por ChaCha20-Poly1305 y AES-256-GCM con confidencialidad directa perfecta.",
    "legal_sec3_title": "3. GarantÃ­a de DevoluciÃ³n de 30 DÃ­as",
    "legal_sec3_desc": "Si no estÃ¡ 100% satisfecho, contacte a itsbaask@gmail.com dentro de los 30 dÃ­as para un reembolso total.",
    "legal_sec4_title": "4. PolÃ­tica de Uso Aceptable",
    "legal_sec4_desc": "Los usuarios no deben participar en ataques DDoS, envÃ­o de spam o intrusiones no autorizadas.",
    "btn_close": "Cerrar",
    "game_cluster_title": "Latencia en Vivo de Servidores de Juegos",
    "game_ping_badge": "Ping TCP en Vivo",
    "cluster_frankfurt": "FrÃ¡ncfort (Europa Central)",
    "cluster_dubai": "DubÃ¡i (Centro MENA)",
    "cluster_singapore": "Singapur (Sudeste AsiÃ¡tico)",
    "cluster_useast": "Este de EE.UU. (Virginia)",
    "login_google_badge": "IDENTIDAD GOOGLE",
    "acc_google_linked": "Vinculado con Google",
    "acc_keys_empty": "AÃºn no hay licencias compradas.",
    "acc_tier_free": "NIVEL GRATIS",
    "acc_tier_no_exp": "Sin Caducidad",
    "acc_btn_refresh": "â†» Actualizar",
    "footer_brand_desc": "La infraestructura definitiva para privacidad, Tor y deportes electrÃ³nicos. Red sin registros y tÃºneles resistentes a la censura.",
    "footer_cloudflare_edge": "Protegido por Cloudflare Edge Â· Cifrado por WebCrypto",
    "footer_link_zerologs": "PolÃ­tica de Cero Registros",
    "footer_link_terms": "TÃ©rminos del Servicio",
    "footer_link_refund": "PolÃ­tica de Reembolso",
    "msg_key_copied": "Â¡Clave copiada al portapapeles!",
    "msg_acc_refreshed": "Â¡Datos de la cuenta actualizados!",
    "msg_ad_pts_success": "ðŸŽ‰ Â¡Felicidades! Â¡Se han aÃ±adido +10 puntos a su saldo!",
    "msg_streak_success": "ðŸŽ‰ Â¡Felicidades! Â¡Bono de racha diaria reclamado!",
    "msg_streak_already": "Ya reclamado hoy. Â¡Vuelve maÃ±ana!",
    "msg_enter_license": "Por favor, introduzca una clave de licencia.",
    "msg_acc_id_copied": "Â¡ID de cuenta copiado al portapapeles!",
    "msg_ref_copied": "Â¡Enlace de referido copiado!",
    "msg_signed_out": "SesiÃ³n cerrada correctamente.",
    "msg_invalid_email": "Por favor, introduzca un correo electrÃ³nico vÃ¡lido.",
    "msg_vf_invalid": "El nÃºmero de Vodafone Cash debe comenzar con 010 y tener 11 dÃ­gitos.",
    "msg_or_invalid": "El nÃºmero de Orange Cash debe comenzar con 012 y tener 11 dÃ­gitos.",
    "msg_wallet_pending": "Â¡Pago enviado! La transacciÃ³n se confirmarÃ¡ automÃ¡ticamente en unos minutos.",
    "msg_checkout_err": "Error en el pago: ",
    "msg_gateway_err": "Fallo en la pasarela de pago: ",
    "msg_addr_copied": "Â¡DirecciÃ³n de billetera copiada!",
    "msg_macos_soon": "ZVPN para macOS estÃ¡ en fase final de empaquetado. Â¡Disponible muy pronto!",
    "msg_ios_soon": "ZVPN para iOS estÃ¡ en revisiÃ³n de Apple App Store. Â¡Disponible muy pronto!",
    "doc_title": "Z VPN â€“ Privacidad de PrÃ³xima GeneraciÃ³n, Tor y Gaming",
    "pay_verified_badge": "âœ“ Pago Verificado Exitosamente",
    "spot_stripe_desc": "Tarjetas Globales (Visa, Mastercard, Apple Pay, Google Pay) seguras vÃ­a Stripe 256-bit SSL",
    "spot_paypal_desc": "Pago instantÃ¡neo en 1 clic con garantÃ­a oficial de ProtecciÃ³n al Comprador de PayPal",
    "spot_crypto_desc": "Pago directo con criptomonedas (USDT TRC20/TON, Bitcoin y ETH) vÃ­a NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) â€¢ DÃ©bito directo en EGP a tasa bancaria en vivo (Confirmar con *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) â€¢ DÃ©bito directo en EGP a tasa bancaria en vivo (Confirmar en app Orange Cash)",
    "spot_egp_rate_prefix": "ðŸ¦ Tasa oficial en vivo:",
    "ph_email": "tu@ejemplo.com",
    "ph_account": "ej. dev_xxxx o dejar en blanco",
    "footer_link_gaming": "Modo Gaming Pro",
    "footer_link_economy": "Sistema de Puntos Gratis",
    "footer_link_activate": "VerificaciÃ³n de Licencia",
    "footer_link_pricing": "Suscripciones VIP",
    "footer_link_download": "Descargar AplicaciÃ³n",
    "footer_link_privacy": "PolÃ­tica de Privacidad",
    "footer_link_canary": "DeclaraciÃ³n de Transparencia",
    "dl_ios_coming_soon": "App Store â€” PrÃ³ximamente"
  },
  "fr": {
    "nav_protocols": "Protocoles",
    "nav_gaming": "Gaming",
    "nav_economy": "Points Gratuits",
    "nav_pricing": "Tarifs",
    "nav_downloads": "TÃ©lÃ©chargements",
    "nav_activate": "Activer la ClÃ©",
    "nav_donate": "Soutien",
    "btn_get_zvpn": "Commencer",
    "hero_badge": "${serversFormatted}+ NÅ“uds Actifs",
    "hero_title": "ImmunitÃ© NumÃ©rique Totale. <br><span class='highlight'>ZÃ©ro Log. Garanti.</span>",
    "hero_sub": "Tunnels furtifs de niveau entreprise propulsÃ©s par Tor Onion, VLESS Reality et Hysteria 2. Routage esports ultra-rapide et systÃ¨me de points gratuit.",
    "hero_cta_buy": "Acheter une Licence",
    "hero_cta_explore": "DÃ©couvrir la Technologie",
    "hero_cta_activate": "Activer une ClÃ©",
    "stat_servers_lbl": "NÅ“uds Haute Vitesse",
    "stat_countries_lbl": "Pays & RÃ©gions",
    "stat_speed_lbl": "DÃ©bit des Serveurs",
    "stat_latency_lbl": "Latence Esports (Ping)",
    "lic_issued_title": "Votre ClÃ© de Licence ZVPN",
    "lic_issued_sub": "Copiez cette clÃ© et collez-la dans l'application ZVPN sur Android ou PC pour dÃ©bloquer l'accÃ¨s VIP immÃ©diat.",
    "lic_btn_copy": "Copier la ClÃ©",
    "lic_btn_verify": "VÃ©rifier le Statut",
    "demo_badge": "Moteur WebCrypto en Direct",
    "demo_title": "Tapez et Observez le Chiffrement AES-256",
    "demo_sub": "Testez en temps rÃ©el le chiffrement de niveau militaire qui protÃ¨ge chaque paquet avant de quitter votre appareil.",
    "demo_raw_lbl": "Texte Clair",
    "demo_enc_lbl": "ChiffrÃ© en AES-256-GCM",
    "proto_badge": "Protocoles SupportÃ©s",
    "proto_title": "ConÃ§u pour DÃ©passer Tous les Pare-Feux",
    "proto_sub": "Contournez la censure la plus stricte grÃ¢ce Ã  des protocoles rÃ©sistants Ã  l'inspection approfondie (DPI).",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Imite le trafic TLS vers des sites populaires, rendant votre connexion impossible Ã  distinguer du trafic web ordinaire.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Protocole basÃ© sur QUIC optimisÃ© pour les rÃ©seaux instables avec perte de paquets.",
    "proto_tor_title": "Routage en Oignon Tor",
    "proto_tor_desc": "Tunnels Ã  triple saut avec prise en charge des ponts Snowflake et obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Performances cryptographiques modernes avec en-tÃªtes obfusquÃ©s contre le blocage DPI.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "ConÃ§u pour traverser les CDN mondiaux comme Cloudflare sans exposer l'adresse rÃ©elle du serveur.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Standard moderne de chiffrement AEAD avec support complet des plugins SIP003.",
    "proto_psiphon_title": "Tunnel Multicouche Psiphon",
    "proto_psiphon_desc": "SystÃ¨me de basculement automatique entre SSH, OSSH et HTTP obfusquÃ©.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "Ã‰mulation SSL VPN d'entreprise pour une compatibilitÃ© parfaite sur rÃ©seaux stricts.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "AccÃ©lÃ©ration matÃ©rielle dans le noyau Linux pour une vitesse de pointe.",
    "proto_chain_title": "ChaÃ®nes de Proxy Multi-Sauts",
    "proto_chain_desc": "Combinez plusieurs protocoles en cascade pour un anonymat maximal.",
    "game_badge": "AccÃ©lÃ©rateur Esports",
    "game_title": "Latence Ultra-Basse pour le Gaming",
    "game_sub": "Routage optimisÃ© pour les joueurs compÃ©titifs avec affinitÃ© processeur et tampons UDP dÃ©diÃ©s.",
    "game_f1": "PrioritÃ© Kernel UDP",
    "game_f2": "Routage Direct Serveurs de Jeux",
    "game_f3": "Protection Anti-DDoS Temps RÃ©el",
    "game_f4": "TÃ©lÃ©mÃ©trie Ping & Jitter en Direct",
    "eco_badge": "Ã‰conomie Sans Frais",
    "eco_title": "Points Gratuits et IllimitÃ©s",
    "eco_sub": "Profitez d'une protection VPN haut de gamme sans dÃ©penser un centime grÃ¢ce aux points quotidiens.",
    "eco_ad_title": "RÃ©compenses Publicitaires",
    "eco_ad_desc": "Regardez des annonces facultatives et recevez 20 points instantanÃ©ment.",
    "eco_streak_title": "SÃ©rie Quotidienne",
    "eco_streak_desc": "Connectez-vous chaque jour pour multiplier vos gains jusqu'Ã  50 points par jour.",
    "eco_ref_title": "Programme de Parrainage",
    "eco_ref_desc": "Invitez vos amis et recevez 50 points dÃ¨s qu'ils utilisent votre lien.",
    "price_badge": "Offres Flexibles",
    "price_title": "Choisissez Votre Plan VIP",
    "price_sub": "DÃ©bloquez tous les serveurs, protocoles de pointe et vitesse illimitÃ©e avec garantie satisfait ou remboursÃ© de 30 jours.",
    "plan_w_title": "Hebdomadaire Pro",
    "plan_w_desc": "Essai haute vitesse court terme. IdÃ©al pour voyages et Ã©vÃ©nements.",
    "plan_w_sub": "FacturÃ© chaque semaine",
    "plan_m_title": "Mensuel VIP",
    "plan_m_desc": "Le choix le plus populaire pour navigation sÃ©curisÃ©e et streaming.",
    "plan_m_sub": "FacturÃ© chaque mois",
    "plan_y_title": "Annuel Ultime",
    "plan_y_desc": "Le meilleur rapport qualitÃ©-prix pour une protection continue sur tous vos appareils.",
    "plan_y_sub": "FacturÃ© annuellement (39,99 $/an)",
    "plan_best_tag": "Meilleure Offre",
    "plan_yp_title": "Annuel Plus Famille",
    "plan_yp_desc": "AccÃ¨s complet pour toute la famille avec assistance prioritaire 24/7.",
    "plan_yp_sub": "FacturÃ© annuellement (59,99 $/an)",
    "feat_all_servers": "AccÃ¨s Ã  16 000+ Serveurs Mondiaux",
    "feat_unlimited": "Bande Passante & Vitesse IllimitÃ©es",
    "feat_gaming": "Mode Gaming & AccÃ©lÃ©ration Esports",
    "feat_vless": "Protocoles VLESS, Hysteria 2 & WireGuard",
    "feat_devices": "Appareils IllimitÃ©s en SimultanÃ©",
    "feat_tor": "Ponts Tor & Routage en Oignon",
    "feat_support": "Support Client DÃ©diÃ© 24/7",
    "feat_gaming_vip": "Serveurs Gaming VIP DÃ©diÃ©s",
    "feat_tor_full": "Mode Tor Complet avec Ponts Snowflake",
    "feat_adblock": "Bloqueur de PublicitÃ©s & Traceurs",
    "feat_guarantee": "Garantie de Remboursement 30 Jours",
    "feat_family": "Jusqu'Ã  10 Connexions SimultanÃ©es",
    "feat_amnezia": "Support Exclusif AmneziaWG",
    "feat_audit": "Rapport Hebdomadaire de SÃ©curitÃ©",
    "btn_choose": "Choisir ce Plan",
    "btn_get_yearly": "Prendre l'Abonnement Annuel",
    "packs_title": "Packs de Points SupplÃ©mentaires",
    "packs_sub": "Rechargez vos points immÃ©diatement pour dÃ©bloquer des fonctionnalitÃ©s.",
    "btn_buy_pts": "Acheter des Points",
    "act_badge": "VÃ©rification InstantanÃ©e",
    "act_title": "Activer une ClÃ© de Licence",
    "act_sub": "Vous avez achetÃ© une clÃ© ou reÃ§u un code promo ? Saisissez-le ici pour l'activer.",
    "btn_verify_key": "VÃ©rifier & Activer",
    "dl_badge": "TÃ©lÃ©chargement Gratuit",
    "dl_title": "TÃ©lÃ©charger Z VPN",
    "dl_sub": "Disponible sur toutes les plateformes principales.",
    "btn_dl_android": "TÃ©lÃ©charger l'APK",
    "modal_sub": "Paiement SÃ©curisÃ© ChiffrÃ© de Bout en Bout",
    "form_email_lbl": "Adresse Email (pour recevoir votre clÃ©)",
    "form_account_lbl": "ID de Compte / Appareil (Optionnel)",
    "summary_total": "Total Ã  Payer :",
    "Due": "Paiement immÃ©diat",
    "modal_security_notice": "Chiffrement SSL 256 bits. ClÃ© de licence Ã©mise automatiquement aprÃ¨s confirmation.",
    "method_stripe_title": "Carte Bancaire",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Paiement SÃ©curisÃ©",
    "method_crypto_title": "Cryptomonnaies (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Portefeuilles Mobiles Ã‰gypte (EGP)",
    "lbl_wallet_phone": "NumÃ©ro de Portefeuille Mobile (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx ou 012xxxxxxxx (ou laisser vide)",
    "hint_wallet_phone": "DÃ©bit direct: Vodafone composez *9*1#, ou confirmez dans l'application Orange Cash.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "VALIDATION DU FORFAIT",
    "btn_proceed_payment": "ProcÃ©der au Paiement SÃ©curisÃ©",
    "footer_col_proto": "Protocoles",
    "footer_col_feat": "FonctionnalitÃ©s",
    "footer_col_legal": "LÃ©gal et SÃ©curitÃ©",
    "footer_accepted_pay": "Moyens de Paiement SÃ©curisÃ©s AcceptÃ©s",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "Portefeuille Mobile (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "Portefeuille Mobile (EGP)",
    "lbl_wallet_phone_vf": "NumÃ©ro Vodafone Cash (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (ou laisser vide)",
    "hint_wallet_phone_vf": "DÃ©bit direct: composez *9*1# et entrez votre code PIN.",
    "lbl_wallet_phone_or": "NumÃ©ro Orange Cash (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (ou laisser vide)",
    "hint_wallet_phone_or": "DÃ©bit direct: ouvrez l'app Orange Cash et confirmez la demande.",
    "nav_signin": "Connexion",
    "login_title": "AccÃ©dez Ã  Votre Compte ZVPN",
    "login_sub": "Synchronisez vos licences, points et favoris sur tous vos appareils.",
    "login_guarantee": "ConfidentialitÃ© totale garantie sans aucun enregistrement de donnÃ©es.",
    "acc_id_lbl": "ID de Compte :",
    "ID": "ID",
    "acc_pts_lbl": "Solde de Points :",
    "acc_pts_note": "Utilisez vos points pour vous connecter ou dÃ©bloquer des fonctionnalitÃ©s VIP.",
    "acc_streak_lbl": "SÃ©rie Quotidienne :",
    "acc_tier_lbl": "Niveau d'Abonnement :",
    "acc_ref_lbl": "Code de Parrainage :",
    "acc_my_keys_title": "Mes ClÃ©s de Licence :",
    "acc_redeem_title": "Utiliser un Code :",
    "Account": "Compte",
    "btn_claim_streak": "RÃ©cupÃ©rer la RÃ©compense Quotidienne",
    "btn_signout": "DÃ©connexion",
    "btn_upgrade_account": "Passer en VIP",
    "btn_copy": "Copier",
    "btn_redeem": "Valider",
    "login_or_alt": "OU ACCÃ‰DER VIA COMPTE / CLÃ‰",
    "btn_access": "AccÃ©der",
    "donate_badge": "Soutenir le RÃ©seau",
    "donate_title": "Dons en Cryptomonnaies",
    "donate_sub": "Vos contributions financent directement les serveurs et le matÃ©riel mondial.",
    "addresses": "adresses",
    "btn_copy_addr": "Copier l'Adresse",
    "btn_show_qr": "Afficher le QR Code",
    "donate_footer_note": "Tous les dons en crypto soutiennent directement l'expansion de l'infrastructure.",
    "legal_title": "Politique de ConfidentialitÃ© Stricte & Conditions",
    "hub_badge": "âš¡ PROFILS DE CONFIGURATION DIRECTS (.OVPN / WIREGUARD)",
    "hub_title": "TÃ©lÃ©charger les Configurations de Serveurs Haute Vitesse",
    "hub_sub": "TÃ©lÃ©chargez des profils autonomes pour OpenVPN, WireGuard et VLESS. DÃ©bloquez instantanÃ©ment avec des points ou une courte annonce.",
    "hub_open_all": "Explorer plus de 16 000 serveurs dans le Hub DÃ©diÃ© â†’",
    "nav_configs": "Serveurs",
    "modal_cfg_desc": "Choisissez comment dÃ©bloquer ce fichier de configuration chiffrÃ© :",
    "watch_ad_pts_txt": "Voir Pub (+10 Pts)",
    "btn_watch_ad_pts": "Voir Pub (+10 Pts)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ Alerte Windows SmartScreen ? Cliquez sur <b>Informations complÃ©mentaires</b> âž” <b>ExÃ©cuter quand mÃªme</b>",
    "dl_sub_platforms": "Disponible sur toutes les plateformes principales. Version",
    "dl_win_desc": "Windows 10 / 11 â€” 64 bits",
    "dl_btn_win_msi": "TÃ©lÃ©charger l'installateur .MSI",
    "dl_linux_desc": "Ubuntu Â· Debian Â· Fedora Â· Universel",
    "dl_btn_linux_deb": "TÃ©lÃ©charger .DEB",
    "dl_btn_linux_tar": "Portable (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey et ultÃ©rieur",
    "badge_coming_soon": "BientÃ´t disponible",
    "btn_notify_ready": "M'avertir quand c'est prÃªt",
    "dl_android_desc": "Android 8.0+ Â· ARM64 / x86_64",
    "btn_dl_apk": "TÃ©lÃ©charger l'APK Direct",
    "dl_ios_desc": "iPhone Â· iPad Â· iOS 15+",
    "badge_app_store_review": "En cours de validation App Store",
    "dl_chrome_desc": "Chrome Â· Edge Â· Brave â€” MV3",
    "dl_btn_chrome_zip": "TÃ©lÃ©charger l'Extension (.zip)",
    "dl_btn_chrome_ext": "Extension Web Chrome",
    "dl_btn_mac_dmg": "macOS (Paquet DMG)",
    "dl_btn_linux_pkg": "Linux (Paquet DEB)",
    "cli_quick_install_title": "Installation Rapide via Terminal (CMD / PowerShell / Bash)",
    "cli_no_browser": "Sans navigateur requis",
    "cli_desc": "TÃ©lÃ©charge, vÃ©rifie et lance ZVPN automatiquement via Cloudflare Edge.",
    "pack_starter_title": "Pack DÃ©marrage",
    "pack_pro_title": "Booster Pro",
    "pack_ultra_title": "Coffre Ultra",
    "cfg_profile_title": "Profil Serveur",
    "cfg_unlock_ad_title": "DÃ©blocage Gratuit avec Pub",
    "cfg_unlock_ad_bonus": "+10 POINTS BONUS",
    "cfg_unlock_ad_desc": "Regardez une courte vidÃ©o pour dÃ©bloquer immÃ©diatement ce profil et recevoir 10 points bonus.",
    "btn_unlock_ad": "Regarder la Pub & TÃ©lÃ©charger Gratuitement",
    "cfg_unlock_pts_title": "DÃ©blocage InstantanÃ© avec Points",
    "cfg_unlock_pts_balance": "Votre Solde : 0 pts",
    "cfg_unlock_pts_desc": "DÃ©duisez 5 points de votre compte ZVPN pour tÃ©lÃ©charger sans attente.",
    "btn_unlock_pts": "DÃ©duire 5 Points & TÃ©lÃ©charger",
    "legal_sec1_title": "1. Garantie Absolue ZÃ©ro Journalisation",
    "legal_sec1_desc": "ZVPN fonctionne exclusivement sur des serveurs en mÃ©moire vive (RAM). Nous ne conservons aucun journal d'adresses IP ou d'activitÃ©.",
    "legal_sec2_title": "2. Normes Cryptographiques de SÃ©curitÃ©",
    "legal_sec2_desc": "Toutes les connexions sont protÃ©gÃ©es par ChaCha20-Poly1305 et AES-256-GCM avec confidentialitÃ© persistante.",
    "legal_sec3_title": "3. Garantie Satisfait ou RemboursÃ© 30 Jours",
    "legal_sec3_desc": "Si vous n'Ãªtes pas satisfait Ã  100%, contactez itsbaask@gmail.com sous 30 jours pour un remboursement complet.",
    "legal_sec4_title": "4. Politique d'Utilisation Acceptable",
    "legal_sec4_desc": "Les attaques DDoS, le spam automatisÃ© et les intrusions illÃ©gales sont formellement interdits.",
    "btn_close": "Fermer",
    "game_cluster_title": "Latence en Direct des PÃ´les Gaming",
    "game_ping_badge": "Ping TCP Direct",
    "cluster_frankfurt": "Francfort (Europe Centrale)",
    "cluster_dubai": "DubaÃ¯ (Moyen-Orient)",
    "cluster_singapore": "Singapour (Asie du Sud-Est)",
    "cluster_useast": "Est des Ã‰tats-Unis (Virginie)",
    "login_google_badge": "IDENTITÃ‰ GOOGLE",
    "acc_google_linked": "Compte Google LiÃ©",
    "acc_keys_empty": "Aucune clÃ© de licence achetÃ©e pour le moment.",
    "acc_tier_free": "OFFRE GRATUITE",
    "acc_tier_no_exp": "Sans Expiration",
    "acc_btn_refresh": "â†» Actualiser",
    "footer_brand_desc": "L'infrastructure ultime pour la vie privÃ©e, le rÃ©seau Tor et l'e-sport. RÃ©seau sans journaux et tunnels indÃ©tectables.",
    "footer_cloudflare_edge": "ProtÃ©gÃ© par Cloudflare Edge Â· ChiffrÃ© par WebCrypto",
    "footer_link_zerologs": "Politique ZÃ©ro Journalisation",
    "footer_link_terms": "Conditions d'Utilisation",
    "footer_link_refund": "Politique de Remboursement",
    "msg_key_copied": "ClÃ© copiÃ©e dans le presse-papiers !",
    "msg_acc_refreshed": "DonnÃ©es du compte actualisÃ©es !",
    "msg_ad_pts_success": "ðŸŽ‰ FÃ©licitations ! +10 points ajoutÃ©s Ã  votre solde !",
    "msg_streak_success": "ðŸŽ‰ FÃ©licitations ! Bonus quotidien rÃ©clamÃ© !",
    "msg_streak_already": "DÃ©jÃ  rÃ©clamÃ© aujourd'hui. Revenez demain !",
    "msg_enter_license": "Veuillez saisir une clÃ© de licence.",
    "msg_acc_id_copied": "Identifiant de compte copiÃ© !",
    "msg_ref_copied": "Lien de parrainage copiÃ© !",
    "msg_signed_out": "DÃ©connexion rÃ©ussie.",
    "msg_invalid_email": "Veuillez saisir une adresse e-mail valide.",
    "msg_vf_invalid": "Le numÃ©ro Vodafone Cash doit commencer par 010 et comporter 11 chiffres.",
    "msg_or_invalid": "Le numÃ©ro Orange Cash doit commencer par 012 et comporter 11 chiffres.",
    "msg_wallet_pending": "Paiement envoyÃ© ! La transaction sera confirmÃ©e automatiquement dans quelques minutes.",
    "msg_checkout_err": "Erreur de paiement : ",
    "msg_gateway_err": "Ã‰chec de connexion Ã  la passerelle : ",
    "msg_addr_copied": "Adresse du portefeuille copiÃ©e !",
    "msg_macos_soon": "ZVPN pour macOS est en cours d'emballage final. Disponible trÃ¨s bientÃ´t !",
    "msg_ios_soon": "ZVPN pour iOS est en cours de validation sur l'App Store. Disponible trÃ¨s bientÃ´t !",
    "doc_title": "Z VPN â€“ ConfidentialitÃ© Nouvelle GÃ©nÃ©ration, Tor et E-sport",
    "pay_verified_badge": "âœ“ Paiement VÃ©rifiÃ© avec SuccÃ¨s",
    "spot_stripe_desc": "Cartes bancaires mondiales (Visa, Mastercard, Apple Pay, Google Pay) sÃ©curisÃ©es par Stripe SSL 256 bits",
    "spot_paypal_desc": "Paiement instantanÃ© en 1 clic avec protection des acheteurs PayPal officielle",
    "spot_crypto_desc": "Paiement direct en cryptomonnaie (USDT TRC20/TON, Bitcoin et ETH) via NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) â€¢ DÃ©bit immÃ©diat en EGP au taux bancaire direct (Confirmer via *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) â€¢ DÃ©bit immÃ©diat en EGP au taux bancaire direct (Confirmer sur l'app Orange Cash)",
    "spot_egp_rate_prefix": "ðŸ¦ Taux bancaire en direct :",
    "ph_email": "vous@exemple.com",
    "ph_account": "ex. dev_xxxx ou laisser vide",
    "footer_link_gaming": "Mode Gaming Pro",
    "footer_link_economy": "SystÃ¨me de Points Gratuits",
    "footer_link_activate": "VÃ©rification de Licence",
    "footer_link_pricing": "Abonnements VIP",
    "footer_link_download": "TÃ©lÃ©charger l'App",
    "footer_link_privacy": "Politique de ConfidentialitÃ©",
    "footer_link_canary": "DÃ©claration Warrant Canary",
    "dl_ios_coming_soon": "App Store â€” BientÃ´t disponible"
  },
  "de": {
    "nav_protocols": "Protokolle",
    "nav_gaming": "Gaming",
    "nav_economy": "Punkte",
    "nav_pricing": "Preise",
    "nav_downloads": "Downloads",
    "nav_activate": "Key aktivieren",
    "nav_donate": "Spenden",
    "btn_get_zvpn": "Jetzt starten",
    "hero_badge": "${serversFormatted}+ Aktive Knoten",
    "hero_title": "Totale digitale ImmunitÃ¤t. <br><span class='highlight'>Keine Protokolle. Garantiert.</span>",
    "hero_sub": "Tarn-Tunneling auf Unternehmensniveau mit Tor Onion, VLESS Reality und Hysteria 2. Ultra-niedriger Ping fÃ¼r Esports und kostenlose Punkte-Wirtschaft.",
    "hero_cta_buy": "Lizenz kaufen",
    "hero_cta_explore": "Technik entdecken",
    "hero_cta_activate": "Lizenz aktivieren",
    "stat_servers_lbl": "Globale Highspeed-Knoten",
    "stat_countries_lbl": "LÃ¤nder & Regionen",
    "stat_speed_lbl": "Server-Uplink-Geschwindigkeit",
    "stat_latency_lbl": "Esports Ping-Latenz",
    "lic_issued_title": "Ihr ZVPN-LizenzschlÃ¼ssel",
    "lic_issued_sub": "Kopieren Sie diesen SchlÃ¼ssel und fÃ¼gen Sie ihn in die ZVPN-App auf Android oder PC ein, um sofortigen VIP-Zugriff freizuschalten.",
    "lic_btn_copy": "SchlÃ¼ssel kopieren",
    "lic_btn_verify": "Status Ã¼berprÃ¼fen",
    "demo_badge": "WebCrypto Live-Engine",
    "demo_title": "Tippen & AES-256-VerschlÃ¼sselung live sehen",
    "demo_sub": "Erleben Sie militÃ¤rische VerschlÃ¼sselung in Echtzeit, bevor Daten Ihr GerÃ¤t verlassen.",
    "demo_raw_lbl": "Klartext",
    "demo_enc_lbl": "AES-256-GCM verschlÃ¼sselt",
    "proto_badge": "Protokoll-Stack",
    "proto_title": "Entwickelt, um jede Firewall zu umgehen",
    "proto_sub": "Ãœberwinden Sie selbst strengste Zensur mit DPI-resistenten Protokollen der nÃ¤chsten Generation.",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Ahmt legitimen TLS-Verkehr bekannter Websites nach und macht Datenpakete ununterscheidbar von normalem Surfen.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "QUIC-basiertes Hochgeschwindigkeitsprotokoll, optimiert fÃ¼r Verbindungen mit hohem Paketverlust.",
    "proto_tor_title": "Tor Onion Routing",
    "proto_tor_desc": "Dreistufiges Tunneling mit UnterstÃ¼tzung fÃ¼r Snowflake- und obfs4-Bridges.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Moderne Krypto-Performance mit verschleierten Headern gegen DPI-Sperren.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "Entwickelt zur Weiterleitung Ã¼ber CDNs wie Cloudflare, ohne die Server-IP offenzulegen.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Moderner AEAD-VerschlÃ¼sselungsstandard mit voller SIP003-Plugin-UnterstÃ¼tzung.",
    "proto_psiphon_title": "Psiphon Multi-Hop-Tunnel",
    "proto_psiphon_desc": "Automatisiertes Ausweichsystem zwischen SSH, OSSH und getarntem HTTP.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "ZuverlÃ¤ssiges Enterprise-SSL-VPN fÃ¼r maximale KonnektivitÃ¤t in restriktiven Netzwerken.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "Linux Kernel Data Channel Offload fÃ¼r maximale Ãœbertragungsraten.",
    "proto_chain_title": "Multi-Hop-Proxy-Ketten",
    "proto_chain_desc": "Verketten Sie mehrere Server und Protokolle fÃ¼r ultimative AnonymitÃ¤t.",
    "game_badge": "Esports Beschleuniger",
    "game_title": "Ultra-niedriger Ping fÃ¼r Gamer",
    "game_sub": "Optimiertes Paketrouting fÃ¼r Wettkampf-Gaming mit dedizierten UDP-Puffern.",
    "game_f1": "Kernel UDP-Priorisierung",
    "game_f2": "Direktes Routing zu Gameservern",
    "game_f3": "Echtzeit-DDoS-Schutz",
    "game_f4": "Live Ping- & Jitter-Telemetrie",
    "eco_badge": "Kostenloses System",
    "eco_title": "Unbegrenzte Gratis-Punkte",
    "eco_sub": "Nutzen Sie Premium-VPN-Schutz ohne Kosten durch tÃ¤gliches Sammeln von Punkten.",
    "eco_ad_title": "Werbe-Belohnungen",
    "eco_ad_desc": "Sehen Sie sich optionale Werbung an und erhalten Sie sofort 20 Punkte pro Clip.",
    "eco_streak_title": "TÃ¤gliche Serien",
    "eco_streak_desc": "Loggen Sie sich tÃ¤glich ein und steigern Sie Ihre Belohnung auf bis zu 50 Punkte.",
    "eco_ref_title": "Freunde werben",
    "eco_ref_desc": "Laden Sie Freunde ein und erhalten Sie 50 Punkte pro Empfehlung.",
    "price_badge": "Flexible Tarife",
    "price_title": "WÃ¤hlen Sie Ihren VIP-Plan",
    "price_sub": "${serversFormatted} Server, modernste Protokolle und unbegrenzte Bandbreite mit 30 Tagen Geld-zurÃ¼ck-Garantie.",
    "plan_w_title": "WÃ¶chentlich Pro",
    "plan_w_desc": "Kurzzeit-Highspeed-Test. Perfekt fÃ¼r Reisen oder Events.",
    "plan_w_sub": "WÃ¶chentlich abgerechnet",
    "plan_m_title": "Monatlich VIP",
    "plan_m_desc": "Die beliebteste Wahl fÃ¼r tÃ¤gliches sicheres Surfen und Streaming.",
    "plan_m_sub": "Monatlich abgerechnet",
    "plan_y_title": "JÃ¤hrlich Ultimativ",
    "plan_y_desc": "Das beste Preis-Leistungs-VerhÃ¤ltnis fÃ¼r dauerhaften Schutz.",
    "plan_y_sub": "JÃ¤hrlich abgerechnet (39,99 $/Jahr)",
    "plan_best_tag": "Bester Wert",
    "plan_yp_title": "JÃ¤hrlich Plus Familie",
    "plan_yp_desc": "Vollzugriff fÃ¼r die ganze Familie inklusive 24/7 VIP-Support.",
    "plan_yp_sub": "JÃ¤hrlich abgerechnet (59,99 $/Jahr)",
    "feat_all_servers": "Zugriff auf 14.000+ globale Server",
    "feat_unlimited": "Unbegrenzte Bandbreite & Geschwindigkeit",
    "feat_gaming": "Gaming-Modus & Esports-Beschleunigung",
    "feat_vless": "VLESS, Hysteria 2 & WireGuard Protokolle",
    "feat_devices": "Unbegrenzt viele gleichzeitige GerÃ¤te",
    "feat_tor": "Tor-Bridges & Onion-Routing",
    "feat_support": "24/7 PrioritÃ¤ts-Support",
    "feat_gaming_vip": "Dedizierte VIP-Gaming-Server",
    "feat_tor_full": "VollstÃ¤ndiger Tor-Modus mit Snowflake",
    "feat_adblock": "Integrierter Werbe- & Tracker-Blocker",
    "feat_guarantee": "30 Tage Geld-zurÃ¼ck-Garantie",
    "feat_family": "Bis zu 10 Familien-Verbindungen",
    "feat_amnezia": "Exklusive AmneziaWG-UnterstÃ¼tzung",
    "feat_audit": "WÃ¶chentlicher Sicherheitsbericht",
    "btn_choose": "Plan wÃ¤hlen",
    "btn_get_yearly": "Jahresplan sichern",
    "packs_title": "ZusÃ¤tzliche Punkte-Pakete",
    "packs_sub": "Laden Sie Punkte sofort auf, um Extra-Funktionen freizuschalten.",
    "btn_buy_pts": "Punkte kaufen",
    "act_badge": "Sofort-Aktivierung",
    "act_title": "LizenzschlÃ¼ssel aktivieren",
    "act_sub": "Haben Sie einen SchlÃ¼ssel gekauft? Geben Sie ihn hier zur PrÃ¼fung ein.",
    "btn_verify_key": "PrÃ¼fen & Aktivieren",
    "dl_badge": "Kostenloser Download",
    "dl_title": "Z VPN herunterladen",
    "dl_sub": "VerfÃ¼gbar fÃ¼r alle gÃ¤ngigen Betriebssysteme.",
    "btn_dl_android": "APK herunterladen",
    "modal_sub": "Sichere End-to-End-verschlÃ¼sselte Zahlung",
    "form_email_lbl": "E-Mail-Adresse (fÃ¼r SchlÃ¼ssel-Zustellung)",
    "form_account_lbl": "Konto- / GerÃ¤te-ID (Optional)",
    "summary_total": "Gesamtbetrag:",
    "Due": "Sofort fÃ¤llig",
    "modal_security_notice": "256-Bit SSL-VerschlÃ¼sselung. Lizenz wird sofort nach BestÃ¤tigung generiert.",
    "method_stripe_title": "Kreditkarte",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Sichere Bezahlung",
    "method_crypto_title": "Krypto (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Ã„gyptische Mobile Wallets (EGP)",
    "lbl_wallet_phone": "Mobile-Wallet-Nummer (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx oder 012xxxxxxxx (oder leer lassen)",
    "hint_wallet_phone": "Direkte Abbuchung: Vodafone *9*1# anrufen, oder in der Orange Cash App bestÃ¤tigen.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "PLAN-KASSE",
    "btn_proceed_payment": "Zur sicheren Zahlung",
    "footer_col_proto": "Protokolle",
    "footer_col_feat": "Funktionen",
    "footer_col_legal": "Rechtliches & Sicherheit",
    "footer_accepted_pay": "Akzeptierte sichere Zahlungsmethoden",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "Mobile Wallet (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "Mobile Wallet (EGP)",
    "lbl_wallet_phone_vf": "Vodafone Cash Nummer (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (oder leer lassen)",
    "hint_wallet_phone_vf": "Direkte Abbuchung: *9*1# wÃ¤hlen und PIN eingeben.",
    "lbl_wallet_phone_or": "Orange Cash Nummer (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (oder leer lassen)",
    "hint_wallet_phone_or": "Direkte Abbuchung: Orange Cash App Ã¶ffnen und bestÃ¤tigen.",
    "nav_signin": "Anmelden",
    "login_title": "Bei ZVPN anmelden",
    "login_sub": "Synchronisieren Sie Lizenzen, Punkte und Favoriten auf allen GerÃ¤ten.",
    "login_guarantee": "Maximale PrivatsphÃ¤re unter strikter No-Logs-Richtlinie.",
    "acc_id_lbl": "Konto-ID:",
    "ID": "ID",
    "acc_pts_lbl": "Punktestand:",
    "acc_pts_note": "Nutzen Sie Punkte zum Verbinden oder Freischalten von VIP-Features.",
    "acc_streak_lbl": "TÃ¤gliche Serie:",
    "acc_tier_lbl": "Mitgliedschaftsstufe:",
    "acc_ref_lbl": "Empfehlungscode:",
    "acc_my_keys_title": "Meine LizenzschlÃ¼ssel:",
    "acc_redeem_title": "Code einlÃ¶sen:",
    "Account": "Konto",
    "btn_claim_streak": "Tagesbonus einfordern",
    "btn_signout": "Abmelden",
    "btn_upgrade_account": "Auf VIP upgraden",
    "btn_copy": "Kopieren",
    "btn_redeem": "EinlÃ¶sen",
    "login_or_alt": "ODER ÃœBER KONTO / KEY ZUGREIFEN",
    "btn_access": "Ã–ffnen",
    "donate_badge": "Netzwerk unterstÃ¼tzen",
    "donate_title": "Krypto-Spenden",
    "donate_sub": "Ihre Spenden finanzieren direkt ServerkapazitÃ¤ten und Bandbreite.",
    "addresses": "Adressen",
    "btn_copy_addr": "Adresse kopieren",
    "btn_show_qr": "QR-Code anzeigen",
    "donate_footer_note": "Alle Krypto-Spenden flieÃŸen direkt in den Ausbau der Infrastruktur.",
    "legal_title": "Strikte Datenschutzrichtlinie & AGB",
    "hub_badge": "âš¡ DIREKTE KONFIGURATIONSPROFILE (.OVPN / WIREGUARD)",
    "hub_title": "Hochgeschwindigkeits-Serverprofile Herunterladen",
    "hub_sub": "Laden Sie eigenstÃ¤ndige Profile fÃ¼r OpenVPN, WireGuard und VLESS herunter. Sofort mit Punkten oder kurzer Werbung freischalten.",
    "hub_open_all": "Alle ${serversFormatted} Server im Server-Hub entdecken â†’",
    "nav_configs": "Server-Hub",
    "modal_cfg_desc": "WÃ¤hlen Sie, wie Sie diese verschlÃ¼sselte Konfigurationsdatei freischalten mÃ¶chten:",
    "watch_ad_pts_txt": "Werbung ansehen (+10 Pkt)",
    "btn_watch_ad_pts": "Werbung ansehen (+10 Pkt)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ Windows SmartScreen? Klicken Sie auf <b>Weitere Informationen</b> âž” <b>Trotzdem ausfÃ¼hren</b>",
    "dl_sub_platforms": "VerfÃ¼gbar auf allen wichtigen Plattformen. Version",
    "dl_win_desc": "Windows 10 / 11 â€” 64-Bit",
    "dl_btn_win_msi": ".MSI-Installationsprogramm herunterladen",
    "dl_linux_desc": "Ubuntu Â· Debian Â· Fedora Â· Universell",
    "dl_btn_linux_deb": ".DEB herunterladen",
    "dl_btn_linux_tar": "Portabel (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey und neuer",
    "badge_coming_soon": "DemnÃ¤chst verfÃ¼gbar",
    "btn_notify_ready": "Benachrichtigen, wenn bereit",
    "dl_android_desc": "Android 8.0+ Â· ARM64 / x86_64",
    "btn_dl_apk": "Direkte APK herunterladen",
    "dl_ios_desc": "iPhone Â· iPad Â· iOS 15+",
    "badge_app_store_review": "In PrÃ¼fung im App Store",
    "dl_chrome_desc": "Chrome Â· Edge Â· Brave â€” MV3",
    "dl_btn_chrome_zip": "Erweiterung herunterladen (.zip)",
    "dl_btn_chrome_ext": "Chrome Web-Erweiterung",
    "dl_btn_mac_dmg": "macOS (DMG-Paket)",
    "dl_btn_linux_pkg": "Linux (DEB-Paket)",
    "cli_quick_install_title": "Schnellinstallation Ã¼ber Terminal (CMD / PowerShell / Bash)",
    "cli_no_browser": "Kein Browser erforderlich",
    "cli_desc": "LÃ¤dt, verifiziert und startet ZVPN automatisch Ã¼ber das Cloudflare Edge-Netzwerk.",
    "pack_starter_title": "Starter-Paket",
    "pack_pro_title": "Pro-Booster",
    "pack_ultra_title": "Ultra-Tresor",
    "cfg_profile_title": "Server-Profil",
    "cfg_unlock_ad_title": "Kostenlos mit Werbung freischalten",
    "cfg_unlock_ad_bonus": "+10 BONUS-PUNKTE",
    "cfg_unlock_ad_desc": "Sehen Sie einen kurzen Werbespot, um das Profil sofort freizuschalten und 10 Bonuspunkte zu erhalten.",
    "btn_unlock_ad": "Werbung ansehen & Kostenlos herunterladen",
    "cfg_unlock_pts_title": "Sofortige Freischaltung mit Punkten",
    "cfg_unlock_pts_balance": "Ihr Punktestand: 0 Pkt",
    "cfg_unlock_pts_desc": "5 Punkte von Ihrem Guthaben abziehen, um ohne Wartezeit herunterzuladen.",
    "btn_unlock_pts": "5 Punkte abziehen & Jetzt herunterladen",
    "legal_sec1_title": "1. Absolute Keine-Protokolle-Garantie",
    "legal_sec1_desc": "ZVPN lÃ¤uft rein auf RAM-basierten Edge-Servern. Wir speichern KEINE IP-Adressen, DNS-Abfragen oder Verkehrsdaten.",
    "legal_sec2_title": "2. Kryptografische Sicherheitsstandards",
    "legal_sec2_desc": "Alle Verbindungen sind durch ChaCha20-Poly1305 und AES-256-GCM mit Perfect Forward Secrecy geschÃ¼tzt.",
    "legal_sec3_title": "3. 30 Tage Geld-zurÃ¼ck-Garantie",
    "legal_sec3_desc": "Sollten Sie nicht zu 100% zufrieden sein, kontaktieren Sie itsbaask@gmail.com innerhalb von 30 Tagen.",
    "legal_sec4_title": "4. Richtlinie fÃ¼r akzeptable Nutzung",
    "legal_sec4_desc": "DDoS-Angriffe, automatisierter Spam und unbefugte Angriffe sind strengstens untersagt.",
    "btn_close": "SchlieÃŸen",
    "game_cluster_title": "Echtzeit-Latenz der Gaming-Cluster",
    "game_ping_badge": "Live-TCP-Ping",
    "cluster_frankfurt": "Frankfurt (Mitteleuropa)",
    "cluster_dubai": "Dubai (Nahost-Hub)",
    "cluster_singapore": "Singapur (SÃ¼dostasien)",
    "cluster_useast": "US-OstkÃ¼ste (Virginia)",
    "login_google_badge": "GOOGLE-IDENTITÃ„T",
    "acc_google_linked": "Mit Google verknÃ¼pft",
    "acc_keys_empty": "Bisher keine gekauften LizenzschlÃ¼ssel vorhanden.",
    "acc_tier_free": "KOSTENLOSE STUFE",
    "acc_tier_no_exp": "Kein Ablaufdatum",
    "acc_btn_refresh": "â†» Aktualisieren",
    "footer_brand_desc": "Die ultimative Infrastruktur fÃ¼r PrivatsphÃ¤re, Tor und E-Sport. Edge-Netzwerk ohne Protokolle und unblockierbare Tunnel.",
    "footer_cloudflare_edge": "GeschÃ¼tzt durch Cloudflare Edge Â· VerschlÃ¼sselt mit WebCrypto",
    "footer_link_zerologs": "Keine-Protokolle-Richtlinie",
    "footer_link_terms": "Nutzungsbedingungen",
    "footer_link_refund": "RÃ¼ckerstattungsrichtlinie",
    "msg_key_copied": "SchlÃ¼ssel in die Zwischenablage kopiert!",
    "msg_acc_refreshed": "Kontodaten aktualisiert!",
    "msg_ad_pts_success": "ðŸŽ‰ GlÃ¼ckwunsch! +10 Punkte wurden Ihrem Guthaben gutgeschrieben!",
    "msg_streak_success": "ðŸŽ‰ GlÃ¼ckwunsch! TÃ¤glicher Bonus beansprucht!",
    "msg_streak_already": "Heute bereits beansprucht. Schauen Sie morgen wieder vorbei!",
    "msg_enter_license": "Bitte geben Sie einen LizenzschlÃ¼ssel ein.",
    "msg_acc_id_copied": "Konto-ID in die Zwischenablage kopiert!",
    "msg_ref_copied": "Empfehlungslink kopiert!",
    "msg_signed_out": "Erfolgreich abgemeldet.",
    "msg_invalid_email": "Bitte geben Sie eine gÃ¼ltige E-Mail-Adresse ein.",
    "msg_vf_invalid": "Die Vodafone Cash Nummer muss mit 010 beginnen und 11 Ziffern lang sein.",
    "msg_or_invalid": "Die Orange Cash Nummer muss mit 012 beginnen und 11 Ziffern lang sein.",
    "msg_wallet_pending": "Zahlung Ã¼bermittelt! Die Transaktion wird in wenigen Minuten automatisch bestÃ¤tigt.",
    "msg_checkout_err": "Kaufabwicklungsfehler: ",
    "msg_gateway_err": "Anfrage an Zahlungs-Gateway fehlgeschlagen: ",
    "msg_addr_copied": "Wallet-Adresse in die Zwischenablage kopiert!",
    "msg_macos_soon": "ZVPN fÃ¼r macOS befindet sich in der finalen Paketierung. Sehr bald verfÃ¼gbar!",
    "msg_ios_soon": "ZVPN fÃ¼r iOS befindet sich in der Apple App Store PrÃ¼fung. Sehr bald verfÃ¼gbar!",
    "doc_title": "Z VPN â€“ PrivatsphÃ¤re der nÃ¤chsten Generation, Tor & Gaming",
    "pay_verified_badge": "âœ“ Zahlung erfolgreich verifiziert",
    "spot_stripe_desc": "Globale Kredit-/Debitkarten (Visa, Mastercard, Apple Pay, Google Pay) gesichert mit Stripe 256-Bit SSL",
    "spot_paypal_desc": "Sofortige 1-Klick-Zahlung mit offiziellem PayPal-KÃ¤uferschutz",
    "spot_crypto_desc": "Direkte Krypto-Zahlung mit USDT (TRC20/TON), Bitcoin & ETH Ã¼ber NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) â€¢ Sofortige EGP-Abbuchung zum Live-Bankkurs (BestÃ¤tigung via *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) â€¢ Sofortige EGP-Abbuchung zum Live-Bankkurs (BestÃ¤tigung in der Orange Cash App)",
    "spot_egp_rate_prefix": "ðŸ¦ Live-Bankwechselkurs:",
    "ph_email": "name@beispiel.de",
    "ph_account": "z.B. dev_xxxx oder leer lassen",
    "footer_link_gaming": "Pro Gaming-Modus",
    "footer_link_economy": "Kostenloses Punktesystem",
    "footer_link_activate": "LizenzÃ¼berprÃ¼fung",
    "footer_link_pricing": "VIP-Abonnements",
    "footer_link_download": "App Herunterladen",
    "footer_link_privacy": "DatenschutzerklÃ¤rung",
    "footer_link_canary": "TransparenzerklÃ¤rung (Canary)",
    "dl_ios_coming_soon": "App Store â€” DemnÃ¤chst verfÃ¼gbar"
  },
  "ru": {
    "nav_protocols": "ÐŸÑ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ñ‹",
    "nav_gaming": "Ð˜Ð³Ñ€Ñ‹",
    "nav_economy": "Ð‘Ð°Ð»Ð»Ñ‹",
    "nav_pricing": "Ð¢Ð°Ñ€Ð¸Ñ„Ñ‹",
    "nav_downloads": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ",
    "nav_activate": "ÐÐºÑ‚Ð¸Ð²Ð°Ñ†Ð¸Ñ",
    "nav_donate": "ÐŸÐ¾Ð´Ð´ÐµÑ€Ð¶Ð°Ñ‚ÑŒ",
    "btn_get_zvpn": "ÐÐ°Ñ‡Ð°Ñ‚ÑŒ",
    "hero_badge": "${serversFormatted}+ ÐÐºÑ‚Ð¸Ð²Ð½Ñ‹Ñ… ÑƒÐ·Ð»Ð¾Ð²",
    "hero_title": "ÐŸÐ¾Ð»Ð½Ñ‹Ð¹ Ñ†Ð¸Ñ„Ñ€Ð¾Ð²Ð¾Ð¹ Ð¸Ð¼Ð¼ÑƒÐ½Ð¸Ñ‚ÐµÑ‚. <br><span class='highlight'>ÐÐ¾Ð»ÑŒ Ð»Ð¾Ð³Ð¾Ð². Ð“Ð°Ñ€Ð°Ð½Ñ‚Ð¸Ñ€Ð¾Ð²Ð°Ð½Ð¾.</span>",
    "hero_sub": "Ð¡ÐºÑ€Ñ‹Ñ‚Ñ‹Ðµ Ñ‚ÑƒÐ½Ð½ÐµÐ»Ð¸ ÐºÐ¾Ñ€Ð¿Ð¾Ñ€Ð°Ñ‚Ð¸Ð²Ð½Ð¾Ð³Ð¾ ÑƒÑ€Ð¾Ð²Ð½Ñ Ð½Ð° Ð±Ð°Ð·Ðµ Tor Onion, VLESS Reality Ð¸ Hysteria 2. ÐœÐ¸Ð½Ð¸Ð¼Ð°Ð»ÑŒÐ½Ñ‹Ð¹ Ð¿Ð¸Ð½Ð³ Ð´Ð»Ñ ÐºÐ¸Ð±ÐµÑ€ÑÐ¿Ð¾Ñ€Ñ‚Ð° Ð¸ Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð°Ñ ÑÐ¸ÑÑ‚ÐµÐ¼Ð° Ð±Ð°Ð»Ð»Ð¾Ð².",
    "hero_cta_buy": "ÐšÑƒÐ¿Ð¸Ñ‚ÑŒ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸ÑŽ",
    "hero_cta_explore": "Ð¢ÐµÑ…Ð½Ð¾Ð»Ð¾Ð³Ð¸Ð¸",
    "hero_cta_activate": "ÐÐºÑ‚Ð¸Ð²Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ ÐºÐ»ÑŽÑ‡",
    "stat_servers_lbl": "Ð¡ÐºÐ¾Ñ€Ð¾ÑÑ‚Ð½Ñ‹Ðµ ÑÐµÑ€Ð²ÐµÑ€Ñ‹",
    "stat_countries_lbl": "Ð¡Ñ‚Ñ€Ð°Ð½ Ð¸ Ñ€ÐµÐ³Ð¸Ð¾Ð½Ð¾Ð²",
    "stat_speed_lbl": "ÐŸÑ€Ð¾Ð¿ÑƒÑÐºÐ½Ð°Ñ ÑÐ¿Ð¾ÑÐ¾Ð±Ð½Ð¾ÑÑ‚ÑŒ",
    "stat_latency_lbl": "ÐŸÐ¸Ð½Ð³ Ð² Ð¸Ð³Ñ€Ð°Ñ… (Ping)",
    "lic_issued_title": "Ð’Ð°Ñˆ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¾Ð½Ð½Ñ‹Ð¹ ÐºÐ»ÑŽÑ‡ ZVPN",
    "lic_issued_sub": "Ð¡ÐºÐ¾Ð¿Ð¸Ñ€ÑƒÐ¹Ñ‚Ðµ ÑÑ‚Ð¾Ñ‚ ÐºÐ»ÑŽÑ‡ Ð¸ Ð²ÑÑ‚Ð°Ð²ÑŒÑ‚Ðµ Ð² Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ ZVPN Ð½Ð° Android Ð¸Ð»Ð¸ ÐŸÐš Ð´Ð»Ñ Ð¼Ð³Ð½Ð¾Ð²ÐµÐ½Ð½Ð¾Ð³Ð¾ Ð´Ð¾ÑÑ‚ÑƒÐ¿Ð° Ðº VIP.",
    "lic_btn_copy": "Ð¡ÐºÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ ÐºÐ»ÑŽÑ‡",
    "lic_btn_verify": "ÐŸÑ€Ð¾Ð²ÐµÑ€Ð¸Ñ‚ÑŒ ÑÑ‚Ð°Ñ‚ÑƒÑ",
    "demo_badge": "WebCrypto Ð² Ñ€ÐµÐ°Ð»ÑŒÐ½Ð¾Ð¼ Ð²Ñ€ÐµÐ¼ÐµÐ½Ð¸",
    "demo_title": "Ð’Ð²ÐµÐ´Ð¸Ñ‚Ðµ Ñ‚ÐµÐºÑÑ‚ Ð¸ Ð¾Ñ†ÐµÐ½Ð¸Ñ‚Ðµ ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ðµ AES-256",
    "demo_sub": "ÐÐ°Ð±Ð»ÑŽÐ´Ð°Ð¹Ñ‚Ðµ Ñ€Ð°Ð±Ð¾Ñ‚Ñƒ Ð²Ð¾ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ñ Ð² Ñ€ÐµÐ°Ð»ÑŒÐ½Ð¾Ð¼ Ð²Ñ€ÐµÐ¼ÐµÐ½Ð¸ Ð´Ð¾ Ð¾Ñ‚Ð¿Ñ€Ð°Ð²ÐºÐ¸ Ð¿Ð°ÐºÐµÑ‚Ð¾Ð² Ñ ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²Ð°.",
    "demo_raw_lbl": "Ð˜ÑÑ…Ð¾Ð´Ð½Ñ‹Ð¹ Ñ‚ÐµÐºÑÑ‚",
    "demo_enc_lbl": "Ð¨Ð¸Ñ„Ñ€Ð¾Ñ‚ÐµÐºÑÑ‚ AES-256-GCM",
    "proto_badge": "Ð¡Ñ‚ÐµÐº Ð¿Ñ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ð¾Ð²",
    "proto_title": "Ð¡Ð¾Ð·Ð´Ð°Ð½ Ð´Ð»Ñ Ð¾Ð±Ñ…Ð¾Ð´Ð° Ð»ÑŽÐ±Ñ‹Ñ… Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²Ð¾Ðº",
    "proto_sub": "ÐŸÑ€ÐµÐ¾Ð´Ð¾Ð»ÐµÐ²Ð°Ð¹Ñ‚Ðµ ÑÐ°Ð¼ÑƒÑŽ Ð¶ÐµÑÑ‚ÐºÑƒÑŽ Ñ†ÐµÐ½Ð·ÑƒÑ€Ñƒ Ñ Ð¿Ñ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ð°Ð¼Ð¸, ÑƒÑÑ‚Ð¾Ð¹Ñ‡Ð¸Ð²Ñ‹Ð¼Ð¸ Ðº DPI-Ñ„Ð¸Ð»ÑŒÑ‚Ñ€Ð°Ñ†Ð¸Ð¸.",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "ÐœÐ°ÑÐºÐ¸Ñ€ÑƒÐµÑ‚ Ñ‚Ñ€Ð°Ñ„Ð¸Ðº Ð¿Ð¾Ð´ Ð¾Ð±Ñ‹Ñ‡Ð½Ñ‹Ðµ TLS-ÑÐµÑÑÐ¸Ð¸ Ðº Ð¿Ð¾Ð¿ÑƒÐ»ÑÑ€Ð½Ñ‹Ð¼ ÑÐ°Ð¹Ñ‚Ð°Ð¼, Ð´ÐµÐ»Ð°Ñ ÐµÐ³Ð¾ Ð½ÐµÐ¾Ñ‚Ð»Ð¸Ñ‡Ð¸Ð¼Ñ‹Ð¼ Ð¾Ñ‚ Ð²ÐµÐ±-ÑÐµÑ€Ñ„Ð¸Ð½Ð³Ð°.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Ð’Ñ‹ÑÐ¾ÐºÐ¾ÑÐºÐ¾Ñ€Ð¾ÑÑ‚Ð½Ð¾Ð¹ Ð¿Ñ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð» Ð½Ð° Ð±Ð°Ð·Ðµ QUIC, Ð¾Ð¿Ñ‚Ð¸Ð¼Ð¸Ð·Ð¸Ñ€Ð¾Ð²Ð°Ð½Ð½Ñ‹Ð¹ Ð´Ð»Ñ ÑÐµÑ‚ÐµÐ¹ Ñ Ð²Ñ‹ÑÐ¾ÐºÐ¾Ð¹ Ð¿Ð¾Ñ‚ÐµÑ€ÐµÐ¹ Ð¿Ð°ÐºÐµÑ‚Ð¾Ð².",
    "proto_tor_title": "ÐœÐ°Ñ€ÑˆÑ€ÑƒÑ‚Ð¸Ð·Ð°Ñ†Ð¸Ñ Tor Onion",
    "proto_tor_desc": "Ð¢Ñ€ÐµÑ…ÑƒÑ€Ð¾Ð²Ð½ÐµÐ²Ð¾Ðµ ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ðµ Ñ Ð¿Ð¾Ð´Ð´ÐµÑ€Ð¶ÐºÐ¾Ð¹ Ð¼Ð¾ÑÑ‚Ð¾Ð² Snowflake Ð¸ obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Ð¡Ð¾Ð²Ñ€ÐµÐ¼ÐµÐ½Ð½Ð¾Ðµ Ð±Ñ‹ÑÑ‚Ñ€Ð¾Ðµ ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ðµ Ñ Ð¾Ð±Ñ„ÑƒÑÐºÐ°Ñ†Ð¸ÐµÐ¹ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¾Ð² Ð´Ð»Ñ Ð·Ð°Ñ‰Ð¸Ñ‚Ñ‹ Ð¾Ñ‚ Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²Ð¾Ðº.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "ÐŸÑ€Ð¾ÐºÑÐ¸Ñ€Ð¾Ð²Ð°Ð½Ð¸Ðµ Ñ‡ÐµÑ€ÐµÐ· Ð³Ð»Ð¾Ð±Ð°Ð»ÑŒÐ½Ñ‹Ðµ CDN Ð²Ñ€Ð¾Ð´Ðµ Cloudflare Ð±ÐµÐ· Ñ€Ð°ÑÐºÑ€Ñ‹Ñ‚Ð¸Ñ Ñ€ÐµÐ°Ð»ÑŒÐ½Ð¾Ð³Ð¾ IP ÑÐµÑ€Ð²ÐµÑ€Ð°.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Ð¡Ð¾Ð²Ñ€ÐµÐ¼ÐµÐ½Ð½Ñ‹Ð¹ ÑÑ‚Ð°Ð½Ð´Ð°Ñ€Ñ‚ ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ñ AEAD Ñ Ð¿Ð¾Ð´Ð´ÐµÑ€Ð¶ÐºÐ¾Ð¹ Ð¿Ð»Ð°Ð³Ð¸Ð½Ð¾Ð² SIP003.",
    "proto_psiphon_title": "ÐœÐ½Ð¾Ð³Ð¾ÑƒÑ€Ð¾Ð²Ð½ÐµÐ²Ñ‹Ð¹ Ñ‚ÑƒÐ½Ð½ÐµÐ»ÑŒ Psiphon",
    "proto_psiphon_desc": "ÐÐ²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ñ‡ÐµÑÐºÐ¾Ðµ Ð¿ÐµÑ€ÐµÐºÐ»ÑŽÑ‡ÐµÐ½Ð¸Ðµ Ð¼ÐµÐ¶Ð´Ñƒ Ð¿Ñ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ð°Ð¼Ð¸ SSH, OSSH Ð¸ Ð¼Ð°ÑÐºÐ¸Ñ€Ð¾Ð²Ð°Ð½Ð½Ñ‹Ð¼ HTTP.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "ÐšÐ¾Ñ€Ð¿Ð¾Ñ€Ð°Ñ‚Ð¸Ð²Ð½Ñ‹Ð¹ SSL VPN Ð´Ð»Ñ ÑÑ‚Ð°Ð±Ð¸Ð»ÑŒÐ½Ð¾Ð³Ð¾ ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ñ Ð² ÐºÐ¾Ñ€Ð¿Ð¾Ñ€Ð°Ñ‚Ð¸Ð²Ð½Ñ‹Ñ… Ð¸ ÑƒÑ‡ÐµÐ±Ð½Ñ‹Ñ… ÑÐµÑ‚ÑÑ….",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "ÐÐ¿Ð¿Ð°Ñ€Ð°Ñ‚Ð½Ð¾Ðµ ÑƒÑÐºÐ¾Ñ€ÐµÐ½Ð¸Ðµ Ð½Ð° ÑƒÑ€Ð¾Ð²Ð½Ðµ ÑÐ´Ñ€Ð° Linux Ð´Ð»Ñ Ð¼Ð°ÐºÑÐ¸Ð¼Ð°Ð»ÑŒÐ½Ð¾Ð¹ Ð¿Ñ€Ð¾Ð¿ÑƒÑÐºÐ½Ð¾Ð¹ ÑÐ¿Ð¾ÑÐ¾Ð±Ð½Ð¾ÑÑ‚Ð¸.",
    "proto_chain_title": "ÐœÑƒÐ»ÑŒÑ‚Ð¸-Ñ…Ð¾Ð¿ Ñ†ÐµÐ¿Ð¾Ñ‡ÐºÐ¸ Ð¿Ñ€Ð¾ÐºÑÐ¸",
    "proto_chain_desc": "ÐžÐ±ÑŠÐµÐ´Ð¸Ð½ÑÐ¹Ñ‚Ðµ Ð½ÐµÑÐºÐ¾Ð»ÑŒÐºÐ¾ ÑÐµÑ€Ð²ÐµÑ€Ð¾Ð² Ð¸ Ð¿Ñ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ð¾Ð² Ð² Ñ†ÐµÐ¿Ð¾Ñ‡ÐºÑƒ Ð´Ð»Ñ Ð°Ð±ÑÐ¾Ð»ÑŽÑ‚Ð½Ð¾Ð¹ Ð°Ð½Ð¾Ð½Ð¸Ð¼Ð½Ð¾ÑÑ‚Ð¸.",
    "game_badge": "Ð£ÑÐºÐ¾Ñ€Ð¸Ñ‚ÐµÐ»ÑŒ Ð´Ð»Ñ Ð¸Ð³Ñ€",
    "game_title": "Ð£Ð»ÑŒÑ‚Ñ€Ð°Ð½Ð¸Ð·ÐºÐ¸Ð¹ Ð¿Ð¸Ð½Ð³ Ð² Ð¸Ð³Ñ€Ð°Ñ…",
    "game_sub": "ÐžÐ¿Ñ‚Ð¸Ð¼Ð¸Ð·Ð¸Ñ€Ð¾Ð²Ð°Ð½Ð½Ð°Ñ Ð¼Ð°Ñ€ÑˆÑ€ÑƒÑ‚Ð¸Ð·Ð°Ñ†Ð¸Ñ Ð´Ð»Ñ ÐºÐ¸Ð±ÐµÑ€ÑÐ¿Ð¾Ñ€Ñ‚Ð° Ñ Ð²Ñ‹Ð´ÐµÐ»ÐµÐ½Ð½Ñ‹Ð¼Ð¸ UDP-Ð±ÑƒÑ„ÐµÑ€Ð°Ð¼Ð¸ Ð¸ Ð¿Ñ€Ð¸Ð²ÑÐ·ÐºÐ¾Ð¹ Ðº ÑÐ´Ñ€Ð°Ð¼ CPU.",
    "game_f1": "ÐŸÑ€Ð¸Ð¾Ñ€Ð¸Ñ‚ÐµÐ·Ð°Ñ†Ð¸Ñ UDP Ð² ÑÐ´Ñ€Ðµ",
    "game_f2": "ÐŸÑ€ÑÐ¼Ñ‹Ðµ Ð¼Ð°Ñ€ÑˆÑ€ÑƒÑ‚Ñ‹ Ðº Ð¸Ð³Ñ€Ð¾Ð²Ñ‹Ð¼ ÑÐµÑ€Ð²ÐµÑ€Ð°Ð¼",
    "game_f3": "Ð—Ð°Ñ‰Ð¸Ñ‚Ð° Ð¾Ñ‚ DDoS Ð² Ñ€ÐµÐ°Ð»ÑŒÐ½Ð¾Ð¼ Ð²Ñ€ÐµÐ¼ÐµÐ½Ð¸",
    "game_f4": "Ð¢ÐµÐ»ÐµÐ¼ÐµÑ‚Ñ€Ð¸Ñ Ð¿Ð¸Ð½Ð³Ð° Ð¸ Ð´Ð¶Ð¸Ñ‚Ñ‚ÐµÑ€Ð°",
    "eco_badge": "Ð‘ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð°Ñ ÑÐºÐ¾Ð½Ð¾Ð¼Ð¸ÐºÐ°",
    "eco_title": "Ð‘ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ñ‹Ðµ Ð±Ð°Ð»Ð»Ñ‹ Ð±ÐµÐ· Ð¾Ð³Ñ€Ð°Ð½Ð¸Ñ‡ÐµÐ½Ð¸Ð¹",
    "eco_sub": "ÐŸÐ¾Ð»ÑŒÐ·ÑƒÐ¹Ñ‚ÐµÑÑŒ VPN Ð¿Ñ€ÐµÐ¼Ð¸ÑƒÐ¼-ÐºÐ»Ð°ÑÑÐ° Ð°Ð±ÑÐ¾Ð»ÑŽÑ‚Ð½Ð¾ Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð¾, Ð½Ð°ÐºÐ°Ð¿Ð»Ð¸Ð²Ð°Ñ Ð±Ð°Ð»Ð»Ñ‹ ÐºÐ°Ð¶Ð´Ñ‹Ð¹ Ð´ÐµÐ½ÑŒ.",
    "eco_ad_title": "Ð‘Ð°Ð»Ð»Ñ‹ Ð·Ð° Ð¿Ñ€Ð¾ÑÐ¼Ð¾Ñ‚Ñ€ Ñ€ÐµÐºÐ»Ð°Ð¼Ñ‹",
    "eco_ad_desc": "Ð¡Ð¼Ð¾Ñ‚Ñ€Ð¸Ñ‚Ðµ ÐºÐ¾Ñ€Ð¾Ñ‚ÐºÐ¸Ðµ Ñ€Ð¾Ð»Ð¸ÐºÐ¸ Ð¸ Ð¿Ð¾Ð»ÑƒÑ‡Ð°Ð¹Ñ‚Ðµ Ð¿Ð¾ 20 Ð±Ð°Ð»Ð»Ð¾Ð² Ð·Ð° ÐºÐ°Ð¶Ð´Ñ‹Ð¹ Ð¿Ñ€Ð¾ÑÐ¼Ð¾Ñ‚Ñ€.",
    "eco_streak_title": "Ð•Ð¶ÐµÐ´Ð½ÐµÐ²Ð½Ñ‹Ðµ ÑÐµÑ€Ð¸Ð¸",
    "eco_streak_desc": "Ð—Ð°Ñ…Ð¾Ð´Ð¸Ñ‚Ðµ ÐºÐ°Ð¶Ð´Ñ‹Ð¹ Ð´ÐµÐ½ÑŒ Ð¸ ÑƒÐ²ÐµÐ»Ð¸Ñ‡Ð¸Ð²Ð°Ð¹Ñ‚Ðµ Ð±Ð¾Ð½ÑƒÑ Ð´Ð¾ 50 Ð±Ð°Ð»Ð»Ð¾Ð² ÐµÐ¶ÐµÐ´Ð½ÐµÐ²Ð½Ð¾.",
    "eco_ref_title": "Ð ÐµÑ„ÐµÑ€Ð°Ð»ÑŒÐ½Ð°Ñ Ð¿Ñ€Ð¾Ð³Ñ€Ð°Ð¼Ð¼Ð°",
    "eco_ref_desc": "ÐŸÑ€Ð¸Ð³Ð»Ð°ÑˆÐ°Ð¹Ñ‚Ðµ Ð´Ñ€ÑƒÐ·ÐµÐ¹ Ð¸ Ð¿Ð¾Ð»ÑƒÑ‡Ð°Ð¹Ñ‚Ðµ Ð¿Ð¾ 50 Ð±Ð°Ð»Ð»Ð¾Ð² Ð·Ð° ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð¿Ð¾Ð»ÑŒÐ·Ð¾Ð²Ð°Ñ‚ÐµÐ»Ñ.",
    "price_badge": "Ð’Ñ‹Ð³Ð¾Ð´Ð½Ñ‹Ðµ Ñ‚Ð°Ñ€Ð¸Ñ„Ñ‹",
    "price_title": "Ð’Ñ‹Ð±ÐµÑ€Ð¸Ñ‚Ðµ VIP-Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÑƒ",
    "price_sub": "16 000+ ÑÐµÑ€Ð²ÐµÑ€Ð¾Ð², Ð¿ÐµÑ€ÐµÐ´Ð¾Ð²Ñ‹Ðµ Ð¿Ñ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ñ‹ Ð¸ Ð±ÐµÐ·Ð»Ð¸Ð¼Ð¸Ñ‚Ð½Ð°Ñ ÑÐºÐ¾Ñ€Ð¾ÑÑ‚ÑŒ Ñ Ð³Ð°Ñ€Ð°Ð½Ñ‚Ð¸ÐµÐ¹ Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‚Ð° 30 Ð´Ð½ÐµÐ¹.",
    "plan_w_title": "ÐÐµÐ´ÐµÐ»ÑŒÐ½Ñ‹Ð¹ Pro",
    "plan_w_desc": "ÐšÑ€Ð°Ñ‚ÐºÐ¾ÑÑ€Ð¾Ñ‡Ð½Ñ‹Ð¹ Ñ‚ÐµÑÑ‚ Ð½Ð° Ð¿Ð¾Ð»Ð½Ð¾Ð¹ ÑÐºÐ¾Ñ€Ð¾ÑÑ‚Ð¸. Ð˜Ð´ÐµÐ°Ð»ÑŒÐ½Ð¾ Ð´Ð»Ñ Ð¿Ð¾ÐµÐ·Ð´Ð¾Ðº.",
    "plan_w_sub": "ÐžÐ¿Ð»Ð°Ñ‚Ð° Ñ€Ð°Ð· Ð² Ð½ÐµÐ´ÐµÐ»ÑŽ",
    "plan_m_title": "ÐœÐµÑÑÑ‡Ð½Ñ‹Ð¹ VIP",
    "plan_m_desc": "Ð¡Ð°Ð¼Ñ‹Ð¹ Ð¿Ð¾Ð¿ÑƒÐ»ÑÑ€Ð½Ñ‹Ð¹ Ñ‚Ð°Ñ€Ð¸Ñ„ Ð´Ð»Ñ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾Ð³Ð¾ ÑÐµÑ€Ñ„Ð¸Ð½Ð³Ð° Ð¸ ÑÑ‚Ñ€Ð¸Ð¼Ð¸Ð½Ð³Ð°.",
    "plan_m_sub": "ÐžÐ¿Ð»Ð°Ñ‚Ð° Ñ€Ð°Ð· Ð² Ð¼ÐµÑÑÑ†",
    "plan_y_title": "Ð“Ð¾Ð´Ð¾Ð²Ð¾Ð¹ Ultimate",
    "plan_y_desc": "ÐœÐ°ÐºÑÐ¸Ð¼Ð°Ð»ÑŒÐ½Ð°Ñ Ð²Ñ‹Ð³Ð¾Ð´Ð° Ð´Ð»Ñ Ð¿Ð¾ÑÑ‚Ð¾ÑÐ½Ð½Ð¾Ð¹ Ð·Ð°Ñ‰Ð¸Ñ‚Ñ‹ Ð½Ð° Ð²ÑÐµÑ… ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²Ð°Ñ….",
    "plan_y_sub": "ÐžÐ¿Ð»Ð°Ñ‚Ð° Ñ€Ð°Ð· Ð² Ð³Ð¾Ð´ ($39.99/Ð³Ð¾Ð´)",
    "plan_best_tag": "Ð¥Ð¸Ñ‚ Ð¿Ñ€Ð¾Ð´Ð°Ð¶",
    "plan_yp_title": "Ð“Ð¾Ð´Ð¾Ð²Ð¾Ð¹ ÐŸÐ»ÑŽÑ Ð¡ÐµÐ¼ÐµÐ¹Ð½Ñ‹Ð¹",
    "plan_yp_desc": "ÐŸÐ¾Ð»Ð½Ñ‹Ð¹ Ð´Ð¾ÑÑ‚ÑƒÐ¿ Ð´Ð»Ñ Ð²ÑÐµÐ¹ ÑÐµÐ¼ÑŒÐ¸ Ñ Ð¿Ñ€ÐµÐ¼Ð¸ÑƒÐ¼-Ð¿Ð¾Ð´Ð´ÐµÑ€Ð¶ÐºÐ¾Ð¹ 24/7.",
    "plan_yp_sub": "ÐžÐ¿Ð»Ð°Ñ‚Ð° Ñ€Ð°Ð· Ð² Ð³Ð¾Ð´ ($59.99/Ð³Ð¾Ð´)",
    "feat_all_servers": "Ð”Ð¾ÑÑ‚ÑƒÐ¿ ÐºÐ¾ Ð²ÑÐµÐ¼ 16 000+ ÑÐµÑ€Ð²ÐµÑ€Ð°Ð¼",
    "feat_unlimited": "Ð‘ÐµÐ·Ð»Ð¸Ð¼Ð¸Ñ‚Ð½Ñ‹Ð¹ Ñ‚Ñ€Ð°Ñ„Ð¸Ðº Ð¸ ÑÐºÐ¾Ñ€Ð¾ÑÑ‚ÑŒ",
    "feat_gaming": "Ð˜Ð³Ñ€Ð¾Ð²Ð¾Ð¹ Ñ€ÐµÐ¶Ð¸Ð¼ Ð¸ ÐºÐ¸Ð±ÐµÑ€ÑÐ¿Ð¾Ñ€Ñ‚-ÑƒÑÐºÐ¾Ñ€ÐµÐ½Ð¸Ðµ",
    "feat_vless": "ÐŸÑ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ñ‹ VLESS, Hysteria 2 Ð¸ WireGuard",
    "feat_devices": "Ð‘ÐµÐ·Ð»Ð¸Ð¼Ð¸Ñ‚Ð½Ð¾Ðµ Ñ‡Ð¸ÑÐ»Ð¾ ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²",
    "feat_tor": "ÐœÐ¾ÑÑ‚Ñ‹ Tor Ð¸ Ð¾Ð½Ð¸Ð¾Ð½-Ð¼Ð°Ñ€ÑˆÑ€ÑƒÑ‚Ð¸Ð·Ð°Ñ†Ð¸Ñ",
    "feat_support": "ÐŸÑ€Ð¸Ð¾Ñ€Ð¸Ñ‚ÐµÑ‚Ð½Ð°Ñ Ð¿Ð¾Ð´Ð´ÐµÑ€Ð¶ÐºÐ° 24/7",
    "feat_gaming_vip": "Ð’Ñ‹Ð´ÐµÐ»ÐµÐ½Ð½Ñ‹Ðµ VIP Ð¸Ð³Ñ€Ð¾Ð²Ñ‹Ðµ ÑÐµÑ€Ð²ÐµÑ€Ñ‹",
    "feat_tor_full": "ÐŸÐ¾Ð»Ð½Ñ‹Ð¹ Ñ€ÐµÐ¶Ð¸Ð¼ Tor Ñ Ð¼Ð¾ÑÑ‚Ð°Ð¼Ð¸ Snowflake",
    "feat_adblock": "Ð’ÑÑ‚Ñ€Ð¾ÐµÐ½Ð½Ð°Ñ Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ° Ñ€ÐµÐºÐ»Ð°Ð¼Ñ‹ Ð¸ Ñ‚Ñ€ÐµÐºÐµÑ€Ð¾Ð²",
    "feat_guarantee": "Ð“Ð°Ñ€Ð°Ð½Ñ‚Ð¸Ñ Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‚Ð° ÑÑ€ÐµÐ´ÑÑ‚Ð² 30 Ð´Ð½ÐµÐ¹",
    "feat_family": "Ð”Ð¾ 10 ÑÐµÐ¼ÐµÐ¹Ð½Ñ‹Ñ… Ð¿Ð¾Ð´ÐºÐ»ÑŽÑ‡ÐµÐ½Ð¸Ð¹",
    "feat_amnezia": "Ð­ÐºÑÐºÐ»ÑŽÐ·Ð¸Ð²Ð½Ð°Ñ Ð¿Ð¾Ð´Ð´ÐµÑ€Ð¶ÐºÐ° AmneziaWG",
    "feat_audit": "Ð•Ð¶ÐµÐ½ÐµÐ´ÐµÐ»ÑŒÐ½Ñ‹Ð¹ Ð¾Ñ‚Ñ‡ÐµÑ‚ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑ‚Ð¸",
    "btn_choose": "Ð’Ñ‹Ð±Ñ€Ð°Ñ‚ÑŒ Ñ‚Ð°Ñ€Ð¸Ñ„",
    "btn_get_yearly": "ÐžÑ„Ð¾Ñ€Ð¼Ð¸Ñ‚ÑŒ Ð½Ð° Ð³Ð¾Ð´",
    "packs_title": "ÐŸÐ°ÐºÐµÑ‚Ñ‹ Ð´Ð¾Ð¿Ð¾Ð»Ð½Ð¸Ñ‚ÐµÐ»ÑŒÐ½Ñ‹Ñ… Ð±Ð°Ð»Ð»Ð¾Ð²",
    "packs_sub": "ÐŸÐ¾Ð¿Ð¾Ð»Ð½ÑÐ¹Ñ‚Ðµ Ð±Ð°Ð»Ð°Ð½Ñ Ð±Ð°Ð»Ð»Ð¾Ð² Ð´Ð»Ñ Ñ€Ð°Ð·Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ¸ ÑÐºÑÐºÐ»ÑŽÐ·Ð¸Ð²Ð½Ñ‹Ñ… Ñ„ÑƒÐ½ÐºÑ†Ð¸Ð¹.",
    "btn_buy_pts": "ÐšÑƒÐ¿Ð¸Ñ‚ÑŒ Ð±Ð°Ð»Ð»Ñ‹",
    "act_badge": "ÐœÐ³Ð½Ð¾Ð²ÐµÐ½Ð½Ð°Ñ Ð°ÐºÑ‚Ð¸Ð²Ð°Ñ†Ð¸Ñ",
    "act_title": "ÐÐºÑ‚Ð¸Ð²Ð°Ñ†Ð¸Ñ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¾Ð½Ð½Ð¾Ð³Ð¾ ÐºÐ»ÑŽÑ‡Ð°",
    "act_sub": "ÐšÑƒÐ¿Ð¸Ð»Ð¸ ÐºÐ»ÑŽÑ‡ Ð¸Ð»Ð¸ Ð¿Ð¾Ð»ÑƒÑ‡Ð¸Ð»Ð¸ Ð¿Ñ€Ð¾Ð¼Ð¾ÐºÐ¾Ð´? Ð’Ð²ÐµÐ´Ð¸Ñ‚Ðµ ÐµÐ³Ð¾ Ð·Ð´ÐµÑÑŒ Ð´Ð»Ñ Ð¿Ñ€Ð¾Ð²ÐµÑ€ÐºÐ¸.",
    "btn_verify_key": "ÐŸÑ€Ð¾Ð²ÐµÑ€Ð¸Ñ‚ÑŒ Ð¸ Ð°ÐºÑ‚Ð¸Ð²Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ",
    "dl_badge": "Ð‘ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð°Ñ Ð·Ð°Ð³Ñ€ÑƒÐ·ÐºÐ°",
    "dl_title": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ Z VPN",
    "dl_sub": "Ð”Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð¾ Ð´Ð»Ñ Ð²ÑÐµÑ… Ð¿Ð¾Ð¿ÑƒÐ»ÑÑ€Ð½Ñ‹Ñ… Ð¿Ð»Ð°Ñ‚Ñ„Ð¾Ñ€Ð¼.",
    "btn_dl_android": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ APK",
    "modal_sub": "Ð‘ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð°Ñ Ð¾Ð¿Ð»Ð°Ñ‚Ð° ÑÐ¾ ÑÐºÐ²Ð¾Ð·Ð½Ñ‹Ð¼ ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸ÐµÐ¼",
    "form_email_lbl": "Ð­Ð»ÐµÐºÑ‚Ñ€Ð¾Ð½Ð½Ð°Ñ Ð¿Ð¾Ñ‡Ñ‚Ð° (Ð´Ð»Ñ Ð¾Ñ‚Ð¿Ñ€Ð°Ð²ÐºÐ¸ ÐºÐ»ÑŽÑ‡Ð°)",
    "form_account_lbl": "ID Ð°ÐºÐºÐ°ÑƒÐ½Ñ‚Ð° / ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²Ð° (Ð½ÐµÐ¾Ð±ÑÐ·Ð°Ñ‚ÐµÐ»ÑŒÐ½Ð¾)",
    "summary_total": "Ðš Ð¾Ð¿Ð»Ð°Ñ‚Ðµ:",
    "Due": "ÐžÐ¿Ð»Ð°Ñ‚Ð° ÑÐµÐ¹Ñ‡Ð°Ñ",
    "modal_security_notice": "Ð¨Ð¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ðµ SSL 256 Ð±Ð¸Ñ‚. ÐšÐ»ÑŽÑ‡ Ð³ÐµÐ½ÐµÑ€Ð¸Ñ€ÑƒÐµÑ‚ÑÑ Ð¼Ð¾Ð¼ÐµÐ½Ñ‚Ð°Ð»ÑŒÐ½Ð¾ Ð¿Ð¾ÑÐ»Ðµ Ð¿Ð¾Ð´Ñ‚Ð²ÐµÑ€Ð¶Ð´ÐµÐ½Ð¸Ñ.",
    "method_stripe_title": "Ð‘Ð°Ð½ÐºÐ¾Ð²ÑÐºÐ°Ñ ÐºÐ°Ñ€Ñ‚Ð°",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Ð‘ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð°Ñ Ð¾Ð¿Ð»Ð°Ñ‚Ð°",
    "method_crypto_title": "ÐšÑ€Ð¸Ð¿Ñ‚Ð¾Ð²Ð°Ð»ÑŽÑ‚Ð° (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Ð•Ð³Ð¸Ð¿ÐµÑ‚ÑÐºÐ¸Ðµ ÐºÐ¾ÑˆÐµÐ»ÑŒÐºÐ¸ (EGP)",
    "lbl_wallet_phone": "ÐÐ¾Ð¼ÐµÑ€ Ð¼Ð¾Ð±Ð¸Ð»ÑŒÐ½Ð¾Ð³Ð¾ ÐºÐ¾ÑˆÐµÐ»ÑŒÐºÐ° (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx Ð¸Ð»Ð¸ 012xxxxxxxx (Ð¸Ð»Ð¸ Ð¾ÑÑ‚Ð°Ð²ÑŒÑ‚Ðµ Ð¿ÑƒÑÑ‚Ñ‹Ð¼)",
    "hint_wallet_phone": "ÐŸÑ€ÑÐ¼Ð¾Ðµ ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ: Vodafone Ð½Ð°Ð±ÐµÑ€Ð¸Ñ‚Ðµ *9*1#, Ð¸Ð»Ð¸ Ð¿Ð¾Ð´Ñ‚Ð²ÐµÑ€Ð´Ð¸Ñ‚Ðµ Ð² Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸ Orange Cash.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "ÐžÐ¤ÐžÐ ÐœÐ›Ð•ÐÐ˜Ð• ÐŸÐžÐ”ÐŸÐ˜Ð¡ÐšÐ˜",
    "btn_proceed_payment": "ÐŸÐµÑ€ÐµÐ¹Ñ‚Ð¸ Ðº Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾Ð¹ Ð¾Ð¿Ð»Ð°Ñ‚Ðµ",
    "footer_col_proto": "ÐŸÑ€Ð¾Ñ‚Ð¾ÐºÐ¾Ð»Ñ‹",
    "footer_col_feat": "Ð’Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑ‚Ð¸",
    "footer_col_legal": "ÐŸÑ€Ð°Ð²Ð¾Ð²Ð°Ñ Ð¸Ð½Ñ„Ð¾Ñ€Ð¼Ð°Ñ†Ð¸Ñ",
    "footer_accepted_pay": "ÐŸÑ€Ð¸Ð½Ð¸Ð¼Ð°ÐµÐ¼Ñ‹Ðµ ÑÐ¿Ð¾ÑÐ¾Ð±Ñ‹ Ð¾Ð¿Ð»Ð°Ñ‚Ñ‹ Ð¸ ÐºÑ€Ð¸Ð¿Ñ‚Ð¾Ð²Ð°Ð»ÑŽÑ‚Ñ‹",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "ÐœÐ¾Ð±Ð¸Ð»ÑŒÐ½Ñ‹Ð¹ ÐºÐ¾ÑˆÐµÐ»ÐµÐº (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "ÐœÐ¾Ð±Ð¸Ð»ÑŒÐ½Ñ‹Ð¹ ÐºÐ¾ÑˆÐµÐ»ÐµÐº (EGP)",
    "lbl_wallet_phone_vf": "ÐÐ¾Ð¼ÐµÑ€ Vodafone Cash (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (Ð¸Ð»Ð¸ Ð¾ÑÑ‚Ð°Ð²ÑŒÑ‚Ðµ Ð¿ÑƒÑÑ‚Ñ‹Ð¼)",
    "hint_wallet_phone_vf": "ÐŸÑ€ÑÐ¼Ð¾Ðµ ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ: Ð½Ð°Ð±ÐµÑ€Ð¸Ñ‚Ðµ *9*1# Ð¸ Ð²Ð²ÐµÐ´Ð¸Ñ‚Ðµ PIN-ÐºÐ¾Ð´.",
    "lbl_wallet_phone_or": "ÐÐ¾Ð¼ÐµÑ€ Orange Cash (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (Ð¸Ð»Ð¸ Ð¾ÑÑ‚Ð°Ð²ÑŒÑ‚Ðµ Ð¿ÑƒÑÑ‚Ñ‹Ð¼)",
    "hint_wallet_phone_or": "ÐŸÑ€ÑÐ¼Ð¾Ðµ ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ: Ð¾Ñ‚ÐºÑ€Ð¾Ð¹Ñ‚Ðµ Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Orange Cash Ð¸ Ð¿Ð¾Ð´Ñ‚Ð²ÐµÑ€Ð´Ð¸Ñ‚Ðµ.",
    "nav_signin": "Ð’Ð¾Ð¹Ñ‚Ð¸",
    "login_title": "Ð’Ñ…Ð¾Ð´ Ð² Ð°ÐºÐºÐ°ÑƒÐ½Ñ‚ ZVPN",
    "login_sub": "Ð¡Ð¸Ð½Ñ…Ñ€Ð¾Ð½Ð¸Ð·Ð¸Ñ€ÑƒÐ¹Ñ‚Ðµ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¸, Ð±Ð°Ð»Ð»Ñ‹ Ð¸ Ð¸Ð·Ð±Ñ€Ð°Ð½Ð½Ñ‹Ðµ ÑÐµÑ€Ð²ÐµÑ€Ñ‹ Ð½Ð° Ð²ÑÐµÑ… ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²Ð°Ñ….",
    "login_guarantee": "ÐŸÐ¾Ð»Ð½Ð°Ñ ÐºÐ¾Ð½Ñ„Ð¸Ð´ÐµÐ½Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾ÑÑ‚ÑŒ Ð¿Ñ€Ð¸ ÑÑ‚Ñ€Ð¾Ð³Ð¾Ð¹ Ð¿Ð¾Ð»Ð¸Ñ‚Ð¸ÐºÐµ Ð¾Ñ‚ÐºÐ°Ð·Ð° Ð¾Ñ‚ Ð»Ð¾Ð³Ð¾Ð².",
    "acc_id_lbl": "ID Ð°ÐºÐºÐ°ÑƒÐ½Ñ‚Ð°:",
    "ID": "ID",
    "acc_pts_lbl": "Ð‘Ð°Ð»Ð°Ð½Ñ Ð±Ð°Ð»Ð»Ð¾Ð²:",
    "acc_pts_note": "Ð˜ÑÐ¿Ð¾Ð»ÑŒÐ·ÑƒÐ¹Ñ‚Ðµ Ð±Ð°Ð»Ð»Ñ‹ Ð´Ð»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑŽÑ‡ÐµÐ½Ð¸Ñ Ð¸ Ñ€Ð°Ð·Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ¸ VIP-Ñ„ÑƒÐ½ÐºÑ†Ð¸Ð¹.",
    "acc_streak_lbl": "Ð¡ÐµÑ€Ð¸Ñ Ð¿Ð¾ÑÐµÑ‰ÐµÐ½Ð¸Ð¹:",
    "acc_tier_lbl": "Ð¡Ñ‚Ð°Ñ‚ÑƒÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ¸:",
    "acc_ref_lbl": "Ð ÐµÑ„ÐµÑ€Ð°Ð»ÑŒÐ½Ñ‹Ð¹ Ð¿Ñ€Ð¾Ð¼Ð¾ÐºÐ¾Ð´:",
    "acc_my_keys_title": "ÐœÐ¾Ð¸ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¾Ð½Ð½Ñ‹Ðµ ÐºÐ»ÑŽÑ‡Ð¸:",
    "acc_redeem_title": "ÐÐºÑ‚Ð¸Ð²Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ Ð¿Ñ€Ð¾Ð¼Ð¾ÐºÐ¾Ð´:",
    "Account": "ÐÐºÐºÐ°ÑƒÐ½Ñ‚",
    "btn_claim_streak": "Ð—Ð°Ð±Ñ€Ð°Ñ‚ÑŒ ÐµÐ¶ÐµÐ´Ð½ÐµÐ²Ð½Ñ‹Ð¹ Ð±Ð¾Ð½ÑƒÑ",
    "btn_signout": "Ð’Ñ‹Ð¹Ñ‚Ð¸",
    "btn_upgrade_account": "ÐŸÐµÑ€ÐµÐ¹Ñ‚Ð¸ Ð½Ð° VIP",
    "btn_copy": "ÐšÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ",
    "btn_redeem": "ÐÐºÑ‚Ð¸Ð²Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ",
    "login_or_alt": "Ð˜Ð›Ð˜ Ð’ÐžÐ™Ð¢Ð˜ ÐŸÐž ID ÐÐšÐšÐÐ£ÐÐ¢Ð / ÐšÐ›Ð®Ð§Ð£",
    "btn_access": "Ð’Ð¾Ð¹Ñ‚Ð¸",
    "donate_badge": "ÐŸÐ¾Ð´Ð´ÐµÑ€Ð¶Ð°Ñ‚ÑŒ Ð¿Ñ€Ð¾ÐµÐºÑ‚",
    "donate_title": "Ð”Ð¾Ð½Ð°Ñ‚Ñ‹ Ð² ÐºÑ€Ð¸Ð¿Ñ‚Ð¾Ð²Ð°Ð»ÑŽÑ‚Ðµ",
    "donate_sub": "Ð’ÑÐµ Ð¿Ð¾Ð¶ÐµÑ€Ñ‚Ð²Ð¾Ð²Ð°Ð½Ð¸Ñ Ð¸Ð´ÑƒÑ‚ Ð½Ð° Ð¾Ð¿Ð»Ð°Ñ‚Ñƒ ÑÐµÑ€Ð²ÐµÑ€Ð¾Ð² Ð¸ ÐºÐ°Ð½Ð°Ð»Ð¾Ð² ÑÐ²ÑÐ·Ð¸.",
    "addresses": "Ð°Ð´Ñ€ÐµÑÐ°",
    "btn_copy_addr": "Ð¡ÐºÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ Ð°Ð´Ñ€ÐµÑ",
    "btn_show_qr": "ÐŸÐ¾ÐºÐ°Ð·Ð°Ñ‚ÑŒ QR-ÐºÐ¾Ð´",
    "donate_footer_note": "ÐšÑ€Ð¸Ð¿Ñ‚Ð¾-Ð¿Ð¾Ð¶ÐµÑ€Ñ‚Ð²Ð¾Ð²Ð°Ð½Ð¸Ñ Ð½Ð°Ð¿Ñ€ÑÐ¼ÑƒÑŽ Ñ„Ð¸Ð½Ð°Ð½ÑÐ¸Ñ€ÑƒÑŽÑ‚ Ñ€Ð°ÑÑˆÐ¸Ñ€ÐµÐ½Ð¸Ðµ Ð¸Ð½Ñ„Ñ€Ð°ÑÑ‚Ñ€ÑƒÐºÑ‚ÑƒÑ€Ñ‹.",
    "legal_title": "ÐŸÐ¾Ð»Ð¸Ñ‚Ð¸ÐºÐ° ÐºÐ¾Ð½Ñ„Ð¸Ð´ÐµÐ½Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾ÑÑ‚Ð¸ Ð¸ ÑƒÑÐ»Ð¾Ð²Ð¸Ñ",
    "hub_badge": "âš¡ ÐŸÐ Ð¯ÐœÐ«Ð• ÐšÐžÐÐ¤Ð˜Ð“Ð£Ð ÐÐ¦Ð˜ÐžÐÐÐ«Ð• ÐŸÐ ÐžÐ¤Ð˜Ð›Ð˜ (.OVPN / WIREGUARD)",
    "hub_title": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ Ð’Ñ‹ÑÐ¾ÐºÐ¾ÑÐºÐ¾Ñ€Ð¾ÑÑ‚Ð½Ñ‹Ðµ ÐšÐ¾Ð½Ñ„Ð¸Ð³ÑƒÑ€Ð°Ñ†Ð¸Ð¸ Ð¡ÐµÑ€Ð²ÐµÑ€Ð¾Ð²",
    "hub_sub": "Ð¡ÐºÐ°Ñ‡Ð¸Ð²Ð°Ð¹Ñ‚Ðµ Ð°Ð²Ñ‚Ð¾Ð½Ð¾Ð¼Ð½Ñ‹Ðµ Ð¿Ñ€Ð¾Ñ„Ð¸Ð»Ð¸ Ð´Ð»Ñ OpenVPN, WireGuard Ð¸ VLESS. Ð Ð°Ð·Ð±Ð»Ð¾ÐºÐ¸Ñ€ÑƒÐ¹Ñ‚Ðµ ÑÐµÑ€Ð²ÐµÑ€ Ð·Ð° Ð±Ð°Ð»Ð»Ñ‹ Ð¸Ð»Ð¸ Ð¿Ñ€Ð¾ÑÐ¼Ð¾Ñ‚Ñ€ Ñ€ÐµÐºÐ»Ð°Ð¼Ñ‹.",
    "hub_open_all": "Ð¡Ð¼Ð¾Ñ‚Ñ€ÐµÑ‚ÑŒ Ð²ÑÐµ ${serversFormatted} ÑÐµÑ€Ð²ÐµÑ€Ð¾Ð² Ð² Ð¦ÐµÐ½Ñ‚Ñ€Ðµ Ð¡ÐµÑ€Ð²ÐµÑ€Ð¾Ð² â†’",
    "nav_configs": "Ð¡ÐµÑ€Ð²ÐµÑ€Ñ‹",
    "modal_cfg_desc": "Ð’Ñ‹Ð±ÐµÑ€Ð¸Ñ‚Ðµ ÑÐ¿Ð¾ÑÐ¾Ð± Ñ€Ð°Ð·Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ¸ Ð·Ð°ÑˆÐ¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð½Ð¾Ð³Ð¾ Ñ„Ð°Ð¹Ð»Ð° ÐºÐ¾Ð½Ñ„Ð¸Ð³ÑƒÑ€Ð°Ñ†Ð¸Ð¸:",
    "watch_ad_pts_txt": "Ð¡Ð¼Ð¾Ñ‚Ñ€ÐµÑ‚ÑŒ Ñ€ÐµÐºÐ»Ð°Ð¼Ñƒ (+10 Ð±Ð°Ð»Ð»Ð¾Ð²)",
    "btn_watch_ad_pts": "Ð¡Ð¼Ð¾Ñ‚Ñ€ÐµÑ‚ÑŒ Ñ€ÐµÐºÐ»Ð°Ð¼Ñƒ (+10 Ð±Ð°Ð»Ð»Ð¾Ð²)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ ÐŸÐ¾ÑÐ²Ð¸Ð»ÑÑ Windows SmartScreen? ÐÐ°Ð¶Ð¼Ð¸Ñ‚Ðµ <b>ÐŸÐ¾Ð´Ñ€Ð¾Ð±Ð½ÐµÐµ</b> âž” <b>Ð’Ñ‹Ð¿Ð¾Ð»Ð½Ð¸Ñ‚ÑŒ Ð² Ð»ÑŽÐ±Ð¾Ð¼ ÑÐ»ÑƒÑ‡Ð°Ðµ</b>",
    "dl_sub_platforms": "Ð”Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð¾ Ð½Ð° Ð²ÑÐµÑ… Ð¾ÑÐ½Ð¾Ð²Ð½Ñ‹Ñ… Ð¿Ð»Ð°Ñ‚Ñ„Ð¾Ñ€Ð¼Ð°Ñ…. Ð’ÐµÑ€ÑÐ¸Ñ",
    "dl_win_desc": "Windows 10 / 11 â€” 64-Ð±Ð¸Ñ‚",
    "dl_btn_win_msi": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ ÑƒÑÑ‚Ð°Ð½Ð¾Ð²Ñ‰Ð¸Ðº .MSI",
    "dl_linux_desc": "Ubuntu Â· Debian Â· Fedora Â· Ð£Ð½Ð¸Ð²ÐµÑ€ÑÐ°Ð»ÑŒÐ½Ñ‹Ð¹",
    "dl_btn_linux_deb": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ .DEB",
    "dl_btn_linux_tar": "ÐŸÐ¾Ñ€Ñ‚Ð°Ñ‚Ð¸Ð²Ð½Ñ‹Ð¹ (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey Ð¸ Ð½Ð¾Ð²ÐµÐµ",
    "badge_coming_soon": "Ð¡ÐºÐ¾Ñ€Ð¾ Ð¿Ð¾ÑÐ²Ð¸Ñ‚ÑÑ",
    "btn_notify_ready": "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð¸Ñ‚ÑŒ Ð¾ Ð³Ð¾Ñ‚Ð¾Ð²Ð½Ð¾ÑÑ‚Ð¸",
    "dl_android_desc": "Android 8.0+ Â· ARM64 / x86_64",
    "btn_dl_apk": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ Ð¿Ñ€ÑÐ¼Ð¾Ð¹ APK",
    "dl_ios_desc": "iPhone Â· iPad Â· iOS 15+",
    "badge_app_store_review": "ÐÐ° Ð¿Ñ€Ð¾Ð²ÐµÑ€ÐºÐµ Ð² App Store",
    "dl_chrome_desc": "Chrome Â· Edge Â· Brave â€” MV3",
    "dl_btn_chrome_zip": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ Ñ€Ð°ÑÑˆÐ¸Ñ€ÐµÐ½Ð¸Ðµ (.zip)",
    "dl_btn_chrome_ext": "Ð’ÐµÐ±-Ñ€Ð°ÑÑˆÐ¸Ñ€ÐµÐ½Ð¸Ðµ Chrome",
    "dl_btn_mac_dmg": "macOS (ÐŸÐ°ÐºÐµÑ‚ DMG)",
    "dl_btn_linux_pkg": "Linux (ÐŸÐ°ÐºÐµÑ‚ DEB)",
    "cli_quick_install_title": "Ð‘Ñ‹ÑÑ‚Ñ€Ð°Ñ ÑƒÑÑ‚Ð°Ð½Ð¾Ð²ÐºÐ° Ñ‡ÐµÑ€ÐµÐ· Ñ‚ÐµÑ€Ð¼Ð¸Ð½Ð°Ð» (CMD / PowerShell / Bash)",
    "cli_no_browser": "Ð‘Ñ€Ð°ÑƒÐ·ÐµÑ€ Ð½Ðµ Ñ‚Ñ€ÐµÐ±ÑƒÐµÑ‚ÑÑ",
    "cli_desc": "ÐÐ²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ñ‡ÐµÑÐºÐ¸ ÑÐºÐ°Ñ‡Ð¸Ð²Ð°ÐµÑ‚, Ð¿Ñ€Ð¾Ð²ÐµÑ€ÑÐµÑ‚ ÐºÐ¾Ð½Ñ‚Ñ€Ð¾Ð»ÑŒÐ½Ñ‹Ðµ ÑÑƒÐ¼Ð¼Ñ‹ Ð¸ Ð·Ð°Ð¿ÑƒÑÐºÐ°ÐµÑ‚ ZVPN Ñ‡ÐµÑ€ÐµÐ· ÑÐµÑ‚ÑŒ Cloudflare.",
    "pack_starter_title": "Ð¡Ñ‚Ð°Ñ€Ñ‚Ð¾Ð²Ñ‹Ð¹ Ð½Ð°Ð±Ð¾Ñ€",
    "pack_pro_title": "ÐŸÑ€Ð¾ Ð‘ÑƒÑÑ‚ÐµÑ€",
    "pack_ultra_title": "Ð£Ð»ÑŒÑ‚Ñ€Ð° Ð¥Ñ€Ð°Ð½Ð¸Ð»Ð¸Ñ‰Ðµ",
    "cfg_profile_title": "ÐŸÑ€Ð¾Ñ„Ð¸Ð»ÑŒ ÑÐµÑ€Ð²ÐµÑ€Ð°",
    "cfg_unlock_ad_title": "Ð‘ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð°Ñ Ñ€Ð°Ð·Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ° Ð·Ð° Ñ€ÐµÐºÐ»Ð°Ð¼Ñƒ",
    "cfg_unlock_ad_bonus": "+10 Ð‘ÐžÐÐ£Ð¡ÐÐ«Ð¥ Ð‘ÐÐ›Ð›ÐžÐ’",
    "cfg_unlock_ad_desc": "ÐŸÐ¾ÑÐ¼Ð¾Ñ‚Ñ€Ð¸Ñ‚Ðµ ÐºÐ¾Ñ€Ð¾Ñ‚ÐºÐ¸Ð¹ Ñ€Ð¾Ð»Ð¸Ðº, Ñ‡Ñ‚Ð¾Ð±Ñ‹ Ð¼Ð³Ð½Ð¾Ð²ÐµÐ½Ð½Ð¾ ÑÐºÐ°Ñ‡Ð°Ñ‚ÑŒ ÐºÐ¾Ð½Ñ„Ð¸Ð³ÑƒÑ€Ð°Ñ†Ð¸ÑŽ Ð¸ Ð¿Ð¾Ð»ÑƒÑ‡Ð¸Ñ‚ÑŒ 10 Ð±Ð°Ð»Ð»Ð¾Ð².",
    "btn_unlock_ad": "ÐŸÐ¾ÑÐ¼Ð¾Ñ‚Ñ€ÐµÑ‚ÑŒ Ñ€ÐµÐºÐ»Ð°Ð¼Ñƒ Ð¸ ÑÐºÐ°Ñ‡Ð°Ñ‚ÑŒ Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð¾",
    "cfg_unlock_pts_title": "ÐœÐ³Ð½Ð¾Ð²ÐµÐ½Ð½Ð°Ñ Ñ€Ð°Ð·Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ° Ð·Ð° Ð±Ð°Ð»Ð»Ñ‹",
    "cfg_unlock_pts_balance": "Ð’Ð°Ñˆ Ð±Ð°Ð»Ð°Ð½Ñ: 0 Ð±Ð°Ð»Ð»Ð¾Ð²",
    "cfg_unlock_pts_desc": "Ð¡Ð¿Ð¸ÑÐ°Ñ‚ÑŒ 5 Ð±Ð°Ð»Ð»Ð¾Ð² Ñ Ð±Ð°Ð»Ð°Ð½ÑÐ° ZVPN Ð´Ð»Ñ ÑÐºÐ°Ñ‡Ð¸Ð²Ð°Ð½Ð¸Ñ Ð±ÐµÐ· Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ñ.",
    "btn_unlock_pts": "Ð¡Ð¿Ð¸ÑÐ°Ñ‚ÑŒ 5 Ð±Ð°Ð»Ð»Ð¾Ð² Ð¸ ÑÐºÐ°Ñ‡Ð°Ñ‚ÑŒ",
    "legal_sec1_title": "1. ÐÐ±ÑÐ¾Ð»ÑŽÑ‚Ð½Ð°Ñ Ð³Ð°Ñ€Ð°Ð½Ñ‚Ð¸Ñ Ð¾Ñ‚ÑÑƒÑ‚ÑÑ‚Ð²Ð¸Ñ Ð»Ð¾Ð³Ð¾Ð² (Zero-Logs)",
    "legal_sec1_desc": "ZVPN Ñ€Ð°Ð±Ð¾Ñ‚Ð°ÐµÑ‚ Ð¸ÑÐºÐ»ÑŽÑ‡Ð¸Ñ‚ÐµÐ»ÑŒÐ½Ð¾ Ð½Ð° RAM-ÑÐµÑ€Ð²ÐµÑ€Ð°Ñ…. ÐœÑ‹ ÐÐ• ÑÐ¾Ñ…Ñ€Ð°Ð½ÑÐµÐ¼ IP-Ð°Ð´Ñ€ÐµÑÐ°, DNS-Ð·Ð°Ð¿Ñ€Ð¾ÑÑ‹ Ð¸ ÑÐµÑ‚ÐµÐ²Ð¾Ð¹ Ñ‚Ñ€Ð°Ñ„Ð¸Ðº.",
    "legal_sec2_title": "2. ÐšÑ€Ð¸Ð¿Ñ‚Ð¾Ð³Ñ€Ð°Ñ„Ð¸Ñ‡ÐµÑÐºÐ¸Ðµ ÑÑ‚Ð°Ð½Ð´Ð°Ñ€Ñ‚Ñ‹ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑ‚Ð¸",
    "legal_sec2_desc": "Ð’ÑÐµ ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ñ Ð·Ð°Ñ‰Ð¸Ñ‰ÐµÐ½Ñ‹ ÑˆÐ¸Ñ„Ñ€Ð°Ð¼Ð¸ ChaCha20-Poly1305 Ð¸ AES-256-GCM Ñ ÑÐ¾Ð²ÐµÑ€ÑˆÐµÐ½Ð½Ð¾Ð¹ Ð¿Ñ€ÑÐ¼Ð¾Ð¹ ÑÐµÐºÑ€ÐµÑ‚Ð½Ð¾ÑÑ‚ÑŒÑŽ.",
    "legal_sec3_title": "3. 30-Ð´Ð½ÐµÐ²Ð½Ð°Ñ Ð³Ð°Ñ€Ð°Ð½Ñ‚Ð¸Ñ Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‚Ð° Ð´ÐµÐ½ÐµÐ³",
    "legal_sec3_desc": "Ð•ÑÐ»Ð¸ Ð²Ñ‹ Ð½Ðµ ÑƒÐ´Ð¾Ð²Ð»ÐµÑ‚Ð²Ð¾Ñ€ÐµÐ½Ñ‹ Ð½Ð° 100%, Ð½Ð°Ð¿Ð¸ÑˆÐ¸Ñ‚Ðµ Ð½Ð° itsbaask@gmail.com Ð² Ñ‚ÐµÑ‡ÐµÐ½Ð¸Ðµ 30 Ð´Ð½ÐµÐ¹ Ð´Ð»Ñ Ð¿Ð¾Ð»Ð½Ð¾Ð³Ð¾ Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‚Ð° ÑÑ€ÐµÐ´ÑÑ‚Ð².",
    "legal_sec4_title": "4. ÐŸÑ€Ð°Ð²Ð¸Ð»Ð° Ð´Ð¾Ð¿ÑƒÑÑ‚Ð¸Ð¼Ð¾Ð³Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑŒÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
    "legal_sec4_desc": "Ð—Ð°Ð¿Ñ€ÐµÑ‰ÐµÐ½Ñ‹ DDoS-Ð°Ñ‚Ð°ÐºÐ¸, Ð¼Ð°ÑÑÐ¾Ð²Ð°Ñ Ñ€Ð°ÑÑÑ‹Ð»ÐºÐ° ÑÐ¿Ð°Ð¼Ð° Ð¸ Ð½ÐµÑÐ°Ð½ÐºÑ†Ð¸Ð¾Ð½Ð¸Ñ€Ð¾Ð²Ð°Ð½Ð½Ñ‹Ðµ Ð¿Ñ€Ð¾Ð½Ð¸ÐºÐ½Ð¾Ð²ÐµÐ½Ð¸Ñ.",
    "btn_close": "Ð—Ð°ÐºÑ€Ñ‹Ñ‚ÑŒ",
    "game_cluster_title": "ÐŸÐ¸Ð½Ð³ Ð¸Ð³Ñ€Ð¾Ð²Ñ‹Ñ… ÐºÐ»Ð°ÑÑ‚ÐµÑ€Ð¾Ð² Ð² Ñ€ÐµÐ°Ð»ÑŒÐ½Ð¾Ð¼ Ð²Ñ€ÐµÐ¼ÐµÐ½Ð¸",
    "game_ping_badge": "Ð–Ð¸Ð²Ð¾Ð¹ TCP Ð¿Ð¸Ð½Ð³",
    "cluster_frankfurt": "Ð¤Ñ€Ð°Ð½ÐºÑ„ÑƒÑ€Ñ‚ (Ð¦ÐµÐ½Ñ‚Ñ€Ð°Ð»ÑŒÐ½Ð°Ñ Ð•Ð²Ñ€Ð¾Ð¿Ð°)",
    "cluster_dubai": "Ð”ÑƒÐ±Ð°Ð¹ (Ð‘Ð»Ð¸Ð¶Ð½Ð¸Ð¹ Ð’Ð¾ÑÑ‚Ð¾Ðº)",
    "cluster_singapore": "Ð¡Ð¸Ð½Ð³Ð°Ð¿ÑƒÑ€ (Ð®Ð’Ð)",
    "cluster_useast": "Ð’Ð¾ÑÑ‚Ð¾Ðº Ð¡Ð¨Ð (Ð’Ð¸Ñ€Ð´Ð¶Ð¸Ð½Ð¸Ñ)",
    "login_google_badge": "ÐÐšÐšÐÐ£ÐÐ¢ GOOGLE",
    "acc_google_linked": "Ð¡Ð²ÑÐ·Ð°Ð½Ð¾ Ñ Google",
    "acc_keys_empty": "ÐšÑƒÐ¿Ð»ÐµÐ½Ð½Ñ‹Ñ… ÐºÐ»ÑŽÑ‡ÐµÐ¹ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¹ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ‚.",
    "acc_tier_free": "Ð‘Ð•Ð¡ÐŸÐ›ÐÐ¢ÐÐ«Ð™ Ð¢ÐÐ Ð˜Ð¤",
    "acc_tier_no_exp": "Ð‘ÐµÐ· ÑÑ€Ð¾ÐºÐ° Ð¾ÐºÐ¾Ð½Ñ‡Ð°Ð½Ð¸Ñ",
    "acc_btn_refresh": "â†» ÐžÐ±Ð½Ð¾Ð²Ð¸Ñ‚ÑŒ",
    "footer_brand_desc": "Ð£Ð»ÑŒÑ‚Ð¸Ð¼Ð°Ñ‚Ð¸Ð²Ð½Ð°Ñ Ð¸Ð½Ñ„Ñ€Ð°ÑÑ‚Ñ€ÑƒÐºÑ‚ÑƒÑ€Ð° Ð´Ð»Ñ Ð¿Ñ€Ð¸Ð²Ð°Ñ‚Ð½Ð¾ÑÑ‚Ð¸, Tor Ð¸ ÐºÐ¸Ð±ÐµÑ€ÑÐ¿Ð¾Ñ€Ñ‚Ð°. Ð¡ÐµÑ‚ÑŒ Ð±ÐµÐ· Ð»Ð¾Ð³Ð¾Ð² Ð¸ ÑƒÑÑ‚Ð¾Ð¹Ñ‡Ð¸Ð²Ñ‹Ðµ Ðº Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ°Ð¼ Ñ‚ÑƒÐ½Ð½ÐµÐ»Ð¸.",
    "footer_cloudflare_edge": "Ð—Ð°Ñ‰Ð¸Ñ‰ÐµÐ½Ð¾ ÑÐµÑ‚ÑŒÑŽ Cloudflare Edge Â· Ð¨Ð¸Ñ„Ñ€Ð¾Ð²Ð°Ð½Ð¸Ðµ WebCrypto",
    "footer_link_zerologs": "ÐŸÐ¾Ð»Ð¸Ñ‚Ð¸ÐºÐ° Ð±ÐµÐ· Ð»Ð¾Ð³Ð¾Ð²",
    "footer_link_terms": "Ð£ÑÐ»Ð¾Ð²Ð¸Ñ Ð¾Ð±ÑÐ»ÑƒÐ¶Ð¸Ð²Ð°Ð½Ð¸Ñ",
    "footer_link_refund": "ÐŸÐ¾Ð»Ð¸Ñ‚Ð¸ÐºÐ° Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‚Ð°",
    "msg_key_copied": "ÐšÐ»ÑŽÑ‡ ÑÐºÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ð½ Ð² Ð±ÑƒÑ„ÐµÑ€ Ð¾Ð±Ð¼ÐµÐ½Ð°!",
    "msg_acc_refreshed": "Ð”Ð°Ð½Ð½Ñ‹Ðµ Ð°ÐºÐºÐ°ÑƒÐ½Ñ‚Ð° Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ñ‹!",
    "msg_ad_pts_success": "ðŸŽ‰ ÐŸÐ¾Ð·Ð´Ñ€Ð°Ð²Ð»ÑÐµÐ¼! +10 Ð±Ð°Ð»Ð»Ð¾Ð² Ð·Ð°Ñ‡Ð¸ÑÐ»ÐµÐ½Ð¾ Ð½Ð° Ð²Ð°Ñˆ Ð±Ð°Ð»Ð°Ð½Ñ!",
    "msg_streak_success": "ðŸŽ‰ ÐŸÐ¾Ð·Ð´Ñ€Ð°Ð²Ð»ÑÐµÐ¼! Ð•Ð¶ÐµÐ´Ð½ÐµÐ²Ð½Ñ‹Ð¹ Ð±Ð¾Ð½ÑƒÑ Ð¿Ð¾Ð»ÑƒÑ‡ÐµÐ½!",
    "msg_streak_already": "Ð‘Ð¾Ð½ÑƒÑ ÑÐµÐ³Ð¾Ð´Ð½Ñ ÑƒÐ¶Ðµ Ð¿Ð¾Ð»ÑƒÑ‡ÐµÐ½. Ð—Ð°Ñ…Ð¾Ð´Ð¸Ñ‚Ðµ Ð·Ð°Ð²Ñ‚Ñ€Ð°!",
    "msg_enter_license": "ÐŸÐ¾Ð¶Ð°Ð»ÑƒÐ¹ÑÑ‚Ð°, Ð²Ð²ÐµÐ´Ð¸Ñ‚Ðµ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¾Ð½Ð½Ñ‹Ð¹ ÐºÐ»ÑŽÑ‡.",
    "msg_acc_id_copied": "ID Ð°ÐºÐºÐ°ÑƒÐ½Ñ‚Ð° ÑÐºÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ð½ Ð² Ð±ÑƒÑ„ÐµÑ€ Ð¾Ð±Ð¼ÐµÐ½Ð°!",
    "msg_ref_copied": "Ð ÐµÑ„ÐµÑ€Ð°Ð»ÑŒÐ½Ð°Ñ ÑÑÑ‹Ð»ÐºÐ° ÑÐºÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ð½Ð°!",
    "msg_signed_out": "Ð’Ñ‹ ÑƒÑÐ¿ÐµÑˆÐ½Ð¾ Ð²Ñ‹ÑˆÐ»Ð¸ Ð¸Ð· ÑÐ¸ÑÑ‚ÐµÐ¼Ñ‹.",
    "msg_invalid_email": "ÐŸÐ¾Ð¶Ð°Ð»ÑƒÐ¹ÑÑ‚Ð°, Ð²Ð²ÐµÐ´Ð¸Ñ‚Ðµ ÐºÐ¾Ñ€Ñ€ÐµÐºÑ‚Ð½Ñ‹Ð¹ Ð°Ð´Ñ€ÐµÑ ÑÐ»ÐµÐºÑ‚Ñ€Ð¾Ð½Ð½Ð¾Ð¹ Ð¿Ð¾Ñ‡Ñ‚Ñ‹.",
    "msg_vf_invalid": "ÐÐ¾Ð¼ÐµÑ€ Vodafone Cash Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð½Ð°Ñ‡Ð¸Ð½Ð°Ñ‚ÑŒÑÑ Ñ 010 Ð¸ ÑÐ¾Ð´ÐµÑ€Ð¶Ð°Ñ‚ÑŒ 11 Ñ†Ð¸Ñ„Ñ€.",
    "msg_or_invalid": "ÐÐ¾Ð¼ÐµÑ€ Orange Cash Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð½Ð°Ñ‡Ð¸Ð½Ð°Ñ‚ÑŒÑÑ Ñ 012 Ð¸ ÑÐ¾Ð´ÐµÑ€Ð¶Ð°Ñ‚ÑŒ 11 Ñ†Ð¸Ñ„Ñ€.",
    "msg_wallet_pending": "ÐŸÐ»Ð°Ñ‚ÐµÐ¶ Ð¾Ñ‚Ð¿Ñ€Ð°Ð²Ð»ÐµÐ½! Ð¢Ñ€Ð°Ð½Ð·Ð°ÐºÑ†Ð¸Ñ Ð¿Ð¾Ð´Ñ‚Ð²ÐµÑ€Ð´Ð¸Ñ‚ÑÑ Ð°Ð²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ñ‡ÐµÑÐºÐ¸ Ñ‡ÐµÑ€ÐµÐ· Ð½ÐµÑÐºÐ¾Ð»ÑŒÐºÐ¾ Ð¼Ð¸Ð½ÑƒÑ‚.",
    "msg_checkout_err": "ÐžÑˆÐ¸Ð±ÐºÐ° Ð¾Ð¿Ð»Ð°Ñ‚Ñ‹: ",
    "msg_gateway_err": "Ð¡Ð±Ð¾Ð¹ ÑˆÐ»ÑŽÐ·Ð° Ð¾Ð¿Ð»Ð°Ñ‚Ñ‹: ",
    "msg_addr_copied": "ÐÐ´Ñ€ÐµÑ ÐºÐ¾ÑˆÐµÐ»ÑŒÐºÐ° ÑÐºÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ð½!",
    "msg_macos_soon": "ZVPN Ð´Ð»Ñ macOS Ð½Ð° Ñ„Ð¸Ð½Ð°Ð»ÑŒÐ½Ð¾Ð¹ ÑÑ‚Ð°Ð´Ð¸Ð¸ ÑÐ±Ð¾Ñ€ÐºÐ¸. Ð‘ÑƒÐ´ÐµÑ‚ Ð´Ð¾ÑÑ‚ÑƒÐ¿ÐµÐ½ ÑÐ¾Ð²ÑÐµÐ¼ ÑÐºÐ¾Ñ€Ð¾!",
    "msg_ios_soon": "ZVPN Ð´Ð»Ñ iOS Ð¿Ñ€Ð¾Ñ…Ð¾Ð´Ð¸Ñ‚ Ð¼Ð¾Ð´ÐµÑ€Ð°Ñ†Ð¸ÑŽ Ð² App Store. Ð‘ÑƒÐ´ÐµÑ‚ Ð´Ð¾ÑÑ‚ÑƒÐ¿ÐµÐ½ ÑÐ¾Ð²ÑÐµÐ¼ ÑÐºÐ¾Ñ€Ð¾!",
    "doc_title": "Z VPN â€“ ÐŸÑ€Ð¸Ð²Ð°Ñ‚Ð½Ð¾ÑÑ‚ÑŒ Ð½Ð¾Ð²Ð¾Ð³Ð¾ Ð¿Ð¾ÐºÐ¾Ð»ÐµÐ½Ð¸Ñ, Tor Ð¸ Ð“ÐµÐ¹Ð¼Ð¸Ð½Ð³",
    "pay_verified_badge": "âœ“ ÐŸÐ»Ð°Ñ‚ÐµÐ¶ ÑƒÑÐ¿ÐµÑˆÐ½Ð¾ Ð¿Ð¾Ð´Ñ‚Ð²ÐµÑ€Ð¶Ð´ÐµÐ½",
    "spot_stripe_desc": "ÐœÐµÐ¶Ð´ÑƒÐ½Ð°Ñ€Ð¾Ð´Ð½Ñ‹Ðµ ÐºÐ°Ñ€Ñ‚Ñ‹ (Visa, Mastercard, Apple Pay, Google Pay), Ð·Ð°Ñ‰Ð¸Ñ‚Ð° Stripe 256-Ð±Ð¸Ñ‚ SSL",
    "spot_paypal_desc": "ÐœÐ³Ð½Ð¾Ð²ÐµÐ½Ð½Ð°Ñ Ð¾Ð¿Ð»Ð°Ñ‚Ð° Ð² 1 ÐºÐ»Ð¸Ðº Ñ Ð¾Ñ„Ð¸Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾Ð¹ Ð·Ð°Ñ‰Ð¸Ñ‚Ð¾Ð¹ Ð¿Ð¾ÐºÑƒÐ¿Ð°Ñ‚ÐµÐ»ÐµÐ¹ PayPal",
    "spot_crypto_desc": "ÐŸÑ€ÑÐ¼Ð°Ñ Ð¾Ð¿Ð»Ð°Ñ‚Ð° ÐºÑ€Ð¸Ð¿Ñ‚Ð¾Ð²Ð°Ð»ÑŽÑ‚Ð¾Ð¹ USDT (TRC20/TON), Bitcoin Ð¸ ETH Ñ‡ÐµÑ€ÐµÐ· NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) â€¢ Ð¡Ð¿Ð¸ÑÐ°Ð½Ð¸Ðµ Ð² EGP Ð¿Ð¾ Ð¾Ñ„Ð¸Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾Ð¼Ñƒ ÐºÑƒÑ€ÑÑƒ Ð¦Ð‘ (ÐŸÐ¾Ð´Ñ‚Ð²ÐµÑ€Ð¶Ð´ÐµÐ½Ð¸Ðµ *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) â€¢ Ð¡Ð¿Ð¸ÑÐ°Ð½Ð¸Ðµ Ð² EGP Ð¿Ð¾ Ð¾Ñ„Ð¸Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾Ð¼Ñƒ ÐºÑƒÑ€ÑÑƒ Ð¦Ð‘ (ÐŸÐ¾Ð´Ñ‚Ð²ÐµÑ€Ð¶Ð´ÐµÐ½Ð¸Ðµ Ð² Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸ Orange)",
    "spot_egp_rate_prefix": "ðŸ¦ ÐžÑ„Ð¸Ñ†Ð¸Ð°Ð»ÑŒÐ½Ñ‹Ð¹ ÐºÑƒÑ€Ñ Ð¦Ð‘:",
    "ph_email": "name@example.com",
    "ph_account": "Ð½Ð°Ð¿Ñ€. dev_xxxx Ð¸Ð»Ð¸ Ð¾ÑÑ‚Ð°Ð²ÑŒÑ‚Ðµ Ð¿ÑƒÑÑ‚Ñ‹Ð¼",
    "footer_link_gaming": "Ð˜Ð³Ñ€Ð¾Ð²Ð¾Ð¹ Ñ€ÐµÐ¶Ð¸Ð¼ Pro",
    "footer_link_economy": "Ð¡Ð¸ÑÑ‚ÐµÐ¼Ð° Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ñ‹Ñ… Ð±Ð°Ð»Ð»Ð¾Ð²",
    "footer_link_activate": "ÐŸÑ€Ð¾Ð²ÐµÑ€ÐºÐ° Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¸",
    "footer_link_pricing": "VIP-Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ¸",
    "footer_link_download": "Ð¡ÐºÐ°Ñ‡Ð°Ñ‚ÑŒ Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
    "footer_link_privacy": "ÐŸÐ¾Ð»Ð¸Ñ‚Ð¸ÐºÐ° ÐºÐ¾Ð½Ñ„Ð¸Ð´ÐµÐ½Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾ÑÑ‚Ð¸",
    "footer_link_canary": "Ð¡Ð²Ð¸Ð´ÐµÑ‚ÐµÐ»ÑŒÑÑ‚Ð²Ð¾ Ð¿Ñ€Ð¾Ð·Ñ€Ð°Ñ‡Ð½Ð¾ÑÑ‚Ð¸ (Canary)",
    "dl_ios_coming_soon": "App Store â€” Ð¡ÐºÐ¾Ñ€Ð¾"
  },
  "zh": {
    "nav_protocols": "åè®®",
    "nav_gaming": "æ¸¸æˆ",
    "nav_economy": "ç§¯åˆ†",
    "nav_pricing": "å®šä»·",
    "nav_downloads": "ä¸‹è½½",
    "nav_activate": "æ¿€æ´»ç ",
    "nav_donate": "èµžåŠ©",
    "btn_get_zvpn": "ç«‹å³å¼€å§‹",
    "hero_badge": "${serversFormatted}+ å…¨çƒæ´»è·ƒèŠ‚ç‚¹",
    "hero_title": "å…¨æ–¹ä½æ•°å­—å…ç–«ã€‚ <br><span class='highlight'>ç»å¯¹é›¶æ—¥å¿—æ‰¿è¯ºã€‚</span>",
    "hero_sub": "åŸºäºŽ Tor æ´‹è‘±ç½‘ç»œã€VLESS Reality ä¸Ž Hysteria 2 æ‰“é€ çš„ä¼ä¸šçº§éšå½¢éš§é“ã€‚è¶…ä½Žå»¶è¿Ÿç”µç«žä¸“çº¿ï¼Œç»“åˆé›¶é—¨æ§›å…è´¹ç§¯åˆ†ç”Ÿæ€ã€‚",
    "hero_cta_buy": "è´­ä¹°æŽˆæƒ",
    "hero_cta_explore": "äº†è§£æŠ€æœ¯æž¶æž„",
    "hero_cta_activate": "æ¿€æ´»æŽˆæƒç ",
    "stat_servers_lbl": "å…¨çƒé«˜é€ŸèŠ‚ç‚¹",
    "stat_countries_lbl": "è¦†ç›–å›½å®¶ä¸Žåœ°åŒº",
    "stat_speed_lbl": "å•èŠ‚ç‚¹ä¸Šè¡Œå¸¦å®½",
    "stat_latency_lbl": "ç”µç«žä¸“çº¿å»¶è¿Ÿ (Ping)",
    "lic_issued_title": "æ‚¨çš„ ZVPN æŽˆæƒå¯†é’¥",
    "lic_issued_sub": "å¤åˆ¶æ­¤å¯†é’¥å¹¶åœ¨ Android æˆ–ç”µè„‘ç«¯ ZVPN å®¢æˆ·ç«¯ä¸­ç²˜è´´ï¼Œå³å¯ç«‹å³è§£é”æ— é™åˆ¶ VIP æƒé™ã€‚",
    "lic_btn_copy": "å¤åˆ¶æŽˆæƒç ",
    "lic_btn_verify": "éªŒè¯çŠ¶æ€",
    "demo_badge": "å®žæ—¶ WebCrypto å¼•æ“Ž",
    "demo_title": "å®žæ—¶è¾“å…¥å¹¶ä½“éªŒ AES-256 åŠ å¯†",
    "demo_sub": "åœ¨æ•°æ®åŒ…ç¦»å¼€æ‚¨çš„è®¾å¤‡å‰ï¼Œäº²èº«ä½“éªŒå†›å·¥çº§é«˜å¼ºåº¦åŠ å¯†è®¡ç®—ã€‚",
    "demo_raw_lbl": "åŽŸå§‹æ˜Žæ–‡",
    "demo_enc_lbl": "AES-256-GCM å¯†æ–‡",
    "proto_badge": "å‰æ²¿åè®®çŸ©é˜µ",
    "proto_title": "ä¸“ä¸ºç©¿é€ä»»ä½•æ·±åº¦å°é”è€Œè®¾è®¡",
    "proto_sub": "é‡‡ç”¨ä¸‹ä¸€ä»£æŠ— DPIï¼ˆæ·±åº¦åŒ…æ£€æµ‹ï¼‰åè®®ï¼Œä»Žå®¹åº”å¯¹ä¸¥è‹›çš„ç½‘ç»œå®¡æŸ¥çŽ¯å¢ƒã€‚",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "å®Œç¾Žä¼ªè£…æˆè®¿é—®ä¸»æµç½‘ç«™çš„åˆæ³• TLS æµé‡ï¼Œä»Žæµé‡ç‰¹å¾ä¸Šæ— æ³•ä¸Žæ­£å¸¸ç½‘é¡µæµè§ˆåŒºåˆ†ã€‚",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "åŸºäºŽ QUIC åè®®é‡æž„å¼€å‘ï¼Œå³ä½¿åœ¨ä¸¥é‡ä¸¢åŒ…ä¸Žæ¶åŠ£ç½‘ç»œçŽ¯å¢ƒä¸‹ä»èƒ½ç»´æŒæ»¡é€Ÿè¿è¡Œã€‚",
    "proto_tor_title": "Tor æ´‹è‘±ä¸‰è·³è·¯ç”±",
    "proto_tor_desc": "åŽŸç”Ÿé›†æˆ Snowflake ä¸Ž obfs4 ç½‘æ¡¥ï¼Œå®žçŽ°çœŸæ­£çš„æ·±å±‚åŒ¿åé€šä¿¡ã€‚",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "æžè‡´æ€§èƒ½çš„çŽ°ä»£åŠ å¯†æž¶æž„ï¼Œå¼•å…¥æ··æ·†æŠ¥å¤´æœ‰æ•ˆè§„é¿é˜²ç«å¢™è¯†åˆ«ã€‚",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "æ”¯æŒé€šè¿‡ Cloudflare ç­‰å…¨çƒçŸ¥å CDN è¿›è¡Œåå‘ä»£ç†ï¼Œéšè—çœŸå®žæºç«™æœåŠ¡å™¨ IPã€‚",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "çŽ°ä»£ AEAD åŠ å¯†æ ‡å‡†ï¼Œå…¨æ–¹ä½æ”¯æŒ SIP003 æ’ä»¶ç”Ÿæ€ã€‚",
    "proto_psiphon_title": "èµ›é£Žå¤šå±‚å†—ä½™éš§é“",
    "proto_psiphon_desc": "åœ¨ SSHã€OSSH å’Œæ··æ·† HTTP ä¹‹é—´æ™ºèƒ½æ•…éšœè½¬ç§»ï¼Œç¡®ä¿æŒç»­å¯ç”¨ã€‚",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "ä¼ä¸šçº§ SSL VPN æ¨¡æ‹Ÿæ–¹æ¡ˆï¼Œåœ¨å—é™åŠžå…¬æˆ–æ ¡å›­ç½‘ç»œä¸­å…·å¤‡é«˜ç©¿é€åŠ›ã€‚",
    "proto_openvpn_title": "OpenVPN DCO å†…æ ¸åŠ é€Ÿ",
    "proto_openvpn_desc": "Linux å†…æ ¸çº§æ•°æ®é€šé“å¸è½½æŠ€æœ¯ï¼Œå½»åº•æ¶ˆé™¤ç”¨æˆ·æ€ä¼ è¾“ç“¶é¢ˆã€‚",
    "proto_chain_title": "å¤šè·³é“¾å¼ä»£ç†",
    "proto_chain_desc": "è·¨åè®®ã€è·¨èŠ‚ç‚¹ä¸²è”å¤šè·³ä»£ç†ï¼Œå®žçŽ°æ— æ‡ˆå¯å‡»çš„å®‰å…¨éšç§å±éšœã€‚",
    "game_badge": "ç”µç«žçº§æ¸¸æˆåŠ é€Ÿå™¨",
    "game_title": "ä¸ºç«žæŠ€æ¸¸æˆæ‰“é€ çš„æžé™è¶…ä½Žå»¶è¿Ÿ",
    "game_sub": "é’ˆå¯¹ä¸»æµç«žæŠ€ç½‘æ¸¸æ·±åº¦ä¼˜åŒ–è·¯ç”±ç­–ç•¥ï¼Œç»“åˆ CPU äº²å’Œæ€§ä¸Žä¸“å±ž UDP ç¼“å­˜åŒºè°ƒä¼˜ã€‚",
    "game_f1": "Linux å†…æ ¸ UDP ä¼˜å…ˆè°ƒåº¦",
    "game_f2": "ç›´è¿žå…¨çƒçƒ­é—¨æ¸¸æˆæœåŠ¡å™¨",
    "game_f3": "å®žæ—¶æŠ— DDoS æ”»å‡»é˜²å¾¡",
    "game_f4": "å®žæ—¶ Ping ä¸ŽæŠ–åŠ¨é¥æµ‹",
    "eco_badge": "é›¶èŠ±è´¹è‡ªç”±ç”Ÿæ€",
    "eco_title": "æ— é—¨æ§›å…è´¹èŽ·å–æµ·é‡ç§¯åˆ†",
    "eco_sub": "æ¯å¤©é€šè¿‡ç­¾åˆ°ä¸Žåˆ†äº«å³å¯èµšå–ç§¯åˆ†ï¼Œé›¶å…ƒäº«å—é¡¶çº§ VPN åŠ å¯†ä¿æŠ¤ã€‚",
    "eco_ad_title": "æ¿€åŠ±å¹¿å‘Šå¥–åŠ±",
    "eco_ad_desc": "è‡ªç”±è§‚çœ‹æ¿€åŠ±è§†é¢‘ï¼Œæ¯æ¬¡è§‚çœ‹ç«‹å³èµ é€ 20 ç§¯åˆ†ã€‚",
    "eco_streak_title": "æ¯æ—¥è¿žç»­ç­¾åˆ°",
    "eco_streak_desc": "æ¯å¤©ä¸Šçº¿ç­¾åˆ°å³å¯ç¿»å€å¥–åŠ±ï¼Œæ¯æ—¥æœ€é«˜å¯é¢† 50 ç§¯åˆ†ã€‚",
    "eco_ref_title": "å¥½å‹é‚€è¯·è¿”åˆ©",
    "eco_ref_desc": "åˆ†äº«æ‚¨çš„ä¸“å±žé‚€è¯·ç ï¼Œæ¯æˆåŠŸé‚€è¯·ä¸€ä½å¥½å‹ç«‹äº« 50 ç§¯åˆ†å¥–åŠ±ã€‚",
    "price_badge": "çµæ´»å¥—é¤",
    "price_title": "é€‰æ‹©å°Šäº« VIP å¥—é¤",
    "price_sub": "è§£é”å…¨éƒ¨ ${serversFormatted} æœåŠ¡å™¨ã€æ¬¡ä¸–ä»£åè®®ä¸Žæ— ä¸Šé™æžé€Ÿä½“éªŒï¼Œäº«æœ‰ 30 å¤©æ— å¿§é€€æ¬¾ä¿éšœã€‚",
    "plan_w_title": "å‘¨åº¦ä½“éªŒ Pro",
    "plan_w_desc": "çŸ­æœŸæžé€Ÿä½“éªŒï¼Œéžå¸¸é€‚åˆçŸ­æœŸå·®æ—…æˆ–ä¸´æ—¶æµ·å¤–è®¿é—®ã€‚",
    "plan_w_sub": "æŒ‰å‘¨ç»“ç®—",
    "plan_m_title": "æœˆåº¦å°Šäº« VIP",
    "plan_m_desc": "æœ€å—ç”¨æˆ·æ¬¢è¿Žçš„å¥—é¤ï¼Œæ»¡è¶³æ—¥å¸¸å®‰å…¨å†²æµªä¸Ž 4K é«˜æ¸…æµåª’ä½“æ’­æ”¾éœ€æ±‚ã€‚",
    "plan_m_sub": "æŒ‰æœˆç»“ç®—",
    "plan_y_title": "å¹´åº¦æ——èˆ°ç‰ˆ",
    "plan_y_desc": "æ€§ä»·æ¯”ä¹‹çŽ‹ï¼Œä¸ºå…¨å®¶æ‰€æœ‰ç»ˆç«¯æä¾›å…¨å¹´ä¸é—´æ–­çš„é¡¶çº§éšç§é˜²æŠ¤ã€‚",
    "plan_y_sub": "æŒ‰å¹´ç»“ç®— ($39.99/å¹´)",
    "plan_best_tag": "è¶…å€¼æŽ¨è",
    "plan_yp_title": "å¹´åº¦å°Šäº«å®¶åº­ Plus",
    "plan_yp_desc": "å…¨åŠŸèƒ½å®¶åº­å°Šäº«ç‰ˆï¼ŒåŒ…å« 24/7 VIP ä¸“å±žå®¢æœä¸Žä¼˜å…ˆé€šé“æ”¯æŒã€‚",
    "plan_yp_sub": "æŒ‰å¹´ç»“ç®— ($59.99/å¹´)",
    "feat_all_servers": "ç•…äº«å…¨çƒ ${serversFormatted} ä¼˜è´¨èŠ‚ç‚¹",
    "feat_unlimited": "æ— é™åˆ¶æµé‡ä¸Žæ— ä¸Šé™å¸¦å®½",
    "feat_gaming": "ç”µç«žåŠ é€Ÿä¸Žä¸“å±žæ¸¸æˆä¼˜åŒ–",
    "feat_vless": "å…¨é¢æ”¯æŒ VLESSã€Hysteria 2 åŠ WireGuard",
    "feat_devices": "ä¸é™åˆ¶åŒæ—¶åœ¨çº¿è®¾å¤‡æ•°é‡",
    "feat_tor": "å†…ç½® Tor ç½‘æ¡¥ä¸Žæ´‹è‘±è·¯ç”±",
    "feat_support": "7Ã—24 å°æ—¶å…¨å¤©å€™ä¸“å±žæŠ€æœ¯æ”¯æŒ",
    "feat_gaming_vip": "ç‹¬ç«‹ç”µç«žçº§ä½Žå»¶è¿Ÿä¸“çº¿",
    "feat_tor_full": "å®Œæ•´ Tor æ¨¡å¼ä¸Ž Snowflake ç½‘æ¡¥",
    "feat_adblock": "å…¨ç½‘æ¶æ„å¹¿å‘Šä¸Žè¿½è¸ªå™¨æ‹¦æˆª",
    "feat_guarantee": "30 å¤©æ— æ¡ä»¶é€€æ¬¾ä¿éšœæ‰¿è¯º",
    "feat_family": "æ”¯æŒæœ€å¤š 10 ä¸ªå®¶åº­æˆå‘˜å…±ç”¨",
    "feat_amnezia": "ä¸“å±ž AmneziaWG æ··æ·†åè®®æ”¯æŒ",
    "feat_audit": "æ¯å‘¨ç”Ÿæˆä¸“å±žå®‰å…¨å¥åº·æŠ¥å‘Š",
    "btn_choose": "é€‰æ‹©æ­¤æ–¹æ¡ˆ",
    "btn_get_yearly": "ç«‹å³å¼€é€šå¹´è´¹æ–¹æ¡ˆ",
    "packs_title": "ç§¯åˆ†æžé€ŸåŠ æ²¹åŒ…",
    "packs_sub": "å…åŽ»ç­‰å¾…ï¼Œéšæ—¶éšåœ°ç›´æŽ¥å……å€¼ç§¯åˆ†ä»¥è§£é”é«˜çº§ç‰¹æƒã€‚",
    "btn_buy_pts": "è´­ä¹°ç§¯åˆ†åŒ…",
    "act_badge": "ç§’çº§åœ¨çº¿éªŒè¯",
    "act_title": "æ¿€æ´»æ‚¨çš„æŽˆæƒå¯†é’¥",
    "act_sub": "å·²è´­ä¹°æŽˆæƒæˆ–èŽ·å–åˆ°æ¿€æ´»ç ï¼Ÿè¯·åœ¨æ­¤è¾“å…¥ä»¥æ ¸éªŒå¹¶æ¿€æ´»æƒé™ã€‚",
    "btn_verify_key": "æ ¸éªŒå¹¶æ¿€æ´»",
    "dl_badge": "å…è´¹å®¢æˆ·ç«¯",
    "dl_title": "ä¸‹è½½ Z VPN",
    "dl_sub": "å…¨é¢è¦†ç›–ä¸»æµæ¡Œé¢ä¸Žç§»åŠ¨æ“ä½œç³»ç»Ÿã€‚",
    "btn_dl_android": "ä¸‹è½½ APK å®‰è£…åŒ…",
    "modal_sub": "ç«¯åˆ°ç«¯é‡‘èžçº§åŠ å¯†å®‰å…¨æ”¯ä»˜",
    "form_email_lbl": "æŽ¥æ”¶æŽˆæƒç çš„é‚®ç®±åœ°å€",
    "form_account_lbl": "è´¦æˆ· / å®¢æˆ·ç«¯æ ‡è¯†ç ï¼ˆå¯é€‰ï¼‰",
    "summary_total": "åº”ä»˜é‡‘é¢ï¼š",
    "Due": "ç«‹å³ç»“ç®—",
    "modal_security_notice": "é‡‡ç”¨ 256 ä½é“¶è¡Œçº§ SSL åŠ å¯†é€šé“ã€‚ç¡®è®¤æ”¯ä»˜åŽç³»ç»Ÿå°†å…¨è‡ªåŠ¨åˆ†å‘æŽˆæƒç ã€‚",
    "method_stripe_title": "é“¶è¡Œå¡ / ä¿¡ç”¨å¡",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal (è´å®)",
    "method_paypal_sub": "å®˜æ–¹å®‰å…¨ä»˜æ¬¾",
    "method_crypto_title": "åŠ å¯†è´§å¸ (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "æ²ƒè¾¾ä¸° & Orange é’±åŒ…",
    "method_wallets_sub": "åŸƒåŠæ‰‹æœºé’±åŒ…ç›´ä»˜ (EGP)",
    "lbl_wallet_phone": "æ‰‹æœºé’±åŒ…å·ç  (æ²ƒè¾¾ä¸° 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx æˆ– 012xxxxxxxx (æˆ–ç•™ç©ºä½¿ç”¨ç»Ÿä¸€é“¾æŽ¥)",
    "hint_wallet_phone": "å®žæ—¶å€Ÿè®°ï¼šæ²ƒè¾¾ä¸°æ‹¨æ‰“ *9*1# æŽˆæƒï¼Œæˆ–åœ¨ Orange Cash åº”ç”¨ä¸­ç¡®è®¤é€šçŸ¥ã€‚",
    "footer_vodafone_cash": "æ²ƒè¾¾ä¸°é’±åŒ…",
    "footer_orange_cash": "Orange é’±åŒ…",
    "modal_plan_badge": "è®¢é˜…ç»“è´¦",
    "btn_proceed_payment": "å‰å¾€å®‰å…¨æ”¯ä»˜",
    "footer_col_proto": "ä¼ è¾“åè®®",
    "footer_col_feat": "åŠŸèƒ½ç‰¹æ€§",
    "footer_col_legal": "æ³•å¾‹æ¡æ¬¾ä¸Žä¿¡ä»»",
    "footer_accepted_pay": "æ”¯æŒçš„å®‰å…¨æ”¯ä»˜æ–¹å¼åŠåŠ å¯†è´§å¸",
    "method_vfcash_title": "æ²ƒè¾¾ä¸°é’±åŒ… (Vodafone Cash)",
    "method_vfcash_sub": "åŸƒåŠç§»åŠ¨é’±åŒ… (EGP)",
    "method_orcash_title": "Orange é’±åŒ… (Orange Cash)",
    "method_orcash_sub": "åŸƒåŠç§»åŠ¨é’±åŒ… (EGP)",
    "lbl_wallet_phone_vf": "æ²ƒè¾¾ä¸°æ‰‹æœºé’±åŒ…å·ç  (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (æˆ–ç•™ç©ºä½¿ç”¨ç»Ÿä¸€é“¾æŽ¥)",
    "hint_wallet_phone_vf": "å®žæ—¶å€Ÿè®°ï¼šæ‰‹æœºæ‹¨æ‰“ *9*1# å¹¶è¾“å…¥å¯†ç æŽˆæƒæ‰£æ¬¾ã€‚",
    "lbl_wallet_phone_or": "Orange æ‰‹æœºé’±åŒ…å·ç  (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (æˆ–ç•™ç©ºä½¿ç”¨ç»Ÿä¸€é“¾æŽ¥)",
    "hint_wallet_phone_or": "å®žæ—¶å€Ÿè®°ï¼šæ‰“å¼€ Orange Cash åº”ç”¨ç¡®è®¤å¾…å¤„ç†æ‰£æ¬¾ã€‚",
    "nav_signin": "ç™»å½•",
    "login_title": "ç™»å½•æ‚¨çš„ ZVPN è´¦æˆ·",
    "login_sub": "åœ¨æ‰€æœ‰è®¾å¤‡é—´è·¨ç«¯åŒæ­¥æ‚¨çš„æŽˆæƒã€ç§¯åˆ†ä½™é¢ä¸Žæ”¶è—èŠ‚ç‚¹åˆ—è¡¨ã€‚",
    "login_guarantee": "åœ¨ä¸¥æ ¼çš„æ— æ—¥å¿—éšç§æ”¿ç­–ä¸‹ï¼Œå…¨æµç¨‹ä¿æŠ¤æ‚¨çš„ä¸ªäººä¿¡æ¯å®‰å…¨ã€‚",
    "acc_id_lbl": "è´¦æˆ·è¯†åˆ«ç ï¼š",
    "ID": "ID",
    "acc_pts_lbl": "å½“å‰ç§¯åˆ†ä½™é¢ï¼š",
    "acc_pts_note": "ç§¯åˆ†å¯ç”¨äºŽç»´æŒè¿žæŽ¥æˆ–å¼€å¯é«˜çº§ VIP åè®®ç‰¹æƒã€‚",
    "acc_streak_lbl": "è¿žç»­ç­¾åˆ°å¤©æ•°ï¼š",
    "acc_tier_lbl": "ä¼šå‘˜å½“å‰ç­‰çº§ï¼š",
    "acc_ref_lbl": "ä¸“å±žé‚€è¯·ç ï¼š",
    "acc_my_keys_title": "æˆ‘åä¸‹çš„æŽˆæƒå¯†é’¥ï¼š",
    "acc_redeem_title": "å…‘æ¢æ¿€æ´»ç ï¼š",
    "Account": "è´¦æˆ·ä¸­å¿ƒ",
    "btn_claim_streak": "é¢†å–ä»Šæ—¥ç­¾åˆ°ç§¯åˆ†",
    "btn_signout": "é€€å‡ºç™»å½•",
    "btn_upgrade_account": "å‡çº§ä¸º VIP ä¼šå‘˜",
    "btn_copy": "å¤åˆ¶",
    "btn_redeem": "ç«‹å³å…‘æ¢",
    "login_or_alt": "æˆ–é€šè¿‡è´¦å· / æ¿€æ´»ç ç›´æŽ¥ç™»å½•",
    "btn_access": "è¿›å…¥",
    "donate_badge": "å®ˆæŠ¤å¼€æºè‡ªç”±",
    "donate_title": "åŠ å¯†è´§å¸èµžåŠ©",
    "donate_sub": "æ‚¨çš„æ¯ä¸€ç¬”èµžåŠ©æ¬¾é¡¹éƒ½å°†å…¨é¢ç”¨äºŽæ”¯ä»˜æµ·å¤–æœåŠ¡å™¨ç§ŸèµåŠç½‘ç»œå¸¦å®½æ‰©å®¹å¼€é”€ã€‚",
    "addresses": "ä¸ªæ”¶å¸åœ°å€",
    "btn_copy_addr": "å¤åˆ¶é’±åŒ…åœ°å€",
    "btn_show_qr": "æŸ¥çœ‹äºŒç»´ç ",
    "donate_footer_note": "æ‰€æœ‰åŠ å¯†è´§å¸ææ¬¾å‡ç›´æŽ¥æŠ•å…¥äºŽå…¨çƒèŠ‚ç‚¹æ‹“æ‰‘æ‰©å®¹ä¸ŽæŠ€æœ¯åå®¡æŸ¥ç ”å‘ã€‚",
    "legal_title": "ä¸¥æ ¼é›¶æ—¥å¿—éšç§ä¿æŠ¤æ”¿ç­–åŠæœåŠ¡æ¡æ¬¾",
    "hub_badge": "âš¡ ç›´æŽ¥é…ç½®æ–‡ä»¶ (.OVPN / WIREGUARD)",
    "hub_title": "ä¸‹è½½é«˜é€ŸèŠ‚ç‚¹æœåŠ¡å™¨é…ç½®",
    "hub_sub": "ä¸‹è½½ç”¨äºŽ OpenVPNã€WireGuard å’Œ VLESS å®¢æˆ·ç«¯çš„ç‹¬ç«‹é…ç½®æ–‡ä»¶ã€‚ä½¿ç”¨å¥–åŠ±ç§¯åˆ†æˆ–è§‚çœ‹å¹¿å‘Šå³åˆ»è§£é”ä»»æ„æœåŠ¡å™¨ã€‚",
    "hub_open_all": "åœ¨ä¸“ç”¨èŠ‚ç‚¹ä¸­å¿ƒæµè§ˆå…¨éƒ¨ ${serversFormatted} æœåŠ¡å™¨ â†’",
    "nav_configs": "æœåŠ¡å™¨ä¸­å¿ƒ",
    "modal_cfg_desc": "è¯·é€‰æ‹©è§£é”å¹¶ä¸‹è½½è¯¥é«˜é€ŸåŠ å¯†é…ç½®æ–‡ä»¶çš„æ–¹å¼ï¼š",
    "watch_ad_pts_txt": "è§‚çœ‹å¹¿å‘Š (+10 ç§¯åˆ†)",
    "btn_watch_ad_pts": "è§‚çœ‹å¹¿å‘Š (+10 ç§¯åˆ†)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ å¼¹å‡º Windows SmartScreenï¼Ÿè¯·ç‚¹å‡» <b>æ›´å¤šä¿¡æ¯</b> âž” <b>ä»è¦è¿è¡Œ</b>",
    "dl_sub_platforms": "å…¨é¢æ”¯æŒä¸»æµæ“ä½œç³»ç»Ÿã€‚ç‰ˆæœ¬",
    "dl_win_desc": "Windows 10 / 11 â€” 64 ä½",
    "dl_btn_win_msi": "ä¸‹è½½ .MSI å®‰è£…ç¨‹åº",
    "dl_linux_desc": "Ubuntu Â· Debian Â· Fedora Â· é€šç”¨ç‰ˆæœ¬",
    "dl_btn_linux_deb": "ä¸‹è½½ .DEB è½¯ä»¶åŒ…",
    "dl_btn_linux_tar": "ä¾¿æºç‰ˆ (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey åŠæ›´é«˜ç‰ˆæœ¬",
    "badge_coming_soon": "å³å°†æŽ¨å‡º",
    "btn_notify_ready": "å°±ç»ªæ—¶é€šçŸ¥æˆ‘",
    "dl_android_desc": "Android 8.0+ Â· ARM64 / x86_64",
    "btn_dl_apk": "ç›´æŽ¥ä¸‹è½½ APK",
    "dl_ios_desc": "iPhone Â· iPad Â· iOS 15+",
    "badge_app_store_review": "App Store å®¡æ ¸ä¸­",
    "dl_chrome_desc": "Chrome Â· Edge Â· Brave â€” MV3 æ ‡å‡†",
    "dl_btn_chrome_zip": "ä¸‹è½½æ‰©å±•ç¨‹åº (.zip)",
    "dl_btn_chrome_ext": "Chrome æµè§ˆå™¨æ‰©å±•",
    "dl_btn_mac_dmg": "macOS (DMG å®‰è£…åŒ…)",
    "dl_btn_linux_pkg": "Linux (DEB è½¯ä»¶åŒ…)",
    "cli_quick_install_title": "ç»ˆç«¯ä¸€é”®å¿«æ·å®‰è£… (CMD / PowerShell / Bash)",
    "cli_no_browser": "æ— éœ€æ‰“å¼€æµè§ˆå™¨ä¸‹è½½",
    "cli_desc": "é€šè¿‡ Cloudflare è¾¹ç¼˜ç½‘ç»œè‡ªåŠ¨ä¸‹è½½ã€æ ¡éªŒå®‰å…¨ç­¾åå¹¶å¯åŠ¨ ZVPNã€‚",
    "pack_starter_title": "å…¥é—¨ç¤¼åŒ…",
    "pack_pro_title": "ä¸“ä¸šåŠ©æŽ¨åŒ…",
    "pack_ultra_title": "ç»ˆæžå®åº“",
    "cfg_profile_title": "æœåŠ¡å™¨é…ç½®",
    "cfg_unlock_ad_title": "é€šè¿‡å¹¿å‘Šå…è´¹è§£é”",
    "cfg_unlock_ad_bonus": "+10 é¢å¤–å¥–åŠ±ç§¯åˆ†",
    "cfg_unlock_ad_desc": "è§‚çœ‹ä¸€æ®µç®€çŸ­èµžåŠ©å¹¿å‘Šï¼Œå³å¯ç«‹å³ä¸‹è½½è¯¥é…ç½®å¹¶é¢å¤–èŽ·å¾— 10 å¥–åŠ±ç§¯åˆ†ã€‚",
    "btn_unlock_ad": "è§‚çœ‹å¹¿å‘Šå¹¶å…è´¹ä¸‹è½½",
    "cfg_unlock_pts_title": "ä½¿ç”¨ç§¯åˆ†ç§’é€Ÿè§£é”",
    "cfg_unlock_pts_balance": "æ‚¨çš„ç§¯åˆ†ä½™é¢: 0 pts",
    "cfg_unlock_pts_desc": "ä»…æ‰£é™¤ 5 ç§¯åˆ†ï¼Œæ— éœ€ä»»ä½•ç­‰å¾…ç›´æŽ¥ä¸‹è½½ã€‚",
    "btn_unlock_pts": "æ‰£é™¤ 5 ç§¯åˆ†å¹¶ç«‹å³ä¸‹è½½",
    "legal_sec1_title": "1. ç»å¯¹æ— æ—¥å¿—æ‰¿è¯º (Zero-Logs)",
    "legal_sec1_desc": "ZVPN å®Œå…¨è¿è¡Œåœ¨çº¯å†…å­˜è¾¹ç¼˜æœåŠ¡å™¨ä¸Šã€‚æˆ‘ä»¬ç»ä¸è®°å½•æˆ–å­˜å‚¨ IP åœ°å€ã€æµè§ˆåŽ†å²ã€DNS æŸ¥è¯¢æˆ–æµé‡æ•°æ®ã€‚",
    "legal_sec2_title": "2. é¡¶çº§å¯†ç å­¦åŠ å¯†æ ‡å‡†",
    "legal_sec2_desc": "æ‰€æœ‰è¿žæŽ¥å‡å—åˆ° ChaCha20-Poly1305 å’Œ AES-256-GCM ç®—æ³•ä¿æŠ¤ï¼Œå¹¶å…·å¤‡å®Œå…¨å‰å‘ä¿å¯†æ€§ã€‚",
    "legal_sec3_title": "3. 30 å¤©æ— æ¡ä»¶å…¨é¢é€€æ¬¾ä¿éšœ",
    "legal_sec3_desc": "å¦‚æžœæ‚¨å¯¹é€Ÿåº¦æˆ–å®‰å…¨æ€§æœ‰ä»»ä½•ä¸æ»¡ï¼Œå¯åœ¨ 30 å¤©å†…è”ç³» itsbaask@gmail.com èŽ·å–å…¨é¢é€€æ¬¾ã€‚",
    "legal_sec4_title": "4. åˆç†ä½¿ç”¨å‡†åˆ™",
    "legal_sec4_desc": "ä¸¥ç¦è¿›è¡Œåˆ†å¸ƒå¼æ‹’ç»æœåŠ¡æ”»å‡» (DDoS)ã€è‡ªåŠ¨åŒ–åžƒåœ¾é‚®ä»¶ä¸­ç»§æˆ–éžæ³•å…¥ä¾µè¡Œä¸ºã€‚",
    "btn_close": "å…³é—­",
    "game_cluster_title": "ç”µç«žæ¸¸æˆä¸“çº¿å®žæ—¶å»¶è¿Ÿ",
    "game_ping_badge": "å®žæ—¶ TCP Ping",
    "cluster_frankfurt": "æ³•å…°å…‹ç¦ (æ¬§æ´²ä¸­å¿ƒ)",
    "cluster_dubai": "è¿ªæ‹œ (ä¸­ä¸œæž¢çº½)",
    "cluster_singapore": "æ–°åŠ å¡ (ä¸œå—äºšé›†ç¾¤)",
    "cluster_useast": "ç¾Žä¸œ (å¼—å‰å°¼äºš)",
    "login_google_badge": "GOOGLE å®˜æ–¹è®¤è¯",
    "acc_google_linked": "å·²å…³è” Google è´¦å·",
    "acc_keys_empty": "ç›®å‰å°šæ— å·²è´­ä¹°çš„æŽˆæƒå¯†é’¥ã€‚",
    "acc_tier_free": "å…è´¹å±‚çº§",
    "acc_tier_no_exp": "æ°¸ä¹…æœ‰æ•ˆ",
    "acc_btn_refresh": "â†» åˆ·æ–°æ•°æ®",
    "footer_brand_desc": "ç»ˆæžéšç§ä¿æŠ¤ã€Tor æ´‹è‘±è·¯ç”±åŠç”µç«žåŠ é€Ÿç½‘ç»œåŸºç¡€è®¾æ–½ã€‚å®Œå…¨é›¶æ—¥å¿—è¾¹ç¼˜ç½‘æ ¼ï¼Œé˜²å°é”æŠ—å®¡æŸ¥åŠ å¯†éš§é“ã€‚",
    "footer_cloudflare_edge": "å— Cloudflare è¾¹ç¼˜ç½‘ç»œä¿æŠ¤ Â· WebCrypto åŽŸç”ŸåŠ å¯†",
    "footer_link_zerologs": "é›¶æ—¥å¿—éšç§ç­–ç•¥",
    "footer_link_terms": "æœåŠ¡æ¡æ¬¾",
    "footer_link_refund": "é€€æ¬¾æ”¿ç­–",
    "msg_key_copied": "æŽˆæƒå¯†é’¥å·²æˆåŠŸå¤åˆ¶åˆ°å‰ªè´´æ¿ï¼",
    "msg_acc_refreshed": "è´¦æˆ·æ•°æ®å·²æˆåŠŸåˆ·æ–°ï¼",
    "msg_ad_pts_success": "ðŸŽ‰ æ­å–œï¼+10 ç§¯åˆ†å·²æˆåŠŸå……å…¥æ‚¨çš„è´¦æˆ·ï¼",
    "msg_streak_success": "ðŸŽ‰ æ­å–œï¼æ¯æ—¥è¿žç»­ç­¾åˆ°å¥–åŠ±å·²æˆåŠŸé¢†å–ï¼",
    "msg_streak_already": "ä»Šæ—¥ç­¾åˆ°å¥–åŠ±å·²é¢†å–ï¼Œè¯·æ˜Žå¤©å†æ¥ï¼",
    "msg_enter_license": "è¯·è¾“å…¥æœ‰æ•ˆçš„æŽˆæƒå¯†é’¥ã€‚",
    "msg_acc_id_copied": "è´¦æˆ· ID å·²æˆåŠŸå¤åˆ¶åˆ°å‰ªè´´æ¿ï¼",
    "msg_ref_copied": "ä¸“å±žæŽ¨èé“¾æŽ¥å·²æˆåŠŸå¤åˆ¶ï¼",
    "msg_signed_out": "å·²æˆåŠŸé€€å‡ºç™»å½•ã€‚",
    "msg_invalid_email": "è¯·è¾“å…¥æœ‰æ•ˆçš„ç”µå­é‚®ä»¶åœ°å€ã€‚",
    "msg_vf_invalid": "Vodafone Cash æ‰‹æœºå·å¿…é¡»ä»¥ 010 å¼€å¤´ä¸”ä¸º 11 ä½æ•°å­—ã€‚",
    "msg_or_invalid": "Orange Cash æ‰‹æœºå·å¿…é¡»ä»¥ 012 å¼€å¤´ä¸”ä¸º 11 ä½æ•°å­—ã€‚",
    "msg_wallet_pending": "ä»˜æ¬¾è¯·æ±‚å·²æäº¤ï¼ç³»ç»Ÿå°†åœ¨æ‰£æ¬¾åŽå‡ åˆ†é’Ÿå†…è‡ªåŠ¨ç¡®è®¤å¹¶æ¿€æ´»ã€‚",
    "msg_checkout_err": "ç»“ç®—é”™è¯¯: ",
    "msg_gateway_err": "æ”¯ä»˜ç½‘å…³è¿žæŽ¥å¤±è´¥: ",
    "msg_addr_copied": "æ”¶æ¬¾é’±åŒ…åœ°å€å·²æˆåŠŸå¤åˆ¶ï¼",
    "msg_macos_soon": "ZVPN macOS ç‰ˆæœ¬æ­£åœ¨è¿›è¡Œæœ€ç»ˆå°è£…ï¼Œå¾ˆå¿«æ­£å¼ä¸Šçº¿ï¼",
    "msg_ios_soon": "ZVPN iOS ç‰ˆæœ¬æ­£åœ¨ Apple App Store å®¡æ ¸ä¸­ï¼Œå¾ˆå¿«æ­£å¼å‘å¸ƒï¼",
    "doc_title": "Z VPN â€“ ä¸‹ä¸€ä»£éšç§ä¿æŠ¤ã€Toræ´‹è‘±è·¯ç”±ä¸Žç”µç«žåŠ é€Ÿ",
    "pay_verified_badge": "âœ“ ä»˜æ¬¾éªŒè¯æˆåŠŸ",
    "spot_stripe_desc": "å…¨çƒä¿¡ç”¨å¡/å€Ÿè®°å¡ (Visa, Mastercard, Apple Pay, Google Pay)ï¼Œç»ç”± Stripe 256ä½ SSL å®‰å…¨åŠ å¯†",
    "spot_paypal_desc": "æ”¯æŒå®˜æ–¹ PayPal ä¹°å®¶ä¿éšœçš„ä¸€é”®æžé€Ÿå®‰å…¨ç»“è´¦",
    "spot_crypto_desc": "é€šè¿‡ NOWPayments ç›´æŽ¥è¿›è¡ŒåŠ å¯†è´§å¸æ”¯ä»˜ï¼šUSDT (TRC20/TON)ã€BTC ä¸Ž ETH",
    "spot_vfcash_desc": "Vodafone Cash (010) â€¢ æŒ‰é“¶è¡Œå®žæ—¶æ±‡çŽ‡ä»¥åŸƒåŠé•‘(EGP)ç›´æŽ¥æ‰£æ¬¾ï¼ˆæ‹¨æ‰“ *9*1# ç¡®è®¤ï¼‰",
    "spot_orcash_desc": "Orange Cash (012) â€¢ æŒ‰é“¶è¡Œå®žæ—¶æ±‡çŽ‡ä»¥åŸƒåŠé•‘(EGP)ç›´æŽ¥æ‰£æ¬¾ï¼ˆåœ¨ Orange Cash åº”ç”¨ä¸­ç¡®è®¤ï¼‰",
    "spot_egp_rate_prefix": "ðŸ¦ å®žæ—¶é“¶è¡Œå®˜æ–¹æ±‡çŽ‡:",
    "ph_email": "name@example.com",
    "ph_account": "ä¾‹å¦‚ dev_xxxx æˆ–ç•™ç©º",
    "footer_link_gaming": "ç”µç«žä½Žå»¶è¿Ÿæ¨¡å¼",
    "footer_link_economy": "å…è´¹ç§¯åˆ†ç³»ç»Ÿ",
    "footer_link_activate": "è®¸å¯è¯æœ‰æ•ˆæ€§éªŒè¯",
    "footer_link_pricing": "VIP å°Šäº«è®¢é˜…",
    "footer_link_download": "ä¸‹è½½å®¢æˆ·ç«¯",
    "footer_link_privacy": "éšç§æ”¿ç­–",
    "footer_link_canary": "é€æ˜Žåº¦å£°æ˜Ž (Canary)",
    "dl_ios_coming_soon": "App Store â€” å³å°†ä¸Šçº¿"
  },
  "fa": {
    "nav_protocols": "Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§",
    "nav_gaming": "Ú¯ÛŒÙ…ÛŒÙ†Ú¯",
    "nav_economy": "Ø§Ù…ØªÛŒØ§Ø² Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "nav_pricing": "Ù‚ÛŒÙ…Øªâ€ŒÙ‡Ø§",
    "nav_downloads": "Ø¯Ø§Ù†Ù„ÙˆØ¯",
    "nav_activate": "ÙØ¹Ø§Ù„Ø³Ø§Ø²ÛŒ",
    "nav_donate": "Ø­Ù…Ø§ÛŒØª",
    "btn_get_zvpn": "Ø´Ø±ÙˆØ¹ Ú©Ù†ÛŒØ¯",
    "hero_badge": "Ø¨ÛŒØ´ Ø§Ø² ${serversFormatted} Ø³Ø±ÙˆØ± ÙØ¹Ø§Ù„",
    "hero_title": "Ø§Ù…Ù†ÛŒØª Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ù…Ø·Ù„Ù‚. <br><span class='highlight'>Ø¨Ø¯ÙˆÙ† Ø«Ø¨Øª Ù‡ÛŒÚ† Ù„Ø§Ú¯. ØªØ¶Ù…ÛŒÙ†â€ŒØ´Ø¯Ù‡.</span>",
    "hero_sub": "ØªÙˆÙ†Ù„â€ŒÙ‡Ø§ÛŒ Ù¾ÛŒØ´Ø±ÙØªÙ‡ Ø¶Ø¯ ÙÛŒÙ„ØªØ±ÛŒÙ†Ú¯ Ø¨Ø§ ÙÙ†Ø§ÙˆØ±ÛŒ Tor OnionØŒ VLESS Reality Ùˆ Hysteria 2. Ù¾ÛŒÙ†Ú¯ ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡ Ù¾Ø§ÛŒÛŒÙ† Ø¨Ø±Ø§ÛŒ Ø¨Ø§Ø²ÛŒâ€ŒÙ‡Ø§ÛŒ Ø¢Ù†Ù„Ø§ÛŒÙ† Ùˆ Ø³ÛŒØ³ØªÙ… Ø§Ù…ØªÛŒØ§Ø² Ø±Ø§ÛŒÚ¯Ø§Ù†.",
    "hero_cta_buy": "Ø®Ø±ÛŒØ¯ Ø¢Ù†ÛŒ Ù„Ø§ÛŒØ³Ù†Ø³",
    "hero_cta_explore": "Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§",
    "hero_cta_activate": "ÙØ¹Ø§Ù„Ø³Ø§Ø²ÛŒ Ú©Ø¯ Ù„Ø§ÛŒØ³Ù†Ø³",
    "stat_servers_lbl": "Ø³Ø±ÙˆØ±Ù‡Ø§ÛŒ Ù¾Ø±Ø³Ø±Ø¹Øª Ø¬Ù‡Ø§Ù†ÛŒ",
    "stat_countries_lbl": "Ú©Ø´ÙˆØ±Ù‡Ø§ Ùˆ Ù…Ù†Ø§Ø·Ù‚",
    "stat_speed_lbl": "Ø³Ø±Ø¹Øª Ù¾ÙˆØ±Øª Ø³Ø±ÙˆØ±Ù‡Ø§",
    "stat_latency_lbl": "Ù…ÛŒØ§Ù†Ú¯ÛŒÙ† Ù¾ÛŒÙ†Ú¯ Ø¨Ø§Ø²ÛŒâ€ŒÙ‡Ø§",
    "lic_issued_title": "Ú©Ø¯ Ù„Ø§ÛŒØ³Ù†Ø³ ZVPN Ø´Ù…Ø§",
    "lic_issued_sub": "Ø§ÛŒÙ† Ú©Ø¯ Ø±Ø§ Ú©Ù¾ÛŒ Ú©Ø±Ø¯Ù‡ Ùˆ Ø¯Ø± Ø¨Ø±Ù†Ø§Ù…Ù‡ ZVPN Ø§Ù†Ø¯Ø±ÙˆÛŒØ¯ ÛŒØ§ ÙˆÛŒÙ†Ø¯ÙˆØ² ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯ ØªØ§ Ø§Ø´ØªØ±Ø§Ú© VIP ÙÙˆØ±Ø§Ù‹ ÙØ¹Ø§Ù„ Ø´ÙˆØ¯.",
    "lic_btn_copy": "Ú©Ù¾ÛŒ Ú©Ø¯ Ù„Ø§ÛŒØ³Ù†Ø³",
    "lic_btn_verify": "Ø¨Ø±Ø±Ø³ÛŒ ÙˆØ¶Ø¹ÛŒØª Ù„Ø§ÛŒØ³Ù†Ø³",
    "demo_badge": "Ù…ÙˆØªÙˆØ± ÙˆØ§Ù‚Ø¹ÛŒ WebCrypto",
    "demo_title": "Ù…ØªÙ† Ø±Ø§ ØªØ§ÛŒÙ¾ Ú©Ø±Ø¯Ù‡ Ùˆ Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ AES-256 Ø±Ø§ Ø²Ù†Ø¯Ù‡ Ø¨Ø¨ÛŒÙ†ÛŒØ¯",
    "demo_sub": "Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ Ø³Ø·Ø­ Ù†Ø¸Ø§Ù…ÛŒ Ø±Ø§ Ø¨Ù‡ ØµÙˆØ±Øª Ø²Ù†Ø¯Ù‡ Ù‚Ø¨Ù„ Ø§Ø² Ø®Ø±ÙˆØ¬ Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ Ø¯Ø§Ø¯Ù‡ Ø§Ø² Ø¯Ø³ØªÚ¯Ø§Ù‡ Ø®ÙˆØ¯ Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ú©Ù†ÛŒØ¯.",
    "demo_raw_lbl": "Ù…ØªÙ† Ø³Ø§Ø¯Ù‡",
    "demo_enc_lbl": "Ø¯Ø§Ø¯Ù‡ Ø±Ù…Ø²Ú¯Ø°Ø§Ø±ÛŒâ€ŒØ´Ø¯Ù‡ AES-256-GCM",
    "proto_badge": "Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§ÛŒ Ù†Ø³Ù„ Ø¬Ø¯ÛŒØ¯",
    "proto_title": "Ø·Ø±Ø§Ø­ÛŒâ€ŒØ´Ø¯Ù‡ Ø¨Ø±Ø§ÛŒ Ø¹Ø¨ÙˆØ± Ø§Ø² Ø³Ø®Øªâ€ŒØªØ±ÛŒÙ† ÙÛŒÙ„ØªØ±ÛŒÙ†Ú¯â€ŒÙ‡Ø§",
    "proto_sub": "Ø¨Ø§ Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§ÛŒ Ù…Ù‚Ø§ÙˆÙ… Ø¯Ø± Ø¨Ø±Ø§Ø¨Ø± Ø¨Ø§Ø²Ø±Ø³ÛŒ Ø¹Ù…ÛŒÙ‚ Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ (DPI) Ù‡Ù…ÛŒØ´Ù‡ Ø¢Ù†Ù„Ø§ÛŒÙ† Ø¨Ù…Ø§Ù†ÛŒØ¯.",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "ØªØ±Ø§ÙÛŒÚ© Ø±Ø§ Ú©Ø§Ù…Ù„Ø§Ù‹ Ø´Ø¨ÛŒÙ‡ ØªØ±Ø§ÙÛŒÚ© Ø¹Ø§Ø¯ÛŒ Ø³Ø§ÛŒØªâ€ŒÙ‡Ø§ÛŒ Ù…Ø¹ØªØ¨Ø± Ø¬Ù‡Ø§Ù†ÛŒ Ø¬Ù„ÙˆÙ‡ Ù…ÛŒâ€ŒØ¯Ù‡Ø¯ Ùˆ ØºÛŒØ±Ù‚Ø§Ø¨Ù„ Ø´Ù†Ø§Ø³Ø§ÛŒÛŒ Ø§Ø³Øª.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Ù¾Ø±ÙˆØªÚ©Ù„ Ù¾Ø±Ø³Ø±Ø¹Øª Ù…Ø¨ØªÙ†ÛŒ Ø¨Ø± QUIC Ø¨Ø§ Ø¨Ù‡ÛŒÙ†Ù‡â€ŒØ³Ø§Ø²ÛŒ ÙˆÛŒÚ˜Ù‡ Ø¨Ø±Ø§ÛŒ Ø®Ø·ÙˆØ· Ø¯Ø§Ø±Ø§ÛŒ Ø§ÙØª Ø¨Ø³ØªÙ‡ Ø´Ø¯ÛŒØ¯.",
    "proto_tor_title": "Ù…Ø³ÛŒØ±ÛŒØ§Ø¨ÛŒ Ù¾ÛŒØ§Ø²ÛŒ Tor",
    "proto_tor_desc": "ØªÙˆÙ†Ù„â€ŒÙ‡Ø§ÛŒ Ø³Ù‡ Ù„Ø§ÛŒÙ‡ Ø§Ù…Ù†ÛŒØªÛŒ Ø¨Ù‡ Ù‡Ù…Ø±Ø§Ù‡ Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø§Ø² Ù¾Ù„â€ŒÙ‡Ø§ÛŒ Ù¾ÛŒØ´Ø±ÙØªÙ‡ Snowflake Ùˆ obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Ø¹Ù…Ù„Ú©Ø±Ø¯ Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ Ù¾Ø±Ø³Ø±Ø¹Øª Ùˆ Ù…Ø¯Ø±Ù† Ø¨Ø§ Ù‡Ø¯Ø±Ù‡Ø§ÛŒ Ù…Ø¨Ù‡Ù…â€ŒØ´Ø¯Ù‡ Ø¨Ø±Ø§ÛŒ Ø¬Ù„ÙˆÚ¯ÛŒØ±ÛŒ Ø§Ø² Ù…Ø³Ø¯ÙˆØ¯Ø³Ø§Ø²ÛŒ.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "Ø¹Ø¨ÙˆØ± Ù‡ÙˆØ´Ù…Ù†Ø¯ Ø§Ø² CDNÙ‡Ø§ÛŒ Ø¨ÛŒÙ†â€ŒØ§Ù„Ù…Ù„Ù„ÛŒ Ù†Ø¸ÛŒØ± Ú©Ù„ÙˆØ¯ÙÙ„Ø± Ø¨Ø¯ÙˆÙ† Ù„Ùˆ Ø±ÙØªÙ† Ø¢ÛŒâ€ŒÙ¾ÛŒ Ø³Ø±ÙˆØ± Ø§ØµÙ„ÛŒ.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Ø§Ø³ØªØ§Ù†Ø¯Ø§Ø±Ø¯ Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ Ù†ÙˆÛŒÙ† AEAD Ø¨Ø§ Ø³Ø§Ø²Ú¯Ø§Ø±ÛŒ Ù‡Ù…Ù‡â€ŒØ¬Ø§Ù†Ø¨Ù‡ Ø§Ø² Ù¾Ù„Ø§Ú¯ÛŒÙ†â€ŒÙ‡Ø§ÛŒ SIP003.",
    "proto_psiphon_title": "ØªÙˆÙ†Ù„ Ú†Ù†Ø¯Ù„Ø§ÛŒÙ‡ Ø³Ø§ÛŒÙÙˆÙ†",
    "proto_psiphon_desc": "Ø¬Ø§Ø¨Ø¬Ø§ÛŒÛŒ Ø®ÙˆØ¯Ú©Ø§Ø± Ø¨ÛŒÙ† Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§ÛŒ SSHØŒ OSSH Ùˆ ÙˆØ¨ Ù…Ø¨Ù‡Ù… Ø¨Ø±Ø§ÛŒ Ù¾Ø§ÛŒØ¯Ø§Ø±ÛŒ Ù…Ø¯Ø§ÙˆÙ….",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "Ù¾Ø±ÙˆØªÚ©Ù„ Ø³Ø§Ø²Ù…Ø§Ù†ÛŒ Ù¾Ø§ÛŒØ¯Ø§Ø± Ø¨Ø±Ø§ÛŒ Ø¨Ø±Ù‚Ø±Ø§Ø±ÛŒ Ø§Ø±ØªØ¨Ø§Ø· Ø¯Ø± Ø´Ø¨Ú©Ù‡â€ŒÙ‡Ø§ÛŒ Ø­Ø³Ø§Ø³ Ø¯Ø§Ù†Ø´Ú¯Ø§Ù‡ÛŒ Ùˆ Ø´Ø±Ú©ØªÛŒ.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "Ø´ØªØ§Ø¨â€ŒØ¯Ù‡Ù†Ø¯Ù‡ Ú©Ø±Ù†Ù„ Ù„ÛŒÙ†ÙˆÚ©Ø³ Ø¨Ø±Ø§ÛŒ Ø§Ø±Ø§Ø¦Ù‡ Ø¨ÛŒØ´ØªØ±ÛŒÙ† Ù¾Ù‡Ù†Ø§ÛŒ Ø¨Ø§Ù†Ø¯ Ù…Ù…Ú©Ù† Ø¨Ø¯ÙˆÙ† Ø§ÙØª Ø³Ø±Ø¹Øª.",
    "proto_chain_title": "Ø²Ù†Ø¬ÛŒØ±Ù‡ Ù¾Ø±ÙˆÚ©Ø³ÛŒ Ú†Ù†Ø¯Ù…Ø±Ø­Ù„Ù‡â€ŒØ§ÛŒ",
    "proto_chain_desc": "ØªØ±Ú©ÛŒØ¨ Ùˆ Ø§ØªØµØ§Ù„ Ú†Ù†Ø¯ÛŒÙ† Ø³Ø±ÙˆØ± Ù…Ø®ØªÙ„Ù Ø¨Ù‡ ØµÙˆØ±Øª Ù¾ÛŒØ§Ù¾ÛŒ Ø¨Ø±Ø§ÛŒ Ø¯Ø³ØªÛŒØ§Ø¨ÛŒ Ø¨Ù‡ Ù†Ù‡Ø§ÛŒØª Ù†Ø§Ø´Ù†Ø§Ø³ÛŒ.",
    "game_badge": "Ø´ØªØ§Ø¨â€ŒØ¯Ù‡Ù†Ø¯Ù‡ Ú¯ÛŒÙ…ÛŒÙ†Ú¯",
    "game_title": "Ù¾ÛŒÙ†Ú¯ ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡ Ù¾Ø§ÛŒÛŒÙ† Ø¨Ø±Ø§ÛŒ Ú¯ÛŒÙ…Ø±Ù‡Ø§ÛŒ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ",
    "game_sub": "Ù…Ø³ÛŒØ±ÛŒØ§Ø¨ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ UDP Ùˆ ØªÙ†Ø¸ÛŒÙ… Ø¯Ù‚ÛŒÙ‚ Ù‡Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ Ù¾Ø±Ø¯Ø§Ø²Ù†Ø¯Ù‡ Ø¨Ø±Ø§ÛŒ Ø¨Ø§Ø²ÛŒâ€ŒÙ‡Ø§ÛŒ Ø±Ù‚Ø§Ø¨ØªÛŒ.",
    "game_f1": "Ø§ÙˆÙ„ÙˆÛŒØªâ€ŒØ¨Ù†Ø¯ÛŒ Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ UDP Ø¯Ø± Ú©Ø±Ù†Ù„",
    "game_f2": "Ù…Ø³ÛŒØ± Ù…Ø³ØªÙ‚ÛŒÙ… Ø¨Ù‡ Ø³Ø±ÙˆØ±Ù‡Ø§ÛŒ Ø¨Ø§Ø²ÛŒ Ø¢Ù†Ù„Ø§ÛŒÙ†",
    "game_f3": "Ù…Ø­Ø§ÙØ¸Øª Ø¨Ù„Ø§Ø¯Ø±Ù†Ú¯ Ø¯Ø± Ø¨Ø±Ø§Ø¨Ø± Ø­Ù…Ù„Ø§Øª DDoS",
    "game_f4": "Ù†Ù…Ø§ÛŒØ´ Ø²Ù†Ø¯Ù‡ Ù¾ÛŒÙ†Ú¯ Ùˆ Ù†ÙˆØ³Ø§Ù† (Jitter)",
    "eco_badge": "Ø³ÛŒØ³ØªÙ… Ú©Ø§Ù…Ù„Ø§Ù‹ Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "eco_title": "Ø¯Ø±ÛŒØ§ÙØª Ù†Ø§Ù…Ø­Ø¯ÙˆØ¯ Ø§Ù…ØªÛŒØ§Ø² Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "eco_sub": "Ø¨Ø¯ÙˆÙ† Ù¾Ø±Ø¯Ø§Ø®Øª Ø­ØªÛŒ ÛŒÚ© Ø¯Ù„Ø§Ø±ØŒ Ø¨Ø§ Ø¬Ù…Ø¹â€ŒØ¢ÙˆØ±ÛŒ Ø§Ù…ØªÛŒØ§Ø²Ø§Øª Ø±ÙˆØ²Ø§Ù†Ù‡ Ø§Ø² ÙˆÛŒâ€ŒÙ¾ÛŒâ€ŒØ§Ù† Ø¨Ø§Ú©ÛŒÙÛŒØª Ù„Ø°Øª Ø¨Ø¨Ø±ÛŒØ¯.",
    "eco_ad_title": "Ø§Ù…ØªÛŒØ§Ø² ØªÙ…Ø§Ø´Ø§ÛŒ ØªØ¨Ù„ÛŒØºØ§Øª",
    "eco_ad_desc": "Ø¨Ø§ Ø¯ÛŒØ¯Ù† Ù‡Ø± ØªØ¨Ù„ÛŒØº Ú©ÙˆØªØ§Ù‡ Ø¨Ù„Ø§ÙØ§ØµÙ„Ù‡ 20 Ø§Ù…ØªÛŒØ§Ø² Ù‡Ø¯ÛŒÙ‡ Ø¨Ù‡ Ø­Ø³Ø§Ø¨ØªØ§Ù† Ø§Ø¶Ø§ÙÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.",
    "eco_streak_title": "Ù¾Ø§Ø¯Ø§Ø´ Ø­Ø¶ÙˆØ± Ø±ÙˆØ²Ø§Ù†Ù‡",
    "eco_streak_desc": "Ù‡Ø± Ø±ÙˆØ² Ø¨Ù‡ Ø¨Ø±Ù†Ø§Ù…Ù‡ Ø³Ø± Ø¨Ø²Ù†ÛŒØ¯ Ùˆ Ù¾Ø§Ø¯Ø§Ø´ Ø±ÙˆØ²Ø§Ù†Ù‡ Ø®ÙˆØ¯ Ø±Ø§ ØªØ§ Ø³Ù‚Ù 50 Ø§Ù…ØªÛŒØ§Ø² Ø¯Ø±ÛŒØ§ÙØª Ú©Ù†ÛŒØ¯.",
    "eco_ref_title": "Ø¯Ø¹ÙˆØª Ø§Ø² Ø¯ÙˆØ³ØªØ§Ù†",
    "eco_ref_desc": "Ú©Ø¯ Ù…Ø¹Ø±Ù Ø®ÙˆØ¯ Ø±Ø§ Ø¨Ù‡ Ø§Ø´ØªØ±Ø§Ú© Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯ Ùˆ Ø¨Ù‡ Ø§Ø²Ø§ÛŒ Ù‡Ø± Ø¯ÙˆØ³Øª 50 Ø§Ù…ØªÛŒØ§Ø² Ù‡Ø¯ÛŒÙ‡ Ø¨Ú¯ÛŒØ±ÛŒØ¯.",
    "price_badge": "Ù¾Ù„Ù†â€ŒÙ‡Ø§ÛŒ Ø§Ø´ØªØ±Ø§Ú©",
    "price_title": "Ù¾Ù„Ù† VIP Ø®ÙˆØ¯ Ø±Ø§ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯",
    "price_sub": "Ø¯Ø³ØªØ±Ø³ÛŒ Ø¨Ù‡ Ø¨ÛŒØ´ Ø§Ø² 16000 Ø³Ø±ÙˆØ±ØŒ Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§ÛŒ ÙÙˆÙ‚â€ŒÙ¾ÛŒØ´Ø±ÙØªÙ‡ Ùˆ ØªØ±Ø§ÙÛŒÚ© Ù†Ø§Ù…Ø­Ø¯ÙˆØ¯ Ù‡Ù…Ø±Ø§Ù‡ Ø¨Ø§ 30 Ø±ÙˆØ² Ø¶Ù…Ø§Ù†Øª Ø¨Ø§Ø²Ú¯Ø´Øª ÙˆØ¬Ù‡.",
    "plan_w_title": "Ù‡ÙØªÚ¯ÛŒ Ù¾Ø±Ùˆ",
    "plan_w_desc": "ØªØ³Øª Ù¾Ø±Ø³Ø±Ø¹Øª Ú©ÙˆØªØ§Ù‡â€ŒÙ…Ø¯ØªØŒ Ø§ÛŒØ¯Ù‡â€ŒØ¢Ù„ Ø¨Ø±Ø§ÛŒ Ø³ÙØ±Ù‡Ø§ Ùˆ Ø§Ù…ÙˆØ± Ù…ÙˆÙ‚Øª.",
    "plan_w_sub": "Ù¾Ø±Ø¯Ø§Ø®Øª Ù‡ÙØªÚ¯ÛŒ",
    "plan_m_title": "Ù…Ø§Ù‡Ø§Ù†Ù‡ VIP",
    "plan_m_desc": "Ù…Ø­Ø¨ÙˆØ¨â€ŒØªØ±ÛŒÙ† Ù¾Ù„Ù† Ø¨Ø±Ø§ÛŒ ÙˆØ¨â€ŒÚ¯Ø±Ø¯ÛŒ Ø±ÙˆØ²Ù…Ø±Ù‡ØŒ Ø§Ø³ØªØ±ÛŒÙ… ÙˆÛŒØ¯ÛŒÙˆ Ùˆ Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø¨Ø§ Ú©ÛŒÙÛŒØª Ø¨Ø§Ù„Ø§.",
    "plan_m_sub": "Ù¾Ø±Ø¯Ø§Ø®Øª Ù…Ø§Ù‡Ø§Ù†Ù‡",
    "plan_y_title": "Ø³Ø§Ù„Ø§Ù†Ù‡ Ø§ÙˆÙ„ØªÛŒÙ…ÛŒØª",
    "plan_y_desc": "Ø¨Ù‡ØªØ±ÛŒÙ† Ùˆ Ø§Ù‚ØªØµØ§Ø¯ÛŒâ€ŒØªØ±ÛŒÙ† Ú¯Ø²ÛŒÙ†Ù‡ Ø¨Ø±Ø§ÛŒ Ù…Ø­Ø§ÙØ¸Øª Ø¯Ø§Ø¦Ù… Ø§Ø² ØªÙ…Ø§Ù…ÛŒ Ø¯Ø³ØªÚ¯Ø§Ù‡â€ŒÙ‡Ø§ÛŒ Ø´Ù…Ø§.",
    "plan_y_sub": "Ù¾Ø±Ø¯Ø§Ø®Øª Ø³Ø§Ù„Ø§Ù†Ù‡ (39.99 Ø¯Ù„Ø§Ø± Ø¯Ø± Ø³Ø§Ù„)",
    "plan_best_tag": "Ø¨Ù‡ØªØ±ÛŒÙ† Ø§Ù†ØªØ®Ø§Ø¨",
    "plan_yp_title": "Ø³Ø§Ù„Ø§Ù†Ù‡ Ù¾Ù„Ø§Ø³ Ø®Ø§Ù†ÙˆØ§Ø¯Ú¯ÛŒ",
    "plan_yp_desc": "Ø¯Ø³ØªØ±Ø³ÛŒ Ù†Ø§Ù…Ø­Ø¯ÙˆØ¯ Ø¨Ø±Ø§ÛŒ ØªÙ…Ø§Ù… Ø§Ø¹Ø¶Ø§ÛŒ Ø®Ø§Ù†ÙˆØ§Ø¯Ù‡ Ø¨Ø§ Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ 24 Ø³Ø§Ø¹ØªÙ‡.",
    "plan_yp_sub": "Ù¾Ø±Ø¯Ø§Ø®Øª Ø³Ø§Ù„Ø§Ù†Ù‡ (59.99 Ø¯Ù„Ø§Ø± Ø¯Ø± Ø³Ø§Ù„)",
    "feat_all_servers": "Ø¯Ø³ØªØ±Ø³ÛŒ Ø¨Ù‡ 16000+ Ø³Ø±ÙˆØ± Ø¨ÛŒÙ†â€ŒØ§Ù„Ù…Ù„Ù„ÛŒ",
    "feat_unlimited": "Ù¾Ù‡Ù†Ø§ÛŒ Ø¨Ø§Ù†Ø¯ Ùˆ Ø­Ø¬Ù… ØªØ±Ø§ÙÛŒÚ© Ù†Ø§Ù…Ø­Ø¯ÙˆØ¯",
    "feat_gaming": "Ø­Ø§Ù„Øª Ø§Ø®ØªØµØ§ØµÛŒ Ø¨Ø§Ø²ÛŒ Ùˆ Ú©Ø§Ù‡Ø´ Ù¾ÛŒÙ†Ú¯",
    "feat_vless": "Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø§Ø² VLESSØŒ Hysteria 2 Ùˆ WireGuard",
    "feat_devices": "Ø§ØªØµØ§Ù„ Ù‡Ù…Ø²Ù…Ø§Ù† Ù†Ø§Ù…Ø­Ø¯ÙˆØ¯ Ø¯Ø³ØªÚ¯Ø§Ù‡â€ŒÙ‡Ø§",
    "feat_tor": "Ù…Ø³ÛŒØ±ÛŒØ§Ø¨ÛŒ Ù¾ÛŒØ§Ø²ÛŒ Ùˆ Ù¾Ù„â€ŒÙ‡Ø§ÛŒ Ø§Ù…Ù†ÛŒØªÛŒ Tor",
    "feat_support": "Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ ÙÙ†ÛŒ 24/7 Ø¯Ø± ØªÙ…Ø§Ù… Ø±ÙˆØ²Ù‡Ø§ÛŒ Ù‡ÙØªÙ‡",
    "feat_gaming_vip": "Ø³Ø±ÙˆØ±Ù‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ VIP ÙˆÛŒÚ˜Ù‡ Ø¨Ø§Ø²ÛŒ",
    "feat_tor_full": "Ø­Ø§Ù„Øª Ú©Ø§Ù…Ù„ Tor Ø¨Ø§ Ù¾Ù„â€ŒÙ‡Ø§ÛŒ Snowflake",
    "feat_adblock": "Ù…Ø³Ø¯ÙˆØ¯Ú©Ù†Ù†Ø¯Ù‡ ØªØ¨Ù„ÛŒØºØ§Øª Ù…Ø²Ø§Ø­Ù… Ùˆ ØªØ±Ú©Ø±Ù‡Ø§",
    "feat_guarantee": "30 Ø±ÙˆØ² Ø¶Ù…Ø§Ù†Øª Ø¨Ø§Ø²Ú¯Ø´Øª Ø¨ÛŒâ€ŒÙ‚ÛŒØ¯ÙˆØ´Ø±Ø· ÙˆØ¬Ù‡",
    "feat_family": "Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø§Ø² Ø­Ø¯Ø§Ú©Ø«Ø± 10 Ø§ØªØµØ§Ù„ Ù‡Ù…Ø²Ù…Ø§Ù†",
    "feat_amnezia": "Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø§Ù†Ø­ØµØ§Ø±ÛŒ Ø§Ø² Ù¾Ø±ÙˆØªÚ©Ù„ AmneziaWG",
    "feat_audit": "Ú¯Ø²Ø§Ø±Ø´ Ù‡ÙØªÚ¯ÛŒ Ø§Ù…Ù†ÛŒØª Ø´Ø¨Ú©Ù‡ Ø´Ø®ØµÛŒ",
    "btn_choose": "Ø§Ù†ØªØ®Ø§Ø¨ Ù¾Ù„Ù†",
    "btn_get_yearly": "Ø®Ø±ÛŒØ¯ Ù¾Ù„Ù† Ø³Ø§Ù„Ø§Ù†Ù‡",
    "packs_title": "Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ Ø´Ø§Ø±Ú˜ Ø§Ù…ØªÛŒØ§Ø²",
    "packs_sub": "Ø§Ù…ØªÛŒØ§Ø²Ø§Øª Ø­Ø³Ø§Ø¨ Ø®ÙˆØ¯ Ø±Ø§ Ø¨Ù‡ ØµÙˆØ±Øª Ø¢Ù†ÛŒ Ø§ÙØ²Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ùˆ Ø§Ù…Ú©Ø§Ù†Ø§Øª ÙˆÛŒÚ˜Ù‡ Ø±Ø§ ÙØ¹Ø§Ù„ Ú©Ù†ÛŒØ¯.",
    "btn_buy_pts": "Ø®Ø±ÛŒØ¯ Ø¨Ø³ØªÙ‡ Ø§Ù…ØªÛŒØ§Ø²",
    "act_badge": "Ø¨Ø±Ø±Ø³ÛŒ ÙÙˆØ±ÛŒ",
    "act_title": "ÙØ¹Ø§Ù„Ø³Ø§Ø²ÛŒ Ù„Ø§ÛŒØ³Ù†Ø³ Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒâ€ŒØ´Ø¯Ù‡",
    "act_sub": "Ú©Ø¯ Ù„Ø§ÛŒØ³Ù†Ø³ ÛŒØ§ Ú©Ø¯ ØªØ®ÙÛŒÙ Ø¯Ø§Ø±ÛŒØ¯ØŸ Ø¢Ù† Ø±Ø§ Ø¯Ø± Ø§ÛŒÙ† Ø¨Ø®Ø´ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯ ØªØ§ ÙØ¹Ø§Ù„ Ø´ÙˆØ¯.",
    "btn_verify_key": "Ø¨Ø±Ø±Ø³ÛŒ Ùˆ ÙØ¹Ø§Ù„Ø³Ø§Ø²ÛŒ",
    "dl_badge": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "dl_title": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ù†Ø±Ù…â€ŒØ§ÙØ²Ø§Ø± Z VPN",
    "dl_sub": "Ø³Ø§Ø²Ú¯Ø§Ø± Ø¨Ø§ ØªÙ…Ø§Ù…ÛŒ Ø³ÛŒØ³ØªÙ…â€ŒØ¹Ø§Ù…Ù„â€ŒÙ‡Ø§ÛŒ Ø§ØµÙ„ÛŒ Ø¯Ø³Ú©ØªØ§Ù¾ Ùˆ Ù…ÙˆØ¨Ø§ÛŒÙ„.",
    "btn_dl_android": "Ø¯Ø§Ù†Ù„ÙˆØ¯ ÙØ§ÛŒÙ„ APK",
    "modal_sub": "Ø¯Ø±Ú¯Ø§Ù‡ Ù¾Ø±Ø¯Ø§Ø®Øª Ø§Ù…Ù† Ø¨Ø§ Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ Ø³Ø±ØªØ§Ø³Ø±ÛŒ",
    "form_email_lbl": "Ø¢Ø¯Ø±Ø³ Ø§ÛŒÙ…ÛŒÙ„ (Ø¬Ù‡Øª Ø¯Ø±ÛŒØ§ÙØª Ú©Ø¯ Ù„Ø§ÛŒØ³Ù†Ø³)",
    "form_account_lbl": "Ø´Ù†Ø§Ø³Ù‡ Ú©Ø§Ø±Ø¨Ø±ÛŒ / Ø¯Ø³ØªÚ¯Ø§Ù‡ (Ø§Ø®ØªÛŒØ§Ø±ÛŒ)",
    "summary_total": "Ù…Ø¨Ù„Øº Ú©Ù„ Ù‚Ø§Ø¨Ù„ Ù¾Ø±Ø¯Ø§Ø®Øª:",
    "Due": "Ø³Ø±Ø±Ø³ÛŒØ¯ ÙÙˆØ±ÛŒ",
    "modal_security_notice": "Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ 256 Ø¨ÛŒØªÛŒ SSL. Ù„Ø§ÛŒØ³Ù†Ø³ Ø¨Ù„Ø§ÙØ§ØµÙ„Ù‡ Ù¾Ø³ Ø§Ø² ØªØ§ÛŒÛŒØ¯ ØªØ±Ø§Ú©Ù†Ø´ ØµØ§Ø¯Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯.",
    "method_stripe_title": "Ú©Ø§Ø±Øª Ø¨Ø§Ù†Ú©ÛŒ",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "Ù¾ÛŒâ€ŒÙ¾Ø§Ù„ (PayPal)",
    "method_paypal_sub": "Ù¾Ø±Ø¯Ø§Ø®Øª Ø§Ù…Ù†",
    "method_crypto_title": "Ø§Ø±Ø² Ø¯ÛŒØ¬ÛŒØªØ§Ù„ (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "ÙˆØ¯Ø§ÙÙˆÙ† Ùˆ Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´",
    "method_wallets_sub": "Ú©ÛŒÙ Ù¾ÙˆÙ„â€ŒÙ‡Ø§ÛŒ Ù…ÙˆØ¨Ø§ÛŒÙ„ÛŒ Ù…ØµØ± (EGP)",
    "lbl_wallet_phone": "Ø´Ù…Ø§Ø±Ù‡ Ú©ÛŒÙ Ù¾ÙˆÙ„ Ù…ÙˆØ¨Ø§ÛŒÙ„ (ÙˆØ¯Ø§ÙÙˆÙ† 010 / Ø§ÙˆØ±Ù†Ø¬ 012):",
    "ph_wallet_phone": "010xxxxxxxx ÛŒØ§ 012xxxxxxxx (ÛŒØ§ Ø®Ø§Ù„ÛŒ Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯)",
    "hint_wallet_phone": "Ø¨Ø±Ø¯Ø§Ø´Øª Ù…Ø³ØªÙ‚ÛŒÙ… Ø¢Ù†ÛŒ: ØªØ§ÛŒÛŒØ¯ Ø¨Ø§ Ú©Ø¯ *9*1# Ø¨Ø±Ø§ÛŒ ÙˆØ¯Ø§ÙÙˆÙ†ØŒ ÛŒØ§ Ø§Ø¹Ù„Ø§Ù† Ø§Ù¾Ù„ÛŒÚ©ÛŒØ´Ù† Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´.",
    "footer_vodafone_cash": "ÙˆØ¯Ø§ÙÙˆÙ† Ú©Ø´",
    "footer_orange_cash": "Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´",
    "modal_plan_badge": "ØªÚ©Ù…ÛŒÙ„ Ø§Ø´ØªØ±Ø§Ú© Ùˆ Ù¾Ø±Ø¯Ø§Ø®Øª",
    "btn_proceed_payment": "Ø§Ø¯Ø§Ù…Ù‡ Ø¬Ù‡Øª Ù¾Ø±Ø¯Ø§Ø®Øª Ø§Ù…Ù†",
    "footer_col_proto": "Ù¾Ø±ÙˆØªÚ©Ù„â€ŒÙ‡Ø§",
    "footer_col_feat": "Ù‚Ø§Ø¨Ù„ÛŒØªâ€ŒÙ‡Ø§",
    "footer_col_legal": "Ø­Ù‚ÙˆÙ‚ÛŒ Ùˆ Ø§Ø¹ØªÙ…Ø§Ø¯",
    "footer_accepted_pay": "Ø±ÙˆØ´â€ŒÙ‡Ø§ÛŒ Ù¾Ø±Ø¯Ø§Ø®Øª Ø§Ù…Ù† Ùˆ Ø§Ø±Ø²Ù‡Ø§ÛŒ Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ù¾Ø°ÛŒØ±ÙØªÙ‡â€ŒØ´Ø¯Ù‡",
    "method_vfcash_title": "ÙˆØ¯Ø§ÙÙˆÙ† Ú©Ø´",
    "method_vfcash_sub": "Ú©ÛŒÙ Ù¾ÙˆÙ„ Ù…ÙˆØ¨Ø§ÛŒÙ„ (EGP)",
    "method_orcash_title": "Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´",
    "method_orcash_sub": "Ú©ÛŒÙ Ù¾ÙˆÙ„ Ù…ÙˆØ¨Ø§ÛŒÙ„ (EGP)",
    "lbl_wallet_phone_vf": "Ø´Ù…Ø§Ø±Ù‡ ÙˆØ¯Ø§ÙÙˆÙ† Ú©Ø´ (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (ÛŒØ§ Ø®Ø§Ù„ÛŒ Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯)",
    "hint_wallet_phone_vf": "Ø¨Ø±Ø¯Ø§Ø´Øª Ù…Ø³ØªÙ‚ÛŒÙ… Ø¢Ù†ÛŒ: Ú©Ø¯ *9*1# Ø±Ø§ Ú¯Ø±ÙØªÙ‡ Ùˆ Ø±Ù…Ø² Ø¹Ø¨ÙˆØ± Ø®ÙˆØ¯ Ø±Ø§ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯.",
    "lbl_wallet_phone_or": "Ø´Ù…Ø§Ø±Ù‡ Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´ (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (ÛŒØ§ Ø®Ø§Ù„ÛŒ Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯)",
    "hint_wallet_phone_or": "Ø¨Ø±Ø¯Ø§Ø´Øª Ù…Ø³ØªÙ‚ÛŒÙ… Ø¢Ù†ÛŒ: Ø§Ù¾Ù„ÛŒÚ©ÛŒØ´Ù† Orange Cash Ø±Ø§ Ø¨Ø§Ø² Ú©Ø±Ø¯Ù‡ Ùˆ ØªØ§ÛŒÛŒØ¯ Ù†Ù…Ø§ÛŒÛŒØ¯.",
    "nav_signin": "ÙˆØ±ÙˆØ¯",
    "login_title": "ÙˆØ±ÙˆØ¯ Ø¨Ù‡ Ø­Ø³Ø§Ø¨ Ú©Ø§Ø±Ø¨Ø±ÛŒ ZVPN",
    "login_sub": "Ù‡Ù…Ú¯Ø§Ù…â€ŒØ³Ø§Ø²ÛŒ Ù„Ø§ÛŒØ³Ù†Ø³â€ŒÙ‡Ø§ØŒ Ø§Ù…ØªÛŒØ§Ø²Ø§Øª Ùˆ Ø³Ø±ÙˆØ±Ù‡Ø§ÛŒ Ø¨Ø±Ú¯Ø²ÛŒØ¯Ù‡ Ø¯Ø± ØªÙ…Ø§Ù… Ø¯Ø³ØªÚ¯Ø§Ù‡â€ŒÙ‡Ø§.",
    "login_guarantee": "Ø­ÙØ¸ Ú©Ø§Ù…Ù„ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ ØªØ­Øª Ù¾Ø§ÛŒØ¨Ù†Ø¯ÛŒ Ø³ÙØªâ€ŒÙˆØ³Ø®Øª Ø¨Ù‡ Ø¹Ø¯Ù… Ø«Ø¨Øª Ù„Ø§Ú¯.",
    "acc_id_lbl": "Ø´Ù†Ø§Ø³Ù‡ Ú©Ø§Ø±Ø¨Ø±ÛŒ:",
    "ID": "ID",
    "acc_pts_lbl": "Ù…ÙˆØ¬ÙˆØ¯ÛŒ Ø§Ù…ØªÛŒØ§Ø²:",
    "acc_pts_note": "Ø§Ø² Ø§Ù…ØªÛŒØ§Ø²Ø§Øª Ø¨Ø±Ø§ÛŒ Ø§ØªØµØ§Ù„ Ùˆ Ø¨Ø§Ø²Ú¯Ø´Ø§ÛŒÛŒ Ù‚Ø§Ø¨Ù„ÛŒØªâ€ŒÙ‡Ø§ÛŒ VIP Ø§Ø³ØªÙØ§Ø¯Ù‡ Ú©Ù†ÛŒØ¯.",
    "acc_streak_lbl": "Ø±ÙˆØ²Ù‡Ø§ÛŒ Ù…ØªÙˆØ§Ù„ÛŒ Ø­Ø¶ÙˆØ±:",
    "acc_tier_lbl": "Ø³Ø·Ø­ Ú©Ø§Ø±Ø¨Ø±ÛŒ ÙØ¹Ù„ÛŒ:",
    "acc_ref_lbl": "Ú©Ø¯ Ù…Ø¹Ø±Ù Ø´Ù…Ø§:",
    "acc_my_keys_title": "Ú©Ø¯Ù‡Ø§ÛŒ Ù„Ø§ÛŒØ³Ù†Ø³ Ù…Ù†:",
    "acc_redeem_title": "Ø§Ø¹ØªØ¨Ø§Ø±Ø³Ù†Ø¬ÛŒ Ú©Ø¯ Ù‡Ø¯ÛŒÙ‡:",
    "Account": "Ø­Ø³Ø§Ø¨ Ú©Ø§Ø±Ø¨Ø±ÛŒ",
    "btn_claim_streak": "Ø¯Ø±ÛŒØ§ÙØª Ù¾Ø§Ø¯Ø§Ø´ Ø§Ù…Ø±ÙˆØ²",
    "btn_signout": "Ø®Ø±ÙˆØ¬ Ø§Ø² Ø­Ø³Ø§Ø¨",
    "btn_upgrade_account": "Ø§Ø±ØªÙ‚Ø§ Ø¨Ù‡ Ø§Ø´ØªØ±Ø§Ú© VIP",
    "btn_copy": "Ú©Ù¾ÛŒ",
    "btn_redeem": "Ø«Ø¨Øª Ú©Ø¯",
    "login_or_alt": "ÛŒØ§ ÙˆØ±ÙˆØ¯ Ù…Ø³ØªÙ‚ÛŒÙ… Ø¨Ø§ Ø´Ù†Ø§Ø³Ù‡ Ú©Ø§Ø±Ø¨Ø±ÛŒ / Ù„Ø§ÛŒØ³Ù†Ø³",
    "btn_access": "ÙˆØ±ÙˆØ¯",
    "donate_badge": "Ø­Ù…Ø§ÛŒØª Ø§Ø² Ù¾Ø§ÛŒØ¯Ø§Ø±ÛŒ Ø´Ø¨Ú©Ù‡",
    "donate_title": "Ú©Ù…Ú©â€ŒÙ‡Ø§ÛŒ Ù…Ø§Ù„ÛŒ Ø±Ù…Ø²Ø§Ø±Ø²ÛŒ",
    "donate_sub": "ØªÙ…Ø§Ù… Ú©Ù…Ú©â€ŒÙ‡Ø§ÛŒ Ù…Ø§Ù„ÛŒ Ù…Ø³ØªÙ‚ÛŒÙ…Ø§Ù‹ ØµØ±Ù Ù†Ú¯Ù‡Ø¯Ø§Ø±ÛŒ Ø³Ø±ÙˆØ±Ù‡Ø§ Ùˆ Ø§Ø±ØªÙ‚Ø§ÛŒ Ù¾Ù‡Ù†Ø§ÛŒ Ø¨Ø§Ù†Ø¯ Ø¬Ù‡Ø§Ù†ÛŒ Ù…ÛŒâ€ŒØ´ÙˆØ¯.",
    "addresses": "Ø¢Ø¯Ø±Ø³ Ø±Ù…Ø²Ø§Ø±Ø²ÛŒ",
    "btn_copy_addr": "Ú©Ù¾ÛŒ Ø¢Ø¯Ø±Ø³ Ú©ÛŒÙ Ù¾ÙˆÙ„",
    "btn_show_qr": "Ù†Ù…Ø§ÛŒØ´ QR Ú©Ø¯",
    "donate_footer_note": "ØªÙ…Ø§Ù… Ù…Ø¨Ø§Ù„Øº Ø§Ù‡Ø¯Ø§ÛŒÛŒ ØµØ±Ù Ú¯Ø³ØªØ±Ø´ Ø²ÛŒØ±Ø³Ø§Ø®Øªâ€ŒÙ‡Ø§ Ùˆ ØªÙˆØ³Ø¹Ù‡ Ø§Ø¨Ø²Ø§Ø±Ù‡Ø§ÛŒ Ù…Ù‚Ø§Ø¨Ù„Ù‡ Ø¨Ø§ Ø³Ø§Ù†Ø³ÙˆØ± Ù…ÛŒâ€ŒÚ¯Ø±Ø¯Ø¯.",
    "legal_title": "Ù‚ÙˆØ§Ù†ÛŒÙ† Ø´Ø±Ø§ÛŒØ· Ø§Ø³ØªÙØ§Ø¯Ù‡ Ùˆ Ø­ÙØ¸ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ",
    "hub_badge": "âš¡ ÙØ§ÛŒÙ„â€ŒÙ‡Ø§ÛŒ Ú©Ø§Ù†ÙÛŒÚ¯ Ù…Ø³ØªÙ‚ÛŒÙ… (.OVPN / WIREGUARD)",
    "hub_title": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ú©Ø§Ù†ÙÛŒÚ¯â€ŒÙ‡Ø§ÛŒ Ù¾Ø±Ø³Ø±Ø¹Øª Ø³Ø±ÙˆØ±",
    "hub_sub": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ù¾Ø±ÙˆÙØ§ÛŒÙ„â€ŒÙ‡Ø§ÛŒ Ù…Ø³ØªÙ‚Ù„ Ø¨Ø±Ø§ÛŒ Ú©Ù„Ø§ÛŒÙ†Øªâ€ŒÙ‡Ø§ÛŒ OpenVPNØŒ WireGuard Ùˆ VLESS. Ø¨Ø§Ø²Ú¯Ø´Ø§ÛŒÛŒ ÙÙˆØ±ÛŒ Ø¨Ø§ Ø§Ù…ØªÛŒØ§Ø² ÛŒØ§ ØªÙ…Ø§Ø´Ø§ÛŒ ØªØ¨Ù„ÛŒØº.",
    "hub_open_all": "Ù…Ø´Ø§Ù‡Ø¯Ù‡ ØªÙ…Ø§Ù… Û±Û¶Ù¬Û°Û°Û°+ Ø³Ø±ÙˆØ± Ø¯Ø± Ù‡Ø§Ø¨ Ø§Ø®ØªØµØ§ØµÛŒ Ø³Ø±ÙˆØ±Ù‡Ø§ â†",
    "nav_configs": "Ù‡Ø§Ø¨ Ø³Ø±ÙˆØ±Ù‡Ø§",
    "modal_cfg_desc": "Ù†Ø­ÙˆÙ‡ Ø¨Ø§Ø²Ú¯Ø´Ø§ÛŒÛŒ Ùˆ Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø§ÛŒÙ† ÙØ§ÛŒÙ„ Ú©Ø§Ù†ÙÛŒÚ¯ Ø±Ù…Ø²Ú¯Ø°Ø§Ø±ÛŒâ€ŒØ´Ø¯Ù‡ Ø±Ø§ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯:",
    "watch_ad_pts_txt": "ØªÙ…Ø§Ø´Ø§ÛŒ ØªØ¨Ù„ÛŒØº (+Û±Û° Ø§Ù…ØªÛŒØ§Ø²)",
    "btn_watch_ad_pts": "ØªÙ…Ø§Ø´Ø§ÛŒ ØªØ¨Ù„ÛŒØº (+Û±Û° Ø§Ù…ØªÛŒØ§Ø²)",
    "win_smartscreen_tip": "ðŸ›¡ï¸ Ø§Ø®Ø·Ø§Ø± ÙˆÛŒÙ†Ø¯ÙˆØ² Ø§Ø³Ù…Ø§Ø±Øªâ€ŒØ§Ø³Ú©Ø±ÛŒÙ†ØŸ Ø±ÙˆÛŒ <b>More info</b> Ùˆ Ø³Ù¾Ø³ <b>Run anyway</b> Ú©Ù„ÛŒÚ© Ú©Ù†ÛŒØ¯",
    "dl_sub_platforms": "Ù‚Ø§Ø¨Ù„ Ù†ØµØ¨ Ø¨Ø± Ø±ÙˆÛŒ ØªÙ…Ø§Ù…ÛŒ Ù¾Ù„ØªÙØ±Ù…â€ŒÙ‡Ø§ÛŒ Ø§ØµÙ„ÛŒ. Ù†Ø³Ø®Ù‡",
    "dl_win_desc": "ÙˆÛŒÙ†Ø¯ÙˆØ² Û±Û° / Û±Û± â€” Û¶Û´ Ø¨ÛŒØªÛŒ",
    "dl_btn_win_msi": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ù†ØµØ¨â€ŒÚ©Ù†Ù†Ø¯Ù‡ .MSI",
    "dl_linux_desc": "Ø§ÙˆØ¨ÙˆÙ†ØªÙˆ Â· Ø¯Ø¨ÛŒØ§Ù† Â· ÙØ¯ÙˆØ±Ø§ Â· Ø¹Ù…ÙˆÙ…ÛŒ",
    "dl_btn_linux_deb": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø¨Ø³ØªÙ‡ .DEB",
    "dl_btn_linux_tar": "Ù†Ø³Ø®Ù‡ Ù¾Ø±ØªØ§Ø¨Ù„ (.tar.gz)",
    "dl_mac_desc": "Ù…Ú© macOS 12 Monterey Ø¨Ù‡ Ø¨Ø¹Ø¯",
    "badge_coming_soon": "Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ",
    "btn_notify_ready": "Ù¾Ø³ Ø§Ø² Ø§Ù†ØªØ´Ø§Ø± Ø¨Ù‡ Ù…Ù† Ø§Ø·Ù„Ø§Ø¹ Ø¨Ø¯Ù‡",
    "dl_android_desc": "Ø§Ù†Ø¯Ø±ÙˆÛŒØ¯ Û¸.Û° Ø¨Ù‡ Ø¨Ø§Ù„Ø§ Â· ARM64 / x86_64",
    "btn_dl_apk": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ù…Ø³ØªÙ‚ÛŒÙ… ÙØ§ÛŒÙ„ APK",
    "dl_ios_desc": "Ø¢ÛŒÙÙˆÙ† Â· Ø¢ÛŒÙ¾Ø¯ Â· iOS 15+",
    "badge_app_store_review": "Ø¯Ø± Ø­Ø§Ù„ Ø¨Ø±Ø±Ø³ÛŒ Ø¯Ø± Ø§Ù¾ Ø§Ø³ØªÙˆØ±",
    "dl_chrome_desc": "Ú©Ø±ÙˆÙ… Â· Ø§Ø¬ Â· Ø¨Ø±ÛŒÙˆ â€” Ø§Ø³ØªØ§Ù†Ø¯Ø§Ø±Ø¯ MV3",
    "dl_btn_chrome_zip": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø§ÙØ²ÙˆÙ†Ù‡ (.zip)",
    "dl_btn_chrome_ext": "Ø§ÙØ²ÙˆÙ†Ù‡ Ù…Ø±ÙˆØ±Ú¯Ø± Ú©Ø±ÙˆÙ…",
    "dl_btn_mac_dmg": "Ù…Ú© (Ø¨Ø³ØªÙ‡ DMG)",
    "dl_btn_linux_pkg": "Ù„ÛŒÙ†ÙˆÚ©Ø³ (Ø¨Ø³ØªÙ‡ DEB)",
    "cli_quick_install_title": "Ù†ØµØ¨ Ø³Ø±ÛŒØ¹ Ø§Ø² Ø·Ø±ÛŒÙ‚ ØªØ±Ù…ÛŒÙ†Ø§Ù„ (CMD / PowerShell / Bash)",
    "cli_no_browser": "Ø¨Ø¯ÙˆÙ† Ù†ÛŒØ§Ø² Ø¨Ù‡ Ø¨Ø§Ø² Ú©Ø±Ø¯Ù† Ù…Ø±ÙˆØ±Ú¯Ø±",
    "cli_desc": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø®ÙˆØ¯Ú©Ø§Ø±ØŒ Ø¨Ø±Ø±Ø³ÛŒ Ø§Ù…Ø¶Ø§ÛŒ Ø§Ù…Ù†ÛŒØªÛŒ Ùˆ Ø§Ø¬Ø±Ø§ÛŒ ZVPN Ø§Ø² Ø·Ø±ÛŒÙ‚ Ø´Ø¨Ú©Ù‡ Ù„Ø¨Ù‡ Ú©Ù„ÙˆØ¯ÙÙ„Ø±.",
    "pack_starter_title": "Ø¨Ø³ØªÙ‡ Ø§Ø³ØªØ§Ø±ØªØ±",
    "pack_pro_title": "ØªÙ‚ÙˆÛŒØªâ€ŒÚ©Ù†Ù†Ø¯Ù‡ Ù¾Ø±Ùˆ",
    "pack_ultra_title": "ØµÙ†Ø¯ÙˆÙ‚Ú†Ù‡ Ø§Ù„ØªØ±Ø§",
    "cfg_profile_title": "Ù¾Ø±ÙˆÙØ§ÛŒÙ„ Ø³Ø±ÙˆØ±",
    "cfg_unlock_ad_title": "Ø¨Ø§Ø²Ú¯Ø´Ø§ÛŒÛŒ Ø±Ø§ÛŒÚ¯Ø§Ù† Ø¨Ø§ ØªÙ…Ø§Ø´Ø§ÛŒ ØªØ¨Ù„ÛŒØº",
    "cfg_unlock_ad_bonus": "+Û±Û° Ø§Ù…ØªÛŒØ§Ø² Ø¬Ø§ÛŒØ²Ù‡",
    "cfg_unlock_ad_desc": "ÛŒÚ© ÙˆÛŒØ¯ÛŒÙˆ Ú©ÙˆØªØ§Ù‡ ØªÙ…Ø§Ø´Ø§ Ú©Ù†ÛŒØ¯ ØªØ§ Ø§ÛŒÙ† Ù¾Ø±ÙˆÙØ§ÛŒÙ„ ÙÙˆØ±Ø§Ù‹ Ø¨Ø§Ø² Ø´Ø¯Ù‡ Ùˆ Û±Û° Ø§Ù…ØªÛŒØ§Ø² Ø¬Ø§ÛŒØ²Ù‡ Ø¯Ø±ÛŒØ§ÙØª Ú©Ù†ÛŒØ¯.",
    "btn_unlock_ad": "ØªÙ…Ø§Ø´Ø§ÛŒ ØªØ¨Ù„ÛŒØº Ùˆ Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "cfg_unlock_pts_title": "Ø¨Ø§Ø²Ú¯Ø´Ø§ÛŒÛŒ ÙÙˆØ±ÛŒ Ø¨Ø§ Ø§Ù…ØªÛŒØ§Ø²",
    "cfg_unlock_pts_balance": "Ù…ÙˆØ¬ÙˆØ¯ÛŒ Ø´Ù…Ø§: Û° Ø§Ù…ØªÛŒØ§Ø²",
    "cfg_unlock_pts_desc": "Ú©Ø³Ø± Ûµ Ø§Ù…ØªÛŒØ§Ø² Ø§Ø² Ø­Ø³Ø§Ø¨ Ø¨Ø±Ø§ÛŒ Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø¨Ø¯ÙˆÙ† Ù…Ø¹Ø·Ù„ÛŒ.",
    "btn_unlock_pts": "Ú©Ø³Ø± Ûµ Ø§Ù…ØªÛŒØ§Ø² Ùˆ Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø¢Ù†ÛŒ",
    "legal_sec1_title": "Û±. ØªØ¶Ù…ÛŒÙ† Ù…Ø·Ù„Ù‚ Ø¹Ø¯Ù… Ø°Ø®ÛŒØ±Ù‡ Ú¯Ø²Ø§Ø±Ø´ (Zero-Logs)",
    "legal_sec1_desc": "Ø²Ø¯ ÙˆÛŒâ€ŒÙ¾ÛŒâ€ŒØ§Ù† Ú©Ø§Ù…Ù„Ø§Ù‹ Ø¨Ø± Ø±ÙˆÛŒ Ø­Ø§ÙØ¸Ù‡ Ù…ÙˆÙ‚Øª (RAM) Ú©Ø§Ø± Ù…ÛŒâ€ŒÚ©Ù†Ø¯. Ù…Ø§ Ù‡ÛŒÚ† Ø¢ÛŒâ€ŒÙ¾ÛŒØŒ Ø¯Ø±Ø®ÙˆØ§Ø³Øª ÙˆØ¨ ÛŒØ§ ØªØ±Ø§ÙÛŒÚ©ÛŒ Ø±Ø§ Ø°Ø®ÛŒØ±Ù‡ Ù†Ù…ÛŒâ€ŒÚ©Ù†ÛŒÙ….",
    "legal_sec2_title": "Û². Ø§Ø³ØªØ§Ù†Ø¯Ø§Ø±Ø¯Ù‡Ø§ÛŒ Ø§Ù…Ù†ÛŒØªÛŒ Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ",
    "legal_sec2_desc": "ØªÙ…Ø§Ù…ÛŒ Ø§Ø±ØªØ¨Ø§Ø·Ø§Øª ØªÙˆØ³Ø· Ø§Ù„Ú¯ÙˆØ±ÛŒØªÙ…â€ŒÙ‡Ø§ÛŒ ChaCha20-Poly1305 Ùˆ AES-256-GCM Ù…Ø­Ø§ÙØ¸Øª Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.",
    "legal_sec3_title": "Û³. Ø¶Ù…Ø§Ù†Øª Ø¨Ø§Ø²Ú¯Ø´Øª ÙˆØ¬Ù‡ Û³Û° Ø±ÙˆØ²Ù‡",
    "legal_sec3_desc": "Ø¯Ø± ØµÙˆØ±Øª Ø¹Ø¯Ù… Ø±Ø¶Ø§ÛŒØª Ú©Ø§Ù…Ù„ØŒ ØªØ§ Û³Û° Ø±ÙˆØ² Ø¨Ø§ itsbaask@gmail.com ØªÙ…Ø§Ø³ Ø¨Ú¯ÛŒØ±ÛŒØ¯ ØªØ§ Ú©Ù„ ÙˆØ¬Ù‡ Ø¨Ø§Ø²Ú¯Ø±Ø¯Ø§Ù†Ø¯Ù‡ Ø´ÙˆØ¯.",
    "legal_sec4_title": "Û´. Ø³ÛŒØ§Ø³Øª Ø§Ø³ØªÙØ§Ø¯Ù‡ Ù…Ù†ØµÙØ§Ù†Ù‡",
    "legal_sec4_desc": "Ø§Ø³ØªÙØ§Ø¯Ù‡ Ø§Ø² Ø³Ø±ÙˆÛŒØ³ Ø¨Ø±Ø§ÛŒ Ø­Ù…Ù„Ø§Øª Ø¯ÛŒØ¯Ø§Ø³ØŒ Ø§Ø±Ø³Ø§Ù„ Ù‡Ø±Ø²Ù†Ø§Ù…Ù‡ ÛŒØ§ Ù†ÙÙˆØ°Ù‡Ø§ÛŒ ØºÛŒØ±Ù‚Ø§Ù†ÙˆÙ†ÛŒ Ú©Ø§Ù…Ù„Ø§Ù‹ Ù…Ù…Ù†ÙˆØ¹ Ø§Ø³Øª.",
    "btn_close": "Ø¨Ø³ØªÙ†",
    "game_cluster_title": "Ù¾ÛŒÙ†Ú¯ Ø²Ù†Ø¯Ù‡ Ú©Ù„Ø§Ø³ØªØ±Ù‡Ø§ÛŒ Ú¯ÛŒÙ…ÛŒÙ†Ú¯",
    "game_ping_badge": "Ù¾ÛŒÙ†Ú¯ Ø²Ù†Ø¯Ù‡ TCP",
    "cluster_frankfurt": "ÙØ±Ø§Ù†Ú©ÙÙˆØ±Øª (Ù…Ø±Ú©Ø² Ø§Ø±ÙˆÙ¾Ø§)",
    "cluster_dubai": "Ø¯Ø¨ÛŒ (Ø®Ø§ÙˆØ±Ù…ÛŒØ§Ù†Ù‡)",
    "cluster_singapore": "Ø³Ù†Ú¯Ø§Ù¾ÙˆØ± (Ø¬Ù†ÙˆØ¨ Ø´Ø±Ù‚ Ø¢Ø³ÛŒØ§)",
    "cluster_useast": "Ø´Ø±Ù‚ Ø¢Ù…Ø±ÛŒÚ©Ø§ (ÙˆÛŒØ±Ø¬ÛŒÙ†ÛŒØ§)",
    "login_google_badge": "Ù‡ÙˆÛŒØª ØªØ§ÛŒÛŒØ¯ Ø´Ø¯Ù‡ Ú¯ÙˆÚ¯Ù„",
    "acc_google_linked": "Ù…ØªØµÙ„ Ø¨Ù‡ Ø­Ø³Ø§Ø¨ Ú¯ÙˆÚ¯Ù„",
    "acc_keys_empty": "Ù‡Ù†ÙˆØ² Ù‡ÛŒÚ† Ú©Ù„ÛŒØ¯ Ù„Ø§ÛŒØ³Ù†Ø³ÛŒ Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒ Ù†Ø´Ø¯Ù‡ Ø§Ø³Øª.",
    "acc_tier_free": "Ø³Ø·Ø­ Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "acc_tier_no_exp": "Ø¨Ø¯ÙˆÙ† Ø§Ù†Ù‚Ø¶Ø§",
    "acc_btn_refresh": "â†» Ø¨Ø±ÙˆØ²Ø±Ø³Ø§Ù†ÛŒ",
    "footer_brand_desc": "Ø²ÛŒØ±Ø³Ø§Ø®Øª Ù‚Ø¯Ø±ØªÙ…Ù†Ø¯ Ø¨Ø±Ø§ÛŒ Ø­ÙØ¸ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒØŒ Ø´Ø¨Ú©Ù‡ ØªÙˆØ± Ùˆ Ø¨Ø§Ø²ÛŒâ€ŒÙ‡Ø§ÛŒ Ø¢Ù†Ù„Ø§ÛŒÙ†. Ø´Ø¨Ú©Ù‡ Ø¨Ø¯ÙˆÙ† Ú¯Ø²Ø§Ø±Ø´ Ùˆ ØªÙˆÙ†Ù„â€ŒÙ‡Ø§ÛŒ Ø¶Ø¯ ÙÛŒÙ„ØªØ±.",
    "footer_cloudflare_edge": "Ù…Ø­Ø§ÙØ¸Øª Ø´Ø¯Ù‡ Ø¨Ø§ Ú©Ù„ÙˆØ¯ÙÙ„Ø± Â· Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ Ù¾ÛŒØ´Ø±ÙØªÙ‡ ÙˆØ¨â€ŒÚ©Ø±ÛŒÙ¾ØªÙˆ",
    "footer_link_zerologs": "Ø®Ø·â€ŒÙ…Ø´ÛŒ Ø¹Ø¯Ù… Ø«Ø¨Øª Ù„Ø§Ú¯",
    "footer_link_terms": "Ø´Ø±Ø§ÛŒØ· Ø§Ø³ØªÙØ§Ø¯Ù‡ Ø§Ø² Ø®Ø¯Ù…Ø§Øª",
    "footer_link_refund": "Ø³ÛŒØ§Ø³Øª Ø¨Ø§Ø²Ù¾Ø±Ø¯Ø§Ø®Øª ÙˆØ¬Ù‡",
    "msg_key_copied": "Ú©Ù„ÛŒØ¯ Ù„Ø§ÛŒØ³Ù†Ø³ Ø¯Ø± Ø­Ø§ÙØ¸Ù‡ Ù…ÙˆÙ‚Øª Ú©Ù¾ÛŒ Ø´Ø¯!",
    "msg_acc_refreshed": "Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø­Ø³Ø§Ø¨ Ø¨Ø§ Ù…ÙˆÙÙ‚ÛŒØª Ø¨Ø±ÙˆØ²Ø±Ø³Ø§Ù†ÛŒ Ø´Ø¯!",
    "msg_ad_pts_success": "ðŸŽ‰ ØªØ¨Ø±ÛŒÚ©! +Û±Û° Ø§Ù…ØªÛŒØ§Ø² Ø¨Ù‡ Ù…ÙˆØ¬ÙˆØ¯ÛŒ Ø´Ù…Ø§ Ø§Ø¶Ø§ÙÙ‡ Ø´Ø¯!",
    "msg_streak_success": "ðŸŽ‰ ØªØ¨Ø±ÛŒÚ©! Ù¾Ø§Ø¯Ø§Ø´ ÙˆØ±ÙˆØ¯ Ù…ØªÙˆØ§Ù„ÛŒ Ø±ÙˆØ²Ø§Ù†Ù‡ Ø¯Ø±ÛŒØ§ÙØª Ø´Ø¯!",
    "msg_streak_already": "Ù¾Ø§Ø¯Ø§Ø´ Ø§Ù…Ø±ÙˆØ² Ù‚Ø¨Ù„Ø§Ù‹ Ø¯Ø±ÛŒØ§ÙØª Ø´Ø¯Ù‡ Ø§Ø³Øª. ÙØ±Ø¯Ø§ Ù…Ø±Ø§Ø¬Ø¹Ù‡ Ú©Ù†ÛŒØ¯!",
    "msg_enter_license": "Ù„Ø·ÙØ§Ù‹ Ú©Ù„ÛŒØ¯ Ù„Ø§ÛŒØ³Ù†Ø³ Ø±Ø§ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯.",
    "msg_acc_id_copied": "Ø´Ù†Ø§Ø³Ù‡ Ø­Ø³Ø§Ø¨ Ø¯Ø± Ø­Ø§ÙØ¸Ù‡ Ú©Ù¾ÛŒ Ø´Ø¯!",
    "msg_ref_copied": "Ù„ÛŒÙ†Ú© Ø¯Ø¹ÙˆØª Ø§Ø®ØªØµØ§ØµÛŒ Ø´Ù…Ø§ Ú©Ù¾ÛŒ Ø´Ø¯!",
    "msg_signed_out": "Ø¨Ø§ Ù…ÙˆÙÙ‚ÛŒØª Ø§Ø² Ø­Ø³Ø§Ø¨ Ø®Ø§Ø±Ø¬ Ø´Ø¯ÛŒØ¯.",
    "msg_invalid_email": "Ù„Ø·ÙØ§Ù‹ ÛŒÚ© Ø§ÛŒÙ…ÛŒÙ„ Ù…Ø¹ØªØ¨Ø± ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯.",
    "msg_vf_invalid": "Ø´Ù…Ø§Ø±Ù‡ ÙˆØ¯Ø§ÙÙˆÙ† Ú©Ø´ Ø¨Ø§ÛŒØ¯ Ø¨Ø§ 010 Ø´Ø±ÙˆØ¹ Ø´Ø¯Ù‡ Ùˆ Û±Û± Ø±Ù‚Ù… Ø¨Ø§Ø´Ø¯.",
    "msg_or_invalid": "Ø´Ù…Ø§Ø±Ù‡ Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´ Ø¨Ø§ÛŒØ¯ Ø¨Ø§ 012 Ø´Ø±ÙˆØ¹ Ø´Ø¯Ù‡ Ùˆ Û±Û± Ø±Ù‚Ù… Ø¨Ø§Ø´Ø¯.",
    "msg_wallet_pending": "Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø§Ø±Ø³Ø§Ù„ Ø´Ø¯! ØªØ±Ø§Ú©Ù†Ø´ Ø¸Ø±Ù Ú†Ù†Ø¯ Ø¯Ù‚ÛŒÙ‚Ù‡ Ù¾Ø³ Ø§Ø² Ú©Ø³Ø± ÙˆØ¬Ù‡ ØªØ§ÛŒÛŒØ¯ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.",
    "msg_checkout_err": "Ø®Ø·Ø§ Ø¯Ø± ÙØ±Ø¢ÛŒÙ†Ø¯ Ù¾Ø±Ø¯Ø§Ø®Øª: ",
    "msg_gateway_err": "Ø®Ø·Ø§ Ø¯Ø± Ø§ØªØµØ§Ù„ Ø¨Ù‡ Ø¯Ø±Ú¯Ø§Ù‡ Ù¾Ø±Ø¯Ø§Ø®Øª: ",
    "msg_addr_copied": "Ø¢Ø¯Ø±Ø³ Ú©ÛŒÙ Ù¾ÙˆÙ„ Ú©Ù¾ÛŒ Ø´Ø¯!",
    "msg_macos_soon": "Ø§Ù¾Ù„ÛŒÚ©ÛŒØ´Ù† ZVPN Ø¨Ø±Ø§ÛŒ Ù…Ú© Ø¯Ø± Ù…Ø±Ø­Ù„Ù‡ Ø¨Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒ Ù†Ù‡Ø§ÛŒÛŒ Ø§Ø³Øª Ùˆ Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ Ù…Ù†ØªØ´Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯!",
    "msg_ios_soon": "Ø§Ù¾Ù„ÛŒÚ©ÛŒØ´Ù† ZVPN Ø¨Ø±Ø§ÛŒ iOS Ø¯Ø± Ù…Ø±Ø­Ù„Ù‡ Ø¨Ø±Ø±Ø³ÛŒ Ø§Ù¾ Ø§Ø³ØªÙˆØ± Ø§Ù¾Ù„ Ø§Ø³Øª Ùˆ Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ Ù…Ù†ØªØ´Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯!",
    "doc_title": "Ø²Ø¯ ÙˆÛŒâ€ŒÙ¾ÛŒâ€ŒØ§Ù† â€“ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ Ù†Ø³Ù„ Ø¬Ø¯ÛŒØ¯ØŒ ØªÙˆØ± Ùˆ Ú¯ÛŒÙ…ÛŒÙ†Ú¯",
    "pay_verified_badge": "âœ“ Ù¾Ø±Ø¯Ø§Ø®Øª Ø¨Ø§ Ù…ÙˆÙÙ‚ÛŒØª ØªØ§ÛŒÛŒØ¯ Ø´Ø¯",
    "spot_stripe_desc": "Ú©Ø§Ø±Øªâ€ŒÙ‡Ø§ÛŒ Ø§Ø¹ØªØ¨Ø§Ø±ÛŒ Ø¨ÛŒÙ†â€ŒØ§Ù„Ù…Ù„Ù„ÛŒ (Visa, Mastercard, Apple Pay, Google Pay) Ø¨Ø§ Ø±Ù…Ø²Ù†Ú¯Ø§Ø±ÛŒ 256 Ø¨ÛŒØªÛŒ Stripe",
    "spot_paypal_desc": "Ù¾Ø±Ø¯Ø§Ø®Øª ÙÙˆØ±ÛŒ Ø¨Ø§ ÛŒÚ© Ú©Ù„ÛŒÚ© Ù‡Ù…Ø±Ø§Ù‡ Ø¨Ø§ Ø¶Ù…Ø§Ù†Øª Ø±Ø³Ù…ÛŒ Ø­ÙØ§Ø¸Øª Ø§Ø² Ø®Ø±ÛŒØ¯Ø§Ø± Ù¾ÛŒâ€ŒÙ¾Ø§Ù„",
    "spot_crypto_desc": "Ù¾Ø±Ø¯Ø§Ø®Øª Ù…Ø³ØªÙ‚ÛŒÙ… Ú©Ø±ÛŒÙ¾ØªÙˆ Ø¨Ø§ ØªØªØ± USDT (TRC20/TON)ØŒ Ø¨ÛŒØªâ€ŒÚ©ÙˆÛŒÙ† Ùˆ Ø§ØªØ±ÛŒÙˆÙ… Ø§Ø² Ø·Ø±ÛŒÙ‚ NOWPayments",
    "spot_vfcash_desc": "Ú©ÛŒÙ Ù¾ÙˆÙ„ ÙˆØ¯Ø§ÙÙˆÙ† Ú©Ø´ (010) â€¢ Ú©Ø³Ø± Ù…Ø³ØªÙ‚ÛŒÙ… Ø¨Ù‡ Ù¾ÙˆÙ†Ø¯ Ù…ØµØ± Ø¨Ø§ Ù†Ø±Ø® Ù„Ø­Ø¸Ù‡â€ŒØ§ÛŒ Ø¨Ø§Ù†Ú© (ØªØ§ÛŒÛŒØ¯ Ø¨Ø§ Ú©Ø¯ *9*1#)",
    "spot_orcash_desc": "Ú©ÛŒÙ Ù¾ÙˆÙ„ Ø§ÙˆØ±Ù†Ø¬ Ú©Ø´ (012) â€¢ Ú©Ø³Ø± Ù…Ø³ØªÙ‚ÛŒÙ… Ø¨Ù‡ Ù¾ÙˆÙ†Ø¯ Ù…ØµØ± Ø¨Ø§ Ù†Ø±Ø® Ù„Ø­Ø¸Ù‡â€ŒØ§ÛŒ Ø¨Ø§Ù†Ú© (ØªØ§ÛŒÛŒØ¯ Ø¯Ø± Ø§Ù¾Ù„ÛŒÚ©ÛŒØ´Ù† Ø§ÙˆØ±Ù†Ø¬)",
    "spot_egp_rate_prefix": "ðŸ¦ Ù†Ø±Ø® Ù„Ø­Ø¸Ù‡â€ŒØ§ÛŒ Ø¨Ø§Ù†Ú© Ù…Ø±Ú©Ø²ÛŒ:",
    "ph_email": "name@example.com",
    "ph_account": "Ù…Ø§Ù†Ù†Ø¯ dev_xxxx ÛŒØ§ Ø®Ø§Ù„ÛŒ Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯",
    "footer_link_gaming": "Ø­Ø§Ù„Øª Ú¯ÛŒÙ…ÛŒÙ†Ú¯ ÙÙˆÙ‚â€ŒØ­Ø±ÙÙ‡â€ŒØ§ÛŒ",
    "footer_link_economy": "Ø³ÛŒØ³ØªÙ… Ø§Ù…ØªÛŒØ§Ø²Ø¯Ù‡ÛŒ Ø±Ø§ÛŒÚ¯Ø§Ù†",
    "footer_link_activate": "ØªØ§ÛŒÛŒØ¯ Ø§Ø¹ØªØ¨Ø§Ø± Ù„Ø§ÛŒØ³Ù†Ø³",
    "footer_link_pricing": "Ø§Ø´ØªØ±Ø§Ú©â€ŒÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ VIP",
    "footer_link_download": "Ø¯Ø§Ù†Ù„ÙˆØ¯ Ø§Ù¾Ù„ÛŒÚ©ÛŒØ´Ù†",
    "footer_link_privacy": "Ø³ÛŒØ§Ø³Øª Ø­ÙØ¸ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ",
    "footer_link_canary": "Ø¨ÛŒØ§Ù†ÛŒÙ‡ Ù‚Ù†Ø§Ø±ÛŒ Ø´ÙØ§ÙÛŒØª",
    "dl_ios_coming_soon": "Ø§Ù¾ Ø§Ø³ØªÙˆØ± â€” Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ"
  }
};

const LANG_META = {
  en: { label: 'English', flag: 'ðŸ‡¬ðŸ‡§', dir: 'ltr' },
  ar: { label: 'Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©', flag: 'ðŸ‡¸ðŸ‡¦', dir: 'rtl' },
  es: { label: 'EspaÃ±ol', flag: 'ðŸ‡ªðŸ‡¸', dir: 'ltr' },
  fr: { label: 'FranÃ§ais', flag: 'ðŸ‡«ðŸ‡·', dir: 'ltr' },
  de: { label: 'Deutsch', flag: 'ðŸ‡©ðŸ‡ª', dir: 'ltr' },
  ru: { label: 'Ð ÑƒÑÑÐºÐ¸Ð¹', flag: 'ðŸ‡·ðŸ‡º', dir: 'ltr' },
  zh: { label: 'ç®€ä½“ä¸­æ–‡', flag: 'ðŸ‡¨ðŸ‡³', dir: 'ltr' },
  fa: { label: 'ÙØ§Ø±Ø³ÛŒ', flag: 'ðŸ‡®ðŸ‡·', dir: 'rtl' },
};

// Checkout & State Globals (Hoisted safely to prevent TDZ)
var currentPlanId = 'yearly';
var currentPlanTitle = 'Yearly Ultimate';
var currentPlanPrice = 39.99;
var currentPaymentMethod = 'stripe';
var liveUsdToEgpRate = 54.17;
var currentUser = null;

let currentLang = localStorage.getItem('zvpn_lang') || 
  (navigator.language && navigator.language.startsWith('ar') ? 'ar' :
   navigator.language && navigator.language.startsWith('es') ? 'es' :
   navigator.language && navigator.language.startsWith('fr') ? 'fr' :
   navigator.language && navigator.language.startsWith('de') ? 'de' :
   navigator.language && navigator.language.startsWith('ru') ? 'ru' :
   navigator.language && navigator.language.startsWith('zh') ? 'zh' :
   navigator.language && navigator.language.startsWith('fa') ? 'fa' : 'en');

function getI18nMsg(key, fallback) {
  try {
    const dict = (typeof I18N !== 'undefined' && I18N[currentLang]) ? I18N[currentLang] : (typeof I18N !== 'undefined' ? I18N.en : null);
    if (dict && dict[key]) return dict[key];
  } catch (e) {}
  return fallback || key;
}

function applyLanguage(lang) {
  if (!I18N[lang]) lang = 'en';
  currentLang = lang;
  const meta = LANG_META[lang] || LANG_META.en;
  
  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;

  const currentLabel = document.getElementById('lang-current-label');
  if (currentLabel) {
    currentLabel.textContent = meta.label;
  }

  // Highlight active language option
  document.querySelectorAll('.lang-opt').forEach(opt => {
    const isAct = opt.getAttribute('onclick') && opt.getAttribute('onclick').includes("'" + lang + "'");
    opt.classList.toggle('active', !!isAct);
  });

  const dict = I18N[lang] || I18N.en;
  if (dict.doc_title) {
    document.title = dict.doc_title;
  }
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-t-placeholder]').forEach(el => {
    const key = el.getAttribute('data-t-placeholder');
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  if (typeof updateCheckoutSummaryPrice === 'function') {
    updateCheckoutSummaryPrice();
  }
  if (typeof updateAllPricesWithLiveRate === 'function') {
    updateAllPricesWithLiveRate();
  }

  const heroTitle = document.getElementById('hero-title');
  if (heroTitle && dict.hero_title) {
    heroTitle.innerHTML = dict.hero_title;
  }
  if (typeof currentUser !== 'undefined' && currentUser && typeof renderAccountModalUI === 'function') {
    renderAccountModalUI(currentUser);
  }
}

function selectLanguage(lang) {
  localStorage.setItem('zvpn_lang', lang);
  closeLangDropdown();
  applyLanguage(lang);
}

function toggleLangDropdown(e) {
  if (e) e.stopPropagation();
  const el = document.getElementById('lang-dropdown');
  if (el) el.classList.toggle('open');
}

function closeLangDropdown() {
  const el = document.getElementById('lang-dropdown');
  if (el) el.classList.remove('open');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('#lang-dropdown')) {
    closeLangDropdown();
  }
});

// Apply language immediately
applyLanguage(currentLang);

let demoKey = null;
async function updateDemoCiphertext() {
  const input = document.getElementById('demo-input');
  const ptEl = document.getElementById('demo-plaintext');
  const ctEl = document.getElementById('demo-ciphertext');
  const text = input.value || '';
  ptEl.textContent = text;

  if (!window.crypto || !window.crypto.subtle) {
    ctEl.textContent = "WebCrypto API unavailable in this browser environment.";
    return;
  }

  try {
    if (!demoKey) {
      demoKey = await window.crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt"]
      );
    }
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(text);
    const cipherBuffer = await window.crypto.subtle.encrypt(
      { name: "AES-GCM", iv: iv },
      demoKey,
      encoded
    );
    const cipherArray = new Uint8Array(cipherBuffer);
    const combined = new Uint8Array(iv.length + cipherArray.length);
    combined.set(iv, 0);
    combined.set(cipherArray, iv.length);

    let hex = '';
    for (let i = 0; i < combined.length; i++) {
      hex += combined[i].toString(16).padStart(2, '0');
    }
    ctEl.textContent = hex;
  } catch (err) {
    ctEl.textContent = "Encryption error: " + err.message;
  }
}
window.updateDemoCiphertext = updateDemoCiphertext;
var demoInputEl = document.getElementById('demo-input');
if (demoInputEl) {
  demoInputEl.addEventListener('input', updateDemoCiphertext);
  demoInputEl.addEventListener('keyup', updateDemoCiphertext);
}
updateDemoCiphertext();

// â”€â”€â”€ Google Identity & User Account Portal â”€â”€â”€
const GOOGLE_CLIENT_ID = '618576060813-lce4v7sepii5e6ohua4ct4hflkg1mju7.apps.googleusercontent.com';

function initGoogleAuth() {
  if (typeof google === 'undefined' || !google.accounts || !google.accounts.id) {
    setTimeout(initGoogleAuth, 400);
    return;
  }

  try {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true,
      itp_support: true,
      context: 'signin'
    });

    const btnBox = document.getElementById('google-signin-btn-box');
    if (btnBox) {
      btnBox.innerHTML = '';
      google.accounts.id.renderButton(btnBox, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: 280
      });
    }
  } catch (err) {
    console.warn('Google Auth Init Warning:', err);
  }
}

// Restore saved web session
(function checkSavedSession() {
  try {
    const saved = localStorage.getItem('zvpn_web_user');
    if (saved) {
      currentUser = JSON.parse(saved);
      updateUserNavUI(currentUser);
      refreshAccountData(false);
    }
  } catch (_) {}
  window.addEventListener('load', initGoogleAuth);
})();

async function handleGoogleCredentialResponse(response) {
  const credential = response.credential;
  if (!credential) return;

  try {
    const res = await fetch('/api/v1/auth/google-login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credential,
        'X-Client-Platform': 'web'
      },
      body: JSON.stringify({ platform: 'web' })
    });

    const data = await res.json();
    if (data.authenticated && data.success) {
      currentUser = data;
      localStorage.setItem('zvpn_web_user', JSON.stringify(data));
      if (data.session_token) localStorage.setItem('zvpn_web_token', data.session_token);
      
      updateUserNavUI(data);
      closeLoginModal();
      openAccountModal();
    } else {
      alert('Authentication failed: ' + (data.error || 'Unknown error'));
    }
  } catch (err) {
    alert('Failed to connect to Google Auth API: ' + err.message);
  }
}

async function loginWithAltId() {
  const input = document.getElementById('login-alt-input');
  const errEl = document.getElementById('login-alt-error');
  const btn = document.getElementById('login-alt-btn');
  const val = input.value.trim();

  if (!val) {
    errEl.style.display = 'block';
    errEl.textContent = currentLang === 'ar' ? 'ÙŠØ±Ø¬Ù‰ Ø¥Ø¯Ø®Ø§Ù„ Ù…Ø¹Ø±Ù Ø§Ù„Ø­Ø³Ø§Ø¨ Ø£Ùˆ ÙƒÙˆØ¯ Ø§Ù„ØªØ±Ø®ÙŠØµ.' : 'Please enter an Account ID or License Key.';
    return;
  }

  errEl.style.display = 'none';
  btn.disabled = true;
  btn.textContent = '...';

  try {
    const res = await fetch('/api/v1/user/account?account_id=' + encodeURIComponent(val));
    const data = await res.json();
    btn.disabled = false;
    btn.textContent = currentLang === 'ar' ? 'Ø¯Ø®ÙˆÙ„' : 'Open';

    if (data.success) {
      currentUser = data;
      localStorage.setItem('zvpn_web_user', JSON.stringify(data));
      updateUserNavUI(data);
      closeLoginModal();
      openAccountModal();
    } else {
      errEl.style.display = 'block';
      errEl.textContent = data.error || (currentLang === 'ar' ? 'Ù„Ù… ÙŠØªÙ… Ø§Ù„Ø¹Ø«ÙˆØ± Ø¹Ù„Ù‰ Ø­Ø³Ø§Ø¨ Ø¨Ù‡Ø°Ø§ Ø§Ù„Ù…Ø¹Ø±Ù' : 'Account or license not found.');
    }
  } catch (e) {
    btn.disabled = false;
    btn.textContent = currentLang === 'ar' ? 'Ø¯Ø®ÙˆÙ„' : 'Open';
    errEl.style.display = 'block';
    errEl.textContent = 'Error: ' + e.message;
  }
}

function updateUserNavUI(user) {
  const loginBtn = document.getElementById('nav-login-btn');
  const userProfile = document.getElementById('nav-user-profile');
  const avatar = document.getElementById('nav-avatar');
  const username = document.getElementById('nav-username');
  const points = document.getElementById('nav-points');

  if (user) {
    loginBtn.style.display = 'none';
    userProfile.style.display = 'inline-flex';
    avatar.src = user.picture || 'https://www.gravatar.com/avatar/?d=mp';
    username.textContent = user.name ? user.name.split(' ')[0] : 'Account';
    points.textContent = '\u26A1 ' + (user.total_points || 0).toLocaleString() + ' PTS';
  } else {
    loginBtn.style.display = 'inline-flex';
    userProfile.style.display = 'none';
  }
}

function openLoginModal() {
  if (currentUser) {
    openAccountModal();
    return;
  }
  document.getElementById('login-modal').classList.add('open');
  setTimeout(() => {
    const btnBox = document.getElementById('google-signin-btn-box');
    if (btnBox && btnBox.children.length === 0 && typeof google !== 'undefined') {
      google.accounts.id.renderButton(btnBox, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: 280
      });
    }
  }, 100);
}

function closeLoginModal() {
  document.getElementById('login-modal').classList.remove('open');
}

function openAccountModal() {
  if (!currentUser) {
    openLoginModal();
    return;
  }
  renderAccountModalUI(currentUser);
  document.getElementById('account-modal').classList.add('open');
}

function closeAccountModal() {
  document.getElementById('account-modal').classList.remove('open');
}

function renderAccountModalUI(user) {
  document.getElementById('acc-avatar').src = user.picture || 'https://www.gravatar.com/avatar/?d=mp';
  document.getElementById('acc-name').textContent = user.name || 'ZVPN User';
  document.getElementById('acc-email').textContent = user.email || '';
  document.getElementById('acc-id').textContent = user.account_key || ('user_' + user.uid);
  document.getElementById('acc-pts').textContent = (user.total_points || 0).toLocaleString() + ' PTS';
  
  // Streak
  const streak = user.streak_info || { days: 1, can_claim_streak: true };
  document.getElementById('acc-streak').textContent = 'Day ' + (streak.days || 1);
  const claimBtn = document.getElementById('acc-claim-streak-btn');
  if (streak.can_claim_streak) {
    claimBtn.disabled = false;
    claimBtn.style.opacity = '1';
    claimBtn.textContent = currentLang === 'ar' ? 'Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„Ù…ÙƒØ§ÙØ£Ø©' : 'Claim Bonus';
  } else {
    claimBtn.disabled = true;
    claimBtn.style.opacity = '0.5';
    claimBtn.textContent = currentLang === 'ar' ? 'ØªÙ… Ø§Ù„Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„ÙŠÙˆÙ…' : 'Claimed Today';
  }

  // Tier
  const tierInfo = user.tier_info || { tier: 'free', valid_until: null };
  const tierEl = document.getElementById('acc-tier');
  const expEl = document.getElementById('acc-tier-exp');
  const rawTier = (tierInfo.tier || 'free').toUpperCase();
  tierEl.textContent = rawTier.replace('_', ' ');
  if (rawTier.includes('PLUS') || rawTier.includes('VIP')) {
    tierEl.style.color = 'var(--accent)';
  } else if (rawTier.includes('PREMIUM') || rawTier.includes('PRO')) {
    tierEl.style.color = 'var(--accent-cyan)';
  } else {
    tierEl.style.color = 'var(--text-muted)';
  }

  if (tierInfo.valid_until) {
    const expDate = new Date(tierInfo.valid_until);
    expEl.textContent = (currentLang === 'ar' ? 'ÙŠÙ†ØªÙ‡ÙŠ ÙÙŠ: ' : 'Expires: ') + expDate.toLocaleDateString();
  } else {
    expEl.textContent = currentLang === 'ar' ? 'ØµÙ„Ø§Ø­ÙŠØ© Ø¯Ø§Ø¦Ù…Ø© / Ø­Ø³Ø§Ø¨ Ù…Ø¬Ø§Ù†ÙŠ' : 'Lifetime / Free Account';
  }

  // Referral code & official canonical share link
  const refCode = user.referral_code || ('ZVPN-' + (user.uid ? user.uid.slice(-6).toUpperCase() : 'VIP'));
  document.getElementById('acc-ref-code').textContent = refCode;
  document.getElementById('acc-ref-link').value = 'https://z-vpn.site/#ref=' + refCode;

  // Render licenses list
  const licContainer = document.getElementById('acc-licenses-container');
  const licenses = user.licenses || [];
  if (licenses.length === 0) {
    licContainer.innerHTML = '<div style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 12px;">' +
      (currentLang === 'ar' ? 'Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…ÙØ§ØªÙŠØ­ ØªØ±Ø§Ø®ÙŠØµ Ù…Ø´ØªØ±Ø§Ø© Ø¨Ø¹Ø¯.' : 'No purchased license keys yet.') + '</div>';
  } else {
    licContainer.innerHTML = licenses.map(l => {
      const exp = l.valid_until ? new Date(l.valid_until).toLocaleDateString() : 'Lifetime';
      return '<div class="acc-key-row">' +
        '<div>' +
          '<b style="color: var(--accent); letter-spacing: 0.05em;">' + l.license_key + '</b>' +
          '<div style="font-size: 0.72rem; color: var(--text-muted);">' + (l.tier || 'VIP').toUpperCase() + ' â€¢ ' + exp + '</div>' +
        '</div>' +
        '<button class="btn-sm outline" data-key="' + l.license_key + '" onclick="copyLicenseFromAccount(this.dataset.key)">Copy</button>' +
      '</div>';
    }).join('');
  }
}

function copyLicenseFromAccount(key) {
  if (!key) return;
  navigator.clipboard.writeText(key).then(() => {
    alert(getI18nMsg('msg_key_copied', 'Key copied to clipboard!'));
  });
}

async function refreshAccountData(showAlert = true) {
  if (!currentUser) return;
  const accId = currentUser.account_key || ('user_' + currentUser.uid);
  try {
    const res = await fetch('/api/v1/user/account?account_id=' + encodeURIComponent(accId));
    const data = await res.json();
    if (data.success) {
      currentUser.total_points = data.total_points;
      currentUser.tier_info = data.tier_info;
      currentUser.licenses = data.licenses;
      currentUser.streak_info = data.streak_info;
      currentUser.referral_code = data.referral_code;
      localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser));
      updateUserNavUI(currentUser);
      renderAccountModalUI(currentUser);
      if (showAlert) alert(getI18nMsg('msg_acc_refreshed', 'Account data refreshed!'));
    }
  } catch (e) {
    if (showAlert) alert('Refresh error: ' + e.message);
  }
}

window.watchAdForPointsWeb = async function() {
  const btn = document.getElementById('acc-watch-ad-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span style="display:inline-block;animation:spin 1s linear infinite;">â³</span> ' + (currentLang === 'ar' ? 'Ø¬Ø§Ø±Ù ØªØ­Ù…ÙŠÙ„ Ø±Ø§Ø¨Ø· Ø§Ù„Ø±Ø§Ø¹ÙŠ...' : 'Loading Shortlink...');
  }

  const shortlinkUrl = 'https://exe.io/st?api=601a0be5be0d4c82b0e9c40bfae7e6f30a218146&url=' + encodeURIComponent('https://z-vpn.site/?exeio_done=1');

  // Open the exe.io Shortlink in a new tab
  try {
    window.open(shortlinkUrl, '_blank', 'noopener');
  } catch (_) {}

  // Create an engaging Cyberpunk Reward Modal
  let adModal = document.getElementById('zvpn-ad-watcher-modal');
  if (!adModal) {
    adModal = document.createElement('div');
    adModal.id = 'zvpn-ad-watcher-modal';
    adModal.className = 'modal-backdrop';
    adModal.style.cssText = 'position:fixed;inset:0;background:rgba(6,9,19,0.88);backdrop-filter:blur(10px);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;';
    document.body.appendChild(adModal);
  }

  const isAr = currentLang === 'ar';
  adModal.innerHTML = 
    '<div style="background:#0c101d;border:1px solid #00E5FF;border-radius:18px;width:100%;max-width:440px;padding:24px;box-shadow:0 0 40px rgba(0,229,255,0.25);text-align:center;position:relative;direction:' + (isAr ? 'rtl' : 'ltr') + ';">' +
      '<div style="font-size:2rem;margin-bottom:8px;">ðŸ”—</div>' +
      '<h3 style="font-size:1.25rem;font-weight:800;color:#fff;margin:0 0 6px;">' + (isAr ? 'Ø§Ø®ØªØµØ§Ø± Ø±Ø§Ø¨Ø· Ø§Ù„Ø±Ø§Ø¹ÙŠ Ø§Ù„Ø±Ø³Ù…ÙŠ (exe.io)' : 'Official Sponsor Shortlink (exe.io)') + '</h3>' +
      '<p style="font-size:0.85rem;color:#8E9BAE;margin:0 0 14px;">' + (isAr ? 'ØªÙ… ÙØªØ­ Ø±Ø§Ø¨Ø· Ø§Ù„Ø±Ø§Ø¹ÙŠ. Ù‚Ù… Ø¨Ø§Ø®ØªØµØ§Ø± Ø§Ù„Ø±Ø§Ø¨Ø· ÙˆØ§Ù„Ø¹ÙˆØ¯Ø© Ù„Ù„Ù…ÙˆÙ‚Ø¹ Ø£Ùˆ Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø± <b style="color:#C6FF00;">10 Ø«ÙˆØ§Ù†Ù</b> Ù„ØªØ­ØµÙ„ ÙÙˆØ±Ø§Ù‹ Ø¹Ù„Ù‰ <b style="color:#C6FF00;">+15 Ù†Ù‚Ø·Ø© Ù…Ø¬Ø§Ù†ÙŠØ©</b>!' : 'Shortlink opened via exe.io. Complete it or wait <b style="color:#C6FF00;">10 seconds</b> to earn <b style="color:#C6FF00;">+15 Free Reward Points</b>!') + '</p>' +
      '<a href="' + shortlinkUrl + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;margin-bottom:16px;padding:8px 16px;border-radius:8px;background:rgba(0,229,255,0.12);border:1px solid #00E5FF;color:#00E5FF;font-size:0.8rem;font-weight:700;text-decoration:none;">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg> ' +
        (isAr ? 'ðŸ”— ÙØªØ­ Ø§Ø®ØªØµØ§Ø± Ø§Ù„Ø±Ø§Ø¨Ø· (exe.io) Ù…Ø¬Ø¯Ø¯Ø§Ù‹ Ø¥Ø°Ø§ Ù„Ù… ÙŠÙØªØ­ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹' : 'ðŸ”— Reopen Shortlink (exe.io)') +
      '</a>' +
      '<div style="background:#060913;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:16px;margin-bottom:16px;position:relative;overflow:hidden;">' +
        '<div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;">' +
          '<div style="width:10px;height:10px;border-radius:50%;background:#C6FF00;animation:pulse 1.5s infinite;"></div>' +
          '<span style="font-size:0.8rem;color:#00E5FF;font-weight:700;font-family:var(--font-mono);">' + (isAr ? 'Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ø®ØªØµØ§Ø± Ø§Ù„Ø±Ø§Ø¨Ø· (exe.io)...' : 'VERIFYING SHORTLINK STREAM (exe.io)...') + '</span>' +
        '</div>' +
        '<div style="width:100%;height:8px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;">' +
          '<div id="ad-progress-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#00E5FF,#C6FF00);transition:width 0.2s linear;"></div>' +
        '</div>' +
      '</div>' +
      '<div id="ad-countdown-lbl" style="font-family:var(--font-mono);font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:12px;">' +
        (isAr ? 'ÙŠØ±Ø¬Ù‰ Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø± <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> Ø«ÙˆØ§Ù†Ù...' : 'Please wait <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> seconds...') +
      '</div>' +
      '<button id="ad-close-btn" disabled style="width:100%;padding:12px;border-radius:12px;font-weight:800;font-size:0.9rem;background:rgba(255,255,255,0.1);color:#666;border:none;cursor:not-allowed;">' +
        (isAr ? 'Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„Ù†Ù‚Ø§Ø· (+15)' : 'Claim Reward (+15 Pts)') +
      '</button>' +
    '</div>';
  adModal.style.display = 'flex';

  let duration = 10;
  let elapsed = 0;
  const interval = setInterval(() => {
    elapsed++;
    const remaining = Math.max(0, duration - elapsed);
    const secEl = document.getElementById('ad-timer-sec');
    const barEl = document.getElementById('ad-progress-bar');
    if (secEl) secEl.textContent = remaining;
    if (barEl) barEl.style.width = ((elapsed / duration) * 100) + '%';

    if (elapsed >= duration) {
      clearInterval(interval);
      const closeBtn = document.getElementById('ad-close-btn');
      const countLbl = document.getElementById('ad-countdown-lbl');
      if (countLbl) countLbl.innerHTML = '<span style="color:#C6FF00;">' + (isAr ? 'âœ“ Ø§ÙƒØªÙ…Ù„ Ø§Ø®ØªØµØ§Ø± Ø§Ù„Ø±Ø§Ø¨Ø· Ø¨Ù†Ø¬Ø§Ø­! Ø§Ø¶ØºØ· Ø£Ø¯Ù†Ø§Ù‡ Ù„Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„Ù†Ù‚Ø§Ø·.' : 'âœ“ Shortlink Verified! Click below to claim.') + '</span>';
      if (closeBtn) {
        closeBtn.disabled = false;
        closeBtn.style.background = '#C6FF00';
        closeBtn.style.color = '#000';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.boxShadow = '0 0 20px rgba(198,255,0,0.4)';
        closeBtn.onclick = async () => {
          closeBtn.disabled = true;
          closeBtn.textContent = isAr ? 'Ø¬Ø§Ø±Ù ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ù†Ù‚Ø§Ø·...' : 'Claiming +15 Points...';
          try {
            const accId = (currentUser && (currentUser.account_key || ('user_' + currentUser.uid))) || localStorage.getItem('zvpn_account_id') || ('guest_' + Math.random().toString(36).slice(2, 10));
            const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
            const res = await fetch('/api/v1/user/ad-reward', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'X-Device-ID': accId },
              body: JSON.stringify({ account_id: accId, reward_points: 15, nonce: nonce, timestamp: Date.now() })
            });
            const data = await res.json();

            // Calculate base balance safely to prevent 100 -> 10 bug
            let currentBalance = 0;
            if (currentUser && typeof currentUser.total_points === 'number') {
              currentBalance = currentUser.total_points;
            } else {
              currentBalance = parseInt(localStorage.getItem('zvpn_points') || '0', 10);
            }

            const earned = (typeof data.reward_claimed === 'number') ? data.reward_claimed : 15;
            const newPts = (typeof data.new_balance === 'number' && data.new_balance > currentBalance) ? data.new_balance : (currentBalance + earned);

            localStorage.setItem('zvpn_points', newPts);
            if (currentUser) {
              currentUser.total_points = newPts;
              localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser));
              updateUserNavUI(currentUser);
              if (typeof renderAccountModalUI === 'function') renderAccountModalUI(currentUser);
            } else {
              const accPts = document.getElementById('acc-pts');
              if (accPts) accPts.textContent = newPts.toLocaleString() + ' PTS';
              const navPts = document.getElementById('nav-points');
              if (navPts) navPts.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> ' + newPts.toLocaleString() + ' PTS';
            }
            alert(isAr ? 'ðŸŽ‰ Ù…Ø¨Ø±ÙˆÙƒ! ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© +15 Ù†Ù‚Ø·Ø© Ù„Ø±ØµÙŠØ¯Ùƒ Ø¨Ù†Ø¬Ø§Ø­! Ø±ØµÙŠØ¯Ùƒ Ø§Ù„Ø­Ø§Ù„ÙŠ: ' + newPts.toLocaleString() + ' Ù†Ù‚Ø·Ø©.' : 'ðŸŽ‰ Congratulations! +15 Points added successfully! Current balance: ' + newPts.toLocaleString() + ' PTS.');
          } catch (e) {
            console.error('Shortlink reward failed:', e);
          } finally {
            adModal.style.display = 'none';
            if (btn) {
              btn.disabled = false;
              btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> ' + (isAr ? 'Ø§Ø®ØªØµØ§Ø± Ø±Ø§Ø¨Ø· (+15 Ù†Ù‚Ø·Ø©)' : 'Shorten Link (+15 Pts)');
            }
          }
        };
      }
    }
  }, 1000);
};

async function claimDailyStreakWeb() {
  if (!currentUser) return;
  const accId = currentUser.account_key || ('user_' + currentUser.uid);
  try {
    const res = await fetch('/api/v1/user/claim-streak?account_id=' + encodeURIComponent(accId), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Device-ID': accId,
        'Authorization': 'Bearer ' + (localStorage.getItem('zvpn_web_token') || accId)
      },
      body: JSON.stringify({ account_id: accId })
    });
    const data = await res.json();
    if (data.success) {
      alert(currentLang === 'ar' ?
        'ØªÙ‡Ø§Ù†ÙŠÙ†Ø§! Ø­ØµÙ„Øª Ø¹Ù„Ù‰ +' + data.reward_claimed + ' Ù†Ù‚Ø·Ø© Ù…ÙƒØ§ÙØ£Ø© Ø¯Ø®ÙˆÙ„ Ù…ØªØªØ§Ù„ÙŠ!' :
        'Congratulations! Claimed +' + data.reward_claimed + ' Streak Points!');
      if (typeof data.new_total_points === 'number') {
        currentUser.total_points = data.new_total_points;
        localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser));
        updateUserNavUI(currentUser);
        renderAccountModalUI(currentUser);
      }
      refreshAccountData(false);
    } else {
      alert(data.error || 'Already claimed today.');
      refreshAccountData(false);
    }
  } catch (e) {
    alert('Streak claim error: ' + e.message);
  }
}

async function redeemKeyToAccount() {
  if (!currentUser) return;
  const input = document.getElementById('acc-redeem-input');
  const btn = document.getElementById('acc-redeem-btn');
  const msg = document.getElementById('acc-redeem-msg');
  const key = input.value.trim().toUpperCase();

  if (!key) {
    alert(getI18nMsg('msg_enter_license', 'Please enter a license key.'));
    return;
  }

  btn.disabled = true;
  btn.textContent = '...';
  msg.style.display = 'none';

  try {
    const accId = currentUser.account_key || ('user_' + currentUser.uid);
    const res = await fetch('/api/v1/license/activate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        license_key: key,
        account_id: accId
      })
    });

    const data = await res.json();
    btn.disabled = false;
    btn.textContent = currentLang === 'ar' ? 'ØªÙØ¹ÙŠÙ„ Ø§Ù„ÙƒÙˆØ¯' : 'Redeem';

    if (data.success) {
      msg.style.display = 'block';
      msg.style.color = 'var(--success)';
      msg.textContent = 'âœ“ ' + (data.message || 'Key successfully bound to account!');
      input.value = '';
      refreshAccountData(false);
    } else {
      msg.style.display = 'block';
      msg.style.color = 'var(--danger)';
      msg.textContent = 'âœ— ' + (data.error || 'Invalid license key.');
    }
  } catch (e) {
    btn.disabled = false;
    btn.textContent = 'Redeem';
    msg.style.display = 'block';
    msg.style.color = 'var(--danger)';
    msg.textContent = 'âœ— Network error: ' + e.message;
  }
}

function copyAccountId() {
  if (!currentUser) return;
  const accId = currentUser.account_key || ('user_' + currentUser.uid);
  navigator.clipboard.writeText(accId).then(() => {
    alert(getI18nMsg('msg_acc_id_copied', 'Account ID copied: ') + ' ' + accId);
  });
}

function copyReferralLink() {
  const link = document.getElementById('acc-ref-link').value;
  navigator.clipboard.writeText(link).then(() => {
    alert(getI18nMsg('msg_ref_copied', 'Referral link copied to clipboard!'));
  });
}

function signOutWeb() {
  currentUser = null;
  localStorage.removeItem('zvpn_web_user');
  localStorage.removeItem('zvpn_web_token');
  if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
    google.accounts.id.disableAutoSelect();
  }
  updateUserNavUI(null);
  closeAccountModal();
  alert(getI18nMsg('msg_signed_out', 'Signed out successfully.'));
}

// Checkout Modal State & Engine
currentPlanId = typeof currentPlanId !== 'undefined' ? currentPlanId : 'yearly';
currentPlanTitle = typeof currentPlanTitle !== 'undefined' ? currentPlanTitle : 'Yearly Ultimate';
currentPlanPrice = typeof currentPlanPrice !== 'undefined' ? currentPlanPrice : 39.99;
currentPaymentMethod = typeof currentPaymentMethod !== 'undefined' ? currentPaymentMethod : 'stripe';
liveUsdToEgpRate = typeof liveUsdToEgpRate !== 'undefined' ? liveUsdToEgpRate : 54.17;

async function fetchLiveEgpRate() {
  try {
    const res = await fetch('/api/v1/rates/egp');
    if (res.ok) {
      const data = await res.json();
      if (data && data.rate) {
        liveUsdToEgpRate = data.rate;
        updateCheckoutSummaryPrice();
        updateAllPricesWithLiveRate();
      }
    }
  } catch (_) {}
}
fetchLiveEgpRate();

function updateCheckoutSummaryPrice() {
  const priceEl = document.getElementById('modal-total-price');
  const rateRow = document.getElementById('checkout-egp-rate-row');
  const rateText = document.getElementById('checkout-egp-rate-text');
  if (!priceEl) return;

  const method = (typeof currentPaymentMethod !== 'undefined' ? currentPaymentMethod : 'stripe');
  const isWallet = (method === 'vfcash' || method === 'orcash' || method === 'sha7nawy');
  const price = (typeof currentPlanPrice !== 'undefined' ? currentPlanPrice : 39.99);
  const rate = (typeof liveUsdToEgpRate !== 'undefined' ? liveUsdToEgpRate : 54.17);
  const dict = I18N[currentLang] || I18N.en;

  if (isWallet) {
    const egpAmount = Math.max(5, Math.round(price * rate));
    const egpUnit = (currentLang === 'ar' || currentLang === 'fa' ? 'Ø¬.Ù…' : 'EGP');
    priceEl.textContent = egpAmount.toLocaleString() + ' ' + egpUnit;
    if (rateRow && rateText) {
      rateRow.style.display = 'block';
      const prefix = dict.spot_egp_rate_prefix || 'ðŸ¦ Live Central Bank Rate:';
      rateText.innerHTML = prefix + ' <b>$1 = ' + rate.toFixed(2) + ' ' + egpUnit + '</b> (~$' + price.toFixed(2) + ')';
    }
  } else {
    priceEl.textContent = '$' + price.toFixed(2);
    if (rateRow) rateRow.style.display = 'none';
  }
}

function openCheckout(planId, title, price) {
  currentPlanId = planId;
  currentPlanTitle = title;
  currentPlanPrice = price;
  
  const planKeyMap = {
    weekly: 'plan_w_title',
    monthly: 'plan_m_title',
    yearly: 'plan_y_title',
    yearly_plus: 'plan_yp_title',
    pts_500: 'pack_starter_title',
    pts_1200: 'pack_pro_title',
    pts_3000: 'pack_ultra_title'
  };
  const dict = I18N[currentLang] || I18N.en;
  const localizedTitle = (planKeyMap[planId] && dict[planKeyMap[planId]]) ? dict[planKeyMap[planId]] : title;
  document.getElementById('modal-plan-title').textContent = localizedTitle;

  updateCheckoutSummaryPrice();

  // If user is logged in, auto-fill email and account id
  if (typeof currentUser !== 'undefined' && currentUser) {
    const emailInput = document.getElementById('checkout-email');
    const accInput = document.getElementById('checkout-account');
    if (emailInput && !emailInput.value) emailInput.value = currentUser.email || '';
    if (accInput) accInput.value = currentUser.account_key || ('user_' + currentUser.uid);
  }

  selectPaymentMethod(currentPaymentMethod || 'stripe');
  document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
}

function updateAllPricesWithLiveRate() {
  const rate = (typeof liveUsdToEgpRate !== 'undefined' ? liveUsdToEgpRate : 54.17);
  const lang = (typeof currentLang !== 'undefined' ? currentLang : 'en');
  document.querySelectorAll('.price-egp-tag').forEach(function(el) {
    const usd = parseFloat(el.getAttribute('data-usd') || 0);
    if (usd > 0) {
      const egp = Math.round(usd * rate);
      if (lang === 'ar') {
        el.textContent = 'â‰ˆ ' + egp.toLocaleString() + ' Ø¬.Ù… (Ø³Ø¹Ø± Ø§Ù„Ø¨Ù†Ùƒ)';
      } else {
        el.textContent = 'â‰ˆ ' + egp.toLocaleString() + ' EGP (Bank Rate)';
      }
    }
  });
}

function selectPaymentMethod(method) {
  currentPaymentMethod = method;
  document.querySelectorAll('.method-choice').forEach(function(el) {
    el.classList.remove('active');
  });
  if (method === 'crypto' || method === 'cryptomus' || method === 'nowpayments') {
    document.getElementById('method-crypto')?.classList.add('active');
  } else {
    document.getElementById('method-' + method)?.classList.add('active');
  }

  const phoneGroup = document.getElementById('group-wallet-phone');
  const lblPhone = document.getElementById('lbl-wallet-phone');
  const inputPhone = document.getElementById('checkout-wallet-phone');
  const hintPhone = document.getElementById('wallet-phone-hint');
  const dict = I18N[currentLang] || I18N.en;

  const isWallet = (method === 'vfcash' || method === 'orcash' || method === 'sha7nawy');
  if (phoneGroup) {
    phoneGroup.style.display = isWallet ? 'block' : 'none';
  }

  if (isWallet && lblPhone && inputPhone && hintPhone) {
    if (method === 'orcash') {
      lblPhone.textContent = dict.lbl_wallet_phone_or || 'Orange Cash Number (012xxxxxxxx):';
      inputPhone.placeholder = dict.ph_wallet_phone_or || '012xxxxxxxx (or leave blank for link)';
      hintPhone.textContent = dict.hint_wallet_phone_or || 'Direct debit: open your Orange Cash app and approve request.';
    } else {
      lblPhone.textContent = dict.lbl_wallet_phone_vf || 'Vodafone Cash Number (010xxxxxxxx):';
      inputPhone.placeholder = dict.ph_wallet_phone_vf || '010xxxxxxxx (or leave blank for link)';
      hintPhone.textContent = dict.hint_wallet_phone_vf || 'Direct debit: dial *9*1# on your phone and enter your PIN to approve.';
    }
  }

  var spotlightEl = document.getElementById('checkout-method-spotlight');
  var spotTextEl = document.getElementById('spotlight-text');
  var spotIconEl = document.getElementById('spotlight-icon');
  
  var icons = {
    stripe: 'ðŸ’³',
    paypal: 'ðŸ›¡ï¸',
    crypto: 'âš¡',
    vfcash: 'ðŸ”´',
    orcash: 'ðŸŸ '
  };
  var colors = {
    stripe: '#635BFF',
    paypal: '#0079C1',
    crypto: '#26A17B',
    vfcash: '#E60000',
    orcash: '#FF7900'
  };

  var key = 'spot_' + method + '_desc';
  var desc = dict[key] || dict.spot_stripe_desc || '';

  if (spotlightEl && spotTextEl && spotIconEl) {
    spotlightEl.style.borderColor = colors[method] || '#635BFF';
    spotIconEl.textContent = icons[method] || 'ðŸ’³';
    spotTextEl.textContent = desc;
  }

  updateCheckoutSummaryPrice();
}

async function processCheckout() {
  const email = document.getElementById('checkout-email').value.trim();
  const accountId = document.getElementById('checkout-account').value.trim();
  const walletPhone = (document.getElementById('checkout-wallet-phone')?.value || '').trim();
  const submitBtn = document.getElementById('checkout-submit-btn');

  if (!email || !email.includes('@')) {
    alert(getI18nMsg('msg_invalid_email', 'Please enter a valid email address.'));
    return;
  }

  const isWallet = (currentPaymentMethod === 'vfcash' || currentPaymentMethod === 'orcash' || currentPaymentMethod === 'sha7nawy');
  if (isWallet && walletPhone) {
    if (currentPaymentMethod === 'vfcash' && !walletPhone.startsWith('010')) {
      alert(getI18nMsg('msg_vf_invalid', 'Vodafone Cash number must start with 010 and be 11 digits.'));
      return;
    }
    if (currentPaymentMethod === 'orcash' && !walletPhone.startsWith('012')) {
      alert(getI18nMsg('msg_or_invalid', 'Orange Cash number must start with 012 and be 11 digits.'));
      return;
    }
  }

  submitBtn.disabled = true;
  submitBtn.textContent = currentLang === 'ar' ? 'Ø¬Ø§Ø±Ù Ø§Ù„Ø§ØªØµØ§Ù„ Ø¨Ø¨ÙˆØ§Ø¨Ø© Ø§Ù„Ø¯ÙØ¹...' : 'Connecting to Gateway...';

  try {
    let endpoint = '/api/v1/checkout/stripe';
    if (currentPaymentMethod === 'paypal') endpoint = '/api/v1/checkout/paypal';
    else if (isWallet) endpoint = '/api/v1/checkout/sha7nawy';
    else if (currentPaymentMethod === 'crypto' || currentPaymentMethod === 'cryptomus' || currentPaymentMethod === 'nowpayments') endpoint = '/api/v1/checkout/nowpayments';

    const walletMethod = currentPaymentMethod === 'orcash' ? 'or_cash' : 'vf_cash';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        plan_id: currentPlanId,
        plan_title: currentPlanTitle,
        amount: currentPlanPrice,
        email: email,
        account_id: accountId,
        number: walletPhone,
        method: walletMethod
      })
    });

    const data = await res.json();
    if (data.mode === 'direct' && data.reference) {
      submitBtn.textContent = (currentLang === 'ar' ? 'ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø³Ø­Ø¨ Ø¹Ù„Ù‰ Ø§Ù„Ù‡Ø§ØªÙ...' : 'Confirming on Phone...');
      const phoneInstruct = (currentLang === 'ar'
        ? (walletPhone.startsWith('010') ? 'ÙŠØ±Ø¬Ù‰ Ø·Ù„Ø¨ ÙƒÙˆØ¯ *9*1# ÙˆØ¥Ø¯Ø®Ø§Ù„ Ø§Ù„Ø±Ù‚Ù… Ø§Ù„Ø³Ø±ÙŠ Ù„Ù…Ø­ÙØ¸Ø© ÙÙˆØ¯Ø§ÙÙˆÙ† ÙƒØ§Ø´.' : 'ÙŠØ±Ø¬Ù‰ ÙØªØ­ ØªØ·Ø¨ÙŠÙ‚ Orange Cash ÙˆØªØ£ÙƒÙŠØ¯ Ø·Ù„Ø¨ Ø§Ù„Ø³Ø­Ø¨ Ø§Ù„Ù…Ø¹Ù„Ù‚.')
        : (walletPhone.startsWith('010') ? 'Please dial *9*1# on Vodafone Cash and enter your PIN.' : 'Please open Orange Cash app and approve the pending debit request.'));
      
      const confirmMsg = phoneInstruct + '\\n\\n' + (currentLang === 'ar'
        ? 'Ø§Ø¶ØºØ· OK Ø¨Ø¹Ø¯ Ø¥Ø¯Ø®Ø§Ù„ Ø§Ù„Ø±Ù‚Ù… Ø§Ù„Ø³Ø±ÙŠ Ù„ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø© ÙÙˆØ±Ø§Ù‹.'
        : 'Click OK after entering your PIN on your phone to finalize immediately.');

      const userConfirm = confirm(confirmMsg);
      if (userConfirm) {
        submitBtn.textContent = (currentLang === 'ar' ? 'Ø¬Ø§Ø±Ù ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø³Ø­Ø¨ ÙˆØ¥ØµØ¯Ø§Ø± Ø§Ù„ØªÙØ¹ÙŠÙ„...' : 'Issuing license...');
        const confRes = await fetch('/api/v1/checkout/sha7nawy/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reference: data.reference, order_id: data.order_id })
        });
        const confData = await confRes.json();
        if (confData.success && confData.license_key) {
          window.location.href = '/?success=true&gateway=sha7nawy&order_id=' + data.order_id;
          return;
        } else {
          alert(confData.message || (currentLang === 'ar' ? 'Ø³ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø© ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹ Ø®Ù„Ø§Ù„ Ø¯Ù‚Ø§Ø¦Ù‚ Ø¨Ù…Ø¬Ø±Ø¯ Ø®ØµÙ… Ø§Ù„Ù…Ø¨Ù„Øº.' : 'Payment will be confirmed automatically once approved.'));
        }
      }
      submitBtn.disabled = false;
      submitBtn.textContent = (currentLang === 'ar' ? 'Ù…ØªØ§Ø¨Ø¹Ø© Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ø¢Ù…Ù†' : 'Proceed to Secure Payment');
      return;
    } else if (data.url) {
      window.location.href = data.url;
    } else if (data.error) {
      alert((currentLang === 'ar' ? 'Ø®Ø·Ø£ ÙÙŠ Ø¹Ù…Ù„ÙŠØ© Ø§Ù„Ø¯ÙØ¹: ' : 'Checkout error: ') + data.error);
      submitBtn.disabled = false;
      submitBtn.textContent = (currentLang === 'ar' ? 'Ù…ØªØ§Ø¨Ø¹Ø© Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ø¢Ù…Ù†' : 'Proceed to Secure Payment');
    }
  } catch (err) {
    alert((currentLang === 'ar' ? 'ÙØ´Ù„ Ø§Ù„Ø§ØªØµØ§Ù„ Ø¨Ø¨ÙˆØ§Ø¨Ø© Ø§Ù„Ø¯ÙØ¹: ' : 'Payment gateway request failed: ') + err.message);
    submitBtn.disabled = false;
    submitBtn.textContent = (currentLang === 'ar' ? 'Ù…ØªØ§Ø¨Ø¹Ø© Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ø¢Ù…Ù†' : 'Proceed to Secure Payment');
  }
}

// License Key Verification
async function verifyLicenseKey() {
  const input = document.getElementById('license-input');
  const key = input.value.trim().toUpperCase();
  const resultDiv = document.getElementById('license-result');

  if (!key) {
    alert(getI18nMsg('msg_enter_license', 'Please enter a license key.'));
    return;
  }

  resultDiv.style.display = 'block';
  resultDiv.innerHTML = '<span style="color: var(--text-muted);">Checking license validity in edge database...</span>';

  try {
    const res = await fetch('/api/v1/license/check?key=' + encodeURIComponent(key));
    const data = await res.json();
    if (data.valid) {
      resultDiv.style.background = 'rgba(46, 213, 115, 0.1)';
      resultDiv.style.border = '1px solid var(--success)';
      resultDiv.innerHTML = '<div style="color: var(--success); font-weight: 700; font-size: 1.1rem; margin-bottom: 6px;">âœ“ ' + (currentLang === 'ar' ? 'Ø§Ù„ØªØ±Ø®ÙŠØµ ØµØ§Ù„Ø­ ÙˆÙ†Ø´Ø·' : 'License Key Active & Valid') + '</div>' +
        '<div style="font-size: 0.95rem; color: #fff;">' +
        '<b>Tier:</b> ' + (data.tier || 'PREMIUM_PLUS').toUpperCase() + ' | ' +
        '<b>Points Balance:</b> ' + (data.points || 0) + ' PTS | ' +
        '<b>Expires:</b> ' + (data.valid_until ? new Date(data.valid_until).toLocaleDateString() : 'Lifetime') +
        '</div>';
    } else {
      resultDiv.style.background = 'rgba(255, 71, 87, 0.1)';
      resultDiv.style.border = '1px solid var(--danger)';
      resultDiv.innerHTML = '<span style="color: var(--danger); font-weight: 700;">âœ— ' + (data.error || 'Invalid or expired license key.') + '</span>';
    }
  } catch (e) {
    resultDiv.innerHTML = '<span style="color: var(--danger);">Network error: ' + e.message + '</span>';
  }
}

function copyLicenseKey() {
  const key = document.getElementById('issued-key').textContent;
  navigator.clipboard.writeText(key).then(() => {
    alert(getI18nMsg('msg_key_copied', 'License key copied to clipboard!'));
  });
}

// Check if user just returned from successful checkout
(async function checkPaymentReturn() {
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get('session_id');
  const orderId = urlParams.get('order_id');
  const paypalOrderId = urlParams.get('paypal_order_id') || urlParams.get('token');
  const isSuccess = urlParams.get('success') === 'true';

  if (sessionId || orderId || paypalOrderId || isSuccess) {
    const successContainer = document.getElementById('payment-success-container');
    const issuedKeyEl = document.getElementById('issued-key');
    successContainer.style.display = 'block';
    issuedKeyEl.textContent = 'Verifying and issuing license...';

    try {
      let query = '';
      if (sessionId) query = 'session_id=' + sessionId;
      else if (paypalOrderId) query = 'paypal_order_id=' + paypalOrderId;
      else if (orderId) query = 'order_id=' + orderId;

      const verifyUrl = '/api/v1/checkout/verify-session?' + query;
      const res = await fetch(verifyUrl);
      const data = await res.json();
      if (data.paid && data.license_key) {
        issuedKeyEl.textContent = data.license_key;
        if (currentUser) {
          refreshAccountData(false);
        }
      } else {
        issuedKeyEl.textContent = data.error || 'Awaiting gateway confirmation... Please refresh in a moment.';
      }
    } catch (e) {
      issuedKeyEl.textContent = 'Verification error: ' + e.message;
    }
  }
})();

// Check if user returned from exe.io Sponsor Shortlink redirect
(async function checkExeIoReturn() {
  const urlParams = new URLSearchParams(window.location.search);
  const rewardParam = urlParams.get('reward');
  const rewardClaimed = urlParams.get('reward_claimed');

  if (rewardParam === 'points' || rewardClaimed === '1' || urlParams.has('exeio_done')) {
    try {
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    } catch (_) {}

    setTimeout(async () => {
      try {
        const nonce = 'exeio_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        const res = await fetch('/api/v1/user/ad-reward', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            reward_points: 15,
            nonce: nonce,
            timestamp: Date.now()
          })
        });
        const data = await res.json();
        if (data && data.success) {
          if (typeof refreshAccountData === 'function') refreshAccountData(false);
          const toast = document.createElement('div');
          toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#050608;border:1px solid #C6FF00;border-radius:12px;padding:16px 24px;color:#fff;z-index:999999;box-shadow:0 0 30px rgba(198,255,0,0.3);display:flex;align-items:center;gap:12px;font-weight:700;';
          toast.innerHTML = '<span style="font-size:1.5rem;">ðŸŽ‰</span> <div><div style="color:#C6FF00;font-size:0.95rem;">' + (currentLang === 'ar' ? 'ØªÙ… ØªØ£ÙƒÙŠØ¯ Ø±Ø§Ø¨Ø· Ø§Ù„Ø±Ø§Ø¹ÙŠ Ø¨Ù†Ø¬Ø§Ø­!' : 'Sponsor Link Verified!') + '</div><div style="color:#aaa;font-size:0.8rem;">' + (currentLang === 'ar' ? 'ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© +15 Ù†Ù‚Ø·Ø© Ù…Ø¬Ø§Ù†ÙŠØ© Ø¥Ù„Ù‰ Ø±ØµÙŠØ¯Ùƒ.' : '+15 Free Points added to your balance.') + '</div></div>';
          document.body.appendChild(toast);
          setTimeout(() => { toast.remove(); }, 6000);
        }
      } catch (_) {}
    }, 1000);
  }
})();

// Check if user clicked a plan link from Desktop or Mobile app (Desktop Checkout Bridge)
(function checkPlanUrlParam() {
  const urlParams = new URLSearchParams(window.location.search);
  const targetPlan = (urlParams.get('plan') || '').toLowerCase();
  const emailParam = urlParams.get('email');
  const accountParam = urlParams.get('account_id') || urlParams.get('device_id');

  if (emailParam) {
    const el = document.getElementById('checkout-email');
    if (el) el.value = emailParam;
  }
  if (accountParam) {
    const el = document.getElementById('checkout-account');
    if (el) el.value = accountParam;
  }

  if (!targetPlan) return;

  const planMap = {
    'weekly': { title: 'Weekly Pro', price: 2.99 },
    'monthly': { title: 'Monthly VIP', price: 7.99 },
    'yearly': { title: 'Yearly Ultimate', price: 39.99 },
    'yearly_plus': { title: 'Yearly Plus (Family)', price: 59.99 },
    'pts_500': { title: '500 Points Pack', price: 1.99 },
    'pts_1200': { title: '1,200 Points Pack', price: 3.99 },
    'pts_3000': { title: '3,000 Points Pack', price: 7.99 },
  };

  const p = planMap[targetPlan];
  if (p) {
    const pricingEl = document.getElementById('pricing');
    if (pricingEl) pricingEl.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      openCheckout(targetPlan, p.title, p.price);
      if (emailParam) {
        const el = document.getElementById('checkout-email');
        if (el) el.value = emailParam;
      }
      if (accountParam) {
        const el = document.getElementById('checkout-account');
        if (el) el.value = accountParam;
      }
    }, 400);
  }
})();

// Dynamic live server counter sync directly from backend edge API
async function syncLiveServerStats() {
  try {
    const res = await fetch('/health');
    const data = await res.json();
    if (data.total_servers) {
      animateServerCount(data.total_servers, data.total_countries || 82);
    }
  } catch (_) {}
}

function animateServerCount(targetServers, targetCountries) {
  const serverEl = document.getElementById('stat-servers');
  const countryEl = document.getElementById('stat-countries');
  const badgeEl = document.getElementById('hero-badge-text');

  if (countryEl) countryEl.textContent = targetCountries + '+';

  const start = Math.max(0, targetServers - 200);
  const duration = 1200;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (targetServers - start) * ease);
    const formatted = current.toLocaleString() + '+';

    if (serverEl) serverEl.textContent = formatted;
    if (badgeEl) {
      badgeEl.textContent = currentLang === 'ar' ?
        'Ø£ÙƒØ«Ø± Ù…Ù† ' + current.toLocaleString() + ' Ø®Ø§Ø¯Ù… Ù†Ø´Ø·' :
        current.toLocaleString() + '+ Edge Nodes Active';
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      if (serverEl) serverEl.textContent = targetServers.toLocaleString() + '+';
    }
  }
  requestAnimationFrame(tick);
}

// Crypto Donations & QR Modal Handlers
let currentQrAddress = '';
function showQrModal(addr, label) {
  currentQrAddress = addr;
  const modal = document.getElementById('qr-modal');
  const title = document.getElementById('qr-coin-title');
  const badge = document.getElementById('qr-coin-badge');
  const img = document.getElementById('qr-img');
  const display = document.getElementById('qr-addr-display');

  if (title) title.textContent = label;
  if (badge) badge.textContent = label;
  if (display) display.textContent = addr;

  // Clear previous QR and generate locally
  if (img) {
    img.innerHTML = '';
    try {
      new QRCode(img, {
        text: addr,
        width: 200,
        height: 200,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
    } catch(e) {
      // Fallback to external API if library not loaded
      var qrImg = document.createElement('img');
      qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(addr);
      qrImg.style.cssText = 'width:200px;height:200px;display:block;';
      img.appendChild(qrImg);
    }
  }
  if (modal) modal.classList.add('open');
}

function closeQrModal() {
  const modal = document.getElementById('qr-modal');
  if (modal) modal.classList.remove('open');
}

function copyQrAddr() {
  if (!currentQrAddress) return;
  navigator.clipboard.writeText(currentQrAddress).then(() => {
    alert(getI18nMsg('msg_addr_copied', 'Wallet address copied to clipboard!'));
  });
}

function copyCryptoAddr(addr, label) {
  navigator.clipboard.writeText(addr).then(() => {
    alert((currentLang === 'ar' ? 'ØªÙ… Ù†Ø³Ø® Ø¹Ù†ÙˆØ§Ù† ' : 'Copied address for ') + label + '!');
  });
}

// Terminal CLI Tab Switcher & Clipboard
const CLI_COMMANDS = {
  ps:    'irm https://z-vpn.site/install.ps1 | iex',
  cmd:   'powershell -NoP -c "irm https://z-vpn.site/install.ps1 | iex"',
  linux: 'curl -fsSL https://z-vpn.site/install.sh | bash',
  mac:   'curl -fsSL https://z-vpn.site/install.sh | bash'
};

function selectCliTab(tab) {
  const tabs = ['ps', 'cmd', 'linux', 'mac'];
  tabs.forEach(t => {
    const btn = document.getElementById('tab-btn-' + t);
    if (!btn) return;
    if (t === tab) {
      btn.style.background = 'rgba(198, 255, 0, 0.15)';
      btn.style.color = '#C6FF00';
      btn.style.border = '1px solid rgba(198, 255, 0, 0.3)';
    } else {
      btn.style.background = 'transparent';
      btn.style.color = 'var(--text-muted)';
      btn.style.border = '1px solid transparent';
    }
  });
  const display = document.getElementById('cli-cmd-display');
  if (display) display.textContent = CLI_COMMANDS[tab] || CLI_COMMANDS.ps;
}

function copyCliCommand() {
  const display = document.getElementById('cli-cmd-display');
  const text = display ? display.textContent.trim() : CLI_COMMANDS.ps;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('btn-copy-cli');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = 'Copied!';
      btn.style.borderColor = '#C6FF00';
      btn.style.color = '#C6FF00';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.borderColor = 'rgba(255,255,255,0.2)';
        btn.style.color = '#fff';
      }, 2000);
    }
  });
}

window.selectCliTab = selectCliTab;
window.copyCliCommand = copyCliCommand;

// â”€â”€ Server Configs Hub & Monetized Downloads (Top 6 Showcase) â”€â”€
let allFeaturedConfigs = [
  { id: 'vpngate_164.70.136.183_1671_1823', name: 'Japan Ultra #1823', country: 'Japan', country_code: 'JP', flag: 'ðŸ‡¯ðŸ‡µ', protocol: 'openvpn', speed_mbps: 928, latency_ms: 2, cost_points: 5 },
  { id: 'vpngate_70.184.69.178_1505_536', name: 'United States High-Speed #536', country: 'United States', country_code: 'US', flag: 'ðŸ‡ºðŸ‡¸', protocol: 'openvpn', speed_mbps: 324, latency_ms: 7, cost_points: 5 },
  { id: 'omgvpn_omgvip_DE01.GIAMPING.COM_185.220.101.5_10', name: 'Germany Frankfurt #10', country: 'Germany', country_code: 'DE', flag: 'ðŸ‡©ðŸ‡ª', protocol: 'openvpn', speed_mbps: 450, latency_ms: 28, cost_points: 5 },
  { id: 'omgvpn_omgvip_GB01.GIAMPING.COM_185.220.102.5_15', name: 'United Kingdom London #15', country: 'United Kingdom', country_code: 'GB', flag: 'ðŸ‡¬ðŸ‡§', protocol: 'openvpn', speed_mbps: 380, latency_ms: 32, cost_points: 5 },
  { id: 'omgvpn_omgvip_SG01.GIAMPING.COM_185.220.103.5_20', name: 'Singapore SuperNode #20', country: 'Singapore', country_code: 'SG', flag: 'ðŸ‡¸ðŸ‡¬', protocol: 'openvpn', speed_mbps: 520, latency_ms: 18, cost_points: 5 },
  { id: 'publicvpnlist_pvl_45aac3cd402fac6a15dab04d_7', name: 'France Paris #7', country: 'France', country_code: 'FR', flag: 'ðŸ‡«ðŸ‡·', protocol: 'openvpn', speed_mbps: 280, latency_ms: 35, cost_points: 5 }
];
let currentSelectedConfig = null;
let adCountdownInterval = null;

async function loadFeaturedConfigs() {
  const container = document.getElementById('configs-grid-container');
  if (!container) return;
  // Render initial top 6 servers instantly
  if (allFeaturedConfigs && allFeaturedConfigs.length > 0) {
    renderConfigCards(allFeaturedConfigs);
  }
  try {
    const res = await fetch('/api/v1/servers/featured-configs?limit=6');
    const data = await res.json();
    if (data.success && Array.isArray(data.servers) && data.servers.length > 0) {
      allFeaturedConfigs = data.servers.slice(0, 6);
      renderConfigCards(allFeaturedConfigs);
    }
  } catch (err) {
    console.warn('Featured configs dynamic refresh:', err);
  }
}

function renderConfigCards(servers) {
  const container = document.getElementById('configs-grid-container');
  if (!container) return;
  const displayServers = (servers || []).slice(0, 6);
  if (!displayServers || displayServers.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">' +
      (currentLang === 'ar' ? 'Ù„Ø§ ØªÙˆØ¬Ø¯ Ø³ÙŠØ±ÙØ±Ø§Øª Ù…Ø·Ø§Ø¨Ù‚Ø© Ù„Ù‡Ø°Ø§ Ø§Ù„ÙÙ„ØªØ± Ø­Ø§Ù„ÙŠØ§Ù‹.' : 'No matching server configs found for this filter.') +
      '</p>';
    return;
  }

  container.innerHTML = displayServers.map(function(s) {
    const pingClass = s.latency_ms < 50 ? 'ping-good' : '';
    const protoLabel = (s.protocol || 'OPENVPN').toUpperCase();
    const btnText = currentLang === 'ar' ? 'ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø³ÙŠØ±ÙØ±' : 'Download Config';
    return '<div class="config-card">' +
      '<div>' +
        '<div class="config-card-header">' +
          '<div class="config-country-box">' +
            '<span class="config-flag">' + renderCyberFlag(s.country_code) + '</span>' +
            '<div>' +
              '<div class="config-country-title">' + s.country + '</div>' +
              '<div class="config-country-sub">' + s.name + '</div>' +
            '</div>' +
          '</div>' +
          '<span class="config-proto-badge">' + protoLabel + '</span>' +
        '</div>' +
        '<div class="config-stats-row">' +
          '<div class="config-stat-item">' +
            '<span class="config-stat-label">' + (currentLang === 'ar' ? 'Ø§Ù„Ø§Ø³ØªØ¬Ø§Ø¨Ø©' : 'Latency') + '</span>' +
            '<span class="config-stat-value ' + pingClass + '">âš¡ ' + s.latency_ms + ' ms</span>' +
          '</div>' +
          '<div class="config-stat-item" style="margin-left: auto;">' +
            '<span class="config-stat-label">' + (currentLang === 'ar' ? 'Ø§Ù„Ø³Ø±Ø¹Ø©' : 'Uplink') + '</span>' +
            '<span class="config-stat-value">' + s.speed_mbps + ' Mbps</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="config-actions">' +
        '<button class="config-dl-btn" data-id="' + s.id + '" onclick="openConfigUnlockModal(this.dataset.id)">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> ' + btnText +
        '</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

function openConfigUnlockModal(serverId) {
  const s = allFeaturedConfigs.find(function(item) { return item.id === serverId; });
  if (!s) return;
  currentSelectedConfig = s;
  if (adCountdownInterval) { clearInterval(adCountdownInterval); adCountdownInterval = null; }

  const btnAd = document.getElementById('btn-unlock-ad');
  const btnPts = document.getElementById('btn-unlock-pts');
  if (btnAd) {
    btnAd.disabled = false;
    btnAd.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg> ' +
      (currentLang === 'ar' ? 'Ù…Ø´Ø§Ù‡Ø¯Ø© Ø¥Ø¹Ù„Ø§Ù† Ø§Ù„Ø±Ø§Ø¹ÙŠ ÙˆØ§Ù„ØªØ­Ù…ÙŠÙ„ Ù…Ø¬Ø§Ù†Ø§Ù‹ (+10 Ù†Ù‚Ø§Ø·)' : 'Watch Sponsor Ad & Download Free (+10 Pts)');
  }
  if (btnPts) {
    btnPts.disabled = false;
    btnPts.innerHTML = currentLang === 'ar' ? 'Ø®ØµÙ… 5 Ù†Ù‚Ø§Ø· ÙˆØ§Ù„ØªØ­Ù…ÙŠÙ„ Ø§Ù„ÙÙˆØ±ÙŠ' : 'Deduct 5 Points & Download Now';
  }

  document.getElementById('modal-cfg-flag').innerHTML = renderCyberFlag(s.country_code, 'lg');
  document.getElementById('modal-cfg-name').textContent = s.country + ' â€“ ' + s.name;
  document.getElementById('modal-cfg-proto').textContent = (s.protocol || 'OPENVPN').toUpperCase();
  document.getElementById('modal-cfg-ping').innerHTML = '<svg class="cyber-svg-icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> ' + s.latency_ms + ' ms';
  document.getElementById('modal-cfg-speed').textContent = s.speed_mbps + ' Mbps';

  const userPts = currentUser ? (currentUser.total_points || 0) : 0;
  const ptsEl = document.getElementById('modal-cfg-user-pts');
  if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'Ø±ØµÙŠØ¯Ùƒ: ' : 'Your Balance: ') + userPts + ' pts';

  const statusEl = document.getElementById('modal-cfg-status');
  if (statusEl) {
    statusEl.style.display = 'none';
    statusEl.textContent = '';
  }

  const modal = document.getElementById('unlock-config-modal');
  if (modal) modal.classList.add('open');
}

function closeConfigUnlockModal() {
  if (adCountdownInterval) { clearInterval(adCountdownInterval); adCountdownInterval = null; }
  const modal = document.getElementById('unlock-config-modal');
  if (modal) modal.classList.remove('open');
  currentSelectedConfig = null;
}

async function confirmConfigUnlock(method) {
  if (!currentSelectedConfig) return;
  const statusEl = document.getElementById('modal-cfg-status');
  const btnAd = document.getElementById('btn-unlock-ad');
  const btnPts = document.getElementById('btn-unlock-pts');

  if (method === 'points') {
    const curPts = currentUser ? (currentUser.total_points || 0) : 0;
    if (curPts < 5) {
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.background = 'rgba(255, 71, 87, 0.15)';
        statusEl.style.color = '#ff4757';
        statusEl.innerHTML = currentLang === 'ar'
          ? 'âš ï¸ Ø±ØµÙŠØ¯ Ù†Ù‚Ø§Ø·Ùƒ ØºÙŠØ± ÙƒØ§ÙÙ (ØªØ­ØªØ§Ø¬ 5 Ù†Ù‚Ø§Ø·). Ø§Ø¶ØºØ· Ø¹Ù„Ù‰ <b>Ù…Ø´Ø§Ù‡Ø¯Ø© Ø¥Ø¹Ù„Ø§Ù† Ø§Ù„Ø±Ø§Ø¹ÙŠ</b> Ù„Ù„ØªØ­Ù…ÙŠÙ„ Ù…Ø¬Ø§Ù†Ø§Ù‹ ÙˆØ±Ø¨Ø­ +10 Ù†Ù‚Ø§Ø· ÙÙˆØ±Ø§Ù‹!'
          : 'âš ï¸ Insufficient points (requires 5 pts). Click <b>Watch Sponsor Ad</b> to download free & earn +10 bonus points!';
      }
      return;
    }
    await executeDownloadProcess('points');
    return;
  }

  if (method === 'ad') {
    if (btnAd) btnAd.disabled = true;
    if (btnPts) btnPts.disabled = true;
    try { window.open('https://exe.io/Ft7gILD', '_blank', 'noopener'); } catch (_) {}

    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.style.background = 'rgba(198, 255, 0, 0.1)';
      statusEl.style.color = '#C6FF00';
      statusEl.style.border = '1px solid rgba(198, 255, 0, 0.3)';
    }

    let seconds = 5;
    const renderTimer = function() {
      if (statusEl) {
        statusEl.innerHTML = currentLang === 'ar'
          ? 'ðŸŽ¬ <b>Ø¬Ø§Ø±ÙŠ Ø¹Ø±Ø¶ Ø±Ø§Ø¨Ø· Ø§Ù„Ø±Ø§Ø¹ÙŠ (exe.io)...</b> ÙŠØ±Ø¬Ù‰ Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø± <span style="font-size:1.1rem; font-weight:800; color:#fff;">(' + seconds + ' Ø«ÙˆØ§Ù†Ù)</span> Ù„ÙÙƒ Ø§Ù„Ù‚ÙÙ„ Ù…Ø¬Ø§Ù†Ø§Ù‹ ÙˆØ±Ø¨Ø­ +10 Ù†Ù‚Ø§Ø·.'
          : 'ðŸŽ¬ <b>Viewing Sponsor Link (exe.io)...</b> Please wait <span style="font-size:1.1rem; font-weight:800; color:#fff;">(' + seconds + 's)</span> to unlock free & claim +10 bonus pts.';
      }
      if (btnAd) {
        btnAd.textContent = currentLang === 'ar' ? 'Ø¬Ø§Ø±ÙŠ Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ø±Ø§Ø¨Ø· (' + seconds + 's)...' : 'Verifying Link (' + seconds + 's)...';
      }
    };
    renderTimer();

    adCountdownInterval = setInterval(async function() {
      seconds--;
      if (seconds > 0) {
        renderTimer();
      } else {
        clearInterval(adCountdownInterval);
        adCountdownInterval = null;
        if (statusEl) {
          statusEl.style.background = 'rgba(0, 229, 255, 0.15)';
          statusEl.style.color = '#00e5ff';
          statusEl.innerHTML = currentLang === 'ar'
            ? 'âœ“ <b>ØªÙ…Øª Ù…Ø´Ø§Ù‡Ø¯Ø© Ø§Ù„Ø¥Ø¹Ù„Ø§Ù† Ø¨Ù†Ø¬Ø§Ø­!</b> Ø¬Ø§Ø±ÙŠ ÙÙƒ Ø§Ù„ØªØ´ÙÙŠØ± ÙˆØªÙ†Ø²ÙŠÙ„ Ù…Ù„Ù Ø§Ù„Ø³ÙŠØ±ÙØ±...'
            : 'âœ“ <b>Ad verified successfully!</b> Decrypting config & downloading...';
        }
        await executeDownloadProcess('ad');
      }
    }, 1000);
  }
}

async function executeDownloadProcess(method) {
  const statusEl = document.getElementById('modal-cfg-status');
  const btnAd = document.getElementById('btn-unlock-ad');
  const btnPts = document.getElementById('btn-unlock-pts');
  const accId = currentUser ? (currentUser.account_key || ('user_' + currentUser.uid)) : 'dev_guest';

  try {
    const res = await fetch('/api/v1/servers/download-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        server_id: currentSelectedConfig.id,
        unlock_method: method,
        account_id: accId
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      if (statusEl) {
        statusEl.style.background = 'rgba(255, 71, 87, 0.15)';
        statusEl.style.color = '#ff4757';
        statusEl.textContent = data.error || (currentLang === 'ar' ? 'ÙØ´Ù„ ÙÙƒ Ù‚ÙÙ„ Ø§Ù„Ø³ÙŠØ±ÙØ±.' : 'Failed to unlock config.');
      }
      if (btnAd) btnAd.disabled = false;
      if (btnPts) btnPts.disabled = false;
      return;
    }

    // Trigger Instant File Download in Browser
    const blob = new Blob([data.config_data], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = data.filename || 'zvpn-profile.ovpn';
    document.body.appendChild(a);
    a.click();
    setTimeout(function() {
      try { document.body.removeChild(a); } catch (_) {}
      URL.revokeObjectURL(url);
    }, 200);

    // Update local user points
    if (currentUser) {
      currentUser.total_points = data.remaining_points;
      localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser));
      updateUserNavUI(currentUser);
    }
    const ptsEl = document.getElementById('modal-cfg-user-pts');
    if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'Ø±ØµÙŠØ¯Ùƒ: ' : 'Your Balance: ') + (data.remaining_points || 0) + ' pts';

    if (statusEl) {
      statusEl.style.background = 'rgba(46, 213, 115, 0.15)';
      statusEl.style.color = '#2ed573';
      statusEl.innerHTML = currentLang === 'ar'
        ? 'âœ“ <b>ØªÙ… ÙÙƒ Ø§Ù„Ù‚ÙÙ„ ÙˆØ¨Ø¯Ø¡ Ø§Ù„ØªØ­Ù…ÙŠÙ„ ÙÙˆØ±Ø§Ù‹!</b> ØªÙ… ØªØ­Ø¯ÙŠØ« Ù†Ù‚Ø§Ø·Ùƒ: ' + (data.remaining_points || 0) + ' Ù†Ù‚Ø·Ø©.'
        : 'âœ“ <b>Config unlocked & downloaded successfully!</b> Points balance: ' + (data.remaining_points || 0) + ' pts.';
    }

    setTimeout(function() {
      closeConfigUnlockModal();
      if (btnAd) btnAd.disabled = false;
      if (btnPts) btnPts.disabled = false;
    }, 2200);
  } catch (err) {
    if (statusEl) {
      statusEl.style.background = 'rgba(255, 71, 87, 0.15)';
      statusEl.style.color = '#ff4757';
      statusEl.textContent = (currentLang === 'ar' ? 'Ø­Ø¯Ø« Ø®Ø·Ø£ Ø£Ø«Ù†Ø§Ø¡ Ø§Ù„ØªØ­Ù…ÙŠÙ„: ' : 'Error: ') + err.message;
    }
    if (btnAd) btnAd.disabled = false;
    if (btnPts) btnPts.disabled = false;
  }
}

window.loadFeaturedConfigs = loadFeaturedConfigs;
window.openConfigUnlockModal = openConfigUnlockModal;
window.closeConfigUnlockModal = closeConfigUnlockModal;
window.confirmConfigUnlock = confirmConfigUnlock;
window.openCheckout = openCheckout;
window.closeCheckout = closeCheckout;
window.selectPaymentMethod = selectPaymentMethod;
window.processCheckout = processCheckout;
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
window.loginWithAltId = loginWithAltId;
window.openAccountModal = openAccountModal;
window.closeAccountModal = closeAccountModal;
window.copyAccountId = copyAccountId;
window.claimDailyStreakWeb = claimDailyStreakWeb;
window.copyReferralLink = copyReferralLink;
window.refreshAccountData = refreshAccountData;
window.redeemKeyToAccount = redeemKeyToAccount;
window.signOutWeb = signOutWeb;
window.triggerDownload = triggerDownload;
window.selectLanguage = selectLanguage;
window.toggleLangDropdown = toggleLangDropdown;
window.selectCliTab = selectCliTab;
window.copyCliCommand = copyCliCommand;
window.copyCryptoAddr = copyCryptoAddr;
window.showQrModal = showQrModal;
window.openExternalLink = openExternalLink;
window.closeQrModal = closeQrModal;
window.copyQrAddr = copyQrAddr;
window.verifyLicenseKey = verifyLicenseKey;
window.copyLicenseKey = copyLicenseKey;
window.copyLicenseFromAccount = copyLicenseFromAccount;
window.updateCheckoutSummaryPrice = updateCheckoutSummaryPrice;
window.updateAllPricesWithLiveRate = updateAllPricesWithLiveRate;
window.fetchLiveEgpRate = fetchLiveEgpRate;

syncLiveServerStats();
loadFeaturedConfigs();

// â”€â”€ ZVPN Custom Cursor Trail â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initCursorTrail() {
  var trail = document.getElementById('zvpn-cursor-trail');
  if (!trail || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) return;
  var tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('pointermove', function(e) { tx = e.clientX; ty = e.clientY; trail.style.opacity = '1'; });
  document.addEventListener('pointerdown', function() {
    trail.style.width = '20px'; trail.style.height = '20px';
    trail.style.borderColor = 'rgba(0,229,255,0.9)';
  });
  document.addEventListener('pointerup', function() {
    trail.style.width = '34px'; trail.style.height = '34px';
    trail.style.borderColor = 'rgba(198,255,0,0.5)';
  });
  (function animate() {
    cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
    trail.style.transform = 'translate(' + (cx - 17) + 'px,' + (cy - 17) + 'px)';
    requestAnimationFrame(animate);
  })();
})();
</script>
</body>
</html>`;
}

