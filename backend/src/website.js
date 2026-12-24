import { THEME, THEME_SCRIPT } from './theme.js';
/**
 * ZVPN World-Class Web Landing Page & Payment Portal
 * Ultra High-End Dark UI, 3D Canvas Globe, Live AES-256 WebCrypto Demo,
 * Integrated Stripe, PayPal & NOWPayments Crypto Checkout Modal,
 * Instant License Key Generation & Verification, Full Arabic / English Bilingual Support.
 */

import { ZVPN_LOGO_PATH, ZVPN_FAVICON_DATA_URI } from './logo.js';
import { getSeoHeadTags, getSeoDirectoryStripHtml, resolveProgrammaticSeo, getSeoSpotlightBannerHtml } from './seo.js';

export function getWebsiteHtml(config = {}) {
  const stripePublishableKey = config.stripePublishableKey || '';
  const totalServers = config.totalServers || 16141;
  const totalCountries = config.totalCountries || 140;
  const serversFormatted = Number(totalServers).toLocaleString();
  const seoSlug = config.seoSlug || '';
  const allowedLangs = new Set(['en', 'ar', 'fa', 'ru', 'zh', 'es', 'fr', 'de', 'tr', 'pt', 'ja', 'ko']);
  const ssrLang = allowedLangs.has((config.lang || '').toLowerCase()) ? config.lang.toLowerCase() : 'en';
  const ssrDir = (ssrLang === 'ar' || ssrLang === 'fa') ? 'rtl' : 'ltr';
  const progSeo = seoSlug ? resolveProgrammaticSeo(seoSlug, { totalServers, totalCountries }) : null;
  const pageTitle = progSeo
    ? progSeo.title
    : `ZVPN – #1 Free Fast VPN (${serversFormatted}+ Servers, ${totalCountries} Countries) | VLESS Reality, OpenVPN, WireGuard, Gaming & Privacy`;
  
  return `<!doctype html>
<html lang="${ssrLang}" dir="${ssrDir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pageTitle}</title>
${getSeoHeadTags({ page: 'home', slug: seoSlug, totalServers, totalCountries })}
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
  --accent-cyan: #94a3b8;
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
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cpath d='M3 3 L3 22 L8 17 L12 24 L15 22 L11 15 L18 15 Z' fill='%23C6FF00' stroke='%23050508' stroke-width='2' stroke-linejoin='round'/%3E%3Ccircle cx='6.5' cy='7.5' r='1.5' fill='%23C6FF00'/%3E%3C/svg%3E") 3 3, pointer !important;
}

#zvpn-cursor-trail {
  position: fixed; top: 0; left: 0; width: 34px; height: 34px; border-radius: 50%;
  border: 1.5px solid rgba(198, 255, 0, 0.5); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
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
.badge.cyan { background: rgba(198, 255, 0, 0.08); border-color: rgba(198, 255, 0, 0.28); color: var(--accent); }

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
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
}
.btn.cyan:hover { background: #33ecff; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45); }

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
  background: #07070b;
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
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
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

/* ── Server Configs Hub & Monetized Downloads ── */
.server-hub-section {
  padding: 6rem 0;
  border-top: 1px solid var(--border);
  background: #060609;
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
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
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
  border-color: rgba(198, 255, 0, 0.35);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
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
  background: rgba(148, 163, 184, 0.1);
  color: #cbd5e1;
  border: 1px solid rgba(148, 163, 184, 0.22);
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
  box-shadow: 0 20px 60px rgba(0,0,0,0.8), 0 4px 16px rgba(0, 0, 0, 0.45);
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
    color: var(--accent); background: rgba(198, 255, 0, 0.1);
    border: 1px solid rgba(198, 255, 0, 0.25); border-radius: 3px;
    padding: 1px 4px; line-height: 1; vertical-align: middle;
  }
  .cyber-svg-icon {
    display: inline-block; vertical-align: middle; line-height: 1; flex-shrink: 0;
  }
.btn-hub-clean:hover { background: rgba(198, 255, 0, 0.1) !important; border-color: #c6ff00 !important; transform: translateY(-1px); }
</style>
${THEME}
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
        <li><a href="#partner-api" data-t="nav_api">Partner API</a></li>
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
            <span class="lang-arrow">▾</span>
          </button>
          <div class="lang-dropdown-menu" id="lang-menu">
            <div class="lang-opt" onclick="selectLanguage('en')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-gb"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-gb)"><rect width="32" height="32" fill="#012169"/><path d="M0 0l32 32M32 0L0 32" stroke="#fff" stroke-width="5.5"/><path d="M0 0l32 32M32 0L0 32" stroke="#C8102E" stroke-width="3.5"/><path d="M16 0v32M0 16h32" stroke="#fff" stroke-width="9"/><path d="M16 0v32M0 16h32" stroke="#C8102E" stroke-width="5.5"/></g></svg></span> English</div>
            <div class="lang-opt" onclick="selectLanguage('ar')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-sa"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-sa)"><rect width="32" height="32" fill="#006C35"/><path d="M7 16h18M11 13h10M14 19h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#fff"/></g></svg></span> العربية</div>
            <div class="lang-opt" onclick="selectLanguage('es')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-es"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-es)"><rect width="32" height="8" fill="#AA151B"/><rect y="8" width="32" height="16" fill="#F1BF00"/><rect y="24" width="32" height="8" fill="#AA151B"/><circle cx="10" cy="16" r="3" fill="#AA151B"/></g></svg></span> Español</div>
            <div class="lang-opt" onclick="selectLanguage('fr')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-fr"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-fr)"><rect width="11" height="32" fill="#002395"/><rect x="11" width="10" height="32" fill="#fff"/><rect x="21" width="11" height="32" fill="#ED2939"/></g></svg></span> Français</div>
            <div class="lang-opt" onclick="selectLanguage('de')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-de"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-de)"><rect width="32" height="11" fill="#000"/><rect y="11" width="32" height="10" fill="#DD0000"/><rect y="21" width="32" height="11" fill="#FFCE00"/></g></svg></span> Deutsch</div>
            <div class="lang-opt" onclick="selectLanguage('ru')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-ru"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-ru)"><rect width="32" height="11" fill="#fff"/><rect y="11" width="32" height="10" fill="#0039A6"/><rect y="21" width="32" height="11" fill="#D52B1E"/></g></svg></span> Русский</div>
            <div class="lang-opt" onclick="selectLanguage('zh')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-cn"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-cn)"><rect width="32" height="32" fill="#DE2910"/><polygon points="9,6 10,9 13,9 10.5,11 11.5,14 9,12 6.5,14 7.5,11 5,9 8,9" fill="#FFDE00"/></g></svg></span> 简体中文</div>
            <div class="lang-opt" onclick="selectLanguage('fa')"><span class="lang-flag"><svg width="18" height="18" viewBox="0 0 32 32" style="border-radius:50%; vertical-align:-3px; flex-shrink:0;"><clipPath id="f-ir"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#f-ir)"><rect width="32" height="11" fill="#239F40"/><rect y="11" width="32" height="10" fill="#fff"/><rect y="21" width="32" height="11" fill="#DA0000"/><circle cx="16" cy="16" r="2.5" fill="#DA0000"/></g></svg></span> فارسی</div>
          </div>
        </div>
        <a href="#pricing" class="btn" data-t="btn_get_zvpn">Get Z VPN</a>
      </div>
    </nav>
  </div>
</header>

<main id="top">
${getSeoSpotlightBannerHtml(progSeo, { totalServers, totalCountries })}
  <!-- Hero -->
  <section class="hero">
    <div class="hero-glow"></div>
    <canvas id="gl-canvas"></canvas>
<script>
(function () {
  var nativeFetch = window.fetch;
  window.fetch = function (input, init) {
    try {
      var token = localStorage.getItem('zvpn_web_token');
      if (token && typeof input === 'string' && input.indexOf('/api/') === 0) {
        var headers = new Headers((init && init.headers) || {});
        var auth = headers.get('Authorization') || '';
        if (!auth || auth.indexOf('Bearer user_') === 0) headers.set('Authorization', 'Bearer ' + token);
        init = Object.assign({}, init, { headers: headers });
      }
    } catch (e) {}
    return nativeFetch.call(window, input, init);
  };
})();
</script>
    <script>
    function renderCyberFlag(code, size) {
      if (!code || code === 'all' || code === 'XX' || code === 'GLOBAL' || code === '🌐') {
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
          col: (k % 3 === 0) ? '#94a3b8' : '#c6ff00',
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
        atmGrad.addColorStop(0.7, 'rgba(148, 163, 184, 0.04)');
        atmGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = atmGrad;
        ctx.fillRect(0, 0, W, H);

        // B. Orbital Satellite Ring
        for (var r = 0; r < ringPts.length; r++) {
          var rp = rot(ringPts[r], ry, rx);
          var isFront = rp[2] > -0.15;
          ctx.globalAlpha = isFront ? 0.45 : 0.12;
          ctx.fillStyle = ringPts[r][3] ? '#94a3b8' : 'rgba(198, 255, 0, 0.6)';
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
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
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
        ✓ Payment Verified Successfully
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
            <div class="price-period" data-t="plan_m_sub">Was <s style="opacity:0.6;">$9.99</s> — Save 20%</div>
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
          <div class="price-tag-badge" data-t="plan_best_tag">Most Popular · Save 58%</div>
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

  <!-- Partner Server API ($50/month) Section -->
  <section class="pricing-section" id="partner-api" style="padding-top: 2rem; padding-bottom: 4rem;">
    <div class="container">
      <div style="background: linear-gradient(155deg, rgba(20, 24, 38, 0.96), rgba(13, 16, 26, 0.98)); border: 1px solid rgba(198, 255, 0, 0.22); border-radius: 22px; padding: 2.5rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; align-items: center;">
        <div>
          <div class="badge" data-t="api_badge">Enterprise Partner API</div>
          <h2 style="font-size: 2rem; font-weight: 800; margin: 0.75rem 0;" data-t="api_title">Direct Server Feed API — $50/mo</h2>
          <p style="color: var(--text-muted); line-height: 1.65; margin-bottom: 1.25rem;" data-t="api_desc">
            Pull all ${serversFormatted}+ verified servers across ${totalCountries} countries directly into your own app, router, or infrastructure. Your private API key is generated automatically only after verified payment.
          </p>
          <ul class="price-features" style="margin-bottom: 1.5rem;">
            <li><span>✓</span> <span data-t="api_feat_1">Full access to ${serversFormatted}+ live servers (Free, Premium &amp; Premium+)</span></li>
            <li><span>✓</span> <span data-t="api_feat_2">Auto-synced every 6 hours directly from upstream sources</span></li>
            <li><span>✓</span> <span data-t="api_feat_3">Filter by country, protocol, and custom limit (up to 30,000 nodes)</span></li>
            <li><span>✓</span> <span data-t="api_feat_4">Instant private API key (zvpn_api_...) issued upon payment</span></li>
          </ul>
          <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
            <button class="btn" onclick="openCheckout('api_50_monthly', 'Partner API Access (Monthly)', 50.00)" data-t="api_cta_btn">Subscribe to Partner API — $50/mo</button>
            <span style="font-size: 0.85rem; color: var(--text-muted);" data-t="api_note">30-day active key • Instant activation</span>
          </div>
        </div>
        <div style="background: #080a12; border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 1.25rem; font-family: var(--font-mono); font-size: 0.82rem; color: #d8e1f0; overflow-x: auto;" dir="ltr">
          <div style="color: var(--accent); font-weight: 700; margin-bottom: 0.6rem;"># Authenticated Partner Endpoint ($50/mo)</div>
          <div style="color: #93c5fd; margin-bottom: 0.75rem; word-break: break-all;">GET https://z-vpn.site/api/v1/partner/servers?country=US&amp;limit=5000</div>
          <div style="color: #9ca3af; margin-bottom: 0.75rem;">Header: <span style="color: #c6ff00;">X-Partner-API-Key: zvpn_api_xxxxxxxx</span></div>
          <pre style="margin: 0; color: #a7f3d0; line-height: 1.5; white-space: pre-wrap;">{
  "success": true,
  "total_returned": 5000,
  "servers": [
    {
      "id": "vless_us_01",
      "country_code": "US",
      "protocol": "vless",
      "tier": "premium_plus",
      "config": "vless://..."
    }
  ]
}</pre>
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

  <!-- ════ Server Configs Hub & Monetized Downloads ════ -->
  <section class="server-hub-section" id="server-configs">
    <div class="container">
      <div class="section-head" style="text-align: center; margin-bottom: 2.5rem;">
        <div class="badge" style="background: rgba(198, 255, 0, 0.08); border-color: rgba(198, 255, 0, 0.28); color: #c6ff00;" data-t="hub_badge">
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
        <a href="/servers" class="btn-hub-clean" title="Explore ${serversFormatted}+ Free VLESS, OpenVPN, Shadowsocks, Trojan & WireGuard VPN Servers across ${totalCountries} Countries" aria-label="Explore All ${serversFormatted} Free VPN Servers" style="padding: 14px 30px; font-size: 1rem; font-weight: 700; display: inline-flex; align-items: center; gap: 10px; background: #141824; border: 1px solid rgba(198, 255, 0, 0.42); color: #f8fafc; border-radius: 12px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45); text-decoration: none; transition: all 0.2s ease;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c6ff00" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span data-t="hub_open_all">Explore All ${serversFormatted} Servers in Server Hub →</span>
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
            <div class="donate-icon" style="background: rgba(38, 161, 123, 0.15); color: #26a17b; border: 1px solid rgba(38, 161, 123, 0.3);">₮</div>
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
            <div class="donate-icon" style="background: rgba(98, 126, 234, 0.15); color: #627eea; border: 1px solid rgba(98, 126, 234, 0.3);">Ξ</div>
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
            <div class="donate-icon" style="background: rgba(235, 0, 41, 0.15); color: #eb0029; border: 1px solid rgba(235, 0, 41, 0.3);">◈</div>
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
            <div class="donate-icon" style="background: rgba(20, 241, 149, 0.15); color: #14f195; border: 1px solid rgba(20, 241, 149, 0.3);">◎</div>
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
            <div class="donate-icon" style="background: rgba(247, 147, 26, 0.15); color: #f7931a; border: 1px solid rgba(247, 147, 26, 0.3);">₿</div>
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
          <div class="method-hint" data-t="method_stripe_sub">Visa · MC</div>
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
          <div class="method-hint" data-t="method_crypto_sub">TRC20 · TON</div>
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
      <span id="spotlight-icon" style="font-size: 1rem; flex-shrink: 0;">💳</span>
      <span id="spotlight-text" style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.35;"></span>
    </div>

    <!-- Phone input for Vodafone Cash / Orange Cash -->
    <div class="form-group" id="group-wallet-phone" style="display: none; margin-bottom: 0.8rem;">
      <label class="form-label" id="lbl-wallet-phone" data-t="lbl_wallet_phone_vf">Vodafone Cash Number (010xxxxxxxx):</label>
      <input type="tel" id="checkout-wallet-phone" class="form-input" data-t-placeholder="ph_wallet_phone_vf" placeholder="010xxxxxxxx (or leave blank for payment link)" style="padding: 10px 12px; font-size: 0.9rem;">
      <small id="wallet-phone-hint" style="color: #94a3b8; display: block; margin-top: 4px; font-size: 0.8rem;" data-t="hint_wallet_phone_vf">Direct debit: dial *9*1# on your phone and enter your PIN to approve.</small>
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
      <div id="checkout-egp-rate-row" style="display: none; font-size: 0.8rem; color: #cbd5e1; background: rgba(148,163,184,0.08); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148,163,184,0.2);">
        <span id="checkout-egp-rate-text">Live Rate: $1 ≈ 54.82 EGP</span>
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
      <span id="modal-cfg-flag" style="font-size: 2.4rem; line-height: 1;">🌐</span>
      <div>
        <h3 id="modal-cfg-name" style="font-size: 1.2rem; font-weight: 800; color: #fff; margin: 0 0 4px;" data-t="cfg_profile_title">Server Profile</h3>
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span id="modal-cfg-proto" class="config-proto-badge">OPENVPN</span>
          <span id="modal-cfg-ping" style="font-size: 0.78rem; color: #2ed573; font-weight: 700; font-family: var(--font-mono);">⚡ 20 ms</span>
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
        <button class="btn-sm" id="acc-watch-ad-btn" onclick="watchAdForPointsWeb()" style="margin-top: 6px; background: #c6ff00; color: #0b0e14; font-weight: 800; border: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px; width: 100%; border-radius: 8px; padding: 4px 8px; font-size: 0.75rem;" data-t="btn_watch_ad_pts">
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
        <button class="btn-sm outline" onclick="refreshAccountData()" style="padding: 3px 8px; font-size: 0.72rem;" data-t="acc_btn_refresh">↻ Refresh</button>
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

        <!-- ═══ Windows ═══ -->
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
          <div class="dl-formats" data-t="dl_win_desc">Windows 10 / 11 — 64-bit</div>
          <div class="dl-version" id="dl-ver-win">v1.0.4</div>
          <div class="dl-btns">
            <button type="button" id="dl-link-win" onclick="triggerDownload('windows')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              <span data-t="dl_btn_win_msi">Download .MSI Installer</span>
            </button>
            <div style="font-size: 0.72rem; color: var(--text-muted); text-align: center; margin-top: 4px; line-height: 1.3;" data-t="win_smartscreen_tip">
              🛡️ Windows SmartScreen? Click <b>More info</b> ➔ <b>Run anyway</b>
            </div>
          </div>
        </div>

        <!-- ═══ Linux ═══ -->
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
          <div class="dl-formats" data-t="dl_linux_desc">Ubuntu · Debian · Fedora · Universal</div>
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

        <!-- ═══ macOS ═══ -->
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

        <!-- ═══ Android ═══ -->
        <div class="dl-card" style="--dl-accent:rgba(61,220,132,0.6); --dl-icon-bg:rgba(61,220,132,0.08); --dl-icon-border:rgba(61,220,132,0.25); --dl-icon-glow:rgba(61,220,132,0.3);">
          <div class="dl-os-icon">
            <!-- Android robot SVG -->
            <svg width="36" height="36" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-label="Android">
              <path fill="#3DDC84" d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.85 1.23 12.95 1 12 1c-.96 0-1.86.23-2.66.63L7.85.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.31C6.97 3.26 6 5.01 6 7h12c0-1.99-.97-3.75-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/>
            </svg>
          </div>
          <div class="dl-platform">Android</div>
          <div class="dl-formats" data-t="dl_android_desc">Android 8.0+ · ARM64 / x86_64</div>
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

        <!-- ═══ iOS / iPadOS ═══ -->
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
          <div class="dl-formats" data-t="dl_ios_desc">iPhone · iPad · iOS 15+</div>
          <div class="dl-soon-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M15 2H9v0a3 3 0 013 3v13a3 3 0 01-6 0V7M9 2h0a3 3 0 00-3 3v13a5 5 0 0010 0V5a3 3 0 00-3-3z" fill="none" stroke="#C6FF00" stroke-width="1.5" stroke-linecap="round"/></svg> <span data-t="badge_app_store_review">App Store Review</span></div>
          <div class="dl-btns">
            <a id="dl-link-ios" href="javascript:void(0);" onclick="alert(getI18nMsg('msg_ios_soon', 'ZVPN for iOS is undergoing Apple App Store review. Available very soon!'))" class="dl-btn store-astore" style="opacity:0.65; cursor:not-allowed;">
              <!-- Apple logo mini -->
              <svg width="15" height="15" viewBox="0 0 814 1000" xmlns="http://www.w3.org/2000/svg" fill="#fff">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-127.5c-43-82-77.5-209.4-77.5-330.6 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
              </svg>
              App Store — Coming Soon
            </a>
          </div>
        </div>

        <!-- ═══ Chrome Extension ═══ -->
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
          <div class="dl-formats" data-t="dl_chrome_desc">Chrome · Edge · Brave — MV3</div>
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

${getSeoDirectoryStripHtml({ totalServers, totalCountries })}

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
    <!-- All Accepted Payment Methods & Security Standards — Professional SVG Logos -->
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
        <div class="pay-badge" title="Vodafone Cash (فودافون كاش)" style="background:#200202; border-color:rgba(230,0,0,0.5);">
          <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAUrklEQVR42uWdeXRcd3XHP/f33sxoH2lkJ5Z3J04ajJPW4JCSpbFJIOSwNCHE0NIlNCntKWHpgVIIm0PhtHBOWMJy2A8tPaWxCVACJSzBbk4SNmeBJKRk8ybLdixrJI22mXnvd/vH7z1rosi2LP1Gltx3jv/wSJr33r33d/f7vcJJvhQMIJtBbwZb+7NeCm2jmNMNdiXoSmCJQEGhXZAckAVE0QgYVhgwyDMWegLkaSXeKeR6uzg4PPGe28FsACsT7jnbl5wkoguO8FZA0897aF8hcF4MFweYcxVdDSw3SC6DECZ/BM+lWvp5DEQoVSBGRwR2CfK4or8GuTckePh0Dh2YKAATn+WUZED6suLoBEA3+XUZ5OUx5kpF17ViWgL3u5SBKop1/1cBq5M8vD73nURAAiCDkE1+UAVG0YMKOwL0DrA/XsTA0xOfcTZPhcwi4UlfbA+FJQFcLfCnBs5vRcIIGEOJSOntnk8Sgp7g/ZRxhtnk78MQpAmhGUGAIkoV+4sI+Yal+t9LKT0poArBZCpx3jEgVTWpxO8kvy6LvEkwr2tDOiInkViIZVz6ZAb3S5lnGhDJABlgFBjDjikMguwDekD7BBk1aEaQqoVflOHnIdVoKaXHAbZBuME9m847BigEKeG7ya8zBO8ENuWRcAglhqhGJc2Y6AJBE0IGGHY2YLfArxX5GcSPQfA7Q7h3EQdHJiPoAfKXKcEtxtmdL45gb13FwK6J7zLnGZAQVQW0l8ISi94Ecn0TkiuhqCN8IDO8d0r4HBI0AgPuu3dk4I4qdpsh98BE76f2ZD4KmbVQeZr2Fa2Yj2WRTTFQQWlFGEEPK3x6mPhTqxjoVzCbAd9qSeok9bKfwlsMvL8FWTCYqBlmqGJqCE8TYgJnN5628M2Y+LYlDDxwFHdTGf9Hqhb3kL8qh/lcC6arH00JKwo2A0ELwjD2KeCm0yhuqcdpEI+6XgTsHjrWNsEnc5jLRlEqTof6ILwCtgkJDFDG/lKRzwdw+wL6BmuFYCtw7SRuZe1z9lB4bxb5MI6JsYFgkvvFDUgYACPobcPoP5xFca+63/XitooPlZN6N3vp+JsG5KM5JF9CvUh84vPHOQgaEEbRHTF8bBF930wJkBjLYwZVE4j/mTzy5gHUqiOCOd6Ja0fMCOwtE795Kf13JN/HTJlgZvLHW9xxtPdB40EKX2rHfN5CfhCNxZOeV7DtSBDBwRG4cQd9F3fRt1VAt0GoIBshmgLxjSN++xc6HPEjdQwxx5FQI2D60UjQZU0E391P50dS4usMaSgz1fdP0LGsHf1GM+FF/VgvBjb5/jgHgUGIsV8dwbx/BYd70nufiApIn7WHzo+0w01Fl7o44edUd0/aEVPCfmcIrjuT4sBM7MK0uLcNQoF4J/l17cj2HMFFRWyE+9yLymlFAkX3jRBtWkjx+hUc7tkGYRpJnyjx99D5hma4aWCaxE9Pg4IpolEL5qoWuOsJOpYJxDrBhtTtBGyDcCNEu+i4sBn5TogsHJ7EiE3X0ArYPBIMoneNEd+wioFd0zV6qX16hgVngf0V0BYlgZqHZ41akXAMfWoIecUZHP7ddE6COVG1sxGi3XRc3IJ8X5CFI56Ib0ENaAsSlODWRfRdsYqBXelpm4mxqxB/thHJV5ydmDHxE8kNS2iURc5sxt61i8IagXjLCdJCTlTn76Hz/Bz6owBpH/NI/ABoQGQY+46lFD9e67XMxEZ107GpDXNbKXEMfAeeFuJmJKiiuwepvnQ1pSe2QLBpiidBTuQo72Hh6gai7SFmyQhqjQdpsqAZ0BDRUaIbljLwtZn62amL+ARkmynsaEKeP4KqeJL+o9msMexvS2Q3rubgM1PNqpopvozuJN8eEn8754gfGz96VDNgQ4QRuC4h/oxVTuJyaguFV7Yga4frSPyEiMEQGjVj1jRT2bKTFQ21gjBtBtT4z5oj/GoeWVvyZ3AxYHNIMIy+aRmH/z0hfuQnOAcL14uHYGmqNqEfjfKYSzOUPp1IvzkeE8wUJCnupv29ebi6H42MJz0qzosIhtD3LafvK9s8ET89+jvJrwzgkhFHe8MsXOYIE+SGvXS8KfGIzLRsQGrE9tFxcRbZHrtyn7fUQjsSDGK/tpjiG9X5917y7jVB15+3wr8N1sn4Hkuths6dHitjX7yM/t8cyx6YY+n9/ZzeDHwldKkA8UR82+Ik//6I5r9LQnlvRY/tyTNa7KWzpX4mSLRELk3eZJAvPc7q3FaXYZUTUUFGwEZUb+7AnD3s0ehmgQp2qEL5uuV0jyaupjcibXBRqYCeE0/RENaBCcEQGnVgXtRE3zs3HUMVmaMk2OIeOtc3wFsHPRE/PQCNiKmi71nO8CNpkOWzBOoKQZ0tBnN6xWVkZ73TIbmCEmpz8J59dJ6TpCvM8Rgg17oMn1jsR3NIJvaUtrZgW53e37aY/s+mUbXPN96cPOco2qZwZgsSNCFhUm+OdXa7HSQCbUCaFfvPUzLCqQE7QP6qRsJvDzsJ8pLjCVyqIaoQXLCUQw/Vo/0jPQGPQ66F9tcJ5iLQF1pkXR4xVSCJCewsGuY4B0EVuXwRh++amC+ayAC5H8JFdPy8GfOCUX8MiNuRoA/72WUUb6xnkXsyt/QAHc8DfbVBXptBXhAglBwj6hqgpe/u8lt6z5fouxSeXVeWiVnOgxSuaUC+OYRa8WR4QwRF+0M4r5O+fTPJ8ZyIO7o9KdbUfBYeoP3lIebGAK4QV3z3Vrk7Vh2hCTGj2CsXU7yzVgDNRO+hAn+fdjX4unkLSAxfXkBfN7PUeSYQb3QdGKJg0kCvi/7vLaTv5RH2VRX0wTwmkKQQX095CFwc9Y6JnZXy7KBrwSVZ7P9U/eXM1bUZ6pCi53bRv2c2pH8KPakqYPfR1QRj784i7zEut1+voE1xulxjogsWM7gjzZgagK3jv/dXTYjgj0C2BZEY+c5i+nefTOKnNdwk0WcVgiXsH1lC8QNluDJC97oqnF/PrEbQ4xbEWMwNANfW9MCIgO5k4aIs8aMZKET+Chc2g0gV2dhF7921bYpz4UpORCAQ7SS/shGztRmzfhCNxKVHvKYosohUsAdj4jXLGexTEJMSOkN8RRtSqE4hgTRV3d+ImDH0t7+j995U+phDV/JM0TYIVzGwq4x92TD27jwSWs/PKiBl1LZiTjcEL0vjMJPqJ0Gv8Rk1CtgcYNBvJcYwYI5eGyHaAsEKBooh8qoS9ldtTh3FdWB4SmsATXplFi0EuWjM/dx4MjpBCVWFO59tZ+bmtSmp5y6gbzBCXjOG7m5wTLA+T8EYiiCX7KGtIGCNmyqJXtSMFCouQhQf1M+CVNGdI3TenxgdyzxggkKwjL7uKvpnilaCZ/eUzvQyFbBNmNMDwvU1cYDdmElcM1/hdyOCQX52Nk+WkwSfMg8ugXgbhEso3jOG/XCr/1NgM4AiG0hLZgZdZ4+Rs57OfZJJiV8m0i/MoysJSoN++j86gH2oyU07xT5pY7DrATElujoFef6Y39KdGUMJ0QcS/a/ziQHpaV0LFYV3a+qneMpNjblZhufvoa3DDFM+EzgtSoyEp+hXKujQKOWnAB6dZwxIVZGCWULxh8PoXS2I8eEVJWlqQLpCMmcYi56XdcfCF5E06/i4R1lYBNg8DxkwIVn5idjjPIUFzYFY9Fwj6JnZtIzqiQGhe9L9q9g9pp5LjifhFMgonT8Zxj7W6E6BDzrZrHNSzjJgVvjWny6Gl97ko4D5fZmzebIscHtu0rHkmZwEXWEU7Yo8z4s5x1n7OAWurePv9IMRN0fmw1GR2EXEiwxQsB6pn+TfEaQEsH2eMyANIPsJf1OG7gYPtQNJfFqBBUaQduvcIs8Tk1o5FU5AOoa0lkNDAg9n3JS9zlRIE5q3GUUbfFvIRAVFnDqXJEL1cODJDiRf0GQEyajngWGX8RNzqlB/+/hE5NPiyQonajpTRyJJUxLWn0KX7a16CljToNUoWvHF1VRnOq5q4VQh+4YjNd1gqOJ0t/ET4dmKERgT/xMjgCw8CrbSfDYF1mMrOyBjBqRoPHYRKxh3THVx0gpiT0aDbD2uKjZrPHhBgCbf02cU7QsQn7kCqaIocsbvsajjFDPCrdlxHAkPJ4A+I8j+wGOInWb7MkiHpbz6ZGLT+fdFpSv0QysN3Zf0GNDd+I8D4kZX9flDH5gUc8UIA2fHnqQp+cLdxmKfrHieo0rjigC95BQxxNa9l/39uAYDbyYaqIwimCeMcTkONR7VhIAZcXbgj7pp7ZzPhviDyZToThYuEsw5ZQ/VMeN6cK0lethYKjtBD4aejEtqB6quLbETwpcqyPZ5mpbenNTKG7DnN0NndYadI8lsNKA9Mew2Syj1CTzS4Nwin6pCnXsrbxDQDfNYDQmoxV4dHullnpk6yyEo8sgKBorG+bTygPFcbBAwQ6iG8NIeCmvwAG7EyekdtfvoWgC8ctSDrUwzBYruqPky3V71Y1wmho22BcnFcKOAbp1ndmD7kX6m0dfnMQsT/Dvx0JxFiNl2xJjso2WBkHksgyyouAYtb8mmRPEPl4n+YDmDT5/sFvUTBSLsoatBGXuoEXPW2MynhmzWeUD7K9g1qxjoN671YqgXuLfBFbO89kLG7hS0GIKbZdxDnS/Sby3lv253xI9nOrKlboBbBb07xSI14wTR2+tBHAEziNpGzBu6yV82E3iv2QQZ3wDxIToXZ+D9I6gvwRFXDTO3p/83qcSXyfy4hB7OJFg9Pnng5p2UgOBzvRTaEoMsc1j6jYCWsZ9uQTqTpmUz814gMSXsgX6iu9KPjYBugWAVhw4ockez3x6hmsCMuBU5exS9NbEBwRyV/nAjRHsovCWPec2AJ3gek6RngG+tddMxwZHaybXjpPpqcty8u4sGgkE0asf85V4Kbxc3tBHONeILRLspXN4IHx/214aiOPwIGxN/DcbbXUxtB9hieu8pw33NblAvrsfs7hBqG+ET3XRsEoh2OIT5k37tgIxAtIfO85vgNoXQF0KMJsOKFfSu5Qz+SkE2TZwTTn3eDPEnxW+r+kSvKMVQ+PpeCtesh6omCLgny91UCNdDdS+tFzSid5hkWMVjfkwSyIFPTMwOm5o5qVhBTmPgv0rYB5s8dQNPloiK3PHKNsE39lG4PkXK2jLLdqFms0fUTfurG8neKcjpo54ACWugCswwek8XxR/qhElRMxHGTaAqyEdMfaG9pApagbAJ+XIPhY99EcJNyXSKzsJmj8QI2s0gPRQ+0ID5toX2MY/EH++CUwQ+JOPrVI6KlpLua9F9dPy0DbOhVEfIrwQpV9sQM4bdNoq+fRn9v4H6rA9J9wmk+BEHaD8vILilES4fRFOL67NHNm5Dgn7sd5dR/OPJ8ERlMsCmTRDvp/CiEO6NXU7HUF8wi6gFCUewY8Atluonk+g8Bepm8zSW6tQIlFAzA7eXwtIQ+3ZBbmzE5IbqANgxDtGj5QhZv5i+304G0SPHQZ39VAfmrUVPvvDxpCU4srVC91j4fARfX+YAPiZiPTynurfVgU09p7+/9v89FJ4HXGfQN7ZiFpbcLpu6Iep2IMFhdPNy+m4+GkTP0Rggm0HeQqGlDA82ImeMeNaNx9qSkUWCJmAQ7VfsD8B8Kws/X1DDjKmegEMsOMsSb4iRq4GXtCPZZMlP3WBqNIEzHsE+WKbtwpXsrhwNgUaOB/+4n86NGfQnEWhcZ1ydiYwIk81I1iFdFYFHkgbZh6uwJwv9VYLRDJGNCTIQN4NZoOiZwLkG1iiythXJarJdydaR8LVowEBUIX7xUgYePBY6mEwFg3M3Hf+0EPO+Yh1ALKbCCEBCMG72eFzvjLkdNenqkrABSMat3AIYxveU1aBB1luAojYkLBK/bRn9tx4PHUymiq/TQ+F7eeTKgVlmwiTMeJZHa8Yxj2oXuT1nreEsPWPUgYRF7NeXUPyLqXhyMlUo4G5aOwPC+xoTHFGZI8m02kaC2SL00YxuHgmG4RdKeNkiDo5OBXnMTGW0XsEspXS4Aq+por05COwcqWpJIuEnm/gtSDCGPjWIvjZdIDeVGMZMFd9AIVhB8dES5hpFh7OIsadU5/P0id+EBBXswVH06rPp606jbK8rTNJK1hn03j0K1wToSO7/ORNS4sdo7yj2FcspPnyikJxmGoPL4XKKPxwiuhrsYGOdknbM/aJ91IoEMewbJr5iBQP3132JT5o53AbhCgZ/VIFXKHZ/S/3A7uYs8fNIWMY+VoHLVzLwwHRxsKdtuFKg1510ntOM3taMnNc/gx1d80TlqEk2+5WwPy1R+ZPVDD8z64vcwOGsKQSrOPy/B4g3DKNb2zGhcane+FTU91mQZiQYhM8conjlaoaf2TJDGGbxucxzP53/GKAfyrp8yylxGtIAsM25mYfL8I6l9P2rr/3z4nud7V4KFzSin2nArB+qY7ZxNgivyZKhBpf2uLOMedtSeh+fU+tsJ8sd3cfSxpUMvSuDvLMB0zLoOi3sfGBEKvEGgjaHsv4MyAcWcfgLc3ahM5MUdAB2UnheE3zQIK/LAaWEEbOUFJtOdS4WCJOV5mOKfnGU4F9W0rt/ppv9Zo0BE/aPxQB76XxJiL4rhCsaXMEF64y4kZPYsp5IuwrYAMJmJ/FVgf+sYm9ZRv+v6yH1dWfAJF0HqZF+iaB/C/qqVkxDGRgdPxVpPkdmQdLTTdpBE0JIWvzhNiX+wlIGHpzO3uI5x4BatVS7472Hwholfr1grs0i5zQgVJPcvY6nb0U97qJPYWcCMA0IGacSrUV3KPIfObebvnsywWEWQOmYRUYcKY4rL8zs56kLA+Qqi2y0cF4eEcGF1WWUqEZVMC6JcuzpT3eSDEiIkEsaUWNgyOn2hwLkTkv0/cUM7qh1IvALYDu3GDBBNUmtXk12vawBucCiFxpYEyOrDXRmQDKJqrCMV12eRW3GWzcioIpSdb2d+wPk8Qh9JIB7KoT3r+DQUxO9t3qrmjnFgMm6HCYaOQXzDAtPs8QrLHa1YFYJ2qVIQaEdNCdI1rW6awVkDLRPMH0W222QnZb4SSHuTltcJt53Kw4v+mTS4P8AoxtmEsYwuNcAAAAASUVORK5CYII=" alt="Vodafone Cash" style="height:20px; width:20px; object-fit:contain; vertical-align:middle;" />
          <span style="font-size:0.75rem; font-weight:800; color:#ff4d4d; margin-left:5px;" data-t="footer_vodafone_cash">Vodafone Cash</span>
        </div>

        <!-- ORANGE CASH -->
        <div class="pay-badge" title="Orange Cash (أورنج كاش)" style="background:#261200; border-color:rgba(255,121,0,0.5);">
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
      <div>© 2026 ZVPN Network. All rights reserved. &bull; 24/7 Support: <a href="mailto:itsbaask@gmail.com" style="color:var(--accent); font-weight:700;">itsbaask@gmail.com</a></div>
      <div data-t="footer_cloudflare_edge">Edge Protected by Cloudflare · Encrypted by WebCrypto</div>
    </div>
  </div>
</footer>

<script>
// Always enforce official canonical domain (z-vpn.site) - never reveal workers.dev to users
if (window.location.hostname && window.location.hostname.includes('workers.dev')) {
  window.location.replace('https://z-vpn.site' + window.location.pathname + window.location.search + window.location.hash);
}
var currentUser = null;

// ── ZVPN Autonomous Shield: Anti-Copy, Anti-DevTools & Stealth Download Engine ──
(function initZvpnShield() {
  'use strict';

  // 1. Disable Right-Click Context Menu
  document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
  }, { capture: true });

  // 2. Disable Key Combinations (F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I/J/C) + Escape closes modals
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (typeof closeLangDropdown === 'function') try { closeLangDropdown(); } catch (_) {}
      if (typeof closeLoginModal === 'function') try { closeLoginModal(); } catch (_) {}
      if (typeof closeAccountModal === 'function') try { closeAccountModal(); } catch (_) {}
      if (typeof closeCheckout === 'function') try { closeCheckout(); } catch (_) {}
      if (typeof closeQrModal === 'function') try { closeQrModal(); } catch (_) {}
      if (typeof closeConfigUnlockModal === 'function') try { closeConfigUnlockModal(); } catch (_) {}
      return;
    }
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
      console.log("%c[ZVPN ACTIVE SECURITY DEFENSE]", "color:#C6FF00;font-size:22px;font-weight:900;text-shadow:0 4px 16px rgba(0, 0, 0, 0.45);");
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
    "nav_api": "Partner API",
    "api_badge": "Enterprise Partner API",
    "api_title": "Direct Server Feed API — $50/mo",
    "api_desc": "Pull all ${serversFormatted}+ verified servers across ${totalCountries} countries directly into your own app, router, or infrastructure. Your private API key is generated automatically only after verified payment.",
    "api_feat_1": "Full access to ${serversFormatted}+ live servers (Free, Premium & Premium+)",
    "api_feat_2": "Auto-synced every 6 hours directly from upstream sources",
    "api_feat_3": "Filter by country, protocol, and custom limit (up to 30,000 nodes)",
    "api_feat_4": "Instant private API key (zvpn_api_...) issued upon payment",
    "api_cta_btn": "Subscribe to Partner API — $50/mo",
    "api_note": "30-day active key • Instant activation",
    "nav_protocols": "Protocols",
    "nav_gaming": "Gaming",
    "nav_configs": "Server Hub",
    "nav_economy": "Free Points",
    "nav_pricing": "Pricing",
    "nav_downloads": "Downloads",
    "nav_activate": "Activate Key",
    "nav_donate": "Support",
    "hub_badge": "⚡ DIRECT CONFIG PROFILES (.OVPN / WIREGUARD)",
    "hub_title": "Download High-Speed Server Configs",
    "hub_sub": "Download standalone profiles for OpenVPN, WireGuard, and VLESS clients. Unlock any server instantly using 5 reward points or watch a quick sponsor ad.",
    "hub_open_all": "Explore All ${serversFormatted} Servers in Dedicated Server Hub →",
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
    "plan_m_sub": "Was $9.99 — Save 20%",
    "plan_y_title": "Yearly Ultimate",
    "plan_y_desc": "Our flagship tier for serious privacy & pro esports.",
    "plan_y_sub": "Equivalent to just $3.33/month",
    "plan_best_tag": "Most Popular · Save 58%",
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
    "win_smartscreen_tip": "🛡️ Windows SmartScreen? Click <b>More info</b> ➔ <b>Run anyway</b>",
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
    "dl_win_desc": "Windows 10 / 11 — 64-bit",
    "dl_btn_win_msi": "Download .MSI Installer",
    "dl_linux_desc": "Ubuntu · Debian · Fedora · Universal",
    "dl_btn_linux_deb": "Download .DEB",
    "dl_btn_linux_tar": "Portable (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey and later",
    "badge_coming_soon": "Coming Soon",
    "btn_notify_ready": "Notify Me When Ready",
    "dl_android_desc": "Android 8.0+ · ARM64 / x86_64",
    "btn_dl_apk": "Download APK (Sideload)",
    "dl_ios_desc": "iPhone · iPad · iOS 15+",
    "badge_app_store_review": "App Store Review",
    "dl_chrome_desc": "Chrome · Edge · Brave — MV3",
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
    "acc_btn_refresh": "↻ Refresh",
    "footer_brand_desc": "The ultimate privacy, Tor onion, and esports VPN infrastructure. Built on zero-knowledge edge networking and censorship-proof cryptographic tunnels.",
    "footer_cloudflare_edge": "Edge Protected by Cloudflare · Encrypted by WebCrypto",
    "footer_link_zerologs": "Zero-Logs Policy",
    "footer_link_terms": "Terms of Service",
    "footer_link_refund": "Refund Policy",
    "msg_key_copied": "Key copied to clipboard!",
    "msg_acc_refreshed": "Account data refreshed!",
    "msg_ad_pts_success": "🎉 Congratulations! +10 Points added to your balance!",
    "msg_streak_success": "🎉 Congratulations! Daily streak bonus claimed!",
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
    "doc_title": "Z VPN – Next-Gen Privacy, Tor, Gaming & Enterprise Encryption",
    "pay_verified_badge": "✓ Payment Verified Successfully",
    "spot_stripe_desc": "Global Credit/Debit Cards (Visa, Mastercard, Apple Pay, Google Pay) secured with Stripe 256-bit SSL",
    "spot_paypal_desc": "Instant 1-click checkout with official PayPal Buyer Protection guarantee",
    "spot_crypto_desc": "Direct crypto checkout with USDT (TRC20/TON), Bitcoin & ETH via NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) • Instant direct debit in EGP at live bank rate (Authorize via *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) • Instant direct debit in EGP at live bank rate (Authorize in Orange app)",
    "spot_egp_rate_prefix": "🏦 Live Central Bank Rate:",
    "ph_email": "you@example.com",
    "ph_account": "e.g. dev_xxxx or leave blank",
    "footer_link_gaming": "Pro Gaming Mode",
    "footer_link_economy": "Free Points System",
    "footer_link_activate": "License Verification",
    "footer_link_pricing": "VIP Subscriptions",
    "footer_link_download": "Download App",
    "footer_link_privacy": "Privacy Policy",
    "footer_link_canary": "Warrant Canary",
    "dl_ios_coming_soon": "App Store — Coming Soon"
  },
  "ar": {
    "nav_api": "واجهة API",
    "api_badge": "واجهة برمجة التطبيقات للشركاء",
    "api_title": "اشتراك API لسحب السيرفرات مباشرة — 50 دولار/شهرياً",
    "api_desc": "اسحب جميع السيرفرات الموثقة (${serversFormatted}+ سيرفر عبر ${totalCountries} دولة) مباشرة إلى تطبيقك أو خوادمك. لا يتم إنشاء مفتاح الـ API الخاص بك إلا بعد إتمام الدفع بنجاح.",
    "api_feat_1": "وصول كامل إلى ${serversFormatted}+ سيرفر نشط (المجاني وبريميوم وبريميوم بلس)",
    "api_feat_2": "تحديث تلقائي كل 6 ساعات اعتماداً على المصادر مباشرة",
    "api_feat_3": "تصفية حسب الدولة والبروتوكول والعدد المطلوب (حتى 30,000 سيرفر)",
    "api_feat_4": "إنشاء مفتاح API خاص (zvpn_api_...) وتفعيله فوراً بعد الدفع",
    "api_cta_btn": "اشترك في API الشركاء — 50$ شهرياً",
    "api_note": "صالح لمدة 30 يوماً • تفعيل فوري بعد الدفع",
    "nav_protocols": "البروتوكولات",
    "nav_gaming": "الألعاب",
    "nav_configs": "مركز السيرفرات",
    "nav_economy": "نقاط مجانية",
    "nav_pricing": "الأسعار",
    "nav_downloads": "التحميل",
    "nav_activate": "تفعيل الترخيص",
    "nav_donate": "دعم وتبرع",
    "hub_badge": "⚡ ملفات التكوين المباشرة (.OVPN / WIREGUARD)",
    "hub_title": "تحميل ملفات تكوين السيرفرات فائقة السرعة",
    "hub_sub": "قم بتحميل ملفات مستقلة للاستخدام في تطبيقات OpenVPN وWireGuard وVLESS الرسمية. افتح أي سيرفر فورياً بنقاط المكافأة أو شاهد إعلاناً قصيراً.",
    "hub_open_all": "استكشف أكثر من ${serversFormatted} سيرفر في مركز السيرفرات المخصص ←",
    "modal_cfg_desc": "اختر طريقة فتح وتحميل ملف التكوين المشفر فائق السرعة:",
    "btn_get_zvpn": "ابدأ الآن",
    "hero_badge": "أكثر من ${serversFormatted} خادم نشط",
    "hero_title": "حصانة رقمية مطلقة. <br><span class='highlight'>بدون سجلات إطلاقاً.</span>",
    "hero_sub": "أنفاق تشفير فائقة التخفي مدعومة بشبكة Tor Onion، وVLESS Reality، وHysteria 2. توجيه فائق السرعة للألعاب الإلكترونية مع نظام نقاط مجاني بالكامل بدون دفع سنت واحد.",
    "hero_cta_buy": "شراء ترخيص فوري",
    "hero_cta_explore": "استكشف التقنيات",
    "hero_cta_activate": "تفعيل مفتاح الترخيص",
    "stat_servers_lbl": "خوادم عالمية فائقة السرعة",
    "stat_countries_lbl": "دولة حول العالم",
    "stat_speed_lbl": "سرعة منافذ الخوادم",
    "stat_latency_lbl": "متوسط بنج الألعاب (Ping)",
    "lic_issued_title": "مفتاح ترخيص ZVPN الخاص بك",
    "lic_issued_sub": "انسخ هذا المفتاح وأدخله في تطبيق ZVPN على أندرويد أو الكمبيوتر لفتح وصول VIP غير المحدود فوراً.",
    "lic_btn_copy": "نسخ مفتاح الترخيص",
    "lic_btn_verify": "التحقق من حالة الترخيص",
    "demo_badge": "محرك WebCrypto المادي الحقيقي",
    "demo_title": "اكتب أي نص وشاهد التشفير العتادي الحي بتقنية AES-256.",
    "demo_sub": "يقوم متصفحك بتوليد مفتاح AES بحجم 256 بت في ذاكرة مشفرة معزولة، ويشفر كتابتك لحظة بلحظة.",
    "demo_raw_lbl": "النص العادي (مكشوف لشركات الاتصالات والمتلصصين)",
    "demo_enc_lbl": "النص المشفر بالكامل (AES-256-GCM + IV عشوائي)",
    "proto_badge": "بنية تحتية لا يمكن حجبها",
    "proto_title": "بروتوكولات الجيل القادم المقاومة للرقابة",
    "proto_sub": "البروتوكولات التقليدية يتم حجبها بسهولة بواسطة أنظمة التفتيش العميق (DPI). يستخدم ZVPN تقنيات تمويه متطورة، وسلاسل قفز مزدوج، وتشفير فائق بسرعة النواة.",
    "proto_vless_title": "بروتوكول VLESS XTLS Reality و Vision",
    "proto_vless_desc": "يموه اتصال VPN ليظهر كأنه تصفح عادي عبر TLS 1.3 لكبرى المواقع العالمية، مما يجعله محصناً ضد أقوى جدران الحماية والتفتيش العميق (DPI).",
    "proto_hy2_title": "بروتوكول Hysteria 2 و TUIC (QUIC)",
    "proto_hy2_desc": "توجيه فائق الحداثة عبر UDP و QUIC مع تحكم هجومي في الازدحام. يتغلب على خنق مزودي الإنترنت ويبث بدقة 4K حتى مع فقدان 30% من الحزم.",
    "proto_tor_title": "توجيه Tor Onion ثلاثي الطبقات",
    "proto_tor_desc": "يمرر البيانات عبر ثلاث عقد لا مركزية عالمية تعزل هوية الدخول والخروج. يتيح تصفح خدمات .onion المظلمة مع حجب جغرافي لا يمكن تعقبه.",
    "proto_wg_title": "بروتوكول WireGuard و AmneziaWG",
    "proto_wg_desc": "تشفير فائق السرعة عبر ChaCha20-Poly1305 بسرعة النواة، مدمج مع حزم AmneziaWG العشوائية لإلغاء بصمات البروتوكول وتفادي الحجب.",
    "proto_vmess_title": "بروتوكول VMess و Trojan (gRPC)",
    "proto_vmess_desc": "أنفاق مشفرة متعددة المسارات عبر مسارات WebSocket و gRPC و HTTP/2 لتمويه الحركة كحركة بيانات سحابية عادية مع توجيه احتياطي ذكي.",
    "proto_ss_title": "بروتوكول Shadowsocks و SS-2022",
    "proto_ss_desc": "بروكسي مشفر خفيف وسريع للغاية بفضل خوارزميات AEAD الحديثة ومعيار Shadowsocks-2022 المطور لاستهلاك موارد منخفض وسرعة قياسية.",
    "proto_psiphon_title": "بروتوكول Psiphon ونفق DNS (SlowDNS)",
    "proto_psiphon_desc": "بروتوكولات طوارئ تتجاوز أعتى جدران العزل عبر تحويل البيانات إلى استعلامات DNS (SlowDNS/DNSTT) على المنفذ 53 عند حجب كافة المنافذ.",
    "proto_openconnect_title": "بروتوكول OpenConnect و Cisco AnyConnect",
    "proto_openconnect_desc": "بروتوكول الشركات المعتمد SSL VPN المتوافق مع بوابات Cisco AnyConnect ودعم المصادقة المزدوجة لتجاوز الشبكات المقيدة والمؤسسية.",
    "proto_openvpn_title": "بروتوكول OpenVPN و IKEv2 / IPsec",
    "proto_openvpn_desc": "بروتوكول OpenVPN العريق عبر منافذ TCP/UDP مدعوماً بـ IKEv2/IPsec عالي الكفاءة في التنقل السلس بين شبكات الجوال والواي فاي.",
    "proto_chain_title": "سلاسل البروكسي والقفز المزدوج (Chains)",
    "proto_chain_desc": "تقنية التوجيه المتسلسل المتقدمة: تمرير اتصالك عبر بروتوكولات وخوادم متعددة في دول مختلفة تباعاً قبل الوصول للإنترنت لمضاعفة التخفي.",
    "game_badge": "توجيه Esports منخفض البنج",
    "game_title": "وضع الألعاب الاحترافي: بنج ثابت وبدون تقطيع",
    "game_sub": "مصمم خصيصاً لعشاق الألعاب التنافسية. يتجاوز قفزات التوجيه غير الضرورية، ويضبط الـ MTU ديناميكياً (1380 على شبكات الجوال / 1420 على الواي فاي).",
    "game_f1": "<b>مسار UDP المباشر:</b> يتجاوز تأخيرات النظام لتسجيل فوري لضربات الرصاص في ألعاب التصويب.",
    "game_f2": "<b>الضبط التلقائي لـ MTU:</b> يمنع تجزئة الحزم في شبكات 5G/4G وشبكات الواي فاي المنزلية.",
    "game_f3": "<b>تقليل الارتعاش والتذبذب (Jitter):</b> يثبت تدفق البيانات لإلغاء أي لاج مفاجئ أو تجميد في الألعاب.",
    "game_f4": "<b>دعم كامل لأكثر من 18 لعبة:</b> ببجي، فالورانت، فورتنايت، كول أوف ديوتي، فري فاير، روبلوكس، ليج، أبيكس، فيفا، وغيرها.",
    "eco_badge": "خيار مجاني 100% مدى الحياة",
    "eco_title": "لا تملك المال؟ اكسب نقاطك مجاناً واستمتع بالخدمة!",
    "eco_sub": "نؤمن بأن الخصوصية حق أصيل لكل إنسان. استخدم ZVPN مجاناً بالكامل عبر تجميع النقاط اليومية التي لا تنتهي صلاحيتها أبداً.",
    "eco_ad_title": "اختصار روابط الرعاة",
    "eco_ad_desc": "قم باختصار أو زيارة رابط الراعي واكسب +15 نقطة مجانية تُضاف لرصيدك فور العودة للموقع.",
    "eco_streak_title": "مكافأة الدخول اليومي المتتالي",
    "eco_streak_desc": "افتح التطبيق يومياً لمضاعفة حوافزك. اربح ما يصل إلى 50 نقطة كل يوم مجاناً.",
    "eco_ref_title": "دعوة الأصدقاء الفيروسية",
    "eco_ref_desc": "شارك كود الإحالة الخاص بك مع أصدقائك. ستحصل أنت وصديقك على 50 نقطة مكافأة فورية عند التفعيل.",
    "price_badge": "خطط دفع مرنة",
    "price_title": "اختر باقة حماية الـ VIP المناسبة لك",
    "price_sub": "جميع الباقات تتيح لك الوصول الكامل لـ ${serversFormatted}+ خادم، وأكثر من 18 بروتوكولاً فائق التخفي، ووضع الألعاب، بدون قيود ومع ضمان استرجاع 30 يوماً.",
    "plan_w_title": "الأسبوعي Pro",
    "plan_w_desc": "تجربة سريعة عالية الأداء، مثالية للسفر أو المناسبات الخاصة.",
    "plan_w_sub": "تُجدد كل 7 أيام",
    "plan_m_title": "الشهري VIP",
    "plan_m_desc": "مرونة كاملة وبدون أي التزامات سنوية طويلة الأجل.",
    "plan_m_sub": "كانت $9.99 — وفر 20%",
    "plan_y_title": "السنوي Ultimate",
    "plan_y_desc": "الباقة الملكية الأكثر طلباً للأمان المطلق ولاعبي الألعاب المحترفين.",
    "plan_y_sub": "ما يعادل 3.33$ شهرياً فقط!",
    "plan_best_tag": "الأكثر طلباً · وفر 58%",
    "plan_yp_title": "السنوي العائلي Plus",
    "plan_yp_desc": "مخصصة للعائلات وفرق العمل والمستخدمين المتقدمين.",
    "plan_yp_sub": "تتضمن 5 مفاتيح ترخيص مستقلة",
    "feat_all_servers": "أكثر من ${serversFormatted} خادم عالمي فائق السرعة",
    "feat_unlimited": "بيانات وتدفق فائق السرعة بدون أي حدود",
    "feat_gaming": "وضع الألعاب الاحترافي Esports وبنج منخفض",
    "feat_vless": "كافة البروتوكولات: VLESS Reality و Hy2 و WireGuard و 18+ نفقاً",
    "feat_devices": "أجهزة متزامنة غير محدودة",
    "feat_tor": "توجيه Tor Onion المزدوج وتمويه كامل ضد الـ DPI",
    "feat_support": "دعم فني مباشر على مدار الساعة",
    "feat_gaming_vip": "مجموعات خوادم VIP فائقة القرب للألعاب",
    "feat_tor_full": "الترسانة الكاملة: VLESS Reality + Hy2 + WireGuard + Tor",
    "feat_adblock": "سلاسل البروكسي المزدوجة + مانع إعلانات المتصفح",
    "feat_guarantee": "ضمان استرداد الأموال لمدة 30 يوماً",
    "feat_family": "5 تراخيص وحسابات مستقلة للعائلة",
    "feat_amnezia": "الوصول لكافة الـ 18+ بروتوكولاً لجميع الحسابات الـ 5",
    "feat_audit": "حزم AmneziaWG للتمويه الكامل وتعهد عدم السجلات",
    "btn_choose": "اختر الباقة",
    "btn_get_yearly": "احصل على السنوي Ultimate",
    "packs_title": "هل تفضل شحن رصيد نقاط فقط بدون اشتراك؟",
    "packs_sub": "اشترِ باقات نقاط رصيد لا تنتهي صلاحيتها أبداً بدون دفعات شهرية متكررة، واستخدمها وقتما تشاء.",
    "btn_buy_pts": "شراء النقاط",
    "act_badge": "بوابة التراخيص",
    "act_title": "التحقق من ترخيصك أو تفعيله",
    "act_sub": "هل قمت بالشراء مسبقاً أو تملك مفتاحاً؟ أدخل مفتاحك هنا للاطلاع على صلاحيته ورصيد النقاط.",
    "btn_verify_key": "تحقق من المفتاح",
    "dl_badge": "متعدد المنصات",
    "dl_title": "تحميل تطبيق ZVPN",
    "dl_sub": "الإصدار الرسمي المستقر متاح الآن للأندرويد بنقرة واحدة. تطبيقات الكمبيوتر في مرحلة تجريبية عامة.",
    "btn_dl_android": "تحميل ملف أندرويد (APK)",
    "modal_sub": "اختر وسيلة الدفع المفضلة لديك لاستلام مفتاح الترخيص الفوري الآن.",
    "form_email_lbl": "البريد الإلكتروني (لاستلام إيصال وبيانات الترخيص):",
    "form_account_lbl": "معرف الحساب أو الجهاز في تطبيق ZVPN (اختياري):",
    "summary_total": "الإجمالي المستحق:",
    "modal_security_notice": "اتصال مشفر 256-bit SSL آمن بالكامل. لا نقوم بتخزين أي بيانات بنكية.",
    "method_stripe_title": "بطاقة بنكية",
    "method_stripe_sub": "فيزا، ماستركارد، Apple Pay",
    "method_paypal_title": "بايبال (PayPal)",
    "method_paypal_sub": "دفع فوري وآمن",
    "method_crypto_title": "عملات رقمية (USDT)",
    "method_crypto_sub": "شبكات TRC20 و TON",
    "method_wallets_title": "فودافون كاش & أورنج كاش",
    "method_wallets_sub": "محافظ مصر الإلكترونية (ج.م)",
    "lbl_wallet_phone": "رقم محفظة كاش (فودافون 010 أو أورنج 012):",
    "ph_wallet_phone": "010xxxxxxxx أو 012xxxxxxxx (أو اتركه فارغاً لفتح رابط الدفع الموحد)",
    "hint_wallet_phone": "سحب فوري مباشر: تأكيد بطلب كود *9*1# لفودافون كاش، أو إشعار تطبيق أورنج كاش.",
    "footer_vodafone_cash": "فودافون كاش",
    "footer_orange_cash": "أورنج كاش",
    "modal_plan_badge": "إتمام الاشتراك والدفع",
    "btn_proceed_payment": "المتابعة إلى الدفع الآمن",
    "footer_col_proto": "البروتوكولات المدعومة",
    "footer_col_feat": "المميزات المتقدمة",
    "footer_col_legal": "القانونية والموثوقية",
    "footer_accepted_pay": "وسائل الدفع الآمنة والعملات الرقمية المقبولة",
    "method_vfcash_title": "فودافون كاش",
    "method_vfcash_sub": "محفظة 010 (دفع لحظي ج.م)",
    "method_orcash_title": "أورنج كاش",
    "method_orcash_sub": "محفظة 012 (دفع لحظي ج.م)",
    "lbl_wallet_phone_vf": "رقم محفظة فودافون كاش (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (أو اتركه فارغاً لفتح رابط الدفع الموحد)",
    "hint_wallet_phone_vf": "سحب فوري مباشر: اطلب كود *9*1# من خط فودافون وأدخل الرقم السري لتأكيد المعاملة.",
    "lbl_wallet_phone_or": "رقم محفظة أورنج كاش (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (أو اتركه فارغاً لفتح رابط الدفع الموحد)",
    "hint_wallet_phone_or": "سحب فوري مباشر: افتح تطبيق Orange Cash على هاتفك وقم بتأكيد طلب السحب المعلق.",
    "nav_signin": "تسجيل الدخول",
    "login_title": "تسجيل الدخول باستخدام جوجل",
    "login_sub": "سجل دخولك لمزامنة نقاطك بين الأندرويد والكمبيوتر، وعرض مفاتيح اشتراكاتك، والحصول على مكافآت الدخول اليومي.",
    "login_guarantee": "تشفير كامل 100% بدون أي سجلات. لا نطلب ولا نخزن أي كلمات مرور حساسة.",
    "acc_id_lbl": "معرف الحساب:",
    "acc_pts_lbl": "رصيد النقاط",
    "acc_pts_note": "صلاحية دائمة لا تنتهي",
    "btn_watch_ad_pts": "اختصار رابط (+15 نقطة)",
    "watch_ad_pts_txt": "اختصار رابط (+15 نقطة)",
    "win_smartscreen_tip": "🛡️ ظهرت نافذة حماية ويندوز؟ اضغط <b>More info</b> ثم <b>Run anyway</b>",
    "acc_streak_lbl": "تسجيل الدخول المتتالي",
    "acc_tier_lbl": "الباقة النشطة",
    "acc_ref_lbl": "كود الإحالة الخاص بك (+50 نقطة لكل صديق):",
    "acc_my_keys_title": "مفاتيح التفعيل الخاصة بي (للأندرويد والكمبيوتر)",
    "acc_redeem_title": "لديك مفتاح ترخيص؟ اربطه بهذا الحساب:",
    "btn_claim_streak": "استلام المكافأة",
    "btn_signout": "تسجيل الخروج",
    "btn_upgrade_account": "ترقية الباقة",
    "btn_copy": "نسخ",
    "btn_redeem": "تفعيل الكود",
    "login_or_alt": "أو الدخول السريع عبر معرف الحساب أو كود الترخيص",
    "btn_access": "دخول",
    "donate_badge": "صندوق دعم المجتمع",
    "donate_title": "ساهم في دعم خوادم وتطوير شبكة ZVPN",
    "donate_sub": "ساعدنا في تمويل البنية التحتية، وسرعات الخوادم العالية، وخوادم VLESS Reality الخفية، وحماية الخصوصية للجميع بدون سجلات. يمكنك إرسال الدعم مباشرة إلى أي من عناوين العملات الرقمية التالية:",
    "btn_copy_addr": "نسخ العنوان",
    "btn_show_qr": "رمز الباركود (QR)",
    "donate_footer_note": "جميع التبرعات بالعملات الرقمية تذهب مباشرة لتغطية تكاليف الخوادم وتطوير شبكة التخفي ضد الرقابة. شكراً لدعمكم المستمر!",
    "legal_title": "سياسة الخصوصية الصارمة والشروط لـ ZVPN",
    "dl_sub_platforms": "متوفر على كافة المنصات الرئيسية. الإصدار",
    "dl_win_desc": "ويندوز 10 / 11 — 64 بت",
    "dl_btn_win_msi": "تحميل مثبت ويندوز (.MSI)",
    "dl_linux_desc": "أوبونتو · دبيان · فيدورا · شامل",
    "dl_btn_linux_deb": "تحميل حزمة (.DEB)",
    "dl_btn_linux_tar": "نسخة محمولة (.tar.gz)",
    "dl_mac_desc": "ماك macOS 12 Monterey والإصدارات الأحدث",
    "badge_coming_soon": "قريباً",
    "btn_notify_ready": "أبلغني عند التوفر",
    "dl_android_desc": "أندرويد 8.0 فما فوق · ARM64 / x86_64",
    "btn_dl_apk": "تحميل ملف APK مباشر",
    "dl_ios_desc": "آيفون · آيباد · iOS 15+",
    "badge_app_store_review": "قيد مراجعة آبل",
    "dl_chrome_desc": "كروم · إيدج · بريف — تقنية MV3",
    "dl_btn_chrome_zip": "تحميل الإضافة (.zip)",
    "dl_btn_chrome_ext": "إضافة متصفح كروم",
    "dl_btn_mac_dmg": "نسخة الماك (DMG)",
    "dl_btn_linux_pkg": "نسخة لينكس (DEB)",
    "cli_quick_install_title": "التثبيت السريع عبر الطرفية (CMD / PowerShell / Bash)",
    "cli_no_browser": "بدون الحاجة لفتح المتصفح",
    "cli_desc": "يقوم بالتحميل التلقائي والتحقق من التوقيع الرقمي وتشغيل ZVPN فوراً عبر شبكة Cloudflare.",
    "pack_starter_title": "باقة المبتدئين",
    "pack_pro_title": "باقة المحترفين",
    "pack_ultra_title": "الخزنة الفائقة",
    "cfg_profile_title": "ملف السيرفر",
    "cfg_unlock_ad_title": "فتح مجاني عبر إعلان راعي",
    "cfg_unlock_ad_bonus": "+10 نقاط بونص",
    "cfg_unlock_ad_desc": "شاهد إعلاناً قصيراً لفتح وتحميل ملف تكوين السيرفر فوراً والحصول على 10 نقاط مكافأة.",
    "btn_unlock_ad": "مشاهدة الإعلان والتحميل مجاناً",
    "cfg_unlock_pts_title": "فتح فوري بالنقاط",
    "cfg_unlock_pts_balance": "رصيدك الحالي: 0 نقطة",
    "cfg_unlock_pts_desc": "خصم 5 نقاط فقط من رصيدك في ZVPN للتحميل المباشر بدون أي انتظار.",
    "btn_unlock_pts": "خصم 5 نقاط والتحميل الآن",
    "legal_sec1_title": "1. ضمان انعدام السجلات المطلق (Zero-Logs)",
    "legal_sec1_desc": "تعمل ZVPN بالكامل عبر سيرفرات طرفية تعتمد على الذاكرة العشوائية (RAM). نحن لا نسجل ولا نخزن: عناوين IP، طلبات التصفح، استعلامات DNS، أو كمية البيانات.",
    "legal_sec2_title": "2. معايير الأمان والتشفير العسكري",
    "legal_sec2_desc": "تتم حماية جميع الاتصالات بأقوى شفرات المصادقة بما في ذلك ChaCha20-Poly1305 و AES-256-GCM مع السرية الأمامية التامة (PFS).",
    "legal_sec3_title": "3. ضمان استرداد الأموال لمدة 30 يوماً",
    "legal_sec3_desc": "إذا لم تكن راضياً بنسبة 100% عن السرعة أو الحماية، تواصل مع فريق الدعم لدينا عبر itsbaask@gmail.com خلال 30 يوماً لاسترداد أموالك بالكامل.",
    "legal_sec4_title": "4. سياسة الاستخدام العادل",
    "legal_sec4_desc": "يُحظر استخدام الخدمة في هجمات حجب الخدمة الموزعة (DDoS)، إرسال البريد العشوائي التلقائي، أو أي أنشطة اختراق غير قانونية.",
    "btn_close": "إغلاق",
    "game_cluster_title": "زمن استجابة مجمعات الألعاب اللحظي",
    "game_ping_badge": "بينج TCP مباشر",
    "cluster_frankfurt": "فرانكفورت (وسط أوروبا)",
    "cluster_dubai": "دبي (مركز الشرق الأوسط)",
    "cluster_singapore": "سنغافورة (جنوب شرق آسيا)",
    "cluster_useast": "شرق الولايات المتحدة (فيرجينيا)",
    "login_google_badge": "هوية جوجل المعتمدة",
    "acc_google_linked": "مرتبط بحساب جوجل",
    "acc_keys_empty": "لا توجد مفاتيح اشتراك مشتراة حتى الآن.",
    "acc_tier_free": "الباقة المجانية",
    "acc_tier_no_exp": "بدون تاريخ انتهاء",
    "acc_btn_refresh": "↻ تحديث البيانات",
    "footer_brand_desc": "البنية التحتية الأقوى لحماية الخصوصية، شبكات Tor، وألعاب الرياضات الإلكترونية. مبنية على شبكة طرفية بدون سجلات وتشفير عصي على الحجب.",
    "footer_cloudflare_edge": "محمي عبر شبكة Cloudflare الطرفية · مشفر بتقنية WebCrypto",
    "footer_link_zerologs": "سياسة عدم الاحتفاظ بالسجلات",
    "footer_link_terms": "شروط الخدمة",
    "footer_link_refund": "سياسة الاسترجاع",
    "msg_key_copied": "تم نسخ مفتاح الترخيص بنجاح!",
    "msg_acc_refreshed": "تم تحديث بيانات الحساب بنجاح!",
    "msg_ad_pts_success": "🎉 مبروك! تمت إضافة +10 نقاط لرصيدك بنجاح!",
    "msg_streak_success": "🎉 تهانينا! حصلت على مكافأة الدخول المتتالي!",
    "msg_streak_already": "تمت المطالبة بمكافأة اليوم بالفعل. عُد غداً!",
    "msg_enter_license": "يرجى إدخال مفتاح الترخيص.",
    "msg_acc_id_copied": "تم نسخ معرف الحساب بنجاح!",
    "msg_ref_copied": "تم نسخ رابط الإحالة الخاص بك بنجاح!",
    "msg_signed_out": "تم تسجيل الخروج بنجاح.",
    "msg_invalid_email": "يرجى إدخال بريد إلكتروني صالح.",
    "msg_vf_invalid": "رقم محفظة فودافون كاش يجب أن يبدأ بـ 010 ومكون من 11 رقماً.",
    "msg_or_invalid": "رقم محفظة أورنج كاش يجب أن يبدأ بـ 012 ومكون من 11 رقماً.",
    "msg_wallet_pending": "تم إرسال الطلب! سيتم تأكيد المعاملة تلقائياً خلال دقائق بمجرد خصم المبلغ.",
    "msg_checkout_err": "خطأ في عملية الدفع: ",
    "msg_gateway_err": "فشل الاتصال ببوابة الدفع: ",
    "msg_addr_copied": "تم نسخ عنوان المحفظة بنجاح!",
    "msg_macos_soon": "تطبيق ZVPN لنظام ماك في مرحلة التجهيز النهائي. سيتوفر قريباً جداً!",
    "msg_ios_soon": "تطبيق ZVPN لنظام iOS قيد مراجعة متجر آبل. سيتوفر قريباً جداً!",
    "doc_title": "زد في بي إن – خصوصية فائقة، شبكات Tor، وألعاب الرياضات الإلكترونية",
    "pay_verified_badge": "✓ تم تأكيد عملية الدفع بنجاح",
    "spot_stripe_desc": "بطاقة بنكية معتمدة دولياً (Visa, Mastercard, Apple Pay, Google Pay) مشفرة ومؤمنة عبر بوابة Stripe العالمية",
    "spot_paypal_desc": "دفع فوري سريع وآمن عبر حساب بايبال (PayPal) بضمان وحماية المشتري الكاملة",
    "spot_crypto_desc": "دفع مباشر بالعملات الرقمية (USDT TRC20/TON, Bitcoin, ETH) عبر NOWPayments بدون قيود بنكية",
    "spot_vfcash_desc": "محفظة فودافون كاش (010) • سحب فوري مباشر بالجنيه المصري بسعر البنك اللحظي (تأكيد بكود *9*1#)",
    "spot_orcash_desc": "محفظة أورنج كاش (012) • سحب فوري مباشر بالجنيه المصري بسعر البنك اللحظي (تأكيد عبر تطبيق Orange Cash)",
    "spot_egp_rate_prefix": "🏦 سعر الصرف البنكي اللحظي:",
    "ph_email": "name@example.com",
    "ph_account": "dev_xxxx أو اتركه فارغاً",
    "footer_link_gaming": "وضع الألعاب الاحترافي",
    "footer_link_economy": "نظام النقاط المجانية",
    "footer_link_activate": "التحقق من التراخيص",
    "footer_link_pricing": "اشتراكات الـ VIP",
    "footer_link_download": "تحميل التطبيق",
    "footer_link_privacy": "سياسة الخصوصية",
    "footer_link_canary": "بيان الشفافية (Warrant Canary)",
    "dl_ios_coming_soon": "متجر App Store — قريباً"
  },
  "es": {
    "nav_api": "API Socios",
    "api_badge": "API Empresarial",
    "api_title": "API Directa de Servidores — $50/mes",
    "api_desc": "Obtén todos los ${serversFormatted}+ servidores verificados en ${totalCountries} países directamente en tu app o infraestructura. Tu clave API privada se genera automáticamente solo tras verificar el pago.",
    "api_feat_1": "Acceso total a ${serversFormatted}+ servidores activos (Free, Premium y Premium+)",
    "api_feat_2": "Sincronización automática cada 6 horas desde las fuentes",
    "api_feat_3": "Filtra por país, protocolo y límite (hasta 30,000 nodos)",
    "api_feat_4": "Clave API privada instantánea (zvpn_api_...) tras el pago",
    "api_cta_btn": "Suscribirse a la API — $50/mes",
    "api_note": "Clave activa 30 días • Activación inmediata",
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
    "hero_sub": "Túneles de sigilo de nivel empresarial impulsados por Tor Onion, VLESS Reality y Hysteria 2. Enrutamiento de esports con latencia ultrabaja y economía de puntos sin costo.",
    "hero_cta_buy": "Comprar Licencia",
    "hero_cta_explore": "Ver Tecnologías",
    "hero_cta_activate": "Activar Licencia",
    "stat_servers_lbl": "Nodos de Alta Velocidad",
    "stat_countries_lbl": "Países y Regiones",
    "stat_speed_lbl": "Velocidad de Enlace",
    "stat_latency_lbl": "Latencia Esports (Ping)",
    "lic_issued_title": "Tu Clave de Licencia ZVPN",
    "lic_issued_sub": "Copia esta clave e ingrésala en la app ZVPN en Android o PC para desbloquear acceso VIP ilimitado de inmediato.",
    "lic_btn_copy": "Copiar Clave",
    "lic_btn_verify": "Verificar Estado",
    "demo_badge": "Motor WebCrypto en Tiempo Real",
    "demo_title": "Escribe y Observa el Cifrado AES-256",
    "demo_sub": "Prueba en vivo la criptografía de grado militar que protege cada paquete de datos antes de salir de tu dispositivo.",
    "demo_raw_lbl": "Texto Sin Formato",
    "demo_enc_lbl": "Cifrado AES-256-GCM",
    "proto_badge": "Pila de Protocolos",
    "proto_title": "Diseñado para Vencer Cualquier Cortafuegos",
    "proto_sub": "Supera la censura más estricta con protocolos resistentes a la inspección profunda de paquetes (DPI).",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Imita el tráfico TLS legítimo hacia servidores populares, haciéndolo indistinguible del tráfico web normal.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Protocolo basado en QUIC optimizado para conexiones inestables o con alta pérdida de paquetes.",
    "proto_tor_title": "Enrutamiento Onion Tor",
    "proto_tor_desc": "Túneles de triple salto con soporte para puentes Snowflake y obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Rendimiento criptográfico moderno con encabezados ofuscados para prevenir el bloqueo por DPI.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "Diseñado para pasar a través de CDN globales como Cloudflare sin revelar la IP del servidor.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Estándar moderno de cifrado AEAD con soporte para plugins SIP003.",
    "proto_psiphon_title": "Túnel Psiphon Multicapa",
    "proto_psiphon_desc": "Red de conmutación por error automatizada que alterna entre SSH, OSSH y HTTP ofuscado.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "Emulación SSL VPN de nivel corporativo para compatibilidad total con redes restringidas.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "Aceleración de desbordamiento en el kernel de Linux para máxima velocidad.",
    "proto_chain_title": "Cadenas de Proxy Multi-Salto",
    "proto_chain_desc": "Encadena múltiples protocolos para máxima redundancia y anonimato.",
    "game_badge": "Acelerador de Deportes Electrónicos",
    "game_title": "Latencia Ultrabaja para Gaming",
    "game_sub": "Enrutamiento de paquetes optimizado para gamers competitivos con afinidad de núcleo y búferes UDP dedicados.",
    "game_f1": "Priorización Kernel UDP",
    "game_f2": "Enrutamiento Directo a Servidores de Juegos",
    "game_f3": "Protección contra DDoS en Tiempo Real",
    "game_f4": "Telemetría de Ping y Jitter en Vivo",
    "eco_badge": "Economía Sin Costo",
    "eco_title": "Puntos Gratuitos Ilimitados",
    "eco_sub": "Disfruta de protección VPN de alta gama sin gastar un centavo acumulando puntos diarios.",
    "eco_ad_title": "Recompensas por Anuncios",
    "eco_ad_desc": "Mira anuncios opcionales y recibe 20 puntos por cada uno de inmediato.",
    "eco_streak_title": "Rachas Diarias",
    "eco_streak_desc": "Inicia sesión todos los días para multiplicar tus recompensas hasta 50 puntos diarios.",
    "eco_ref_title": "Programa de Referidos",
    "eco_ref_desc": "Invita a tus amigos y gana 50 puntos cada vez que uno use tu código.",
    "price_badge": "Planes Flexibles",
    "price_title": "Elige Tu Plan VIP",
    "price_sub": "Desbloquea todos los servidores, protocolos de última generación y velocidad ilimitada con garantía de 30 días.",
    "plan_w_title": "Semanal Pro",
    "plan_w_desc": "Prueba de alta velocidad a corto plazo. Ideal para viajes o eventos.",
    "plan_w_sub": "Facturado semanalmente",
    "plan_m_title": "Mensual VIP",
    "plan_m_desc": "La opción más popular para navegación segura y streaming diario.",
    "plan_m_sub": "Facturado mensualmente",
    "plan_y_title": "Anual Ultimate",
    "plan_y_desc": "El mejor valor para protección continua en todos tus dispositivos.",
    "plan_y_sub": "Facturado anualmente ($39.99/año)",
    "plan_best_tag": "Mejor Valor",
    "plan_yp_title": "Anual Plus Familiar",
    "plan_yp_desc": "Acceso total para toda la familia con soporte premium 24/7.",
    "plan_yp_sub": "Facturado anualmente ($59.99/año)",
    "feat_all_servers": "Acceso a ${serversFormatted} Servidores Globales",
    "feat_unlimited": "Ancho de Banda y Velocidad Ilimitados",
    "feat_gaming": "Modo Gaming y Aceleración Esports",
    "feat_vless": "Protocolos VLESS, Hysteria 2 y WireGuard",
    "feat_devices": "Dispositivos Ilimitados Simultáneos",
    "feat_tor": "Puentes Tor y Enrutamiento Onion",
    "feat_support": "Soporte Técnico Prioritario 24/7",
    "feat_gaming_vip": "Servidores de Gaming VIP Dedicados",
    "feat_tor_full": "Modo Tor Completo con Puentes Snowflake",
    "feat_adblock": "Bloqueador de Anuncios y Rastreadores",
    "feat_guarantee": "Garantía de Devolución de 30 Días",
    "feat_family": "Hasta 10 Conexiones Familiares",
    "feat_amnezia": "Soporte Exclusivo AmneziaWG",
    "feat_audit": "Reporte Semanal de Seguridad Personalizado",
    "btn_choose": "Elegir Plan",
    "btn_get_yearly": "Obtener Plan Anual",
    "packs_title": "Paquetes de Puntos Adicionales",
    "packs_sub": "Recarga puntos al instante para desbloquear funciones avanzadas.",
    "btn_buy_pts": "Comprar Puntos",
    "act_badge": "Verificación Instantánea",
    "act_title": "Activar Clave de Licencia",
    "act_sub": "¿Compraste una clave o recibiste un código promocional? Ingrésalo aquí para verificarlo.",
    "btn_verify_key": "Verificar y Activar",
    "dl_badge": "Descarga Gratuita",
    "dl_title": "Descargar Z VPN",
    "dl_sub": "Disponible para todas las plataformas principales.",
    "btn_dl_android": "Descargar APK",
    "modal_sub": "Pago Seguro Cifrado de Extremo a Extremo",
    "form_email_lbl": "Correo Electrónico (para recibir la clave)",
    "form_account_lbl": "ID de Cuenta / Dispositivo (Opcional)",
    "summary_total": "Total a Pagar:",
    "Due": "Pago inmediato",
    "modal_security_notice": "Cifrado SSL de 256 bits. Licencia generada al instante tras la confirmación.",
    "method_stripe_title": "Tarjeta Bancaria",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Pago Seguro",
    "method_crypto_title": "Criptomonedas (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Billeteras Móviles de Egipto (EGP)",
    "lbl_wallet_phone": "Número de Billetera Móvil (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx o 012xxxxxxxx (o déjalo en blanco)",
    "hint_wallet_phone": "Débito directo: Vodafone marca *9*1#, o confirma en la app de Orange Cash.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "PAGO DE SUSCRIPCIÓN",
    "btn_proceed_payment": "Proceder al Pago Seguro",
    "footer_col_proto": "Protocolos",
    "footer_col_feat": "Características",
    "footer_col_legal": "Legal y Confianza",
    "footer_accepted_pay": "Métodos de Pago Seguros Aceptados",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "Billetera Móvil (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "Billetera Móvil (EGP)",
    "lbl_wallet_phone_vf": "Número de Vodafone Cash (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (o déjalo en blanco)",
    "hint_wallet_phone_vf": "Débito directo: marca *9*1# e ingresa tu PIN para autorizar.",
    "lbl_wallet_phone_or": "Número de Orange Cash (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (o déjalo en blanco)",
    "hint_wallet_phone_or": "Débito directo: abre la app de Orange Cash y aprueba la solicitud.",
    "nav_signin": "Iniciar Sesión",
    "login_title": "Accede a Tu Cuenta ZVPN",
    "login_sub": "Sincroniza tus licencias, puntos y favoritos en todos tus dispositivos.",
    "login_guarantee": "Privacidad garantizada bajo estricta política de cero registros.",
    "acc_id_lbl": "ID de Cuenta:",
    "ID": "ID",
    "acc_pts_lbl": "Balance de Puntos:",
    "acc_pts_note": "Usa puntos para conectar o desbloquear funciones exclusivas.",
    "acc_streak_lbl": "Racha Diaria:",
    "acc_tier_lbl": "Nivel de Membresía:",
    "acc_ref_lbl": "Código de Referido:",
    "acc_my_keys_title": "Mis Claves de Licencia:",
    "acc_redeem_title": "Canjear Código:",
    "Account": "Cuenta",
    "btn_claim_streak": "Reclamar Racha Diaria",
    "btn_signout": "Cerrar Sesión",
    "btn_upgrade_account": "Actualizar a VIP",
    "btn_copy": "Copiar",
    "btn_redeem": "Canjear",
    "login_or_alt": "O ACCEDE MEDIANTE CUENTA / CLAVE",
    "btn_access": "Acceder",
    "donate_badge": "Apoya la Red",
    "donate_title": "Donaciones en Criptomonedas",
    "donate_sub": "Tus donaciones financian directamente nuestros enlaces de servidores globales.",
    "addresses": "direcciones",
    "btn_copy_addr": "Copiar Dirección",
    "btn_show_qr": "Código QR",
    "donate_footer_note": "Todas las donaciones en criptomonedas se destinan al mantenimiento de la infraestructura.",
    "legal_title": "Política de Privacidad Estricta y Términos",
    "hub_badge": "⚡ PERFILES DE CONFIGURACIÓN DIRECTOS (.OVPN / WIREGUARD)",
    "hub_title": "Descargar Configuraciones de Servidores de Alta Velocidad",
    "hub_sub": "Descargue perfiles independientes para OpenVPN, WireGuard y clientes VLESS. Desbloquee cualquier servidor con puntos o viendo un anuncio.",
    "hub_open_all": "Explorar los todos los ${serversFormatted} servidores en el Hub Dedicado →",
    "nav_configs": "Servidores",
    "modal_cfg_desc": "Elija cómo desea desbloquear este archivo de configuración cifrado:",
    "watch_ad_pts_txt": "Ver Anuncio (+10 Pts)",
    "btn_watch_ad_pts": "Ver Anuncio (+10 Pts)",
    "win_smartscreen_tip": "🛡️ ¿Aparece Windows SmartScreen? Haga clic en <b>Más información</b> ➔ <b>Ejecutar de todas formas</b>",
    "dl_sub_platforms": "Disponible en todas las plataformas principales. Versión",
    "dl_win_desc": "Windows 10 / 11 — 64 bits",
    "dl_btn_win_msi": "Descargar Instalador .MSI",
    "dl_linux_desc": "Ubuntu · Debian · Fedora · Universal",
    "dl_btn_linux_deb": "Descargar .DEB",
    "dl_btn_linux_tar": "Portable (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey y posterior",
    "badge_coming_soon": "Próximamente",
    "btn_notify_ready": "Avisarme cuando esté listo",
    "dl_android_desc": "Android 8.0+ · ARM64 / x86_64",
    "btn_dl_apk": "Descargar APK Directo",
    "dl_ios_desc": "iPhone · iPad · iOS 15+",
    "badge_app_store_review": "En Revisión de App Store",
    "dl_chrome_desc": "Chrome · Edge · Brave — MV3",
    "dl_btn_chrome_zip": "Descargar Extensión (.zip)",
    "dl_btn_chrome_ext": "Extensión Web de Chrome",
    "dl_btn_mac_dmg": "macOS (Paquete DMG)",
    "dl_btn_linux_pkg": "Linux (Paquete DEB)",
    "cli_quick_install_title": "Instalación Rápida por Terminal (CMD / PowerShell / Bash)",
    "cli_no_browser": "Sin necesidad de navegador",
    "cli_desc": "Descarga, verifica sumas de comprobación e inicia ZVPN automáticamente mediante Cloudflare.",
    "pack_starter_title": "Paquete Inicial",
    "pack_pro_title": "Impulso Pro",
    "pack_ultra_title": "Bóveda Ultra",
    "cfg_profile_title": "Perfil de Servidor",
    "cfg_unlock_ad_title": "Desbloqueo Gratis con Anuncio",
    "cfg_unlock_ad_bonus": "+10 PUNTOS DE BONO",
    "cfg_unlock_ad_desc": "Mire un breve anuncio para desbloquear de inmediato este servidor y recibir 10 puntos extra.",
    "btn_unlock_ad": "Ver Anuncio y Descargar Gratis",
    "cfg_unlock_pts_title": "Desbloqueo Instantáneo con Puntos",
    "cfg_unlock_pts_balance": "Su Saldo: 0 pts",
    "cfg_unlock_pts_desc": "Deduce 5 puntos de su saldo ZVPN para descargar sin esperas.",
    "btn_unlock_pts": "Deducir 5 Puntos y Descargar",
    "legal_sec1_title": "1. Garantía Absoluta de Cero Registros",
    "legal_sec1_desc": "ZVPN opera puramente en servidores RAM. NO registramos ni guardamos direcciones IP, consultas DNS ni tráfico.",
    "legal_sec2_title": "2. Estándares de Seguridad Criptográfica",
    "legal_sec2_desc": "Todas las conexiones están protegidas por ChaCha20-Poly1305 y AES-256-GCM con confidencialidad directa perfecta.",
    "legal_sec3_title": "3. Garantía de Devolución de 30 Días",
    "legal_sec3_desc": "Si no está 100% satisfecho, contacte a itsbaask@gmail.com dentro de los 30 días para un reembolso total.",
    "legal_sec4_title": "4. Política de Uso Aceptable",
    "legal_sec4_desc": "Los usuarios no deben participar en ataques DDoS, envío de spam o intrusiones no autorizadas.",
    "btn_close": "Cerrar",
    "game_cluster_title": "Latencia en Vivo de Servidores de Juegos",
    "game_ping_badge": "Ping TCP en Vivo",
    "cluster_frankfurt": "Fráncfort (Europa Central)",
    "cluster_dubai": "Dubái (Centro MENA)",
    "cluster_singapore": "Singapur (Sudeste Asiático)",
    "cluster_useast": "Este de EE.UU. (Virginia)",
    "login_google_badge": "IDENTIDAD GOOGLE",
    "acc_google_linked": "Vinculado con Google",
    "acc_keys_empty": "Aún no hay licencias compradas.",
    "acc_tier_free": "NIVEL GRATIS",
    "acc_tier_no_exp": "Sin Caducidad",
    "acc_btn_refresh": "↻ Actualizar",
    "footer_brand_desc": "La infraestructura definitiva para privacidad, Tor y deportes electrónicos. Red sin registros y túneles resistentes a la censura.",
    "footer_cloudflare_edge": "Protegido por Cloudflare Edge · Cifrado por WebCrypto",
    "footer_link_zerologs": "Política de Cero Registros",
    "footer_link_terms": "Términos del Servicio",
    "footer_link_refund": "Política de Reembolso",
    "msg_key_copied": "¡Clave copiada al portapapeles!",
    "msg_acc_refreshed": "¡Datos de la cuenta actualizados!",
    "msg_ad_pts_success": "🎉 ¡Felicidades! ¡Se han añadido +10 puntos a su saldo!",
    "msg_streak_success": "🎉 ¡Felicidades! ¡Bono de racha diaria reclamado!",
    "msg_streak_already": "Ya reclamado hoy. ¡Vuelve mañana!",
    "msg_enter_license": "Por favor, introduzca una clave de licencia.",
    "msg_acc_id_copied": "¡ID de cuenta copiado al portapapeles!",
    "msg_ref_copied": "¡Enlace de referido copiado!",
    "msg_signed_out": "Sesión cerrada correctamente.",
    "msg_invalid_email": "Por favor, introduzca un correo electrónico válido.",
    "msg_vf_invalid": "El número de Vodafone Cash debe comenzar con 010 y tener 11 dígitos.",
    "msg_or_invalid": "El número de Orange Cash debe comenzar con 012 y tener 11 dígitos.",
    "msg_wallet_pending": "¡Pago enviado! La transacción se confirmará automáticamente en unos minutos.",
    "msg_checkout_err": "Error en el pago: ",
    "msg_gateway_err": "Fallo en la pasarela de pago: ",
    "msg_addr_copied": "¡Dirección de billetera copiada!",
    "msg_macos_soon": "ZVPN para macOS está en fase final de empaquetado. ¡Disponible muy pronto!",
    "msg_ios_soon": "ZVPN para iOS está en revisión de Apple App Store. ¡Disponible muy pronto!",
    "doc_title": "Z VPN – Privacidad de Próxima Generación, Tor y Gaming",
    "pay_verified_badge": "✓ Pago Verificado Exitosamente",
    "spot_stripe_desc": "Tarjetas Globales (Visa, Mastercard, Apple Pay, Google Pay) seguras vía Stripe 256-bit SSL",
    "spot_paypal_desc": "Pago instantáneo en 1 clic con garantía oficial de Protección al Comprador de PayPal",
    "spot_crypto_desc": "Pago directo con criptomonedas (USDT TRC20/TON, Bitcoin y ETH) vía NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) • Débito directo en EGP a tasa bancaria en vivo (Confirmar con *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) • Débito directo en EGP a tasa bancaria en vivo (Confirmar en app Orange Cash)",
    "spot_egp_rate_prefix": "🏦 Tasa oficial en vivo:",
    "ph_email": "tu@ejemplo.com",
    "ph_account": "ej. dev_xxxx o dejar en blanco",
    "footer_link_gaming": "Modo Gaming Pro",
    "footer_link_economy": "Sistema de Puntos Gratis",
    "footer_link_activate": "Verificación de Licencia",
    "footer_link_pricing": "Suscripciones VIP",
    "footer_link_download": "Descargar Aplicación",
    "footer_link_privacy": "Política de Privacidad",
    "footer_link_canary": "Declaración de Transparencia",
    "dl_ios_coming_soon": "App Store — Próximamente"
  },
  "fr": {
    "nav_api": "API Partenaire",
    "api_badge": "API Entreprise",
    "api_title": "API Directe des Serveurs — 50$/mois",
    "api_desc": "Récupérez les ${serversFormatted}+ serveurs vérifiés dans ${totalCountries} pays directement dans votre application. Votre clé API privée est générée uniquement après paiement vérifié.",
    "api_feat_1": "Accès complet aux ${serversFormatted}+ serveurs actifs (Free, Premium, Premium+)",
    "api_feat_2": "Synchronisation automatique toutes les 6 heures",
    "api_feat_3": "Filtre par pays, protocole et limite (jusqu’à 30 000 nœuds)",
    "api_feat_4": "Clé API privée instantanée (zvpn_api_...) après paiement",
    "api_cta_btn": "S’abonner à l’API — 50$/mois",
    "api_note": "Clé active 30 jours • Activation immédiate",
    "nav_protocols": "Protocoles",
    "nav_gaming": "Gaming",
    "nav_economy": "Points Gratuits",
    "nav_pricing": "Tarifs",
    "nav_downloads": "Téléchargements",
    "nav_activate": "Activer la Clé",
    "nav_donate": "Soutien",
    "btn_get_zvpn": "Commencer",
    "hero_badge": "${serversFormatted}+ Nœuds Actifs",
    "hero_title": "Immunité Numérique Totale. <br><span class='highlight'>Zéro Log. Garanti.</span>",
    "hero_sub": "Tunnels furtifs de niveau entreprise propulsés par Tor Onion, VLESS Reality et Hysteria 2. Routage esports ultra-rapide et système de points gratuit.",
    "hero_cta_buy": "Acheter une Licence",
    "hero_cta_explore": "Découvrir la Technologie",
    "hero_cta_activate": "Activer une Clé",
    "stat_servers_lbl": "Nœuds Haute Vitesse",
    "stat_countries_lbl": "Pays & Régions",
    "stat_speed_lbl": "Débit des Serveurs",
    "stat_latency_lbl": "Latence Esports (Ping)",
    "lic_issued_title": "Votre Clé de Licence ZVPN",
    "lic_issued_sub": "Copiez cette clé et collez-la dans l'application ZVPN sur Android ou PC pour débloquer l'accès VIP immédiat.",
    "lic_btn_copy": "Copier la Clé",
    "lic_btn_verify": "Vérifier le Statut",
    "demo_badge": "Moteur WebCrypto en Direct",
    "demo_title": "Tapez et Observez le Chiffrement AES-256",
    "demo_sub": "Testez en temps réel le chiffrement de niveau militaire qui protège chaque paquet avant de quitter votre appareil.",
    "demo_raw_lbl": "Texte Clair",
    "demo_enc_lbl": "Chiffré en AES-256-GCM",
    "proto_badge": "Protocoles Supportés",
    "proto_title": "Conçu pour Dépasser Tous les Pare-Feux",
    "proto_sub": "Contournez la censure la plus stricte grâce à des protocoles résistants à l'inspection approfondie (DPI).",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Imite le trafic TLS vers des sites populaires, rendant votre connexion impossible à distinguer du trafic web ordinaire.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Protocole basé sur QUIC optimisé pour les réseaux instables avec perte de paquets.",
    "proto_tor_title": "Routage en Oignon Tor",
    "proto_tor_desc": "Tunnels à triple saut avec prise en charge des ponts Snowflake et obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Performances cryptographiques modernes avec en-têtes obfusqués contre le blocage DPI.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "Conçu pour traverser les CDN mondiaux comme Cloudflare sans exposer l'adresse réelle du serveur.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Standard moderne de chiffrement AEAD avec support complet des plugins SIP003.",
    "proto_psiphon_title": "Tunnel Multicouche Psiphon",
    "proto_psiphon_desc": "Système de basculement automatique entre SSH, OSSH et HTTP obfusqué.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "Émulation SSL VPN d'entreprise pour une compatibilité parfaite sur réseaux stricts.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "Accélération matérielle dans le noyau Linux pour une vitesse de pointe.",
    "proto_chain_title": "Chaînes de Proxy Multi-Sauts",
    "proto_chain_desc": "Combinez plusieurs protocoles en cascade pour un anonymat maximal.",
    "game_badge": "Accélérateur Esports",
    "game_title": "Latence Ultra-Basse pour le Gaming",
    "game_sub": "Routage optimisé pour les joueurs compétitifs avec affinité processeur et tampons UDP dédiés.",
    "game_f1": "Priorité Kernel UDP",
    "game_f2": "Routage Direct Serveurs de Jeux",
    "game_f3": "Protection Anti-DDoS Temps Réel",
    "game_f4": "Télémétrie Ping & Jitter en Direct",
    "eco_badge": "Économie Sans Frais",
    "eco_title": "Points Gratuits et Illimités",
    "eco_sub": "Profitez d'une protection VPN haut de gamme sans dépenser un centime grâce aux points quotidiens.",
    "eco_ad_title": "Récompenses Publicitaires",
    "eco_ad_desc": "Regardez des annonces facultatives et recevez 20 points instantanément.",
    "eco_streak_title": "Série Quotidienne",
    "eco_streak_desc": "Connectez-vous chaque jour pour multiplier vos gains jusqu'à 50 points par jour.",
    "eco_ref_title": "Programme de Parrainage",
    "eco_ref_desc": "Invitez vos amis et recevez 50 points dès qu'ils utilisent votre lien.",
    "price_badge": "Offres Flexibles",
    "price_title": "Choisissez Votre Plan VIP",
    "price_sub": "Débloquez tous les serveurs, protocoles de pointe et vitesse illimitée avec garantie satisfait ou remboursé de 30 jours.",
    "plan_w_title": "Hebdomadaire Pro",
    "plan_w_desc": "Essai haute vitesse court terme. Idéal pour voyages et événements.",
    "plan_w_sub": "Facturé chaque semaine",
    "plan_m_title": "Mensuel VIP",
    "plan_m_desc": "Le choix le plus populaire pour navigation sécurisée et streaming.",
    "plan_m_sub": "Facturé chaque mois",
    "plan_y_title": "Annuel Ultime",
    "plan_y_desc": "Le meilleur rapport qualité-prix pour une protection continue sur tous vos appareils.",
    "plan_y_sub": "Facturé annuellement (39,99 $/an)",
    "plan_best_tag": "Meilleure Offre",
    "plan_yp_title": "Annuel Plus Famille",
    "plan_yp_desc": "Accès complet pour toute la famille avec assistance prioritaire 24/7.",
    "plan_yp_sub": "Facturé annuellement (59,99 $/an)",
    "feat_all_servers": "Accès à 16 000+ Serveurs Mondiaux",
    "feat_unlimited": "Bande Passante & Vitesse Illimitées",
    "feat_gaming": "Mode Gaming & Accélération Esports",
    "feat_vless": "Protocoles VLESS, Hysteria 2 & WireGuard",
    "feat_devices": "Appareils Illimités en Simultané",
    "feat_tor": "Ponts Tor & Routage en Oignon",
    "feat_support": "Support Client Dédié 24/7",
    "feat_gaming_vip": "Serveurs Gaming VIP Dédiés",
    "feat_tor_full": "Mode Tor Complet avec Ponts Snowflake",
    "feat_adblock": "Bloqueur de Publicités & Traceurs",
    "feat_guarantee": "Garantie de Remboursement 30 Jours",
    "feat_family": "Jusqu'à 10 Connexions Simultanées",
    "feat_amnezia": "Support Exclusif AmneziaWG",
    "feat_audit": "Rapport Hebdomadaire de Sécurité",
    "btn_choose": "Choisir ce Plan",
    "btn_get_yearly": "Prendre l'Abonnement Annuel",
    "packs_title": "Packs de Points Supplémentaires",
    "packs_sub": "Rechargez vos points immédiatement pour débloquer des fonctionnalités.",
    "btn_buy_pts": "Acheter des Points",
    "act_badge": "Vérification Instantanée",
    "act_title": "Activer une Clé de Licence",
    "act_sub": "Vous avez acheté une clé ou reçu un code promo ? Saisissez-le ici pour l'activer.",
    "btn_verify_key": "Vérifier & Activer",
    "dl_badge": "Téléchargement Gratuit",
    "dl_title": "Télécharger Z VPN",
    "dl_sub": "Disponible sur toutes les plateformes principales.",
    "btn_dl_android": "Télécharger l'APK",
    "modal_sub": "Paiement Sécurisé Chiffré de Bout en Bout",
    "form_email_lbl": "Adresse Email (pour recevoir votre clé)",
    "form_account_lbl": "ID de Compte / Appareil (Optionnel)",
    "summary_total": "Total à Payer :",
    "Due": "Paiement immédiat",
    "modal_security_notice": "Chiffrement SSL 256 bits. Clé de licence émise automatiquement après confirmation.",
    "method_stripe_title": "Carte Bancaire",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Paiement Sécurisé",
    "method_crypto_title": "Cryptomonnaies (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Portefeuilles Mobiles Égypte (EGP)",
    "lbl_wallet_phone": "Numéro de Portefeuille Mobile (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx ou 012xxxxxxxx (ou laisser vide)",
    "hint_wallet_phone": "Débit direct: Vodafone composez *9*1#, ou confirmez dans l'application Orange Cash.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "VALIDATION DU FORFAIT",
    "btn_proceed_payment": "Procéder au Paiement Sécurisé",
    "footer_col_proto": "Protocoles",
    "footer_col_feat": "Fonctionnalités",
    "footer_col_legal": "Légal et Sécurité",
    "footer_accepted_pay": "Moyens de Paiement Sécurisés Acceptés",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "Portefeuille Mobile (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "Portefeuille Mobile (EGP)",
    "lbl_wallet_phone_vf": "Numéro Vodafone Cash (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (ou laisser vide)",
    "hint_wallet_phone_vf": "Débit direct: composez *9*1# et entrez votre code PIN.",
    "lbl_wallet_phone_or": "Numéro Orange Cash (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (ou laisser vide)",
    "hint_wallet_phone_or": "Débit direct: ouvrez l'app Orange Cash et confirmez la demande.",
    "nav_signin": "Connexion",
    "login_title": "Accédez à Votre Compte ZVPN",
    "login_sub": "Synchronisez vos licences, points et favoris sur tous vos appareils.",
    "login_guarantee": "Confidentialité totale garantie sans aucun enregistrement de données.",
    "acc_id_lbl": "ID de Compte :",
    "ID": "ID",
    "acc_pts_lbl": "Solde de Points :",
    "acc_pts_note": "Utilisez vos points pour vous connecter ou débloquer des fonctionnalités VIP.",
    "acc_streak_lbl": "Série Quotidienne :",
    "acc_tier_lbl": "Niveau d'Abonnement :",
    "acc_ref_lbl": "Code de Parrainage :",
    "acc_my_keys_title": "Mes Clés de Licence :",
    "acc_redeem_title": "Utiliser un Code :",
    "Account": "Compte",
    "btn_claim_streak": "Récupérer la Récompense Quotidienne",
    "btn_signout": "Déconnexion",
    "btn_upgrade_account": "Passer en VIP",
    "btn_copy": "Copier",
    "btn_redeem": "Valider",
    "login_or_alt": "OU ACCÉDER VIA COMPTE / CLÉ",
    "btn_access": "Accéder",
    "donate_badge": "Soutenir le Réseau",
    "donate_title": "Dons en Cryptomonnaies",
    "donate_sub": "Vos contributions financent directement les serveurs et le matériel mondial.",
    "addresses": "adresses",
    "btn_copy_addr": "Copier l'Adresse",
    "btn_show_qr": "Afficher le QR Code",
    "donate_footer_note": "Tous les dons en crypto soutiennent directement l'expansion de l'infrastructure.",
    "legal_title": "Politique de Confidentialité Stricte & Conditions",
    "hub_badge": "⚡ PROFILS DE CONFIGURATION DIRECTS (.OVPN / WIREGUARD)",
    "hub_title": "Télécharger les Configurations de Serveurs Haute Vitesse",
    "hub_sub": "Téléchargez des profils autonomes pour OpenVPN, WireGuard et VLESS. Débloquez instantanément avec des points ou une courte annonce.",
    "hub_open_all": "Explorer les ${serversFormatted} serveurs dans le Hub Dédié →",
    "nav_configs": "Serveurs",
    "modal_cfg_desc": "Choisissez comment débloquer ce fichier de configuration chiffré :",
    "watch_ad_pts_txt": "Voir Pub (+10 Pts)",
    "btn_watch_ad_pts": "Voir Pub (+10 Pts)",
    "win_smartscreen_tip": "🛡️ Alerte Windows SmartScreen ? Cliquez sur <b>Informations complémentaires</b> ➔ <b>Exécuter quand même</b>",
    "dl_sub_platforms": "Disponible sur toutes les plateformes principales. Version",
    "dl_win_desc": "Windows 10 / 11 — 64 bits",
    "dl_btn_win_msi": "Télécharger l'installateur .MSI",
    "dl_linux_desc": "Ubuntu · Debian · Fedora · Universel",
    "dl_btn_linux_deb": "Télécharger .DEB",
    "dl_btn_linux_tar": "Portable (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey et ultérieur",
    "badge_coming_soon": "Bientôt disponible",
    "btn_notify_ready": "M'avertir quand c'est prêt",
    "dl_android_desc": "Android 8.0+ · ARM64 / x86_64",
    "btn_dl_apk": "Télécharger l'APK Direct",
    "dl_ios_desc": "iPhone · iPad · iOS 15+",
    "badge_app_store_review": "En cours de validation App Store",
    "dl_chrome_desc": "Chrome · Edge · Brave — MV3",
    "dl_btn_chrome_zip": "Télécharger l'Extension (.zip)",
    "dl_btn_chrome_ext": "Extension Web Chrome",
    "dl_btn_mac_dmg": "macOS (Paquet DMG)",
    "dl_btn_linux_pkg": "Linux (Paquet DEB)",
    "cli_quick_install_title": "Installation Rapide via Terminal (CMD / PowerShell / Bash)",
    "cli_no_browser": "Sans navigateur requis",
    "cli_desc": "Télécharge, vérifie et lance ZVPN automatiquement via Cloudflare Edge.",
    "pack_starter_title": "Pack Démarrage",
    "pack_pro_title": "Booster Pro",
    "pack_ultra_title": "Coffre Ultra",
    "cfg_profile_title": "Profil Serveur",
    "cfg_unlock_ad_title": "Déblocage Gratuit avec Pub",
    "cfg_unlock_ad_bonus": "+10 POINTS BONUS",
    "cfg_unlock_ad_desc": "Regardez une courte vidéo pour débloquer immédiatement ce profil et recevoir 10 points bonus.",
    "btn_unlock_ad": "Regarder la Pub & Télécharger Gratuitement",
    "cfg_unlock_pts_title": "Déblocage Instantané avec Points",
    "cfg_unlock_pts_balance": "Votre Solde : 0 pts",
    "cfg_unlock_pts_desc": "Déduisez 5 points de votre compte ZVPN pour télécharger sans attente.",
    "btn_unlock_pts": "Déduire 5 Points & Télécharger",
    "legal_sec1_title": "1. Garantie Absolue Zéro Journalisation",
    "legal_sec1_desc": "ZVPN fonctionne exclusivement sur des serveurs en mémoire vive (RAM). Nous ne conservons aucun journal d'adresses IP ou d'activité.",
    "legal_sec2_title": "2. Normes Cryptographiques de Sécurité",
    "legal_sec2_desc": "Toutes les connexions sont protégées par ChaCha20-Poly1305 et AES-256-GCM avec confidentialité persistante.",
    "legal_sec3_title": "3. Garantie Satisfait ou Remboursé 30 Jours",
    "legal_sec3_desc": "Si vous n'êtes pas satisfait à 100%, contactez itsbaask@gmail.com sous 30 jours pour un remboursement complet.",
    "legal_sec4_title": "4. Politique d'Utilisation Acceptable",
    "legal_sec4_desc": "Les attaques DDoS, le spam automatisé et les intrusions illégales sont formellement interdits.",
    "btn_close": "Fermer",
    "game_cluster_title": "Latence en Direct des Pôles Gaming",
    "game_ping_badge": "Ping TCP Direct",
    "cluster_frankfurt": "Francfort (Europe Centrale)",
    "cluster_dubai": "Dubaï (Moyen-Orient)",
    "cluster_singapore": "Singapour (Asie du Sud-Est)",
    "cluster_useast": "Est des États-Unis (Virginie)",
    "login_google_badge": "IDENTITÉ GOOGLE",
    "acc_google_linked": "Compte Google Lié",
    "acc_keys_empty": "Aucune clé de licence achetée pour le moment.",
    "acc_tier_free": "OFFRE GRATUITE",
    "acc_tier_no_exp": "Sans Expiration",
    "acc_btn_refresh": "↻ Actualiser",
    "footer_brand_desc": "L'infrastructure ultime pour la vie privée, le réseau Tor et l'e-sport. Réseau sans journaux et tunnels indétectables.",
    "footer_cloudflare_edge": "Protégé par Cloudflare Edge · Chiffré par WebCrypto",
    "footer_link_zerologs": "Politique Zéro Journalisation",
    "footer_link_terms": "Conditions d'Utilisation",
    "footer_link_refund": "Politique de Remboursement",
    "msg_key_copied": "Clé copiée dans le presse-papiers !",
    "msg_acc_refreshed": "Données du compte actualisées !",
    "msg_ad_pts_success": "🎉 Félicitations ! +10 points ajoutés à votre solde !",
    "msg_streak_success": "🎉 Félicitations ! Bonus quotidien réclamé !",
    "msg_streak_already": "Déjà réclamé aujourd'hui. Revenez demain !",
    "msg_enter_license": "Veuillez saisir une clé de licence.",
    "msg_acc_id_copied": "Identifiant de compte copié !",
    "msg_ref_copied": "Lien de parrainage copié !",
    "msg_signed_out": "Déconnexion réussie.",
    "msg_invalid_email": "Veuillez saisir une adresse e-mail valide.",
    "msg_vf_invalid": "Le numéro Vodafone Cash doit commencer par 010 et comporter 11 chiffres.",
    "msg_or_invalid": "Le numéro Orange Cash doit commencer par 012 et comporter 11 chiffres.",
    "msg_wallet_pending": "Paiement envoyé ! La transaction sera confirmée automatiquement dans quelques minutes.",
    "msg_checkout_err": "Erreur de paiement : ",
    "msg_gateway_err": "Échec de connexion à la passerelle : ",
    "msg_addr_copied": "Adresse du portefeuille copiée !",
    "msg_macos_soon": "ZVPN pour macOS est en cours d'emballage final. Disponible très bientôt !",
    "msg_ios_soon": "ZVPN pour iOS est en cours de validation sur l'App Store. Disponible très bientôt !",
    "doc_title": "Z VPN – Confidentialité Nouvelle Génération, Tor et E-sport",
    "pay_verified_badge": "✓ Paiement Vérifié avec Succès",
    "spot_stripe_desc": "Cartes bancaires mondiales (Visa, Mastercard, Apple Pay, Google Pay) sécurisées par Stripe SSL 256 bits",
    "spot_paypal_desc": "Paiement instantané en 1 clic avec protection des acheteurs PayPal officielle",
    "spot_crypto_desc": "Paiement direct en cryptomonnaie (USDT TRC20/TON, Bitcoin et ETH) via NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) • Débit immédiat en EGP au taux bancaire direct (Confirmer via *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) • Débit immédiat en EGP au taux bancaire direct (Confirmer sur l'app Orange Cash)",
    "spot_egp_rate_prefix": "🏦 Taux bancaire en direct :",
    "ph_email": "vous@exemple.com",
    "ph_account": "ex. dev_xxxx ou laisser vide",
    "footer_link_gaming": "Mode Gaming Pro",
    "footer_link_economy": "Système de Points Gratuits",
    "footer_link_activate": "Vérification de Licence",
    "footer_link_pricing": "Abonnements VIP",
    "footer_link_download": "Télécharger l'App",
    "footer_link_privacy": "Politique de Confidentialité",
    "footer_link_canary": "Déclaration Warrant Canary",
    "dl_ios_coming_soon": "App Store — Bientôt disponible"
  },
  "de": {
    "nav_api": "Partner-API",
    "api_badge": "Enterprise Partner-API",
    "api_title": "Direkte Server-Feed-API — 50 $/Monat",
    "api_desc": "Rufen Sie alle ${serversFormatted}+ verifizierten Server in ${totalCountries} Ländern direkt in Ihrer App ab. Ihr privater API-Schlüssel wird erst nach erfolgreicher Zahlung generiert.",
    "api_feat_1": "Voller Zugriff auf ${serversFormatted}+ aktive Server (Free, Premium & Premium+)",
    "api_feat_2": "Automatische Synchronisierung alle 6 Stunden",
    "api_feat_3": "Filter nach Land, Protokoll und Limit (bis zu 30.000 Knoten)",
    "api_feat_4": "Sofortiger privater API-Schlüssel (zvpn_api_...) nach Zahlung",
    "api_cta_btn": "Partner-API abonnieren — 50 $/Monat",
    "api_note": "30 Tage aktiv • Sofortige Aktivierung",
    "nav_protocols": "Protokolle",
    "nav_gaming": "Gaming",
    "nav_economy": "Punkte",
    "nav_pricing": "Preise",
    "nav_downloads": "Downloads",
    "nav_activate": "Key aktivieren",
    "nav_donate": "Spenden",
    "btn_get_zvpn": "Jetzt starten",
    "hero_badge": "${serversFormatted}+ Aktive Knoten",
    "hero_title": "Totale digitale Immunität. <br><span class='highlight'>Keine Protokolle. Garantiert.</span>",
    "hero_sub": "Tarn-Tunneling auf Unternehmensniveau mit Tor Onion, VLESS Reality und Hysteria 2. Ultra-niedriger Ping für Esports und kostenlose Punkte-Wirtschaft.",
    "hero_cta_buy": "Lizenz kaufen",
    "hero_cta_explore": "Technik entdecken",
    "hero_cta_activate": "Lizenz aktivieren",
    "stat_servers_lbl": "Globale Highspeed-Knoten",
    "stat_countries_lbl": "Länder & Regionen",
    "stat_speed_lbl": "Server-Uplink-Geschwindigkeit",
    "stat_latency_lbl": "Esports Ping-Latenz",
    "lic_issued_title": "Ihr ZVPN-Lizenzschlüssel",
    "lic_issued_sub": "Kopieren Sie diesen Schlüssel und fügen Sie ihn in die ZVPN-App auf Android oder PC ein, um sofortigen VIP-Zugriff freizuschalten.",
    "lic_btn_copy": "Schlüssel kopieren",
    "lic_btn_verify": "Status überprüfen",
    "demo_badge": "WebCrypto Live-Engine",
    "demo_title": "Tippen & AES-256-Verschlüsselung live sehen",
    "demo_sub": "Erleben Sie militärische Verschlüsselung in Echtzeit, bevor Daten Ihr Gerät verlassen.",
    "demo_raw_lbl": "Klartext",
    "demo_enc_lbl": "AES-256-GCM verschlüsselt",
    "proto_badge": "Protokoll-Stack",
    "proto_title": "Entwickelt, um jede Firewall zu umgehen",
    "proto_sub": "Überwinden Sie selbst strengste Zensur mit DPI-resistenten Protokollen der nächsten Generation.",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Ahmt legitimen TLS-Verkehr bekannter Websites nach und macht Datenpakete ununterscheidbar von normalem Surfen.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "QUIC-basiertes Hochgeschwindigkeitsprotokoll, optimiert für Verbindungen mit hohem Paketverlust.",
    "proto_tor_title": "Tor Onion Routing",
    "proto_tor_desc": "Dreistufiges Tunneling mit Unterstützung für Snowflake- und obfs4-Bridges.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Moderne Krypto-Performance mit verschleierten Headern gegen DPI-Sperren.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "Entwickelt zur Weiterleitung über CDNs wie Cloudflare, ohne die Server-IP offenzulegen.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Moderner AEAD-Verschlüsselungsstandard mit voller SIP003-Plugin-Unterstützung.",
    "proto_psiphon_title": "Psiphon Multi-Hop-Tunnel",
    "proto_psiphon_desc": "Automatisiertes Ausweichsystem zwischen SSH, OSSH und getarntem HTTP.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "Zuverlässiges Enterprise-SSL-VPN für maximale Konnektivität in restriktiven Netzwerken.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "Linux Kernel Data Channel Offload für maximale Übertragungsraten.",
    "proto_chain_title": "Multi-Hop-Proxy-Ketten",
    "proto_chain_desc": "Verketten Sie mehrere Server und Protokolle für ultimative Anonymität.",
    "game_badge": "Esports Beschleuniger",
    "game_title": "Ultra-niedriger Ping für Gamer",
    "game_sub": "Optimiertes Paketrouting für Wettkampf-Gaming mit dedizierten UDP-Puffern.",
    "game_f1": "Kernel UDP-Priorisierung",
    "game_f2": "Direktes Routing zu Gameservern",
    "game_f3": "Echtzeit-DDoS-Schutz",
    "game_f4": "Live Ping- & Jitter-Telemetrie",
    "eco_badge": "Kostenloses System",
    "eco_title": "Unbegrenzte Gratis-Punkte",
    "eco_sub": "Nutzen Sie Premium-VPN-Schutz ohne Kosten durch tägliches Sammeln von Punkten.",
    "eco_ad_title": "Werbe-Belohnungen",
    "eco_ad_desc": "Sehen Sie sich optionale Werbung an und erhalten Sie sofort 20 Punkte pro Clip.",
    "eco_streak_title": "Tägliche Serien",
    "eco_streak_desc": "Loggen Sie sich täglich ein und steigern Sie Ihre Belohnung auf bis zu 50 Punkte.",
    "eco_ref_title": "Freunde werben",
    "eco_ref_desc": "Laden Sie Freunde ein und erhalten Sie 50 Punkte pro Empfehlung.",
    "price_badge": "Flexible Tarife",
    "price_title": "Wählen Sie Ihren VIP-Plan",
    "price_sub": "${serversFormatted} Server, modernste Protokolle und unbegrenzte Bandbreite mit 30 Tagen Geld-zurück-Garantie.",
    "plan_w_title": "Wöchentlich Pro",
    "plan_w_desc": "Kurzzeit-Highspeed-Test. Perfekt für Reisen oder Events.",
    "plan_w_sub": "Wöchentlich abgerechnet",
    "plan_m_title": "Monatlich VIP",
    "plan_m_desc": "Die beliebteste Wahl für tägliches sicheres Surfen und Streaming.",
    "plan_m_sub": "Monatlich abgerechnet",
    "plan_y_title": "Jährlich Ultimativ",
    "plan_y_desc": "Das beste Preis-Leistungs-Verhältnis für dauerhaften Schutz.",
    "plan_y_sub": "Jährlich abgerechnet (39,99 $/Jahr)",
    "plan_best_tag": "Bester Wert",
    "plan_yp_title": "Jährlich Plus Familie",
    "plan_yp_desc": "Vollzugriff für die ganze Familie inklusive 24/7 VIP-Support.",
    "plan_yp_sub": "Jährlich abgerechnet (59,99 $/Jahr)",
    "feat_all_servers": "Zugriff auf 14.000+ globale Server",
    "feat_unlimited": "Unbegrenzte Bandbreite & Geschwindigkeit",
    "feat_gaming": "Gaming-Modus & Esports-Beschleunigung",
    "feat_vless": "VLESS, Hysteria 2 & WireGuard Protokolle",
    "feat_devices": "Unbegrenzt viele gleichzeitige Geräte",
    "feat_tor": "Tor-Bridges & Onion-Routing",
    "feat_support": "24/7 Prioritäts-Support",
    "feat_gaming_vip": "Dedizierte VIP-Gaming-Server",
    "feat_tor_full": "Vollständiger Tor-Modus mit Snowflake",
    "feat_adblock": "Integrierter Werbe- & Tracker-Blocker",
    "feat_guarantee": "30 Tage Geld-zurück-Garantie",
    "feat_family": "Bis zu 10 Familien-Verbindungen",
    "feat_amnezia": "Exklusive AmneziaWG-Unterstützung",
    "feat_audit": "Wöchentlicher Sicherheitsbericht",
    "btn_choose": "Plan wählen",
    "btn_get_yearly": "Jahresplan sichern",
    "packs_title": "Zusätzliche Punkte-Pakete",
    "packs_sub": "Laden Sie Punkte sofort auf, um Extra-Funktionen freizuschalten.",
    "btn_buy_pts": "Punkte kaufen",
    "act_badge": "Sofort-Aktivierung",
    "act_title": "Lizenzschlüssel aktivieren",
    "act_sub": "Haben Sie einen Schlüssel gekauft? Geben Sie ihn hier zur Prüfung ein.",
    "btn_verify_key": "Prüfen & Aktivieren",
    "dl_badge": "Kostenloser Download",
    "dl_title": "Z VPN herunterladen",
    "dl_sub": "Verfügbar für alle gängigen Betriebssysteme.",
    "btn_dl_android": "APK herunterladen",
    "modal_sub": "Sichere End-to-End-verschlüsselte Zahlung",
    "form_email_lbl": "E-Mail-Adresse (für Schlüssel-Zustellung)",
    "form_account_lbl": "Konto- / Geräte-ID (Optional)",
    "summary_total": "Gesamtbetrag:",
    "Due": "Sofort fällig",
    "modal_security_notice": "256-Bit SSL-Verschlüsselung. Lizenz wird sofort nach Bestätigung generiert.",
    "method_stripe_title": "Kreditkarte",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Sichere Bezahlung",
    "method_crypto_title": "Krypto (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Ägyptische Mobile Wallets (EGP)",
    "lbl_wallet_phone": "Mobile-Wallet-Nummer (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx oder 012xxxxxxxx (oder leer lassen)",
    "hint_wallet_phone": "Direkte Abbuchung: Vodafone *9*1# anrufen, oder in der Orange Cash App bestätigen.",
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
    "hint_wallet_phone_vf": "Direkte Abbuchung: *9*1# wählen und PIN eingeben.",
    "lbl_wallet_phone_or": "Orange Cash Nummer (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (oder leer lassen)",
    "hint_wallet_phone_or": "Direkte Abbuchung: Orange Cash App öffnen und bestätigen.",
    "nav_signin": "Anmelden",
    "login_title": "Bei ZVPN anmelden",
    "login_sub": "Synchronisieren Sie Lizenzen, Punkte und Favoriten auf allen Geräten.",
    "login_guarantee": "Maximale Privatsphäre unter strikter No-Logs-Richtlinie.",
    "acc_id_lbl": "Konto-ID:",
    "ID": "ID",
    "acc_pts_lbl": "Punktestand:",
    "acc_pts_note": "Nutzen Sie Punkte zum Verbinden oder Freischalten von VIP-Features.",
    "acc_streak_lbl": "Tägliche Serie:",
    "acc_tier_lbl": "Mitgliedschaftsstufe:",
    "acc_ref_lbl": "Empfehlungscode:",
    "acc_my_keys_title": "Meine Lizenzschlüssel:",
    "acc_redeem_title": "Code einlösen:",
    "Account": "Konto",
    "btn_claim_streak": "Tagesbonus einfordern",
    "btn_signout": "Abmelden",
    "btn_upgrade_account": "Auf VIP upgraden",
    "btn_copy": "Kopieren",
    "btn_redeem": "Einlösen",
    "login_or_alt": "ODER ÜBER KONTO / KEY ZUGREIFEN",
    "btn_access": "Öffnen",
    "donate_badge": "Netzwerk unterstützen",
    "donate_title": "Krypto-Spenden",
    "donate_sub": "Ihre Spenden finanzieren direkt Serverkapazitäten und Bandbreite.",
    "addresses": "Adressen",
    "btn_copy_addr": "Adresse kopieren",
    "btn_show_qr": "QR-Code anzeigen",
    "donate_footer_note": "Alle Krypto-Spenden fließen direkt in den Ausbau der Infrastruktur.",
    "legal_title": "Strikte Datenschutzrichtlinie & AGB",
    "hub_badge": "⚡ DIREKTE KONFIGURATIONSPROFILE (.OVPN / WIREGUARD)",
    "hub_title": "Hochgeschwindigkeits-Serverprofile Herunterladen",
    "hub_sub": "Laden Sie eigenständige Profile für OpenVPN, WireGuard und VLESS herunter. Sofort mit Punkten oder kurzer Werbung freischalten.",
    "hub_open_all": "Alle ${serversFormatted} Server im Server-Hub entdecken →",
    "nav_configs": "Server-Hub",
    "modal_cfg_desc": "Wählen Sie, wie Sie diese verschlüsselte Konfigurationsdatei freischalten möchten:",
    "watch_ad_pts_txt": "Werbung ansehen (+10 Pkt)",
    "btn_watch_ad_pts": "Werbung ansehen (+10 Pkt)",
    "win_smartscreen_tip": "🛡️ Windows SmartScreen? Klicken Sie auf <b>Weitere Informationen</b> ➔ <b>Trotzdem ausführen</b>",
    "dl_sub_platforms": "Verfügbar auf allen wichtigen Plattformen. Version",
    "dl_win_desc": "Windows 10 / 11 — 64-Bit",
    "dl_btn_win_msi": ".MSI-Installationsprogramm herunterladen",
    "dl_linux_desc": "Ubuntu · Debian · Fedora · Universell",
    "dl_btn_linux_deb": ".DEB herunterladen",
    "dl_btn_linux_tar": "Portabel (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey und neuer",
    "badge_coming_soon": "Demnächst verfügbar",
    "btn_notify_ready": "Benachrichtigen, wenn bereit",
    "dl_android_desc": "Android 8.0+ · ARM64 / x86_64",
    "btn_dl_apk": "Direkte APK herunterladen",
    "dl_ios_desc": "iPhone · iPad · iOS 15+",
    "badge_app_store_review": "In Prüfung im App Store",
    "dl_chrome_desc": "Chrome · Edge · Brave — MV3",
    "dl_btn_chrome_zip": "Erweiterung herunterladen (.zip)",
    "dl_btn_chrome_ext": "Chrome Web-Erweiterung",
    "dl_btn_mac_dmg": "macOS (DMG-Paket)",
    "dl_btn_linux_pkg": "Linux (DEB-Paket)",
    "cli_quick_install_title": "Schnellinstallation über Terminal (CMD / PowerShell / Bash)",
    "cli_no_browser": "Kein Browser erforderlich",
    "cli_desc": "Lädt, verifiziert und startet ZVPN automatisch über das Cloudflare Edge-Netzwerk.",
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
    "legal_sec1_desc": "ZVPN läuft rein auf RAM-basierten Edge-Servern. Wir speichern KEINE IP-Adressen, DNS-Abfragen oder Verkehrsdaten.",
    "legal_sec2_title": "2. Kryptografische Sicherheitsstandards",
    "legal_sec2_desc": "Alle Verbindungen sind durch ChaCha20-Poly1305 und AES-256-GCM mit Perfect Forward Secrecy geschützt.",
    "legal_sec3_title": "3. 30 Tage Geld-zurück-Garantie",
    "legal_sec3_desc": "Sollten Sie nicht zu 100% zufrieden sein, kontaktieren Sie itsbaask@gmail.com innerhalb von 30 Tagen.",
    "legal_sec4_title": "4. Richtlinie für akzeptable Nutzung",
    "legal_sec4_desc": "DDoS-Angriffe, automatisierter Spam und unbefugte Angriffe sind strengstens untersagt.",
    "btn_close": "Schließen",
    "game_cluster_title": "Echtzeit-Latenz der Gaming-Cluster",
    "game_ping_badge": "Live-TCP-Ping",
    "cluster_frankfurt": "Frankfurt (Mitteleuropa)",
    "cluster_dubai": "Dubai (Nahost-Hub)",
    "cluster_singapore": "Singapur (Südostasien)",
    "cluster_useast": "US-Ostküste (Virginia)",
    "login_google_badge": "GOOGLE-IDENTITÄT",
    "acc_google_linked": "Mit Google verknüpft",
    "acc_keys_empty": "Bisher keine gekauften Lizenzschlüssel vorhanden.",
    "acc_tier_free": "KOSTENLOSE STUFE",
    "acc_tier_no_exp": "Kein Ablaufdatum",
    "acc_btn_refresh": "↻ Aktualisieren",
    "footer_brand_desc": "Die ultimative Infrastruktur für Privatsphäre, Tor und E-Sport. Edge-Netzwerk ohne Protokolle und unblockierbare Tunnel.",
    "footer_cloudflare_edge": "Geschützt durch Cloudflare Edge · Verschlüsselt mit WebCrypto",
    "footer_link_zerologs": "Keine-Protokolle-Richtlinie",
    "footer_link_terms": "Nutzungsbedingungen",
    "footer_link_refund": "Rückerstattungsrichtlinie",
    "msg_key_copied": "Schlüssel in die Zwischenablage kopiert!",
    "msg_acc_refreshed": "Kontodaten aktualisiert!",
    "msg_ad_pts_success": "🎉 Glückwunsch! +10 Punkte wurden Ihrem Guthaben gutgeschrieben!",
    "msg_streak_success": "🎉 Glückwunsch! Täglicher Bonus beansprucht!",
    "msg_streak_already": "Heute bereits beansprucht. Schauen Sie morgen wieder vorbei!",
    "msg_enter_license": "Bitte geben Sie einen Lizenzschlüssel ein.",
    "msg_acc_id_copied": "Konto-ID in die Zwischenablage kopiert!",
    "msg_ref_copied": "Empfehlungslink kopiert!",
    "msg_signed_out": "Erfolgreich abgemeldet.",
    "msg_invalid_email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    "msg_vf_invalid": "Die Vodafone Cash Nummer muss mit 010 beginnen und 11 Ziffern lang sein.",
    "msg_or_invalid": "Die Orange Cash Nummer muss mit 012 beginnen und 11 Ziffern lang sein.",
    "msg_wallet_pending": "Zahlung übermittelt! Die Transaktion wird in wenigen Minuten automatisch bestätigt.",
    "msg_checkout_err": "Kaufabwicklungsfehler: ",
    "msg_gateway_err": "Anfrage an Zahlungs-Gateway fehlgeschlagen: ",
    "msg_addr_copied": "Wallet-Adresse in die Zwischenablage kopiert!",
    "msg_macos_soon": "ZVPN für macOS befindet sich in der finalen Paketierung. Sehr bald verfügbar!",
    "msg_ios_soon": "ZVPN für iOS befindet sich in der Apple App Store Prüfung. Sehr bald verfügbar!",
    "doc_title": "Z VPN – Privatsphäre der nächsten Generation, Tor & Gaming",
    "pay_verified_badge": "✓ Zahlung erfolgreich verifiziert",
    "spot_stripe_desc": "Globale Kredit-/Debitkarten (Visa, Mastercard, Apple Pay, Google Pay) gesichert mit Stripe 256-Bit SSL",
    "spot_paypal_desc": "Sofortige 1-Klick-Zahlung mit offiziellem PayPal-Käuferschutz",
    "spot_crypto_desc": "Direkte Krypto-Zahlung mit USDT (TRC20/TON), Bitcoin & ETH über NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) • Sofortige EGP-Abbuchung zum Live-Bankkurs (Bestätigung via *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) • Sofortige EGP-Abbuchung zum Live-Bankkurs (Bestätigung in der Orange Cash App)",
    "spot_egp_rate_prefix": "🏦 Live-Bankwechselkurs:",
    "ph_email": "name@beispiel.de",
    "ph_account": "z.B. dev_xxxx oder leer lassen",
    "footer_link_gaming": "Pro Gaming-Modus",
    "footer_link_economy": "Kostenloses Punktesystem",
    "footer_link_activate": "Lizenzüberprüfung",
    "footer_link_pricing": "VIP-Abonnements",
    "footer_link_download": "App Herunterladen",
    "footer_link_privacy": "Datenschutzerklärung",
    "footer_link_canary": "Transparenzerklärung (Canary)",
    "dl_ios_coming_soon": "App Store — Demnächst verfügbar"
  },
  "ru": {
    "nav_api": "Partner API",
    "api_badge": "Корпоративный API",
    "api_title": "Прямой API серверов — $50/мес",
    "api_desc": "Получайте все ${serversFormatted}+ проверенных серверов в ${totalCountries} странах напрямую в ваше приложение. Приватный API-ключ создаётся автоматически только после оплаты.",
    "api_feat_1": "Полный доступ к ${serversFormatted}+ серверам (Free, Premium и Premium+)",
    "api_feat_2": "Автообновление каждые 6 часов напрямую из источников",
    "api_feat_3": "Фильтр по стране, протоколу и лимиту (до 30 000 узлов)",
    "api_feat_4": "Мгновенный API-ключ (zvpn_api_...) после оплаты",
    "api_cta_btn": "Подключить Partner API — $50/мес",
    "api_note": "Ключ на 30 дней • Мгновенная активация",
    "nav_protocols": "Протоколы",
    "nav_gaming": "Игры",
    "nav_economy": "Баллы",
    "nav_pricing": "Тарифы",
    "nav_downloads": "Скачать",
    "nav_activate": "Активация",
    "nav_donate": "Поддержать",
    "btn_get_zvpn": "Начать",
    "hero_badge": "${serversFormatted}+ Активных узлов",
    "hero_title": "Полный цифровой иммунитет. <br><span class='highlight'>Ноль логов. Гарантировано.</span>",
    "hero_sub": "Скрытые туннели корпоративного уровня на базе Tor Onion, VLESS Reality и Hysteria 2. Минимальный пинг для киберспорта и бесплатная система баллов.",
    "hero_cta_buy": "Купить лицензию",
    "hero_cta_explore": "Технологии",
    "hero_cta_activate": "Активировать ключ",
    "stat_servers_lbl": "Скоростные серверы",
    "stat_countries_lbl": "Стран и регионов",
    "stat_speed_lbl": "Пропускная способность",
    "stat_latency_lbl": "Пинг в играх (Ping)",
    "lic_issued_title": "Ваш лицензионный ключ ZVPN",
    "lic_issued_sub": "Скопируйте этот ключ и вставьте в приложение ZVPN на Android или ПК для мгновенного доступа к VIP.",
    "lic_btn_copy": "Скопировать ключ",
    "lic_btn_verify": "Проверить статус",
    "demo_badge": "WebCrypto в реальном времени",
    "demo_title": "Введите текст и оцените шифрование AES-256",
    "demo_sub": "Наблюдайте работу военного шифрования в реальном времени до отправки пакетов с устройства.",
    "demo_raw_lbl": "Исходный текст",
    "demo_enc_lbl": "Шифротекст AES-256-GCM",
    "proto_badge": "Стек протоколов",
    "proto_title": "Создан для обхода любых блокировок",
    "proto_sub": "Преодолевайте самую жесткую цензуру с протоколами, устойчивыми к DPI-фильтрации.",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "Маскирует трафик под обычные TLS-сессии к популярным сайтам, делая его неотличимым от веб-серфинга.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "Высокоскоростной протокол на базе QUIC, оптимизированный для сетей с высокой потерей пакетов.",
    "proto_tor_title": "Маршрутизация Tor Onion",
    "proto_tor_desc": "Трехуровневое шифрование с поддержкой мостов Snowflake и obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "Современное быстрое шифрование с обфускацией заголовков для защиты от блокировок.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "Проксирование через глобальные CDN вроде Cloudflare без раскрытия реального IP сервера.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "Современный стандарт шифрования AEAD с поддержкой плагинов SIP003.",
    "proto_psiphon_title": "Многоуровневый туннель Psiphon",
    "proto_psiphon_desc": "Автоматическое переключение между протоколами SSH, OSSH и маскированным HTTP.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "Корпоративный SSL VPN для стабильного соединения в корпоративных и учебных сетях.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "Аппаратное ускорение на уровне ядра Linux для максимальной пропускной способности.",
    "proto_chain_title": "Мульти-хоп цепочки прокси",
    "proto_chain_desc": "Объединяйте несколько серверов и протоколов в цепочку для абсолютной анонимности.",
    "game_badge": "Ускоритель для игр",
    "game_title": "Ультранизкий пинг в играх",
    "game_sub": "Оптимизированная маршрутизация для киберспорта с выделенными UDP-буферами и привязкой к ядрам CPU.",
    "game_f1": "Приоритезация UDP в ядре",
    "game_f2": "Прямые маршруты к игровым серверам",
    "game_f3": "Защита от DDoS в реальном времени",
    "game_f4": "Телеметрия пинга и джиттера",
    "eco_badge": "Бесплатная экономика",
    "eco_title": "Бесплатные баллы без ограничений",
    "eco_sub": "Пользуйтесь VPN премиум-класса абсолютно бесплатно, накапливая баллы каждый день.",
    "eco_ad_title": "Баллы за просмотр рекламы",
    "eco_ad_desc": "Смотрите короткие ролики и получайте по 20 баллов за каждый просмотр.",
    "eco_streak_title": "Ежедневные серии",
    "eco_streak_desc": "Заходите каждый день и увеличивайте бонус до 50 баллов ежедневно.",
    "eco_ref_title": "Реферальная программа",
    "eco_ref_desc": "Приглашайте друзей и получайте по 50 баллов за каждого пользователя.",
    "price_badge": "Выгодные тарифы",
    "price_title": "Выберите VIP-подписку",
    "price_sub": "16 000+ серверов, передовые протоколы и безлимитная скорость с гарантией возврата 30 дней.",
    "plan_w_title": "Недельный Pro",
    "plan_w_desc": "Краткосрочный тест на полной скорости. Идеально для поездок.",
    "plan_w_sub": "Оплата раз в неделю",
    "plan_m_title": "Месячный VIP",
    "plan_m_desc": "Самый популярный тариф для безопасного серфинга и стриминга.",
    "plan_m_sub": "Оплата раз в месяц",
    "plan_y_title": "Годовой Ultimate",
    "plan_y_desc": "Максимальная выгода для постоянной защиты на всех устройствах.",
    "plan_y_sub": "Оплата раз в год ($39.99/год)",
    "plan_best_tag": "Хит продаж",
    "plan_yp_title": "Годовой Плюс Семейный",
    "plan_yp_desc": "Полный доступ для всей семьи с премиум-поддержкой 24/7.",
    "plan_yp_sub": "Оплата раз в год ($59.99/год)",
    "feat_all_servers": "Доступ ко всем 16 000+ серверам",
    "feat_unlimited": "Безлимитный трафик и скорость",
    "feat_gaming": "Игровой режим и киберспорт-ускорение",
    "feat_vless": "Протоколы VLESS, Hysteria 2 и WireGuard",
    "feat_devices": "Безлимитное число устройств",
    "feat_tor": "Мосты Tor и онион-маршрутизация",
    "feat_support": "Приоритетная поддержка 24/7",
    "feat_gaming_vip": "Выделенные VIP игровые серверы",
    "feat_tor_full": "Полный режим Tor с мостами Snowflake",
    "feat_adblock": "Встроенная блокировка рекламы и трекеров",
    "feat_guarantee": "Гарантия возврата средств 30 дней",
    "feat_family": "До 10 семейных подключений",
    "feat_amnezia": "Эксклюзивная поддержка AmneziaWG",
    "feat_audit": "Еженедельный отчет безопасности",
    "btn_choose": "Выбрать тариф",
    "btn_get_yearly": "Оформить на год",
    "packs_title": "Пакеты дополнительных баллов",
    "packs_sub": "Пополняйте баланс баллов для разблокировки эксклюзивных функций.",
    "btn_buy_pts": "Купить баллы",
    "act_badge": "Мгновенная активация",
    "act_title": "Активация лицензионного ключа",
    "act_sub": "Купили ключ или получили промокод? Введите его здесь для проверки.",
    "btn_verify_key": "Проверить и активировать",
    "dl_badge": "Бесплатная загрузка",
    "dl_title": "Скачать Z VPN",
    "dl_sub": "Доступно для всех популярных платформ.",
    "btn_dl_android": "Скачать APK",
    "modal_sub": "Безопасная оплата со сквозным шифрованием",
    "form_email_lbl": "Электронная почта (для отправки ключа)",
    "form_account_lbl": "ID аккаунта / устройства (необязательно)",
    "summary_total": "К оплате:",
    "Due": "Оплата сейчас",
    "modal_security_notice": "Шифрование SSL 256 бит. Ключ генерируется моментально после подтверждения.",
    "method_stripe_title": "Банковская карта",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal",
    "method_paypal_sub": "Безопасная оплата",
    "method_crypto_title": "Криптовалюта (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "Vodafone & Orange Cash",
    "method_wallets_sub": "Египетские кошельки (EGP)",
    "lbl_wallet_phone": "Номер мобильного кошелька (Vodafone 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx или 012xxxxxxxx (или оставьте пустым)",
    "hint_wallet_phone": "Прямое списание: Vodafone наберите *9*1#, или подтвердите в приложении Orange Cash.",
    "footer_vodafone_cash": "Vodafone Cash",
    "footer_orange_cash": "Orange Cash",
    "modal_plan_badge": "ОФОРМЛЕНИЕ ПОДПИСКИ",
    "btn_proceed_payment": "Перейти к безопасной оплате",
    "footer_col_proto": "Протоколы",
    "footer_col_feat": "Возможности",
    "footer_col_legal": "Правовая информация",
    "footer_accepted_pay": "Принимаемые способы оплаты и криптовалюты",
    "method_vfcash_title": "Vodafone Cash",
    "method_vfcash_sub": "Мобильный кошелек (EGP)",
    "method_orcash_title": "Orange Cash",
    "method_orcash_sub": "Мобильный кошелек (EGP)",
    "lbl_wallet_phone_vf": "Номер Vodafone Cash (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (или оставьте пустым)",
    "hint_wallet_phone_vf": "Прямое списание: наберите *9*1# и введите PIN-код.",
    "lbl_wallet_phone_or": "Номер Orange Cash (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (или оставьте пустым)",
    "hint_wallet_phone_or": "Прямое списание: откройте приложение Orange Cash и подтвердите.",
    "nav_signin": "Войти",
    "login_title": "Вход в аккаунт ZVPN",
    "login_sub": "Синхронизируйте лицензии, баллы и избранные серверы на всех устройствах.",
    "login_guarantee": "Полная конфиденциальность при строгой политике отказа от логов.",
    "acc_id_lbl": "ID аккаунта:",
    "ID": "ID",
    "acc_pts_lbl": "Баланс баллов:",
    "acc_pts_note": "Используйте баллы для подключения и разблокировки VIP-функций.",
    "acc_streak_lbl": "Серия посещений:",
    "acc_tier_lbl": "Статус подписки:",
    "acc_ref_lbl": "Реферальный промокод:",
    "acc_my_keys_title": "Мои лицензионные ключи:",
    "acc_redeem_title": "Активировать промокод:",
    "Account": "Аккаунт",
    "btn_claim_streak": "Забрать ежедневный бонус",
    "btn_signout": "Выйти",
    "btn_upgrade_account": "Перейти на VIP",
    "btn_copy": "Копировать",
    "btn_redeem": "Активировать",
    "login_or_alt": "ИЛИ ВОЙТИ ПО ID АККАУНТА / КЛЮЧУ",
    "btn_access": "Войти",
    "donate_badge": "Поддержать проект",
    "donate_title": "Донаты в криптовалюте",
    "donate_sub": "Все пожертвования идут на оплату серверов и каналов связи.",
    "addresses": "адреса",
    "btn_copy_addr": "Скопировать адрес",
    "btn_show_qr": "Показать QR-код",
    "donate_footer_note": "Крипто-пожертвования напрямую финансируют расширение инфраструктуры.",
    "legal_title": "Политика конфиденциальности и условия",
    "hub_badge": "⚡ ПРЯМЫЕ КОНФИГУРАЦИОННЫЕ ПРОФИЛИ (.OVPN / WIREGUARD)",
    "hub_title": "Скачать Высокоскоростные Конфигурации Серверов",
    "hub_sub": "Скачивайте автономные профили для OpenVPN, WireGuard и VLESS. Разблокируйте сервер за баллы или просмотр рекламы.",
    "hub_open_all": "Смотреть все ${serversFormatted} серверов в Центре Серверов →",
    "nav_configs": "Серверы",
    "modal_cfg_desc": "Выберите способ разблокировки зашифрованного файла конфигурации:",
    "watch_ad_pts_txt": "Смотреть рекламу (+10 баллов)",
    "btn_watch_ad_pts": "Смотреть рекламу (+10 баллов)",
    "win_smartscreen_tip": "🛡️ Появился Windows SmartScreen? Нажмите <b>Подробнее</b> ➔ <b>Выполнить в любом случае</b>",
    "dl_sub_platforms": "Доступно на всех основных платформах. Версия",
    "dl_win_desc": "Windows 10 / 11 — 64-бит",
    "dl_btn_win_msi": "Скачать установщик .MSI",
    "dl_linux_desc": "Ubuntu · Debian · Fedora · Универсальный",
    "dl_btn_linux_deb": "Скачать .DEB",
    "dl_btn_linux_tar": "Портативный (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey и новее",
    "badge_coming_soon": "Скоро появится",
    "btn_notify_ready": "Уведомить о готовности",
    "dl_android_desc": "Android 8.0+ · ARM64 / x86_64",
    "btn_dl_apk": "Скачать прямой APK",
    "dl_ios_desc": "iPhone · iPad · iOS 15+",
    "badge_app_store_review": "На проверке в App Store",
    "dl_chrome_desc": "Chrome · Edge · Brave — MV3",
    "dl_btn_chrome_zip": "Скачать расширение (.zip)",
    "dl_btn_chrome_ext": "Веб-расширение Chrome",
    "dl_btn_mac_dmg": "macOS (Пакет DMG)",
    "dl_btn_linux_pkg": "Linux (Пакет DEB)",
    "cli_quick_install_title": "Быстрая установка через терминал (CMD / PowerShell / Bash)",
    "cli_no_browser": "Браузер не требуется",
    "cli_desc": "Автоматически скачивает, проверяет контрольные суммы и запускает ZVPN через сеть Cloudflare.",
    "pack_starter_title": "Стартовый набор",
    "pack_pro_title": "Про Бустер",
    "pack_ultra_title": "Ультра Хранилище",
    "cfg_profile_title": "Профиль сервера",
    "cfg_unlock_ad_title": "Бесплатная разблокировка за рекламу",
    "cfg_unlock_ad_bonus": "+10 БОНУСНЫХ БАЛЛОВ",
    "cfg_unlock_ad_desc": "Посмотрите короткий ролик, чтобы мгновенно скачать конфигурацию и получить 10 баллов.",
    "btn_unlock_ad": "Посмотреть рекламу и скачать бесплатно",
    "cfg_unlock_pts_title": "Мгновенная разблокировка за баллы",
    "cfg_unlock_pts_balance": "Ваш баланс: 0 баллов",
    "cfg_unlock_pts_desc": "Списать 5 баллов с баланса ZVPN для скачивания без ожидания.",
    "btn_unlock_pts": "Списать 5 баллов и скачать",
    "legal_sec1_title": "1. Абсолютная гарантия отсутствия логов (Zero-Logs)",
    "legal_sec1_desc": "ZVPN работает исключительно на RAM-серверах. Мы НЕ сохраняем IP-адреса, DNS-запросы и сетевой трафик.",
    "legal_sec2_title": "2. Криптографические стандарты безопасности",
    "legal_sec2_desc": "Все соединения защищены шифрами ChaCha20-Poly1305 и AES-256-GCM с совершенной прямой секретностью.",
    "legal_sec3_title": "3. 30-дневная гарантия возврата денег",
    "legal_sec3_desc": "Если вы не удовлетворены на 100%, напишите на itsbaask@gmail.com в течение 30 дней для полного возврата средств.",
    "legal_sec4_title": "4. Правила допустимого использования",
    "legal_sec4_desc": "Запрещены DDoS-атаки, массовая рассылка спама и несанкционированные проникновения.",
    "btn_close": "Закрыть",
    "game_cluster_title": "Пинг игровых кластеров в реальном времени",
    "game_ping_badge": "Живой TCP пинг",
    "cluster_frankfurt": "Франкфурт (Центральная Европа)",
    "cluster_dubai": "Дубай (Ближний Восток)",
    "cluster_singapore": "Сингапур (ЮВА)",
    "cluster_useast": "Восток США (Вирджиния)",
    "login_google_badge": "АККАУНТ GOOGLE",
    "acc_google_linked": "Связано с Google",
    "acc_keys_empty": "Купленных ключей лицензий пока нет.",
    "acc_tier_free": "БЕСПЛАТНЫЙ ТАРИФ",
    "acc_tier_no_exp": "Без срока окончания",
    "acc_btn_refresh": "↻ Обновить",
    "footer_brand_desc": "Ультимативная инфраструктура для приватности, Tor и киберспорта. Сеть без логов и устойчивые к блокировкам туннели.",
    "footer_cloudflare_edge": "Защищено сетью Cloudflare Edge · Шифрование WebCrypto",
    "footer_link_zerologs": "Политика без логов",
    "footer_link_terms": "Условия обслуживания",
    "footer_link_refund": "Политика возврата",
    "msg_key_copied": "Ключ скопирован в буфер обмена!",
    "msg_acc_refreshed": "Данные аккаунта обновлены!",
    "msg_ad_pts_success": "🎉 Поздравляем! +10 баллов зачислено на ваш баланс!",
    "msg_streak_success": "🎉 Поздравляем! Ежедневный бонус получен!",
    "msg_streak_already": "Бонус сегодня уже получен. Заходите завтра!",
    "msg_enter_license": "Пожалуйста, введите лицензионный ключ.",
    "msg_acc_id_copied": "ID аккаунта скопирован в буфер обмена!",
    "msg_ref_copied": "Реферальная ссылка скопирована!",
    "msg_signed_out": "Вы успешно вышли из системы.",
    "msg_invalid_email": "Пожалуйста, введите корректный адрес электронной почты.",
    "msg_vf_invalid": "Номер Vodafone Cash должен начинаться с 010 и содержать 11 цифр.",
    "msg_or_invalid": "Номер Orange Cash должен начинаться с 012 и содержать 11 цифр.",
    "msg_wallet_pending": "Платеж отправлен! Транзакция подтвердится автоматически через несколько минут.",
    "msg_checkout_err": "Ошибка оплаты: ",
    "msg_gateway_err": "Сбой шлюза оплаты: ",
    "msg_addr_copied": "Адрес кошелька скопирован!",
    "msg_macos_soon": "ZVPN для macOS на финальной стадии сборки. Будет доступен совсем скоро!",
    "msg_ios_soon": "ZVPN для iOS проходит модерацию в App Store. Будет доступен совсем скоро!",
    "doc_title": "Z VPN – Приватность нового поколения, Tor и Гейминг",
    "pay_verified_badge": "✓ Платеж успешно подтвержден",
    "spot_stripe_desc": "Международные карты (Visa, Mastercard, Apple Pay, Google Pay), защита Stripe 256-бит SSL",
    "spot_paypal_desc": "Мгновенная оплата в 1 клик с официальной защитой покупателей PayPal",
    "spot_crypto_desc": "Прямая оплата криптовалютой USDT (TRC20/TON), Bitcoin и ETH через NOWPayments",
    "spot_vfcash_desc": "Vodafone Cash (010) • Списание в EGP по официальному курсу ЦБ (Подтверждение *9*1#)",
    "spot_orcash_desc": "Orange Cash (012) • Списание в EGP по официальному курсу ЦБ (Подтверждение в приложении Orange)",
    "spot_egp_rate_prefix": "🏦 Официальный курс ЦБ:",
    "ph_email": "name@example.com",
    "ph_account": "напр. dev_xxxx или оставьте пустым",
    "footer_link_gaming": "Игровой режим Pro",
    "footer_link_economy": "Система бесплатных баллов",
    "footer_link_activate": "Проверка лицензии",
    "footer_link_pricing": "VIP-подписки",
    "footer_link_download": "Скачать приложение",
    "footer_link_privacy": "Политика конфиденциальности",
    "footer_link_canary": "Свидетельство прозрачности (Canary)",
    "dl_ios_coming_soon": "App Store — Скоро"
  },
  "zh": {
    "nav_api": "合作伙伴 API",
    "api_badge": "企业级 API",
    "api_title": "直接节点拉取 API — $50/月",
    "api_desc": "将 ${totalCountries} 个国家的全部 ${serversFormatted}+ 已验证节点直接拉取至您的应用或基础设施。私有 API 密钥仅在验证付款后自动生成。",
    "api_feat_1": "完整访问 ${serversFormatted}+ 在线节点（免费、Premium、Premium+）",
    "api_feat_2": "每 6 小时从上游数据源自动同步更新",
    "api_feat_3": "支持按国家、协议与数量过滤（最高 30,000 节点）",
    "api_feat_4": "付款后立即生成私有 API 密钥（zvpn_api_...）",
    "api_cta_btn": "订阅合作伙伴 API — $50/月",
    "api_note": "30 天有效 • 付款即激活",
    "nav_protocols": "协议",
    "nav_gaming": "游戏",
    "nav_economy": "积分",
    "nav_pricing": "定价",
    "nav_downloads": "下载",
    "nav_activate": "激活码",
    "nav_donate": "赞助",
    "btn_get_zvpn": "立即开始",
    "hero_badge": "${serversFormatted}+ 全球活跃节点",
    "hero_title": "全方位数字免疫。 <br><span class='highlight'>绝对零日志承诺。</span>",
    "hero_sub": "基于 Tor 洋葱网络、VLESS Reality 与 Hysteria 2 打造的企业级隐形隧道。超低延迟电竞专线，结合零门槛免费积分生态。",
    "hero_cta_buy": "购买授权",
    "hero_cta_explore": "了解技术架构",
    "hero_cta_activate": "激活授权码",
    "stat_servers_lbl": "全球高速节点",
    "stat_countries_lbl": "覆盖国家与地区",
    "stat_speed_lbl": "单节点上行带宽",
    "stat_latency_lbl": "电竞专线延迟 (Ping)",
    "lic_issued_title": "您的 ZVPN 授权密钥",
    "lic_issued_sub": "复制此密钥并在 Android 或电脑端 ZVPN 客户端中粘贴，即可立即解锁无限制 VIP 权限。",
    "lic_btn_copy": "复制授权码",
    "lic_btn_verify": "验证状态",
    "demo_badge": "实时 WebCrypto 引擎",
    "demo_title": "实时输入并体验 AES-256 加密",
    "demo_sub": "在数据包离开您的设备前，亲身体验军工级高强度加密计算。",
    "demo_raw_lbl": "原始明文",
    "demo_enc_lbl": "AES-256-GCM 密文",
    "proto_badge": "前沿协议矩阵",
    "proto_title": "专为穿透任何深度封锁而设计",
    "proto_sub": "采用下一代抗 DPI（深度包检测）协议，从容应对严苛的网络审查环境。",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "完美伪装成访问主流网站的合法 TLS 流量，从流量特征上无法与正常网页浏览区分。",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "基于 QUIC 协议重构开发，即使在严重丢包与恶劣网络环境下仍能维持满速运行。",
    "proto_tor_title": "Tor 洋葱三跳路由",
    "proto_tor_desc": "原生集成 Snowflake 与 obfs4 网桥，实现真正的深层匿名通信。",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "极致性能的现代加密架构，引入混淆报头有效规避防火墙识别。",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "支持通过 Cloudflare 等全球知名 CDN 进行反向代理，隐藏真实源站服务器 IP。",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "现代 AEAD 加密标准，全方位支持 SIP003 插件生态。",
    "proto_psiphon_title": "赛风多层冗余隧道",
    "proto_psiphon_desc": "在 SSH、OSSH 和混淆 HTTP 之间智能故障转移，确保持续可用。",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "企业级 SSL VPN 模拟方案，在受限办公或校园网络中具备高穿透力。",
    "proto_openvpn_title": "OpenVPN DCO 内核加速",
    "proto_openvpn_desc": "Linux 内核级数据通道卸载技术，彻底消除用户态传输瓶颈。",
    "proto_chain_title": "多跳链式代理",
    "proto_chain_desc": "跨协议、跨节点串联多跳代理，实现无懈可击的安全隐私屏障。",
    "game_badge": "电竞级游戏加速器",
    "game_title": "为竞技游戏打造的极限超低延迟",
    "game_sub": "针对主流竞技网游深度优化路由策略，结合 CPU 亲和性与专属 UDP 缓存区调优。",
    "game_f1": "Linux 内核 UDP 优先调度",
    "game_f2": "直连全球热门游戏服务器",
    "game_f3": "实时抗 DDoS 攻击防御",
    "game_f4": "实时 Ping 与抖动遥测",
    "eco_badge": "零花费自由生态",
    "eco_title": "无门槛免费获取海量积分",
    "eco_sub": "每天通过签到与分享即可赚取积分，零元享受顶级 VPN 加密保护。",
    "eco_ad_title": "激励广告奖励",
    "eco_ad_desc": "自由观看激励视频，每次观看立即赠送 20 积分。",
    "eco_streak_title": "每日连续签到",
    "eco_streak_desc": "每天上线签到即可翻倍奖励，每日最高可领 50 积分。",
    "eco_ref_title": "好友邀请返利",
    "eco_ref_desc": "分享您的专属邀请码，每成功邀请一位好友立享 50 积分奖励。",
    "price_badge": "灵活套餐",
    "price_title": "选择尊享 VIP 套餐",
    "price_sub": "解锁全部 ${serversFormatted} 服务器、次世代协议与无上限极速体验，享有 30 天无忧退款保障。",
    "plan_w_title": "周度体验 Pro",
    "plan_w_desc": "短期极速体验，非常适合短期差旅或临时海外访问。",
    "plan_w_sub": "按周结算",
    "plan_m_title": "月度尊享 VIP",
    "plan_m_desc": "最受用户欢迎的套餐，满足日常安全冲浪与 4K 高清流媒体播放需求。",
    "plan_m_sub": "按月结算",
    "plan_y_title": "年度旗舰版",
    "plan_y_desc": "性价比之王，为全家所有终端提供全年不间断的顶级隐私防护。",
    "plan_y_sub": "按年结算 ($39.99/年)",
    "plan_best_tag": "超值推荐",
    "plan_yp_title": "年度尊享家庭 Plus",
    "plan_yp_desc": "全功能家庭尊享版，包含 24/7 VIP 专属客服与优先通道支持。",
    "plan_yp_sub": "按年结算 ($59.99/年)",
    "feat_all_servers": "畅享全球 ${serversFormatted} 优质节点",
    "feat_unlimited": "无限制流量与无上限带宽",
    "feat_gaming": "电竞加速与专属游戏优化",
    "feat_vless": "全面支持 VLESS、Hysteria 2 及 WireGuard",
    "feat_devices": "不限制同时在线设备数量",
    "feat_tor": "内置 Tor 网桥与洋葱路由",
    "feat_support": "7×24 小时全天候专属技术支持",
    "feat_gaming_vip": "独立电竞级低延迟专线",
    "feat_tor_full": "完整 Tor 模式与 Snowflake 网桥",
    "feat_adblock": "全网恶意广告与追踪器拦截",
    "feat_guarantee": "30 天无条件退款保障承诺",
    "feat_family": "支持最多 10 个家庭成员共用",
    "feat_amnezia": "专属 AmneziaWG 混淆协议支持",
    "feat_audit": "每周生成专属安全健康报告",
    "btn_choose": "选择此方案",
    "btn_get_yearly": "立即开通年费方案",
    "packs_title": "积分极速加油包",
    "packs_sub": "免去等待，随时随地直接充值积分以解锁高级特权。",
    "btn_buy_pts": "购买积分包",
    "act_badge": "秒级在线验证",
    "act_title": "激活您的授权密钥",
    "act_sub": "已购买授权或获取到激活码？请在此输入以核验并激活权限。",
    "btn_verify_key": "核验并激活",
    "dl_badge": "免费客户端",
    "dl_title": "下载 Z VPN",
    "dl_sub": "全面覆盖主流桌面与移动操作系统。",
    "btn_dl_android": "下载 APK 安装包",
    "modal_sub": "端到端金融级加密安全支付",
    "form_email_lbl": "接收授权码的邮箱地址",
    "form_account_lbl": "账户 / 客户端标识码（可选）",
    "summary_total": "应付金额：",
    "Due": "立即结算",
    "modal_security_notice": "采用 256 位银行级 SSL 加密通道。确认支付后系统将全自动分发授权码。",
    "method_stripe_title": "银行卡 / 信用卡",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "PayPal (贝宝)",
    "method_paypal_sub": "官方安全付款",
    "method_crypto_title": "加密货币 (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "沃达丰 & Orange 钱包",
    "method_wallets_sub": "埃及手机钱包直付 (EGP)",
    "lbl_wallet_phone": "手机钱包号码 (沃达丰 010 / Orange 012):",
    "ph_wallet_phone": "010xxxxxxxx 或 012xxxxxxxx (或留空使用统一链接)",
    "hint_wallet_phone": "实时借记：沃达丰拨打 *9*1# 授权，或在 Orange Cash 应用中确认通知。",
    "footer_vodafone_cash": "沃达丰钱包",
    "footer_orange_cash": "Orange 钱包",
    "modal_plan_badge": "订阅结账",
    "btn_proceed_payment": "前往安全支付",
    "footer_col_proto": "传输协议",
    "footer_col_feat": "功能特性",
    "footer_col_legal": "法律条款与信任",
    "footer_accepted_pay": "支持的安全支付方式及加密货币",
    "method_vfcash_title": "沃达丰钱包 (Vodafone Cash)",
    "method_vfcash_sub": "埃及移动钱包 (EGP)",
    "method_orcash_title": "Orange 钱包 (Orange Cash)",
    "method_orcash_sub": "埃及移动钱包 (EGP)",
    "lbl_wallet_phone_vf": "沃达丰手机钱包号码 (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (或留空使用统一链接)",
    "hint_wallet_phone_vf": "实时借记：手机拨打 *9*1# 并输入密码授权扣款。",
    "lbl_wallet_phone_or": "Orange 手机钱包号码 (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (或留空使用统一链接)",
    "hint_wallet_phone_or": "实时借记：打开 Orange Cash 应用确认待处理扣款。",
    "nav_signin": "登录",
    "login_title": "登录您的 ZVPN 账户",
    "login_sub": "在所有设备间跨端同步您的授权、积分余额与收藏节点列表。",
    "login_guarantee": "在严格的无日志隐私政策下，全流程保护您的个人信息安全。",
    "acc_id_lbl": "账户识别码：",
    "ID": "ID",
    "acc_pts_lbl": "当前积分余额：",
    "acc_pts_note": "积分可用于维持连接或开启高级 VIP 协议特权。",
    "acc_streak_lbl": "连续签到天数：",
    "acc_tier_lbl": "会员当前等级：",
    "acc_ref_lbl": "专属邀请码：",
    "acc_my_keys_title": "我名下的授权密钥：",
    "acc_redeem_title": "兑换激活码：",
    "Account": "账户中心",
    "btn_claim_streak": "领取今日签到积分",
    "btn_signout": "退出登录",
    "btn_upgrade_account": "升级为 VIP 会员",
    "btn_copy": "复制",
    "btn_redeem": "立即兑换",
    "login_or_alt": "或通过账号 / 激活码直接登录",
    "btn_access": "进入",
    "donate_badge": "守护开源自由",
    "donate_title": "加密货币赞助",
    "donate_sub": "您的每一笔赞助款项都将全额用于支付海外服务器租赁及网络带宽扩容开销。",
    "addresses": "个收币地址",
    "btn_copy_addr": "复制钱包地址",
    "btn_show_qr": "查看二维码",
    "donate_footer_note": "所有加密货币捐款均直接投入于全球节点拓扑扩容与技术反审查研发。",
    "legal_title": "严格零日志隐私保护政策及服务条款",
    "hub_badge": "⚡ 直接配置文件 (.OVPN / WIREGUARD)",
    "hub_title": "下载高速节点服务器配置",
    "hub_sub": "下载用于 OpenVPN、WireGuard 和 VLESS 客户端的独立配置文件。使用奖励积分或观看广告即刻解锁任意服务器。",
    "hub_open_all": "在专用节点中心浏览全部 ${serversFormatted} 服务器 →",
    "nav_configs": "服务器中心",
    "modal_cfg_desc": "请选择解锁并下载该高速加密配置文件的方式：",
    "watch_ad_pts_txt": "观看广告 (+10 积分)",
    "btn_watch_ad_pts": "观看广告 (+10 积分)",
    "win_smartscreen_tip": "🛡️ 弹出 Windows SmartScreen？请点击 <b>更多信息</b> ➔ <b>仍要运行</b>",
    "dl_sub_platforms": "全面支持主流操作系统。版本",
    "dl_win_desc": "Windows 10 / 11 — 64 位",
    "dl_btn_win_msi": "下载 .MSI 安装程序",
    "dl_linux_desc": "Ubuntu · Debian · Fedora · 通用版本",
    "dl_btn_linux_deb": "下载 .DEB 软件包",
    "dl_btn_linux_tar": "便携版 (.tar.gz)",
    "dl_mac_desc": "macOS 12 Monterey 及更高版本",
    "badge_coming_soon": "即将推出",
    "btn_notify_ready": "就绪时通知我",
    "dl_android_desc": "Android 8.0+ · ARM64 / x86_64",
    "btn_dl_apk": "直接下载 APK",
    "dl_ios_desc": "iPhone · iPad · iOS 15+",
    "badge_app_store_review": "App Store 审核中",
    "dl_chrome_desc": "Chrome · Edge · Brave — MV3 标准",
    "dl_btn_chrome_zip": "下载扩展程序 (.zip)",
    "dl_btn_chrome_ext": "Chrome 浏览器扩展",
    "dl_btn_mac_dmg": "macOS (DMG 安装包)",
    "dl_btn_linux_pkg": "Linux (DEB 软件包)",
    "cli_quick_install_title": "终端一键快捷安装 (CMD / PowerShell / Bash)",
    "cli_no_browser": "无需打开浏览器下载",
    "cli_desc": "通过 Cloudflare 边缘网络自动下载、校验安全签名并启动 ZVPN。",
    "pack_starter_title": "入门礼包",
    "pack_pro_title": "专业助推包",
    "pack_ultra_title": "终极宝库",
    "cfg_profile_title": "服务器配置",
    "cfg_unlock_ad_title": "通过广告免费解锁",
    "cfg_unlock_ad_bonus": "+10 额外奖励积分",
    "cfg_unlock_ad_desc": "观看一段简短赞助广告，即可立即下载该配置并额外获得 10 奖励积分。",
    "btn_unlock_ad": "观看广告并免费下载",
    "cfg_unlock_pts_title": "使用积分秒速解锁",
    "cfg_unlock_pts_balance": "您的积分余额: 0 pts",
    "cfg_unlock_pts_desc": "仅扣除 5 积分，无需任何等待直接下载。",
    "btn_unlock_pts": "扣除 5 积分并立即下载",
    "legal_sec1_title": "1. 绝对无日志承诺 (Zero-Logs)",
    "legal_sec1_desc": "ZVPN 完全运行在纯内存边缘服务器上。我们绝不记录或存储 IP 地址、浏览历史、DNS 查询或流量数据。",
    "legal_sec2_title": "2. 顶级密码学加密标准",
    "legal_sec2_desc": "所有连接均受到 ChaCha20-Poly1305 和 AES-256-GCM 算法保护，并具备完全前向保密性。",
    "legal_sec3_title": "3. 30 天无条件全额退款保障",
    "legal_sec3_desc": "如果您对速度或安全性有任何不满，可在 30 天内联系 itsbaask@gmail.com 获取全额退款。",
    "legal_sec4_title": "4. 合理使用准则",
    "legal_sec4_desc": "严禁进行分布式拒绝服务攻击 (DDoS)、自动化垃圾邮件中继或非法入侵行为。",
    "btn_close": "关闭",
    "game_cluster_title": "电竞游戏专线实时延迟",
    "game_ping_badge": "实时 TCP Ping",
    "cluster_frankfurt": "法兰克福 (欧洲中心)",
    "cluster_dubai": "迪拜 (中东枢纽)",
    "cluster_singapore": "新加坡 (东南亚集群)",
    "cluster_useast": "美东 (弗吉尼亚)",
    "login_google_badge": "GOOGLE 官方认证",
    "acc_google_linked": "已关联 Google 账号",
    "acc_keys_empty": "目前尚无已购买的授权密钥。",
    "acc_tier_free": "免费层级",
    "acc_tier_no_exp": "永久有效",
    "acc_btn_refresh": "↻ 刷新数据",
    "footer_brand_desc": "终极隐私保护、Tor 洋葱路由及电竞加速网络基础设施。完全零日志边缘网格，防封锁抗审查加密隧道。",
    "footer_cloudflare_edge": "受 Cloudflare 边缘网络保护 · WebCrypto 原生加密",
    "footer_link_zerologs": "零日志隐私策略",
    "footer_link_terms": "服务条款",
    "footer_link_refund": "退款政策",
    "msg_key_copied": "授权密钥已成功复制到剪贴板！",
    "msg_acc_refreshed": "账户数据已成功刷新！",
    "msg_ad_pts_success": "🎉 恭喜！+10 积分已成功充入您的账户！",
    "msg_streak_success": "🎉 恭喜！每日连续签到奖励已成功领取！",
    "msg_streak_already": "今日签到奖励已领取，请明天再来！",
    "msg_enter_license": "请输入有效的授权密钥。",
    "msg_acc_id_copied": "账户 ID 已成功复制到剪贴板！",
    "msg_ref_copied": "专属推荐链接已成功复制！",
    "msg_signed_out": "已成功退出登录。",
    "msg_invalid_email": "请输入有效的电子邮件地址。",
    "msg_vf_invalid": "Vodafone Cash 手机号必须以 010 开头且为 11 位数字。",
    "msg_or_invalid": "Orange Cash 手机号必须以 012 开头且为 11 位数字。",
    "msg_wallet_pending": "付款请求已提交！系统将在扣款后几分钟内自动确认并激活。",
    "msg_checkout_err": "结算错误: ",
    "msg_gateway_err": "支付网关连接失败: ",
    "msg_addr_copied": "收款钱包地址已成功复制！",
    "msg_macos_soon": "ZVPN macOS 版本正在进行最终封装，很快正式上线！",
    "msg_ios_soon": "ZVPN iOS 版本正在 Apple App Store 审核中，很快正式发布！",
    "doc_title": "Z VPN – 下一代隐私保护、Tor洋葱路由与电竞加速",
    "pay_verified_badge": "✓ 付款验证成功",
    "spot_stripe_desc": "全球信用卡/借记卡 (Visa, Mastercard, Apple Pay, Google Pay)，经由 Stripe 256位 SSL 安全加密",
    "spot_paypal_desc": "支持官方 PayPal 买家保障的一键极速安全结账",
    "spot_crypto_desc": "通过 NOWPayments 直接进行加密货币支付：USDT (TRC20/TON)、BTC 与 ETH",
    "spot_vfcash_desc": "Vodafone Cash (010) • 按银行实时汇率以埃及镑(EGP)直接扣款（拨打 *9*1# 确认）",
    "spot_orcash_desc": "Orange Cash (012) • 按银行实时汇率以埃及镑(EGP)直接扣款（在 Orange Cash 应用中确认）",
    "spot_egp_rate_prefix": "🏦 实时银行官方汇率:",
    "ph_email": "name@example.com",
    "ph_account": "例如 dev_xxxx 或留空",
    "footer_link_gaming": "电竞低延迟模式",
    "footer_link_economy": "免费积分系统",
    "footer_link_activate": "许可证有效性验证",
    "footer_link_pricing": "VIP 尊享订阅",
    "footer_link_download": "下载客户端",
    "footer_link_privacy": "隐私政策",
    "footer_link_canary": "透明度声明 (Canary)",
    "dl_ios_coming_soon": "App Store — 即将上线"
  },
  "fa": {
    "nav_api": "API همکاران",
    "api_badge": "API سازمانی همکاران",
    "api_title": "API دریافت مستقیم سرورها — ۵۰ دلار/ماهانه",
    "api_desc": "تمامی ${serversFormatted}+ سرور تأییدشده در ${totalCountries} کشور را مستقیماً در برنامه یا زیرساخت خود دریافت کنید. کلید اختصاصی API تنها پس از پرداخت تأییدشده ایجاد می‌شود.",
    "api_feat_1": "دسترسی کامل به ${serversFormatted}+ سرور فعال (رایگان، پریمیوم و پریمیوم پلاس)",
    "api_feat_2": "همگام‌سازی خودکار هر ۶ ساعت مستقیماً از منابع اصلی",
    "api_feat_3": "فیلتر بر اساس کشور، پروتکل و تعداد (تا ۳۰,۰۰۰ سرور)",
    "api_feat_4": "صدور فوری کلید اختصاصی API (zvpn_api_...) پس از پرداخت",
    "api_cta_btn": "اشتراک API همکاران — ۵۰ دلار/ماه",
    "api_note": "کلید ۳۰ روزه • فعال‌سازی فوری",
    "nav_protocols": "پروتکل‌ها",
    "nav_gaming": "گیمینگ",
    "nav_economy": "امتیاز رایگان",
    "nav_pricing": "قیمت‌ها",
    "nav_downloads": "دانلود",
    "nav_activate": "فعالسازی",
    "nav_donate": "حمایت",
    "btn_get_zvpn": "شروع کنید",
    "hero_badge": "بیش از ${serversFormatted} سرور فعال",
    "hero_title": "امنیت دیجیتال مطلق. <br><span class='highlight'>بدون ثبت هیچ لاگ. تضمین‌شده.</span>",
    "hero_sub": "تونل‌های پیشرفته ضد فیلترینگ با فناوری Tor Onion، VLESS Reality و Hysteria 2. پینگ فوق‌العاده پایین برای بازی‌های آنلاین و سیستم امتیاز رایگان.",
    "hero_cta_buy": "خرید آنی لایسنس",
    "hero_cta_explore": "مشاهده پروتکل‌ها",
    "hero_cta_activate": "فعالسازی کد لایسنس",
    "stat_servers_lbl": "سرورهای پرسرعت جهانی",
    "stat_countries_lbl": "کشورها و مناطق",
    "stat_speed_lbl": "سرعت پورت سرورها",
    "stat_latency_lbl": "میانگین پینگ بازی‌ها",
    "lic_issued_title": "کد لایسنس ZVPN شما",
    "lic_issued_sub": "این کد را کپی کرده و در برنامه ZVPN اندروید یا ویندوز وارد کنید تا اشتراک VIP فوراً فعال شود.",
    "lic_btn_copy": "کپی کد لایسنس",
    "lic_btn_verify": "بررسی وضعیت لایسنس",
    "demo_badge": "موتور واقعی WebCrypto",
    "demo_title": "متن را تایپ کرده و رمزنگاری AES-256 را زنده ببینید",
    "demo_sub": "رمزنگاری سطح نظامی را به صورت زنده قبل از خروج بسته‌های داده از دستگاه خود مشاهده کنید.",
    "demo_raw_lbl": "متن ساده",
    "demo_enc_lbl": "داده رمزگذاری‌شده AES-256-GCM",
    "proto_badge": "پروتکل‌های نسل جدید",
    "proto_title": "طراحی‌شده برای عبور از سخت‌ترین فیلترینگ‌ها",
    "proto_sub": "با پروتکل‌های مقاوم در برابر بازرسی عمیق بسته‌ها (DPI) همیشه آنلاین بمانید.",
    "proto_vless_title": "VLESS + XTLS Reality",
    "proto_vless_desc": "ترافیک را کاملاً شبیه ترافیک عادی سایت‌های معتبر جهانی جلوه می‌دهد و غیرقابل شناسایی است.",
    "proto_hy2_title": "Hysteria 2 (UDP)",
    "proto_hy2_desc": "پروتکل پرسرعت مبتنی بر QUIC با بهینه‌سازی ویژه برای خطوط دارای افت بسته شدید.",
    "proto_tor_title": "مسیریابی پیازی Tor",
    "proto_tor_desc": "تونل‌های سه لایه امنیتی به همراه پشتیبانی از پل‌های پیشرفته Snowflake و obfs4.",
    "proto_wg_title": "WireGuard & AmneziaWG",
    "proto_wg_desc": "عملکرد رمزنگاری پرسرعت و مدرن با هدرهای مبهم‌شده برای جلوگیری از مسدودسازی.",
    "proto_vmess_title": "VMess & VLESS WS/gRPC",
    "proto_vmess_desc": "عبور هوشمند از CDNهای بین‌المللی نظیر کلودفلر بدون لو رفتن آی‌پی سرور اصلی.",
    "proto_ss_title": "Shadowsocks 2022",
    "proto_ss_desc": "استاندارد رمزنگاری نوین AEAD با سازگاری همه‌جانبه از پلاگین‌های SIP003.",
    "proto_psiphon_title": "تونل چندلایه سایفون",
    "proto_psiphon_desc": "جابجایی خودکار بین پروتکل‌های SSH، OSSH و وب مبهم برای پایداری مداوم.",
    "proto_openconnect_title": "OpenConnect AnyConnect",
    "proto_openconnect_desc": "پروتکل سازمانی پایدار برای برقراری ارتباط در شبکه‌های حساس دانشگاهی و شرکتی.",
    "proto_openvpn_title": "OpenVPN DCO",
    "proto_openvpn_desc": "شتاب‌دهنده کرنل لینوکس برای ارائه بیشترین پهنای باند ممکن بدون افت سرعت.",
    "proto_chain_title": "زنجیره پروکسی چندمرحله‌ای",
    "proto_chain_desc": "ترکیب و اتصال چندین سرور مختلف به صورت پیاپی برای دستیابی به نهایت ناشناسی.",
    "game_badge": "شتاب‌دهنده گیمینگ",
    "game_title": "پینگ فوق‌العاده پایین برای گیمرهای حرفه‌ای",
    "game_sub": "مسیریابی اختصاصی بسته‌های UDP و تنظیم دقیق هسته‌های پردازنده برای بازی‌های رقابتی.",
    "game_f1": "اولویت‌بندی بسته‌های UDP در کرنل",
    "game_f2": "مسیر مستقیم به سرورهای بازی آنلاین",
    "game_f3": "محافظت بلادرنگ در برابر حملات DDoS",
    "game_f4": "نمایش زنده پینگ و نوسان (Jitter)",
    "eco_badge": "سیستم کاملاً رایگان",
    "eco_title": "دریافت نامحدود امتیاز رایگان",
    "eco_sub": "بدون پرداخت حتی یک دلار، با جمع‌آوری امتیازات روزانه از وی‌پی‌ان باکیفیت لذت ببرید.",
    "eco_ad_title": "امتیاز تماشای تبلیغات",
    "eco_ad_desc": "با دیدن هر تبلیغ کوتاه بلافاصله 20 امتیاز هدیه به حسابتان اضافه می‌شود.",
    "eco_streak_title": "پاداش حضور روزانه",
    "eco_streak_desc": "هر روز به برنامه سر بزنید و پاداش روزانه خود را تا سقف 50 امتیاز دریافت کنید.",
    "eco_ref_title": "دعوت از دوستان",
    "eco_ref_desc": "کد معرف خود را به اشتراک بگذارید و به ازای هر دوست 50 امتیاز هدیه بگیرید.",
    "price_badge": "پلن‌های اشتراک",
    "price_title": "پلن VIP خود را انتخاب کنید",
    "price_sub": "دسترسی به بیش از 16000 سرور، پروتکل‌های فوق‌پیشرفته و ترافیک نامحدود همراه با 30 روز ضمانت بازگشت وجه.",
    "plan_w_title": "هفتگی پرو",
    "plan_w_desc": "تست پرسرعت کوتاه‌مدت، ایده‌آل برای سفرها و امور موقت.",
    "plan_w_sub": "پرداخت هفتگی",
    "plan_m_title": "ماهانه VIP",
    "plan_m_desc": "محبوب‌ترین پلن برای وب‌گردی روزمره، استریم ویدیو و دانلود با کیفیت بالا.",
    "plan_m_sub": "پرداخت ماهانه",
    "plan_y_title": "سالانه اولتیمیت",
    "plan_y_desc": "بهترین و اقتصادی‌ترین گزینه برای محافظت دائم از تمامی دستگاه‌های شما.",
    "plan_y_sub": "پرداخت سالانه (39.99 دلار در سال)",
    "plan_best_tag": "بهترین انتخاب",
    "plan_yp_title": "سالانه پلاس خانوادگی",
    "plan_yp_desc": "دسترسی نامحدود برای تمام اعضای خانواده با پشتیبانی اختصاصی 24 ساعته.",
    "plan_yp_sub": "پرداخت سالانه (59.99 دلار در سال)",
    "feat_all_servers": "دسترسی به 16000+ سرور بین‌المللی",
    "feat_unlimited": "پهنای باند و حجم ترافیک نامحدود",
    "feat_gaming": "حالت اختصاصی بازی و کاهش پینگ",
    "feat_vless": "پشتیبانی از VLESS، Hysteria 2 و WireGuard",
    "feat_devices": "اتصال همزمان نامحدود دستگاه‌ها",
    "feat_tor": "مسیریابی پیازی و پل‌های امنیتی Tor",
    "feat_support": "پشتیبانی فنی 24/7 در تمام روزهای هفته",
    "feat_gaming_vip": "سرورهای اختصاصی VIP ویژه بازی",
    "feat_tor_full": "حالت کامل Tor با پل‌های Snowflake",
    "feat_adblock": "مسدودکننده تبلیغات مزاحم و ترکرها",
    "feat_guarantee": "30 روز ضمانت بازگشت بی‌قیدوشرط وجه",
    "feat_family": "پشتیبانی از حداکثر 10 اتصال همزمان",
    "feat_amnezia": "پشتیبانی انحصاری از پروتکل AmneziaWG",
    "feat_audit": "گزارش هفتگی امنیت شبکه شخصی",
    "btn_choose": "انتخاب پلن",
    "btn_get_yearly": "خرید پلن سالانه",
    "packs_title": "بسته‌های شارژ امتیاز",
    "packs_sub": "امتیازات حساب خود را به صورت آنی افزایش داده و امکانات ویژه را فعال کنید.",
    "btn_buy_pts": "خرید بسته امتیاز",
    "act_badge": "بررسی فوری",
    "act_title": "فعالسازی لایسنس خریداری‌شده",
    "act_sub": "کد لایسنس یا کد تخفیف دارید؟ آن را در این بخش وارد کنید تا فعال شود.",
    "btn_verify_key": "بررسی و فعالسازی",
    "dl_badge": "دانلود رایگان",
    "dl_title": "دانلود نرم‌افزار Z VPN",
    "dl_sub": "سازگار با تمامی سیستم‌عامل‌های اصلی دسکتاپ و موبایل.",
    "btn_dl_android": "دانلود فایل APK",
    "modal_sub": "درگاه پرداخت امن با رمزنگاری سرتاسری",
    "form_email_lbl": "آدرس ایمیل (جهت دریافت کد لایسنس)",
    "form_account_lbl": "شناسه کاربری / دستگاه (اختیاری)",
    "summary_total": "مبلغ کل قابل پرداخت:",
    "Due": "سررسید فوری",
    "modal_security_notice": "رمزنگاری 256 بیتی SSL. لایسنس بلافاصله پس از تایید تراکنش صادر می‌شود.",
    "method_stripe_title": "کارت بانکی",
    "method_stripe_sub": "Visa, Mastercard, Apple Pay",
    "method_paypal_title": "پی‌پال (PayPal)",
    "method_paypal_sub": "پرداخت امن",
    "method_crypto_title": "ارز دیجیتال (USDT)",
    "method_crypto_sub": "TRC20, TON, Web3",
    "method_wallets_title": "ودافون و اورنج کش",
    "method_wallets_sub": "کیف پول‌های موبایلی مصر (EGP)",
    "lbl_wallet_phone": "شماره کیف پول موبایل (ودافون 010 / اورنج 012):",
    "ph_wallet_phone": "010xxxxxxxx یا 012xxxxxxxx (یا خالی بگذارید)",
    "hint_wallet_phone": "برداشت مستقیم آنی: تایید با کد *9*1# برای ودافون، یا اعلان اپلیکیشن اورنج کش.",
    "footer_vodafone_cash": "ودافون کش",
    "footer_orange_cash": "اورنج کش",
    "modal_plan_badge": "تکمیل اشتراک و پرداخت",
    "btn_proceed_payment": "ادامه جهت پرداخت امن",
    "footer_col_proto": "پروتکل‌ها",
    "footer_col_feat": "قابلیت‌ها",
    "footer_col_legal": "حقوقی و اعتماد",
    "footer_accepted_pay": "روش‌های پرداخت امن و ارزهای دیجیتال پذیرفته‌شده",
    "method_vfcash_title": "ودافون کش",
    "method_vfcash_sub": "کیف پول موبایل (EGP)",
    "method_orcash_title": "اورنج کش",
    "method_orcash_sub": "کیف پول موبایل (EGP)",
    "lbl_wallet_phone_vf": "شماره ودافون کش (010xxxxxxxx):",
    "ph_wallet_phone_vf": "010xxxxxxxx (یا خالی بگذارید)",
    "hint_wallet_phone_vf": "برداشت مستقیم آنی: کد *9*1# را گرفته و رمز عبور خود را وارد کنید.",
    "lbl_wallet_phone_or": "شماره اورنج کش (012xxxxxxxx):",
    "ph_wallet_phone_or": "012xxxxxxxx (یا خالی بگذارید)",
    "hint_wallet_phone_or": "برداشت مستقیم آنی: اپلیکیشن Orange Cash را باز کرده و تایید نمایید.",
    "nav_signin": "ورود",
    "login_title": "ورود به حساب کاربری ZVPN",
    "login_sub": "همگام‌سازی لایسنس‌ها، امتیازات و سرورهای برگزیده در تمام دستگاه‌ها.",
    "login_guarantee": "حفظ کامل حریم خصوصی تحت پایبندی سفت‌وسخت به عدم ثبت لاگ.",
    "acc_id_lbl": "شناسه کاربری:",
    "ID": "ID",
    "acc_pts_lbl": "موجودی امتیاز:",
    "acc_pts_note": "از امتیازات برای اتصال و بازگشایی قابلیت‌های VIP استفاده کنید.",
    "acc_streak_lbl": "روزهای متوالی حضور:",
    "acc_tier_lbl": "سطح کاربری فعلی:",
    "acc_ref_lbl": "کد معرف شما:",
    "acc_my_keys_title": "کدهای لایسنس من:",
    "acc_redeem_title": "اعتبارسنجی کد هدیه:",
    "Account": "حساب کاربری",
    "btn_claim_streak": "دریافت پاداش امروز",
    "btn_signout": "خروج از حساب",
    "btn_upgrade_account": "ارتقا به اشتراک VIP",
    "btn_copy": "کپی",
    "btn_redeem": "ثبت کد",
    "login_or_alt": "یا ورود مستقیم با شناسه کاربری / لایسنس",
    "btn_access": "ورود",
    "donate_badge": "حمایت از پایداری شبکه",
    "donate_title": "کمک‌های مالی رمزارزی",
    "donate_sub": "تمام کمک‌های مالی مستقیماً صرف نگهداری سرورها و ارتقای پهنای باند جهانی می‌شود.",
    "addresses": "آدرس رمزارزی",
    "btn_copy_addr": "کپی آدرس کیف پول",
    "btn_show_qr": "نمایش QR کد",
    "donate_footer_note": "تمام مبالغ اهدایی صرف گسترش زیرساخت‌ها و توسعه ابزارهای مقابله با سانسور می‌گردد.",
    "legal_title": "قوانین شرایط استفاده و حفظ حریم خصوصی",
    "hub_badge": "⚡ فایل‌های کانفیگ مستقیم (.OVPN / WIREGUARD)",
    "hub_title": "دانلود کانفیگ‌های پرسرعت سرور",
    "hub_sub": "دانلود پروفایل‌های مستقل برای کلاینت‌های OpenVPN، WireGuard و VLESS. بازگشایی فوری با امتیاز یا تماشای تبلیغ.",
    "hub_open_all": "مشاهده تمام ${serversFormatted} سرور در هاب اختصاصی سرورها ←",
    "nav_configs": "هاب سرورها",
    "modal_cfg_desc": "نحوه بازگشایی و دانلود این فایل کانفیگ رمزگذاری‌شده را انتخاب کنید:",
    "watch_ad_pts_txt": "تماشای تبلیغ (+۱۰ امتیاز)",
    "btn_watch_ad_pts": "تماشای تبلیغ (+۱۰ امتیاز)",
    "win_smartscreen_tip": "🛡️ اخطار ویندوز اسمارت‌اسکرین؟ روی <b>More info</b> و سپس <b>Run anyway</b> کلیک کنید",
    "dl_sub_platforms": "قابل نصب بر روی تمامی پلتفرم‌های اصلی. نسخه",
    "dl_win_desc": "ویندوز ۱۰ / ۱۱ — ۶۴ بیتی",
    "dl_btn_win_msi": "دانلود نصب‌کننده .MSI",
    "dl_linux_desc": "اوبونتو · دبیان · فدورا · عمومی",
    "dl_btn_linux_deb": "دانلود بسته .DEB",
    "dl_btn_linux_tar": "نسخه پرتابل (.tar.gz)",
    "dl_mac_desc": "مک macOS 12 Monterey به بعد",
    "badge_coming_soon": "به‌زودی",
    "btn_notify_ready": "پس از انتشار به من اطلاع بده",
    "dl_android_desc": "اندروید ۸.۰ به بالا · ARM64 / x86_64",
    "btn_dl_apk": "دانلود مستقیم فایل APK",
    "dl_ios_desc": "آیفون · آیپد · iOS 15+",
    "badge_app_store_review": "در حال بررسی در اپ استور",
    "dl_chrome_desc": "کروم · اج · بریو — استاندارد MV3",
    "dl_btn_chrome_zip": "دانلود افزونه (.zip)",
    "dl_btn_chrome_ext": "افزونه مرورگر کروم",
    "dl_btn_mac_dmg": "مک (بسته DMG)",
    "dl_btn_linux_pkg": "لینوکس (بسته DEB)",
    "cli_quick_install_title": "نصب سریع از طریق ترمینال (CMD / PowerShell / Bash)",
    "cli_no_browser": "بدون نیاز به باز کردن مرورگر",
    "cli_desc": "دانلود خودکار، بررسی امضای امنیتی و اجرای ZVPN از طریق شبکه لبه کلودفلر.",
    "pack_starter_title": "بسته استارتر",
    "pack_pro_title": "تقویت‌کننده پرو",
    "pack_ultra_title": "صندوقچه الترا",
    "cfg_profile_title": "پروفایل سرور",
    "cfg_unlock_ad_title": "بازگشایی رایگان با تماشای تبلیغ",
    "cfg_unlock_ad_bonus": "+۱۰ امتیاز جایزه",
    "cfg_unlock_ad_desc": "یک ویدیو کوتاه تماشا کنید تا این پروفایل فوراً باز شده و ۱۰ امتیاز جایزه دریافت کنید.",
    "btn_unlock_ad": "تماشای تبلیغ و دانلود رایگان",
    "cfg_unlock_pts_title": "بازگشایی فوری با امتیاز",
    "cfg_unlock_pts_balance": "موجودی شما: ۰ امتیاز",
    "cfg_unlock_pts_desc": "کسر ۵ امتیاز از حساب برای دانلود بدون معطلی.",
    "btn_unlock_pts": "کسر ۵ امتیاز و دانلود آنی",
    "legal_sec1_title": "۱. تضمین مطلق عدم ذخیره گزارش (Zero-Logs)",
    "legal_sec1_desc": "زد وی‌پی‌ان کاملاً بر روی حافظه موقت (RAM) کار می‌کند. ما هیچ آی‌پی، درخواست وب یا ترافیکی را ذخیره نمی‌کنیم.",
    "legal_sec2_title": "۲. استانداردهای امنیتی رمزنگاری",
    "legal_sec2_desc": "تمامی ارتباطات توسط الگوریتم‌های ChaCha20-Poly1305 و AES-256-GCM محافظت می‌شوند.",
    "legal_sec3_title": "۳. ضمانت بازگشت وجه ۳۰ روزه",
    "legal_sec3_desc": "در صورت عدم رضایت کامل، تا ۳۰ روز با itsbaask@gmail.com تماس بگیرید تا کل وجه بازگردانده شود.",
    "legal_sec4_title": "۴. سیاست استفاده منصفانه",
    "legal_sec4_desc": "استفاده از سرویس برای حملات دیداس، ارسال هرزنامه یا نفوذهای غیرقانونی کاملاً ممنوع است.",
    "btn_close": "بستن",
    "game_cluster_title": "پینگ زنده کلاسترهای گیمینگ",
    "game_ping_badge": "پینگ زنده TCP",
    "cluster_frankfurt": "فرانکفورت (مرکز اروپا)",
    "cluster_dubai": "دبی (خاورمیانه)",
    "cluster_singapore": "سنگاپور (جنوب شرق آسیا)",
    "cluster_useast": "شرق آمریکا (ویرجینیا)",
    "login_google_badge": "هویت تایید شده گوگل",
    "acc_google_linked": "متصل به حساب گوگل",
    "acc_keys_empty": "هنوز هیچ کلید لایسنسی خریداری نشده است.",
    "acc_tier_free": "سطح رایگان",
    "acc_tier_no_exp": "بدون انقضا",
    "acc_btn_refresh": "↻ بروزرسانی",
    "footer_brand_desc": "زیرساخت قدرتمند برای حفظ حریم خصوصی، شبکه تور و بازی‌های آنلاین. شبکه بدون گزارش و تونل‌های ضد فیلتر.",
    "footer_cloudflare_edge": "محافظت شده با کلودفلر · رمزنگاری پیشرفته وب‌کریپتو",
    "footer_link_zerologs": "خط‌مشی عدم ثبت لاگ",
    "footer_link_terms": "شرایط استفاده از خدمات",
    "footer_link_refund": "سیاست بازپرداخت وجه",
    "msg_key_copied": "کلید لایسنس در حافظه موقت کپی شد!",
    "msg_acc_refreshed": "اطلاعات حساب با موفقیت بروزرسانی شد!",
    "msg_ad_pts_success": "🎉 تبریک! +۱۰ امتیاز به موجودی شما اضافه شد!",
    "msg_streak_success": "🎉 تبریک! پاداش ورود متوالی روزانه دریافت شد!",
    "msg_streak_already": "پاداش امروز قبلاً دریافت شده است. فردا مراجعه کنید!",
    "msg_enter_license": "لطفاً کلید لایسنس را وارد کنید.",
    "msg_acc_id_copied": "شناسه حساب در حافظه کپی شد!",
    "msg_ref_copied": "لینک دعوت اختصاصی شما کپی شد!",
    "msg_signed_out": "با موفقیت از حساب خارج شدید.",
    "msg_invalid_email": "لطفاً یک ایمیل معتبر وارد کنید.",
    "msg_vf_invalid": "شماره ودافون کش باید با 010 شروع شده و ۱۱ رقم باشد.",
    "msg_or_invalid": "شماره اورنج کش باید با 012 شروع شده و ۱۱ رقم باشد.",
    "msg_wallet_pending": "درخواست ارسال شد! تراکنش ظرف چند دقیقه پس از کسر وجه تایید خواهد شد.",
    "msg_checkout_err": "خطا در فرآیند پرداخت: ",
    "msg_gateway_err": "خطا در اتصال به درگاه پرداخت: ",
    "msg_addr_copied": "آدرس کیف پول کپی شد!",
    "msg_macos_soon": "اپلیکیشن ZVPN برای مک در مرحله بسته‌بندی نهایی است و به‌زودی منتشر می‌شود!",
    "msg_ios_soon": "اپلیکیشن ZVPN برای iOS در مرحله بررسی اپ استور اپل است و به‌زودی منتشر می‌شود!",
    "doc_title": "زد وی‌پی‌ان – حریم خصوصی نسل جدید، تور و گیمینگ",
    "pay_verified_badge": "✓ پرداخت با موفقیت تایید شد",
    "spot_stripe_desc": "کارت‌های اعتباری بین‌المللی (Visa, Mastercard, Apple Pay, Google Pay) با رمزنگاری 256 بیتی Stripe",
    "spot_paypal_desc": "پرداخت فوری با یک کلیک همراه با ضمانت رسمی حفاظت از خریدار پی‌پال",
    "spot_crypto_desc": "پرداخت مستقیم کریپتو با تتر USDT (TRC20/TON)، بیت‌کوین و اتریوم از طریق NOWPayments",
    "spot_vfcash_desc": "کیف پول ودافون کش (010) • کسر مستقیم به پوند مصر با نرخ لحظه‌ای بانک (تایید با کد *9*1#)",
    "spot_orcash_desc": "کیف پول اورنج کش (012) • کسر مستقیم به پوند مصر با نرخ لحظه‌ای بانک (تایید در اپلیکیشن اورنج)",
    "spot_egp_rate_prefix": "🏦 نرخ لحظه‌ای بانک مرکزی:",
    "ph_email": "name@example.com",
    "ph_account": "مانند dev_xxxx یا خالی بگذارید",
    "footer_link_gaming": "حالت گیمینگ فوق‌حرفه‌ای",
    "footer_link_economy": "سیستم امتیازدهی رایگان",
    "footer_link_activate": "تایید اعتبار لایسنس",
    "footer_link_pricing": "اشتراک‌های اختصاصی VIP",
    "footer_link_download": "دانلود اپلیکیشن",
    "footer_link_privacy": "سیاست حفظ حریم خصوصی",
    "footer_link_canary": "بیانیه قناری شفافیت",
    "dl_ios_coming_soon": "اپ استور — به‌زودی"
  }
};

const LANG_META = {
  en: { label: 'English', flag: '🇬🇧', dir: 'ltr' },
  ar: { label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  es: { label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  fr: { label: 'Français', flag: '🇫🇷', dir: 'ltr' },
  de: { label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  ru: { label: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  zh: { label: '简体中文', flag: '🇨🇳', dir: 'ltr' },
  fa: { label: 'فارسی', flag: '🇮🇷', dir: 'rtl' },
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

// ─── Google Identity & User Account Portal ───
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

// Escape untrusted text before it goes into innerHTML
function escHtml(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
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
    errEl.textContent = currentLang === 'ar' ? 'يرجى إدخال معرف الحساب أو كود الترخيص.' : 'Please enter an Account ID or License Key.';
    return;
  }

  errEl.style.display = 'none';
  btn.disabled = true;
  btn.textContent = '...';

  try {
    const res = await fetch('/api/v1/user/account?account_id=' + encodeURIComponent(val));
    const data = await res.json();
    btn.disabled = false;
    btn.textContent = currentLang === 'ar' ? 'دخول' : 'Open';

    if (data.success) {
      currentUser = data;
      if (data.session_token) localStorage.setItem('zvpn_web_token', data.session_token);
      localStorage.setItem('zvpn_web_user', JSON.stringify(data));
      updateUserNavUI(data);
      closeLoginModal();
      openAccountModal();
    } else {
      errEl.style.display = 'block';
      errEl.textContent = data.error || (currentLang === 'ar' ? 'لم يتم العثور على حساب بهذا المعرف' : 'Account or license not found.');
    }
  } catch (e) {
    btn.disabled = false;
    btn.textContent = currentLang === 'ar' ? 'دخول' : 'Open';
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
    claimBtn.textContent = currentLang === 'ar' ? 'استلام المكافأة' : 'Claim Bonus';
  } else {
    claimBtn.disabled = true;
    claimBtn.style.opacity = '0.5';
    claimBtn.textContent = currentLang === 'ar' ? 'تم الاستلام اليوم' : 'Claimed Today';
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
    expEl.textContent = (currentLang === 'ar' ? 'ينتهي في: ' : 'Expires: ') + expDate.toLocaleDateString();
  } else {
    expEl.textContent = currentLang === 'ar' ? 'صلاحية دائمة / حساب مجاني' : 'Lifetime / Free Account';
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
      (currentLang === 'ar' ? 'لا توجد مفاتيح تراخيص مشتراة بعد.' : 'No purchased license keys yet.') + '</div>';
  } else {
    licContainer.innerHTML = licenses.map(l => {
      const exp = l.valid_until ? new Date(l.valid_until).toLocaleDateString() : 'Lifetime';
      return '<div class="acc-key-row">' +
        '<div>' +
          '<b style="color: var(--accent); letter-spacing: 0.05em;">' + escHtml(l.license_key) + '</b>' +
          '<div style="font-size: 0.72rem; color: var(--text-muted);">' + escHtml((l.tier || 'VIP').toUpperCase()) + ' • ' + exp + '</div>' +
        '</div>' +
        '<button class="btn-sm outline" data-key="' + escHtml(l.license_key) + '" onclick="copyLicenseFromAccount(this.dataset.key)">Copy</button>' +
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
    btn.innerHTML = '<span style="display:inline-block;animation:spin 1s linear infinite;">⏳</span> ' + (currentLang === 'ar' ? 'جارٍ تحميل رابط الراعي...' : 'Loading Shortlink...');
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
    '<div style="background:#0c101d;border:1px solid rgba(198,255,0,0.35);border-radius:18px;width:100%;max-width:440px;padding:24px;box-shadow:0 4px 16px rgba(0, 0, 0, 0.45);text-align:center;position:relative;direction:' + (isAr ? 'rtl' : 'ltr') + ';">' +
      '<div style="font-size:2rem;margin-bottom:8px;">🔗</div>' +
      '<h3 style="font-size:1.25rem;font-weight:800;color:#fff;margin:0 0 6px;">' + (isAr ? 'اختصار رابط الراعي الرسمي (exe.io)' : 'Official Sponsor Shortlink (exe.io)') + '</h3>' +
      '<p style="font-size:0.85rem;color:#8E9BAE;margin:0 0 14px;">' + (isAr ? 'تم فتح رابط الراعي. قم باختصار الرابط والعودة للموقع أو الانتظار <b style="color:#C6FF00;">10 ثوانٍ</b> لتحصل فوراً على <b style="color:#C6FF00;">+15 نقطة مجانية</b>!' : 'Shortlink opened via exe.io. Complete it or wait <b style="color:#C6FF00;">10 seconds</b> to earn <b style="color:#C6FF00;">+15 Free Reward Points</b>!') + '</p>' +
      '<a href="' + shortlinkUrl + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;margin-bottom:16px;padding:8px 16px;border-radius:8px;background:rgba(198,255,0,0.1);border:1px solid rgba(198,255,0,0.35);color:#c6ff00;font-size:0.8rem;font-weight:700;text-decoration:none;">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg> ' +
        (isAr ? '🔗 فتح اختصار الرابط (exe.io) مجدداً إذا لم يفتح تلقائياً' : '🔗 Reopen Shortlink (exe.io)') +
      '</a>' +
      '<div style="background:#060913;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:16px;margin-bottom:16px;position:relative;overflow:hidden;">' +
        '<div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;">' +
          '<div style="width:10px;height:10px;border-radius:50%;background:#C6FF00;animation:pulse 1.5s infinite;"></div>' +
          '<span style="font-size:0.8rem;color:#c6ff00;font-weight:700;font-family:var(--font-mono);">' + (isAr ? 'التحقق من اختصار الرابط (exe.io)...' : 'VERIFYING SHORTLINK STREAM (exe.io)...') + '</span>' +
        '</div>' +
        '<div style="width:100%;height:8px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;">' +
          '<div id="ad-progress-bar" style="width:0%;height:100%;background:#c6ff00;transition:width 0.2s linear;"></div>' +
        '</div>' +
      '</div>' +
      '<div id="ad-countdown-lbl" style="font-family:var(--font-mono);font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:12px;">' +
        (isAr ? 'يرجى الانتظار <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> ثوانٍ...' : 'Please wait <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> seconds...') +
      '</div>' +
      '<button id="ad-close-btn" disabled style="width:100%;padding:12px;border-radius:12px;font-weight:800;font-size:0.9rem;background:rgba(255,255,255,0.1);color:#666;border:none;cursor:not-allowed;">' +
        (isAr ? 'استلام النقاط (+15)' : 'Claim Reward (+15 Pts)') +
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
      if (countLbl) countLbl.innerHTML = '<span style="color:#C6FF00;">' + (isAr ? '✓ اكتمل اختصار الرابط بنجاح! اضغط أدناه لاستلام النقاط.' : '✓ Shortlink Verified! Click below to claim.') + '</span>';
      if (closeBtn) {
        closeBtn.disabled = false;
        closeBtn.style.background = '#C6FF00';
        closeBtn.style.color = '#000';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.45)';
        closeBtn.onclick = async () => {
          closeBtn.disabled = true;
          closeBtn.textContent = isAr ? 'جارٍ تسجيل النقاط...' : 'Claiming +15 Points...';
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
            alert(isAr ? '🎉 مبروك! تمت إضافة +15 نقطة لرصيدك بنجاح! رصيدك الحالي: ' + newPts.toLocaleString() + ' نقطة.' : '🎉 Congratulations! +15 Points added successfully! Current balance: ' + newPts.toLocaleString() + ' PTS.');
          } catch (e) {
            console.error('Shortlink reward failed:', e);
          } finally {
            adModal.style.display = 'none';
            if (btn) {
              btn.disabled = false;
              btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> ' + (isAr ? 'اختصار رابط (+15 نقطة)' : 'Shorten Link (+15 Pts)');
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
        'تهانينا! حصلت على +' + data.reward_claimed + ' نقطة مكافأة دخول متتالي!' :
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
    btn.textContent = currentLang === 'ar' ? 'تفعيل الكود' : 'Redeem';

    if (data.success) {
      msg.style.display = 'block';
      msg.style.color = 'var(--success)';
      msg.textContent = '✓ ' + (data.message || 'Key successfully bound to account!');
      input.value = '';
      refreshAccountData(false);
    } else {
      msg.style.display = 'block';
      msg.style.color = 'var(--danger)';
      msg.textContent = '✗ ' + (data.error || 'Invalid license key.');
    }
  } catch (e) {
    btn.disabled = false;
    btn.textContent = 'Redeem';
    msg.style.display = 'block';
    msg.style.color = 'var(--danger)';
    msg.textContent = '✗ Network error: ' + e.message;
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
    const egpUnit = (currentLang === 'ar' || currentLang === 'fa' ? 'ج.م' : 'EGP');
    priceEl.textContent = egpAmount.toLocaleString() + ' ' + egpUnit;
    if (rateRow && rateText) {
      rateRow.style.display = 'block';
      const prefix = dict.spot_egp_rate_prefix || '🏦 Live Central Bank Rate:';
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
    pts_3000: 'pack_ultra_title',
    api_50_monthly: 'api_title'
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
        el.textContent = '≈ ' + egp.toLocaleString() + ' ج.م (سعر البنك)';
      } else {
        el.textContent = '≈ ' + egp.toLocaleString() + ' EGP (Bank Rate)';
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
    stripe: '💳',
    paypal: '🛡️',
    crypto: '⚡',
    vfcash: '🔴',
    orcash: '🟠'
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
    spotIconEl.textContent = icons[method] || '💳';
    spotTextEl.textContent = desc;
  }

  updateCheckoutSummaryPrice();
}

async function processCheckout() {
  const email = document.getElementById('checkout-email').value.trim();
  const accountId = document.getElementById('checkout-account').value.trim();
  const walletPhone = (document.getElementById('checkout-wallet-phone')?.value || '').trim();
  const submitBtn = document.getElementById('checkout-submit-btn');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    alert(getI18nMsg('msg_invalid_email', 'Please enter a valid email address.'));
    return;
  }

  const isWallet = (currentPaymentMethod === 'vfcash' || currentPaymentMethod === 'orcash' || currentPaymentMethod === 'sha7nawy');
  if (isWallet) {
    if (currentPaymentMethod === 'vfcash' && !/^010\d{8}$/.test(walletPhone)) {
      alert(getI18nMsg('msg_vf_invalid', 'Vodafone Cash number must start with 010 and be 11 digits.'));
      return;
    }
    if (currentPaymentMethod === 'orcash' && !/^012\d{8}$/.test(walletPhone)) {
      alert(getI18nMsg('msg_or_invalid', 'Orange Cash number must start with 012 and be 11 digits.'));
      return;
    }
  }

  submitBtn.disabled = true;
  submitBtn.textContent = currentLang === 'ar' ? 'جارٍ الاتصال ببوابة الدفع...' : 'Connecting to Gateway...';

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
      submitBtn.textContent = (currentLang === 'ar' ? 'تأكيد السحب على الهاتف...' : 'Confirming on Phone...');
      const phoneInstruct = (currentLang === 'ar'
        ? (walletPhone.startsWith('010') ? 'يرجى طلب كود *9*1# وإدخال الرقم السري لمحفظة فودافون كاش.' : 'يرجى فتح تطبيق Orange Cash وتأكيد طلب السحب المعلق.')
        : (walletPhone.startsWith('010') ? 'Please dial *9*1# on Vodafone Cash and enter your PIN.' : 'Please open Orange Cash app and approve the pending debit request.'));
      
      const confirmMsg = phoneInstruct + '\\n\\n' + (currentLang === 'ar'
        ? 'اضغط OK بعد إدخال الرقم السري لتأكيد المعاملة فوراً.'
        : 'Click OK after entering your PIN on your phone to finalize immediately.');

      const userConfirm = confirm(confirmMsg);
      if (userConfirm) {
        submitBtn.textContent = (currentLang === 'ar' ? 'جارٍ تأكيد السحب وإصدار التفعيل...' : 'Issuing license...');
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
          alert(confData.message || (currentLang === 'ar' ? 'سيتم تأكيد المعاملة تلقائياً خلال دقائق بمجرد خصم المبلغ.' : 'Payment will be confirmed automatically once approved.'));
        }
      }
      submitBtn.disabled = false;
      submitBtn.textContent = (currentLang === 'ar' ? 'متابعة الدفع الآمن' : 'Proceed to Secure Payment');
      return;
    } else if (data.url) {
      window.location.href = data.url;
    } else if (data.error) {
      alert((currentLang === 'ar' ? 'خطأ في عملية الدفع: ' : 'Checkout error: ') + data.error);
      submitBtn.disabled = false;
      submitBtn.textContent = (currentLang === 'ar' ? 'متابعة الدفع الآمن' : 'Proceed to Secure Payment');
    }
  } catch (err) {
    alert((currentLang === 'ar' ? 'فشل الاتصال ببوابة الدفع: ' : 'Payment gateway request failed: ') + err.message);
    submitBtn.disabled = false;
    submitBtn.textContent = (currentLang === 'ar' ? 'متابعة الدفع الآمن' : 'Proceed to Secure Payment');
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
      resultDiv.innerHTML = '<div style="color: var(--success); font-weight: 700; font-size: 1.1rem; margin-bottom: 6px;">✓ ' + (currentLang === 'ar' ? 'الترخيص صالح ونشط' : 'License Key Active & Valid') + '</div>' +
        '<div style="font-size: 0.95rem; color: #fff;">' +
        '<b>Tier:</b> ' + (data.tier || 'PREMIUM_PLUS').toUpperCase() + ' | ' +
        '<b>Points Balance:</b> ' + (data.points || 0) + ' PTS | ' +
        '<b>Expires:</b> ' + (data.valid_until ? new Date(data.valid_until).toLocaleDateString() : 'Lifetime') +
        '</div>';
    } else {
      resultDiv.style.background = 'rgba(255, 71, 87, 0.1)';
      resultDiv.style.border = '1px solid var(--danger)';
      resultDiv.innerHTML = '<span style="color: var(--danger); font-weight: 700;">✗ ' + escHtml(data.error || 'Invalid or expired license key.') + '</span>';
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
      if (sessionId) query = 'session_id=' + encodeURIComponent(sessionId);
      else if (paypalOrderId) query = 'paypal_order_id=' + encodeURIComponent(paypalOrderId);
      else if (orderId) query = 'order_id=' + encodeURIComponent(orderId);

      const verifyUrl = '/api/v1/checkout/verify-session?' + query;
      const res = await fetch(verifyUrl);
      const data = await res.json();
      if (data.paid && (data.partner_api_key || data.license_key)) {
        if (data.partner_api_key) {
          issuedKeyEl.textContent = data.partner_api_key;
          const subEl = document.querySelector('[data-t="lic_issued_sub"]');
          if (subEl) subEl.textContent = 'Partner API Key active! Use header X-Partner-API-Key on GET https://z-vpn.site/api/v1/partner/servers';
        } else {
          issuedKeyEl.textContent = data.license_key;
        }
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
          toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#050608;border:1px solid #C6FF00;border-radius:12px;padding:16px 24px;color:#fff;z-index:999999;box-shadow:0 4px 16px rgba(0, 0, 0, 0.45);display:flex;align-items:center;gap:12px;font-weight:700;';
          toast.innerHTML = '<span style="font-size:1.5rem;">🎉</span> <div><div style="color:#C6FF00;font-size:0.95rem;">' + (currentLang === 'ar' ? 'تم تأكيد رابط الراعي بنجاح!' : 'Sponsor Link Verified!') + '</div><div style="color:#aaa;font-size:0.8rem;">' + (currentLang === 'ar' ? 'تمت إضافة +15 نقطة مجانية إلى رصيدك.' : '+15 Free Points added to your balance.') + '</div></div>';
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
        'أكثر من ' + current.toLocaleString() + ' خادم نشط' :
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
    alert((currentLang === 'ar' ? 'تم نسخ عنوان ' : 'Copied address for ') + label + '!');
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

// ── Server Configs Hub & Monetized Downloads (Top 6 Showcase) ──
let allFeaturedConfigs = [
  { id: 'vpngate_164.70.136.183_1671_1823', name: 'Japan Ultra #1823', country: 'Japan', country_code: 'JP', flag: '🇯🇵', protocol: 'openvpn', speed_mbps: 928, latency_ms: 2, cost_points: 5 },
  { id: 'vpngate_70.184.69.178_1505_536', name: 'United States High-Speed #536', country: 'United States', country_code: 'US', flag: '🇺🇸', protocol: 'openvpn', speed_mbps: 324, latency_ms: 7, cost_points: 5 },
  { id: 'omgvpn_omgvip_DE01.GIAMPING.COM_185.220.101.5_10', name: 'Germany Frankfurt #10', country: 'Germany', country_code: 'DE', flag: '🇩🇪', protocol: 'openvpn', speed_mbps: 450, latency_ms: 28, cost_points: 5 },
  { id: 'omgvpn_omgvip_GB01.GIAMPING.COM_185.220.102.5_15', name: 'United Kingdom London #15', country: 'United Kingdom', country_code: 'GB', flag: '🇬🇧', protocol: 'openvpn', speed_mbps: 380, latency_ms: 32, cost_points: 5 },
  { id: 'omgvpn_omgvip_SG01.GIAMPING.COM_185.220.103.5_20', name: 'Singapore SuperNode #20', country: 'Singapore', country_code: 'SG', flag: '🇸🇬', protocol: 'openvpn', speed_mbps: 520, latency_ms: 18, cost_points: 5 },
  { id: 'publicvpnlist_pvl_45aac3cd402fac6a15dab04d_7', name: 'France Paris #7', country: 'France', country_code: 'FR', flag: '🇫🇷', protocol: 'openvpn', speed_mbps: 280, latency_ms: 35, cost_points: 5 }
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
      (currentLang === 'ar' ? 'لا توجد سيرفرات مطابقة لهذا الفلتر حالياً.' : 'No matching server configs found for this filter.') +
      '</p>';
    return;
  }

  container.innerHTML = displayServers.map(function(s) {
    const pingClass = s.latency_ms < 50 ? 'ping-good' : '';
    const protoLabel = (s.protocol || 'OPENVPN').toUpperCase();
    const btnText = currentLang === 'ar' ? 'تحميل السيرفر' : 'Download Config';
    return '<div class="config-card">' +
      '<div>' +
        '<div class="config-card-header">' +
          '<div class="config-country-box">' +
            '<span class="config-flag">' + renderCyberFlag(s.country_code) + '</span>' +
            '<div>' +
              '<div class="config-country-title">' + escHtml(s.country) + '</div>' +
              '<div class="config-country-sub">' + escHtml(s.name) + '</div>' +
            '</div>' +
          '</div>' +
          '<span class="config-proto-badge">' + escHtml(protoLabel) + '</span>' +
        '</div>' +
        '<div class="config-stats-row">' +
          '<div class="config-stat-item">' +
            '<span class="config-stat-label">' + (currentLang === 'ar' ? 'الاستجابة' : 'Latency') + '</span>' +
            '<span class="config-stat-value ' + pingClass + '">⚡ ' + s.latency_ms + ' ms</span>' +
          '</div>' +
          '<div class="config-stat-item" style="margin-left: auto;">' +
            '<span class="config-stat-label">' + (currentLang === 'ar' ? 'السرعة' : 'Uplink') + '</span>' +
            '<span class="config-stat-value">' + s.speed_mbps + ' Mbps</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="config-actions">' +
        '<button class="config-dl-btn" data-id="' + escHtml(s.id) + '" onclick="openConfigUnlockModal(this.dataset.id)">' +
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
      (currentLang === 'ar' ? 'مشاهدة إعلان الراعي والتحميل مجاناً (+10 نقاط)' : 'Watch Sponsor Ad & Download Free (+10 Pts)');
  }
  if (btnPts) {
    btnPts.disabled = false;
    btnPts.innerHTML = currentLang === 'ar' ? 'خصم 5 نقاط والتحميل الفوري' : 'Deduct 5 Points & Download Now';
  }

  document.getElementById('modal-cfg-flag').innerHTML = renderCyberFlag(s.country_code, 'lg');
  document.getElementById('modal-cfg-name').textContent = s.country + ' – ' + s.name;
  document.getElementById('modal-cfg-proto').textContent = (s.protocol || 'OPENVPN').toUpperCase();
  document.getElementById('modal-cfg-ping').innerHTML = '<svg class="cyber-svg-icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> ' + s.latency_ms + ' ms';
  document.getElementById('modal-cfg-speed').textContent = s.speed_mbps + ' Mbps';

  const userPts = currentUser ? (currentUser.total_points || 0) : 0;
  const ptsEl = document.getElementById('modal-cfg-user-pts');
  if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'رصيدك: ' : 'Your Balance: ') + userPts + ' pts';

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
          ? '⚠️ رصيد نقاطك غير كافٍ (تحتاج 5 نقاط). اضغط على <b>مشاهدة إعلان الراعي</b> للتحميل مجاناً وربح +10 نقاط فوراً!'
          : '⚠️ Insufficient points (requires 5 pts). Click <b>Watch Sponsor Ad</b> to download free & earn +10 bonus points!';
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
          ? '🎬 <b>جاري عرض رابط الراعي (exe.io)...</b> يرجى الانتظار <span style="font-size:1.1rem; font-weight:800; color:#fff;">(' + seconds + ' ثوانٍ)</span> لفك القفل مجاناً وربح +10 نقاط.'
          : '🎬 <b>Viewing Sponsor Link (exe.io)...</b> Please wait <span style="font-size:1.1rem; font-weight:800; color:#fff;">(' + seconds + 's)</span> to unlock free & claim +10 bonus pts.';
      }
      if (btnAd) {
        btnAd.textContent = currentLang === 'ar' ? 'جاري التحقق من الرابط (' + seconds + 's)...' : 'Verifying Link (' + seconds + 's)...';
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
          statusEl.style.background = 'rgba(198, 255, 0, 0.12)';
          statusEl.style.color = '#c6ff00';
          statusEl.innerHTML = currentLang === 'ar'
            ? '✓ <b>تمت مشاهدة الإعلان بنجاح!</b> جاري فك التشفير وتنزيل ملف السيرفر...'
            : '✓ <b>Ad verified successfully!</b> Decrypting config & downloading...';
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
        statusEl.textContent = data.error || (currentLang === 'ar' ? 'فشل فك قفل السيرفر.' : 'Failed to unlock config.');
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
    if (ptsEl) ptsEl.textContent = (currentLang === 'ar' ? 'رصيدك: ' : 'Your Balance: ') + (data.remaining_points || 0) + ' pts';

    if (statusEl) {
      statusEl.style.background = 'rgba(46, 213, 115, 0.15)';
      statusEl.style.color = '#2ed573';
      statusEl.innerHTML = currentLang === 'ar'
        ? '✓ <b>تم فك القفل وبدء التحميل فوراً!</b> تم تحديث نقاطك: ' + (data.remaining_points || 0) + ' نقطة.'
        : '✓ <b>Config unlocked & downloaded successfully!</b> Points balance: ' + (data.remaining_points || 0) + ' pts.';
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
      statusEl.textContent = (currentLang === 'ar' ? 'حدث خطأ أثناء التحميل: ' : 'Error: ') + err.message;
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

// ── ZVPN Custom Cursor Trail ──────────────────────────────────────────────────
(function initCursorTrail() {
  var trail = document.getElementById('zvpn-cursor-trail');
  if (!trail || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) return;
  var tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('pointermove', function(e) { tx = e.clientX; ty = e.clientY; trail.style.opacity = '1'; });
  document.addEventListener('pointerdown', function() {
    trail.style.width = '20px'; trail.style.height = '20px';
    trail.style.borderColor = 'rgba(198,255,0,0.75)';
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
${THEME_SCRIPT}
</body>
</html>`;
}
