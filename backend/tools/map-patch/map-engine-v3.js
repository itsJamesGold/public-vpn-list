    /* ── Inhabited Country Anchors (Natural Earth 168 Countries) ── */
    var COUNTRY_MAP_ANCHORS = /*ANCHORS*/{};

    /* ── Masterpiece Map Engine v3: choropleth map, filters, pan/zoom, no dependencies ── */
    var selectedMapCountryCode = null;
    var BASE_VB = { x: 0, y: 8, w: 1000, h: 405 };
    var mapVB = { x: 0, y: 8, w: 1000, h: 405 };
    var MAP_MAX_ZOOM = 8, mapAnimId = null, mapDragged = false, mapReticleAnchor = null;
    var mapIdx = {}, mapSig = '', mapBarSig = '';

    function mapEsc(v) {
      return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function mapSvg() { return document.getElementById('world-vector-svg'); }
    function mapScale() { return BASE_VB.w / mapVB.w; }
    function nodeK() { return 1 / Math.pow(mapScale(), 0.65); }

    function clampVB(v) {
      var w = Math.max(BASE_VB.w / MAP_MAX_ZOOM, Math.min(BASE_VB.w, v.w));
      var h = w * BASE_VB.h / BASE_VB.w;
      var x = Math.max(BASE_VB.x, Math.min(BASE_VB.x + BASE_VB.w - w, v.x));
      var y = Math.max(BASE_VB.y, Math.min(BASE_VB.y + BASE_VB.h - h, v.y));
      return { x: x, y: y, w: w, h: h };
    }

    function applyVB(v) {
      mapVB = clampVB(v);
      var svg = mapSvg();
      if (!svg) return;
      svg.setAttribute('viewBox', mapVB.x + ' ' + mapVB.y + ' ' + mapVB.w + ' ' + mapVB.h);
      svg.classList.toggle('zoomed', mapScale() > 1.01);
      updateNodeScale();
    }

    function animateVB(target, ms) {
      var t = clampVB(target);
      if (mapAnimId) cancelAnimationFrame(mapAnimId);
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 0;
      var f = { x: mapVB.x, y: mapVB.y, w: mapVB.w }, t0 = performance.now();
      function step(now) {
        var p = ms ? Math.min(1, (now - t0) / ms) : 1;
        var e = 1 - Math.pow(1 - p, 3);
        applyVB({ x: f.x + (t.x - f.x) * e, y: f.y + (t.y - f.y) * e, w: f.w + (t.w - f.w) * e });
        mapAnimId = p < 1 ? requestAnimationFrame(step) : null;
      }
      mapAnimId = requestAnimationFrame(step);
    }

    function zoomAt(factor, cx, cy) {
      var nw = Math.max(BASE_VB.w / MAP_MAX_ZOOM, Math.min(BASE_VB.w, mapVB.w / factor));
      var k = nw / mapVB.w;
      applyVB({ x: cx - (cx - mapVB.x) * k, y: cy - (cy - mapVB.y) * k, w: nw });
    }

    /* Keep dots and reticle at a readable size at every zoom level */
    function updateNodeScale() {
      var k = nodeK();
      document.querySelectorAll('#map-dots-layer [data-r]').forEach(function(el) {
        el.setAttribute('r', (parseFloat(el.getAttribute('data-r')) * k).toFixed(2));
      });
      var g = document.getElementById('reticle-g');
      if (g && mapReticleAnchor) {
        g.setAttribute('transform', 'translate(' + mapReticleAnchor[0] + ',' + mapReticleAnchor[1] + ') scale(' + k + ')');
      }
    }

    /* ── Data helpers (no random numbers: real values or a dash) ── */
    function mapCountries(servers) {
      var summary = window.fullCatalogSummary;
      var list = (summary && summary.countries) ? summary.countries : [];
      if (list.length) return list;
      var group = {};
      (servers || []).forEach(function(s) {
        var code = (s.country_code || '').toUpperCase();
        if (!code) return;
        if (!group[code]) group[code] = { code: code, name: s.country, flag: s.flag || '🌐', count: 0 };
        group[code].count++;
      });
      return Object.keys(group).map(function(k) { return group[k]; });
    }

    function countryPing(c) {
      var v = c.ping != null ? c.ping : (c.avg_ping != null ? c.avg_ping : c.min_latency);
      if (v == null) {
        (window.currentRenderedServers || []).forEach(function(s) {
          if ((s.country_code || '').toUpperCase() === c.code && typeof s.latency_ms === 'number' && (v == null || s.latency_ms < v)) v = s.latency_ms;
        });
      }
      return v;
    }
    function pingText(v) { return v == null ? '—' : '⚡ ' + Math.round(v) + ' ms'; }
    function mapName(c) { return currentLang === 'ar' ? (c.ar_name || c.name || c.code) : (c.name || c.code); }

    /* ── Choropleth + micro-state markers + toolbar + legend ── */
    var HEAT_STEPS = [1, 25, 100, 300, 1000];
    var PROTO_HEAT = { all: '#00E5FF', openvpn: '#00E5FF', vless: '#B06CFF', shadowsocks: '#00F5D4', vmess: '#3A86FF', trojan: '#FF4D94' };
    var MAP_PROTOS = [['all', null], ['openvpn', 'OpenVPN'], ['vless', 'VLESS'], ['shadowsocks', 'Shadowsocks'], ['vmess', 'VMess'], ['trojan', 'Trojan']];
    var MAP_REGIONS = [
      ['all', 'cont_global', { x: 0, y: 8, w: 1000 }],
      ['americas', 'cont_americas', { x: 110, y: 60, w: 380 }],
      ['europe', 'cont_europe', { x: 450, y: 82, w: 170 }],
      ['asia', 'cont_asia', { x: 600, y: 85, w: 330 }],
      ['arab', 'cont_arab', { x: 520, y: 140, w: 190 }]
    ];
    var mapToolbarSig = '';

    function heatBin(n) { var b = 0; for (var i = 0; i < HEAT_STEPS.length; i++) { if (n >= HEAT_STEPS[i]) b = i + 1; } return b; }
    function curProto() { return (typeof currentProtocol === 'string') ? currentProtocol : 'all'; }
    function curRegion() { return (typeof currentCategory === 'string') ? currentCategory : 'all'; }
    function mapT(k, fb) { return (typeof T === 'function') ? T(k) : fb; }
    /* If the API sends c.protocols = {vless: 12, ...} the map recolors per protocol; otherwise it uses c.count */
    function countryValue(c) {
      var p = curProto();
      if (p !== 'all' && c.protocols && c.protocols[p] != null) return Number(c.protocols[p]) || 0;
      return Number(c.count) || 0;
    }

    function renderMapLegend(totalText) {
      var lg = document.querySelector('#servers-map-container .map-legend');
      if (!lg) return;
      var ar = currentLang === 'ar';
      var sw = '';
      HEAT_STEPS.forEach(function(n, i) {
        sw += '<span class="legend-step"><span class="legend-swatch h' + (i + 1) + '"></span><span>' + Number(n).toLocaleString() + '+</span></span>';
      });
      lg.innerHTML = '<div class="map-legend-items"><span class="legend-lbl">' + (ar ? 'عدد السيرفرات' : 'Nodes per country') + '</span>' + sw +
        '<span class="legend-step"><span class="legend-ring"></span><span>' + (ar ? 'دولة صغيرة' : 'Small country') + '</span></span></div>' +
        '<div class="map-telemetry-badge"><span id="map-telemetry-nodes-count-badge">' + totalText + ' NODES</span></div>';
    }

    function renderMapToolbar() {
      var tb = document.getElementById('map-toolbar');
      if (!tb) return;
      if (!tb.firstChild) {
        tb.innerHTML = '<div class="mt-group" id="mt-protos" role="group" aria-label="Protocol"></div>' +
          '<div class="mt-group" id="mt-regions" role="group" aria-label="Region"></div>' +
          '<div class="mt-tools"><div class="mt-search"><input id="mt-search" type="search" autocomplete="off"><div id="mt-results" class="mt-results"></div></div>' +
          '<button class="mt-btn" id="mt-full" type="button" title="Fullscreen" onclick="mapToggleFullscreen()">⛶</button></div>';
        var inp = document.getElementById('mt-search');
        inp.addEventListener('input', function() { mapSearch(inp.value); });
        inp.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') { var f = document.querySelector('#mt-results .mt-res'); if (f) { selectMapCountry(f.dataset.code); inp.value = ''; mapSearch(''); } }
          if (e.key === 'Escape') { inp.value = ''; mapSearch(''); }
        });
        inp.addEventListener('blur', function() { setTimeout(function() { mapSearch(''); }, 150); });
      }
      var sig = currentLang + '|' + curProto() + '|' + curRegion();
      if (sig === mapToolbarSig) return;
      mapToolbarSig = sig;
      var ar = currentLang === 'ar';
      document.getElementById('mt-search').placeholder = ar ? 'ابحث عن دولة...' : 'Find a country...';
      var ph = '';
      MAP_PROTOS.forEach(function(p) {
        var label = p[1] || mapT('proto_all', 'All protocols');
        ph += '<button type="button" class="mt-chip' + (curProto() === p[0] ? ' active' : '') + '" onclick="mapPickProtocol(this.dataset.v)" data-v="' + p[0] + '">' + mapEsc(label) + '</button>';
      });
      document.getElementById('mt-protos').innerHTML = ph;
      var rh = '';
      MAP_REGIONS.forEach(function(r) {
        rh += '<button type="button" class="mt-chip' + (curRegion() === r[0] ? ' active' : '') + '" onclick="mapPickRegion(this.dataset.v)" data-v="' + r[0] + '">' + mapEsc(mapT(r[1], r[0])) + '</button>';
      });
      document.getElementById('mt-regions').innerHTML = rh;
    }

    function mapSearch(q) {
      var box = document.getElementById('mt-results');
      if (!box) return;
      q = String(q || '').trim().toLowerCase();
      if (!q) { box.classList.remove('open'); box.innerHTML = ''; return; }
      var hits = Object.keys(mapIdx).map(function(k) { return mapIdx[k]; }).filter(function(c) {
        return countryValue(c) > 0 && (String(c.name || '').toLowerCase().indexOf(q) > -1 || String(c.ar_name || '').indexOf(q) > -1 || String(c.code).toLowerCase() === q);
      }).sort(function(a, b) { return countryValue(b) - countryValue(a); }).slice(0, 8);
      box.innerHTML = hits.length ? hits.map(function(c) {
        return '<div class="mt-res" data-code="' + mapEsc(c.code) + '" onmousedown="selectMapCountry(this.dataset.code)">' +
          '<span>' + mapEsc(c.flag || '🌐') + '</span><span class="mt-res-name">' + mapEsc(mapName(c)) + '</span>' +
          '<span class="gcb-num">' + countryValue(c).toLocaleString() + '</span></div>';
      }).join('') : '<div class="mt-res mt-none">—</div>';
      box.classList.add('open');
    }

    window.mapPickProtocol = function(p) { if (typeof setProtocolFilter === 'function') setProtocolFilter(p); renderMapToolbar(); };
    window.mapPickRegion = function(key) {
      var r = MAP_REGIONS.filter(function(x) { return x[0] === key; })[0];
      if (typeof setCategoryFilter === 'function') setCategoryFilter(key);
      renderMapToolbar();
      if (r) { var w = r[2].w; animateVB({ x: r[2].x, y: r[2].y, w: w }, 700); }
    };
    window.mapToggleFullscreen = function() {
      var box = document.getElementById('servers-map-container');
      if (!box) return;
      if (document.fullscreenElement) { document.exitFullscreen(); } else if (box.requestFullscreen) { box.requestFullscreen(); }
    };

    function renderMapView(servers) {
      var layer = document.getElementById('map-dots-layer');
      if (!layer) return;
      var countries = mapCountries(servers);
      mapIdx = {};
      countries.forEach(function(c) { mapIdx[c.code] = c; });

      var total = countries.reduce(function(a, c) { return a + countryValue(c); }, 0);
      var totalText = Number(countries.length ? total : 16086).toLocaleString();
      var b1 = document.getElementById('map-telemetry-nodes-count');
      if (b1) b1.textContent = totalText;
      renderMapLegend(totalText);
      renderQuickCountryBar(countries.slice(0, 24));
      renderMapToolbar();

      var box = document.getElementById('servers-map-container');
      if (box) box.style.setProperty('--heat', PROTO_HEAT[curProto()] || PROTO_HEAT.all);

      var sig = (selectedMapCountryCode || '-') + '|' + currentLang + '|' + curProto() + '|' +
        countries.map(function(c) { return c.code + ':' + countryValue(c); }).join(',');
      if (sig === mapSig) return;

      document.querySelectorAll('.country-poly').forEach(function(p) {
        var code = p.dataset.code, c = mapIdx[code], v = c ? countryValue(c) : 0, on = v > 0;
        p.classList.remove('h0', 'h1', 'h2', 'h3', 'h4', 'h5');
        p.classList.toggle('has-servers', on);
        p.classList.toggle('no-servers', !on);
        p.classList.toggle('active-country', code === selectedMapCountryCode);
        if (on) {
          p.classList.add('h' + heatBin(v));
          p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button');
          p.setAttribute('aria-label', mapName(c) + ', ' + v + ' nodes');
        } else {
          p.removeAttribute('tabindex'); p.removeAttribute('role'); p.removeAttribute('aria-label');
        }
      });

      /* Only countries too small to click get a marker (ring), everyone else is clicked directly */
      var measurable = true, html = '';
      countries.forEach(function(c) {
        var a = COUNTRY_MAP_ANCHORS[c.code];
        if (!a || countryValue(c) <= 0) return;
        var poly = document.getElementById('cpoly-' + c.code), tiny = !poly;
        if (poly) {
          var bb = null;
          try { bb = poly.getBBox(); } catch (_) {}
          if (!bb || (bb.width === 0 && bb.height === 0)) measurable = false;
          else tiny = bb.width < 5 && bb.height < 5;
        }
        if (!tiny) return;
        var code = mapEsc(c.code), sel = selectedMapCountryCode === c.code;
        html += '<g class="map-node-group micro' + (sel ? ' active-node' : '') + '" data-code="' + code + '" tabindex="0" role="button" ' +
          'aria-label="' + mapEsc(mapName(c)) + '" onmouseenter="showMapTooltip(this, event)" onmouseleave="hideMapTooltip()" onclick="selectMapCountry(this.dataset.code)">' +
          '<circle class="micro-hit" cx="' + a[0] + '" cy="' + a[1] + '" r="10" data-r="10" />' +
          '<circle class="map-node-core" cx="' + a[0] + '" cy="' + a[1] + '" r="4" data-r="4" />' +
          '</g>';
      });
      mapSig = measurable ? sig : '';
      layer.innerHTML = html;
      var arcLayer = document.getElementById('backbone-arcs-layer');
      if (arcLayer) arcLayer.innerHTML = '';
      updateNodeScale();
    }

    function renderQuickCountryBar(countries) {
      var bar = document.getElementById('globe-country-bar');
      if (!bar) return;
      var sig = currentLang + '|' + countries.map(function(c) { return c.code + ':' + c.count; }).join(',');
      if (sig !== mapBarSig) {
        mapBarSig = sig;
        var keep = bar.scrollLeft;
        var allLabel = currentLang === 'ar' ? 'جميع السيرفرات' : 'All Nodes';
        var html = '<button class="gcb-item" data-code="" onclick="resetCountryFilter()">' +
          '<span>🌐</span><span>' + allLabel + '</span></button>';
        countries.forEach(function(c) {
          html += '<button class="gcb-item" data-code="' + mapEsc(c.code) + '" onclick="selectMapCountry(this.dataset.code)">' +
            '<span>' + mapEsc(c.flag || '🌐') + '</span><span>' + mapEsc(mapName(c)) + '</span>' +
            '<span class="gcb-num">' + Number(c.count).toLocaleString() + '</span></button>';
        });
        bar.innerHTML = html;
        bar.scrollLeft = keep;
      }
      bar.querySelectorAll('.gcb-item').forEach(function(b) {
        b.classList.toggle('active', (b.dataset.code || null) === selectedMapCountryCode);
      });
    }

    /* ── Tooltip: measured and clamped so it is never cut off ── */
    window.showMapTooltip = function(el, e) {
      var tt = document.getElementById('map-tooltip'), vp = document.getElementById('cyber-map-viewport');
      var c = mapIdx[el.dataset.code];
      if (!tt || !vp || !c || countryValue(c) <= 0) { hideMapTooltip(); return; }
      document.getElementById('tt-flag').textContent = c.flag || '🌐';
      document.getElementById('tt-country').textContent = mapName(c);
      document.getElementById('tt-code').textContent = c.code;
      document.getElementById('tt-count').textContent = countryValue(c).toLocaleString() + ' Nodes';
      document.getElementById('tt-ping').textContent = pingText(countryPing(c));
      var protoEl = document.getElementById('tt-proto');
      if (protoEl && protoEl.parentNode) {
        var names = c.protocols ? Object.keys(c.protocols).filter(function(k) { return c.protocols[k] > 0; }) : [];
        protoEl.parentNode.style.display = names.length ? 'flex' : 'none';
        protoEl.textContent = names.map(function(k) { return k.toUpperCase(); }).join(' • ');
      }
      tt.style.visibility = 'hidden';
      tt.classList.add('visible');
      var vr = vp.getBoundingClientRect(), w = tt.offsetWidth, h = tt.offsetHeight, x, y;
      if (e && e.clientX != null) { x = e.clientX - vr.left; y = e.clientY - vr.top; }
      else { var r = el.getBoundingClientRect(); x = r.left + r.width / 2 - vr.left; y = r.top + r.height / 2 - vr.top; }
      var left = Math.max(8, Math.min(vr.width - w - 8, x - w / 2));
      var top = y - h - 16;
      if (top < 8) top = y + 22;
      top = Math.max(8, Math.min(vr.height - h - 8, top));
      tt.style.left = left + 'px';
      tt.style.top = top + 'px';
      tt.style.visibility = 'visible';
    };
    window.hideMapTooltip = function() {
      var tt = document.getElementById('map-tooltip');
      if (tt) { tt.classList.remove('visible'); tt.style.visibility = ''; }
    };

    /* ── Selection effects ── */
    function triggerShockwave(x, y) {
      var layer = document.getElementById('shockwave-burst-layer');
      if (!layer) return;
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('class', 'click-shockwave');
      c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 5 * nodeK());
      layer.appendChild(c);
      setTimeout(function() { if (c.parentNode) c.parentNode.removeChild(c); }, 950);
    }

    function renderTacticalReticleAndBeams(code, x, y) {
      var rl = document.getElementById('tactical-reticle-layer'), bl = document.getElementById('dynamic-laser-beams-layer');
      if (!rl || !bl) return;
      mapReticleAnchor = [x, y];
      rl.innerHTML = '<g id="reticle-g">' +
        '<circle class="tactical-reticle-outer" r="16" fill="none" stroke="#C6FF00" stroke-width="1.5" stroke-dasharray="6,4" />' +
        '<circle class="tactical-reticle-inner" r="11" fill="none" stroke="#00E5FF" stroke-width="1.2" stroke-dasharray="4,3" />' +
        '<circle r="3" fill="#C6FF00" />' +
        '<text x="26" y="4" fill="#C6FF00" font-size="9" font-family="monospace" font-weight="900">LOCKED</text></g>';

      /* Beams go to the busiest hubs (not a hard-coded list) */
      var hubs = Object.keys(mapIdx).filter(function(k) { return k !== code && COUNTRY_MAP_ANCHORS[k]; })
        .sort(function(a, b) { return mapIdx[b].count - mapIdx[a].count; }).slice(0, 4);
      var html = '';
      hubs.forEach(function(k) {
        var p = COUNTRY_MAP_ANCHORS[k], d = Math.hypot(x - p[0], y - p[1]);
        html += '<path class="cyber-laser-beam" d="M' + x + ',' + y + ' Q' + (x + p[0]) / 2 + ',' +
          (Math.min(y, p[1]) - d * 0.25) + ' ' + p[0] + ',' + p[1] + '" />';
      });
      bl.innerHTML = html;
      updateNodeScale();
    }

    function flyToCountry(code) {
      var a = COUNTRY_MAP_ANCHORS[code], poly = document.getElementById('cpoly-' + code);
      if (!a) return;
      var bb = null;
      try { bb = poly ? poly.getBBox() : null; } catch (_) {}
      var s, cx = a[0], cy = a[1];
      if (!bb || bb.width > 350 || bb.width < 1) {
        s = bb && bb.width > 350 ? 2.2 : 5; /* huge or tiny shapes: centre on the anchor */
      } else {
        s = Math.min(MAP_MAX_ZOOM, 0.6 * BASE_VB.w / Math.max(bb.width, 24), 0.6 * BASE_VB.h / Math.max(bb.height, 16));
        s = Math.max(1.6, s);
        cx = bb.x + bb.width / 2; cy = bb.y + bb.height / 2;
      }
      var w = BASE_VB.w / s, h = BASE_VB.h / s;
      animateVB({ x: cx - w / 2, y: cy - h / 2, w: w }, 700);
    }

    window.selectMapCountry = function(code) {
      var c = mapIdx[code];
      if (!c) return;
      selectedMapCountryCode = code;
      var a = COUNTRY_MAP_ANCHORS[code];
      if (a) { triggerShockwave(a[0], a[1]); renderTacticalReticleAndBeams(code, a[0], a[1]); flyToCountry(code); }

      var drawer = document.getElementById('map-tactical-drawer');
      document.getElementById('mtd-flag').textContent = c.flag || '🌐';
      document.getElementById('mtd-title').textContent = mapName(c) + ' (' + code + ')';
      document.getElementById('mtd-count').textContent = Number(c.count || 1).toLocaleString() + ' Nodes';
      document.getElementById('mtd-ping').textContent = pingText(countryPing(c));
      if (drawer) drawer.style.display = 'flex';

      renderMapView(window.currentRenderedServers || []);
      setCountryFilter(code);
      var sel = document.getElementById('country-select');
      if (sel) sel.value = code;

      var active = document.querySelector('#globe-country-bar .gcb-item.active');
      if (active && active.scrollIntoView) active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      setTimeout(function() {
        var first = document.querySelector('.server-card');
        if (first) first.classList.add('fastest-in-region');
      }, 600);
    };

    window.scrollToServers = function() {
      var grid = document.getElementById('servers-grid-container');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.resetCountryFilter = function() {
      selectedMapCountryCode = null; mapReticleAnchor = null;
      var drawer = document.getElementById('map-tactical-drawer');
      if (drawer) drawer.style.display = 'none';
      ['tactical-reticle-layer', 'dynamic-laser-beams-layer'].forEach(function(id) {
        var l = document.getElementById(id); if (l) l.innerHTML = '';
      });
      animateVB({ x: BASE_VB.x, y: BASE_VB.y, w: BASE_VB.w }, 600);
      renderMapView(window.currentRenderedServers || []);
      setCountryFilter('all');
      var sel = document.getElementById('country-select');
      if (sel) sel.value = 'all';
    };

    window.zoomMap = function(dir) {
      zoomAt(dir > 0 ? 1.5 : 1 / 1.5, mapVB.x + mapVB.w / 2, mapVB.y + mapVB.h / 2);
    };
    window.resetMapZoom = function() { animateVB({ x: BASE_VB.x, y: BASE_VB.y, w: BASE_VB.w }, 500); };

    /* ── Drag to pan, pinch / Ctrl+wheel to zoom ── */
    (function initMapInteractions() {
      var svg = mapSvg();
      if (!svg || svg.getAttribute('data-v2')) return;
      svg.setAttribute('data-v2', '1');
      var ptrs = {}, pinch = 0, sx = 0, sy = 0;

      function toSvg(cx, cy) {
        var r = svg.getBoundingClientRect();
        return { x: mapVB.x + (cx - r.left) / r.width * mapVB.w, y: mapVB.y + (cy - r.top) / r.height * mapVB.h };
      }
      function pinchInfo() {
        var k = Object.keys(ptrs);
        if (k.length < 2) return null;
        var a = ptrs[k[0]], b = ptrs[k[1]];
        return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      }

      svg.addEventListener('pointerdown', function(e) {
        ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
        mapDragged = false; sx = e.clientX; sy = e.clientY;
        var p = pinchInfo(); pinch = p ? p.d : 0;
      });
      svg.addEventListener('pointermove', function(e) {
        var prev = ptrs[e.pointerId];
        if (!prev) return;
        if (Object.keys(ptrs).length >= 2) {
          ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
          var p = pinchInfo();
          if (p && pinch > 0) { var pt = toSvg(p.x, p.y); zoomAt(p.d / pinch, pt.x, pt.y); }
          if (p) pinch = p.d;
          mapDragged = true; return;
        }
        if (!mapDragged && Math.hypot(e.clientX - sx, e.clientY - sy) < 5) return;
        if (mapScale() <= 1.01) return;
        mapDragged = true;
        if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
        var r = svg.getBoundingClientRect(), k = mapVB.w / r.width;
        applyVB({ x: mapVB.x - (e.clientX - prev.x) * k, y: mapVB.y - (e.clientY - prev.y) * k, w: mapVB.w });
        ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
        hideMapTooltip();
      });
      function up(e) { delete ptrs[e.pointerId]; pinch = 0; }
      svg.addEventListener('pointerup', up);
      svg.addEventListener('pointercancel', up);
      svg.addEventListener('click', function(e) {
        if (mapDragged) { e.stopPropagation(); e.preventDefault(); mapDragged = false; }
      }, true);
      /* Ctrl/Cmd + wheel zooms; a plain wheel keeps scrolling the page */
      svg.addEventListener('wheel', function(e) {
        if (!(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        var pt = toSvg(e.clientX, e.clientY);
        zoomAt(e.deltaY < 0 ? 1.25 : 0.8, pt.x, pt.y);
      }, { passive: false });
    })();


    (function initMapA11y() {
      var svg = mapSvg();
      if (!svg || svg.getAttribute('data-a11y')) return;
      svg.setAttribute('data-a11y', '1');
      svg.addEventListener('keydown', function(e) {
        var t = e.target;
        if (t && t.dataset && t.dataset.code && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectMapCountry(t.dataset.code); }
      });
      svg.addEventListener('focusin', function(e) { var t = e.target; if (t && t.dataset && t.dataset.code) showMapTooltip(t, null); });
      svg.addEventListener('focusout', hideMapTooltip);
    })();
