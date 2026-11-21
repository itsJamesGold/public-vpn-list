import fs from 'fs';
import vm from 'vm';

console.log('=== Cyber Icon Transformation Tool ===');

// --- 1. Patch website.js ---
let web = fs.readFileSync('src/website.js', 'utf8').replace(/\r\n/g, '\n');
fs.writeFileSync('src/website.js.bak-icons', web, 'utf8');

// Ensure cyber-icon CSS in website.js
const webCssMarker = '/* === Cyber Icon & Flag Styles === */';
if (!web.includes(webCssMarker)) {
  const insertCss = `
  ${webCssMarker}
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
`;
  const styleClose = web.indexOf('</style>');
  web = web.slice(0, styleClose) + insertCss + web.slice(styleClose);
}

// Ensure renderCyberFlag in website.js client script
if (!web.includes('function renderCyberFlag(')) {
  const flagJs = `
    function renderCyberFlag(code, size) {
      if (!code || code === 'all' || code === 'XX' || code === 'GLOBAL' || code === '🌐') {
        return '<span class="cyber-flag-badge"><svg class="cyber-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>';
      }
      var c = String(code).toLowerCase();
      var isLg = (size === 'lg');
      return '<img class="cyber-flag-img ' + (isLg ? 'flag-lg' : '') + '" src="https://flagcdn.com/' + (isLg ? 'w80' : 'w40') + '/' + c + '.png" srcset="https://flagcdn.com/' + (isLg ? 'w160' : 'w80') + '/' + c + '.png 2x" width="' + (isLg ? 38 : 20) + '" height="' + (isLg ? 26 : 14) + '" alt="' + code + '" loading="lazy" onerror="this.outerHTML=\\'<span class=\\\\\\'cyber-flag-fallback\\\\\\'>' + code.toUpperCase() + '</span>\\'" />';
    }
`;
  const scriptOpen = web.indexOf('<script>');
  web = web.slice(0, scriptOpen + 8) + flagJs + web.slice(scriptOpen + 8);
}

// In website.js: replace emoji badges and tab buttons
web = web.replace('⚡ DIRECT CONFIG PROFILES (.OVPN / WIREGUARD)', '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> DIRECT CONFIG PROFILES (.OVPN / WIREGUARD)');
web = web.replace('⚡ تحميل ملفات السيرفرات المباشرة (.OVPN / WIREGUARD)', '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> تحميل ملفات السيرفرات المباشرة (.OVPN / WIREGUARD)');

web = web.replace('<span>🌐 Open Dedicated Server Hub (16,000+ Nodes)</span>', '<svg class="cyber-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> <span>Open Dedicated Server Hub (16,000+ Nodes)</span>');

web = web.replace('<span>🌐 All Servers</span>', '<svg class="cyber-svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> <span>All Servers</span>');
web = web.replace('<span>⚡ Low Ping Gaming (&lt;50ms)</span>', '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> <span>Low Ping Gaming (&lt;50ms)</span>');

// Country tabs on website.js
web = web.replace('<span>🇺🇸 United States</span>', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/us.png" srcset="https://flagcdn.com/w80/us.png 2x" width="20" height="14" alt="US" /> <span>United States</span>');
web = web.replace('<span>🇩🇪 Germany</span>', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/de.png" srcset="https://flagcdn.com/w80/de.png 2x" width="20" height="14" alt="DE" /> <span>Germany</span>');
web = web.replace('<span>🇯🇵 Japan</span>', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/jp.png" srcset="https://flagcdn.com/w80/jp.png 2x" width="20" height="14" alt="JP" /> <span>Japan</span>');
web = web.replace('<span>🇬🇧 United Kingdom</span>', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/gb.png" srcset="https://flagcdn.com/w80/gb.png 2x" width="20" height="14" alt="GB" /> <span>United Kingdom</span>');
web = web.replace('<span>🇸🇬 Singapore</span>', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/sg.png" srcset="https://flagcdn.com/w80/sg.png 2x" width="20" height="14" alt="SG" /> <span>Singapore</span>');
web = web.replace('<span>🇫🇷 France</span>', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/fr.png" srcset="https://flagcdn.com/w80/fr.png 2x" width="20" height="14" alt="FR" /> <span>France</span>');

// Clean emoji in modal in website.js
web = web.replace('🎬 Free Unlock via Sponsor Ad', '<svg class="cyber-svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> Free Unlock via Sponsor Ad');
web = web.replace('⚡ Instant Points Unlock', '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> Instant Points Unlock');

// In config rendering inside website.js
web = web.replace(
  "'<span class=\"config-flag\">' + (s.flag || '🌐') + '</span>'",
  "'<span class=\"config-flag\">' + renderCyberFlag(s.country_code) + '</span>'"
);
web = web.replace(
  "'>⚡ ' + s.latency_ms + ' ms</span>'",
  "'><svg class=\"cyber-svg-icon\" width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg> ' + s.latency_ms + ' ms</span>'"
);
web = web.replace(
  "document.getElementById('modal-cfg-flag').textContent = s.flag || '🌐';",
  "document.getElementById('modal-cfg-flag').innerHTML = renderCyberFlag(s.country_code, 'lg');"
);
web = web.replace(
  "document.getElementById('modal-cfg-ping').textContent = '⚡ ' + s.latency_ms + ' ms';",
  "document.getElementById('modal-cfg-ping').innerHTML = '<svg class=\"cyber-svg-icon\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg> ' + s.latency_ms + ' ms';"
);

// Clean up static server names in website.js
web = web.replace(/name:\s*'⚡\s*([^']+)'/g, "name: '$1'");

fs.writeFileSync('src/website.js', web, 'utf8');
console.log('website.js patched successfully with Cyber Icons!');


// --- 2. Patch servers_page.js ---
let srv = fs.readFileSync('src/servers_page.js', 'utf8').replace(/\r\n/g, '\n');
fs.writeFileSync('src/servers_page.js.bak-icons', srv, 'utf8');

// Ensure cyber-icon CSS in servers_page.js
const srvCssMarker = '/* === Cyber Icon & Flag Styles === */';
if (!srv.includes(srvCssMarker)) {
  const insertCss = `
    ${srvCssMarker}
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
`;
  const styleClose = srv.indexOf('</style>');
  srv = srv.slice(0, styleClose) + insertCss + srv.slice(styleClose);
}

// Continent buttons in servers_page.js
srv = srv.replace(
  '<span>🌎</span><span data-t="cont_americas">Americas</span>',
  '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M7 10c1-2 3-2 4-1 2 2 1 4 3 4s3-1 3-2"/></svg> <span data-t="cont_americas">Americas</span>'
);
srv = srv.replace(
  '<span>🇪🇺</span><span data-t="cont_europe">Europe</span>',
  '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="12 6 13.5 9 16.5 9 14 11 15 14 12 12.5 9 14 10 11 7.5 9 10.5 9"/></svg> <span data-t="cont_europe">Europe</span>'
);
srv = srv.replace(
  '<span>🌏</span><span data-t="cont_asia">Asia Pacific</span>',
  '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 8c2 1 2 3 1 4-2 2-4 2-5 4"/></svg> <span data-t="cont_asia">Asia Pacific</span>'
);
srv = srv.replace(
  '<span>🕌</span><span data-t="cont_arab">Middle East &amp; Arab</span>',
  '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg> <span data-t="cont_arab">Middle East &amp; Arab</span>'
);

// Language dropdown flags in servers_page.js
const langFlagsReplacements = [
  ['<span id="lang-current-flag">🇬🇧</span>', '<span id="lang-current-flag"><img class="cyber-flag-img" src="https://flagcdn.com/w40/gb.png" srcset="https://flagcdn.com/w80/gb.png 2x" width="20" height="14" alt="en" /></span>'],
  ['<span class="flag">🇬🇧</span> English', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/gb.png" srcset="https://flagcdn.com/w80/gb.png 2x" width="20" height="14" alt="en" /> English'],
  ['<span class="flag">🇸🇦</span> العربية', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/sa.png" srcset="https://flagcdn.com/w80/sa.png 2x" width="20" height="14" alt="ar" /> العربية'],
  ['<span class="flag">🇫🇷</span> Français', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/fr.png" srcset="https://flagcdn.com/w80/fr.png 2x" width="20" height="14" alt="fr" /> Français'],
  ['<span class="flag">🇪🇸</span> Español', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/es.png" srcset="https://flagcdn.com/w80/es.png 2x" width="20" height="14" alt="es" /> Español'],
  ['<span class="flag">🇷🇺</span> Русский', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/ru.png" srcset="https://flagcdn.com/w80/ru.png 2x" width="20" height="14" alt="ru" /> Русский'],
  ['<span class="flag">🇹🇷</span> Türkçe', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/tr.png" srcset="https://flagcdn.com/w80/tr.png 2x" width="20" height="14" alt="tr" /> Türkçe'],
  ['<span class="flag">🇨🇳</span> 中文', '<img class="cyber-flag-img" src="https://flagcdn.com/w40/cn.png" srcset="https://flagcdn.com/w80/cn.png 2x" width="20" height="14" alt="zh" /> 中文']
];
langFlagsReplacements.forEach(([orig, rep]) => {
  srv = srv.replace(orig, rep);
});

// Adblock modal icon in servers_page.js
srv = srv.replace(
  '<div style="font-size: 3.5rem; margin-bottom: 12px;">🚫</div>',
  '<div style="margin-bottom: 16px;"><svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ff4757" stroke-width="2" style="filter:drop-shadow(0 0 16px rgba(255,71,87,0.4));"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg></div>'
);

// Tactical Drawer button in servers_page.js
srv = srv.replace(
  '<span>⚡ View Filtered Servers</span>',
  '<svg class="cyber-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> <span>View Filtered Servers</span>'
);

// Empty grid search icon in servers_page.js
srv = srv.replace(
  '<div style="font-size:3rem;margin-bottom:10px;">🔍</div>',
  '<div style="margin-bottom:14px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" style="opacity:0.7;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>'
);

// Insert renderCyberFlag into client script of servers_page.js
if (!srv.includes('function renderCyberFlag(')) {
  const flagJs = `
    function renderCyberFlag(code, size) {
      if (!code || code === 'all' || code === 'XX' || code === 'GLOBAL' || code === '🌐') {
        return '<span class="cyber-flag-badge"><svg class="cyber-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>';
      }
      var c = String(code).toLowerCase();
      var isLg = (size === 'lg');
      return '<img class="cyber-flag-img ' + (isLg ? 'flag-lg' : '') + '" src="https://flagcdn.com/' + (isLg ? 'w80' : 'w40') + '/' + c + '.png" srcset="https://flagcdn.com/' + (isLg ? 'w160' : 'w80') + '/' + c + '.png 2x" width="' + (isLg ? 38 : 20) + '" height="' + (isLg ? 26 : 14) + '" alt="' + code + '" loading="lazy" onerror="this.outerHTML=\\'<span class=\\\\\\'cyber-flag-fallback\\\\\\'>' + code.toUpperCase() + '</span>\\'" />';
    }
`;
  const sOpen = srv.indexOf('<script>');
  srv = srv.slice(0, sOpen + 8) + flagJs + srv.slice(sOpen + 8);
}

// In servers_page.js: update langFlags object to codes
srv = srv.replace(
  "var langFlags = { en:'🇬🇧', ar:'🇸🇦', fr:'🇫🇷', es:'🇪🇸', ru:'🇷🇺', tr:'🇹🇷', zh:'🇨🇳' };",
  "var langFlags = { en:'gb', ar:'sa', fr:'fr', es:'es', ru:'ru', tr:'tr', zh:'cn' };"
);
srv = srv.replace(
  "document.getElementById('lang-current-flag').textContent = langFlags[lang];",
  "document.getElementById('lang-current-flag').innerHTML = renderCyberFlag(langFlags[lang]);"
);

// In servers_page.js: render server card flag with renderCyberFlag
srv = srv.replace(
  "'<span class=\"country-flag\">' + (s.flag || '🌐') + '</span>'",
  "'<span class=\"country-flag\">' + renderCyberFlag(s.country_code) + '</span>'"
);
srv = srv.replace(
  "'<span class=\"metric-val ' + pingColor + '\">⚡ ' + s.latency_ms + ' ms</span></div>'",
  "'<span class=\"metric-val ' + pingColor + '\"><svg class=\"cyber-svg-icon\" width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg> ' + s.latency_ms + ' ms</span></div>'"
);

// In table rendering:
srv = srv.replace(
  "'<td><b>' + (s.flag || '🌐') + ' ' + cName + '</b></td>'",
  "'<td><div style=\"display:flex;align-items:center;gap:8px;\">' + renderCyberFlag(s.country_code) + ' <b>' + cName + '</b></div></td>'"
);
srv = srv.replace(
  "'<td><span style=\"color:#2ed573;font-family:var(--font-mono);font-weight:800;\">⚡ ' + s.latency_ms + ' ms</span></td>'",
  "'<td><span style=\"color:#2ed573;font-family:var(--font-mono);font-weight:800;display:inline-flex;align-items:center;gap:4px;\"><svg class=\"cyber-svg-icon\" width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg> ' + s.latency_ms + ' ms</span></td>'"
);

// In Tooltip and Tactical Drawer:
srv = srv.replace(
  "document.getElementById('tt-flag').textContent = c.flag || '🌐';",
  "document.getElementById('tt-flag').innerHTML = renderCyberFlag(c.code, 'lg');"
);
srv = srv.replace(
  "document.getElementById('mtd-flag').textContent = c.flag || '🌐';",
  "document.getElementById('mtd-flag').innerHTML = renderCyberFlag(c.code, 'lg');"
);
srv = srv.replace(
  "mPing.textContent = '⚡ ' + (Math.floor(Math.random() * 12) + 8) + ' ms';",
  "mPing.innerHTML = '<svg class=\"cyber-svg-icon\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg> ' + (Math.floor(Math.random() * 12) + 8) + ' ms';"
);

// Modal flag in servers_page.js
srv = srv.replace(
  "document.getElementById('modal-flag').textContent = s.flag || '🌐';",
  "document.getElementById('modal-flag').innerHTML = renderCyberFlag(s.country_code, 'lg');"
);
srv = srv.replace(
  "document.getElementById('modal-ping').textContent = '⚡ ' + s.latency_ms + ' ms';",
  "document.getElementById('modal-ping').innerHTML = '<svg class=\"cyber-svg-icon\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg> ' + s.latency_ms + ' ms';"
);

// Quick Country Bar
srv = srv.replace(
  "'<span>🌐</span><span>' + allLabel + '</span>' +",
  "'<span class=\"cyber-flag-badge\"><svg class=\"cyber-svg-icon\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg></span><span>' + allLabel + '</span>' +"
);
srv = srv.replace(
  "'<span>' + mapEsc(c.flag || '🌐') + '</span><span>' + mapEsc(mapName(c)) + '</span>' +",
  "renderCyberFlag(c.code) + '<span>' + mapEsc(mapName(c)) + '</span>' +"
);

fs.writeFileSync('src/servers_page.js', srv, 'utf8');
console.log('servers_page.js patched successfully with Cyber Icons!');
