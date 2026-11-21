    /* ── Inhabited Country Anchors (Natural Earth 168 Countries) ── */
    var COUNTRY_MAP_ANCHORS = /*ANCHORS*/{};

    /* ── Masterpiece Map Engine v2: real pan/zoom, no dependencies ── */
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

    /* ── Render nodes, backbone arcs and country bar (only when data changes) ── */
    function renderMapView(servers) {
      var layer = document.getElementById('map-dots-layer');
      if (!layer) return;
      var countries = mapCountries(servers);
      mapIdx = {};
      countries.forEach(function(c) { mapIdx[c.code] = c; });

      var total = countries.reduce(function(a, c) { return a + (c.count || 0); }, 0);
      var totalText = Number(total || 16086).toLocaleString();
      var b1 = document.getElementById('map-telemetry-nodes-count');
      var b2 = document.getElementById('map-telemetry-nodes-count-badge');
      if (b1) b1.textContent = totalText;
      if (b2) b2.textContent = totalText + ' NODES';

      renderQuickCountryBar(countries.slice(0, 24));

      var sig = (selectedMapCountryCode || '-') + '|' + currentLang + '|' +
        countries.map(function(c) { return c.code + ':' + c.count; }).join(',');
      if (sig === mapSig) return;
      mapSig = sig;

      document.querySelectorAll('.country-poly').forEach(function(p) {
        var on = !!mapIdx[p.dataset.code];
        p.classList.toggle('has-servers', on);
        p.classList.toggle('no-servers', !on);
        p.classList.toggle('active-country', p.dataset.code === selectedMapCountryCode);
      });

      /* Backbone arcs follow the real top hubs */
      var hubs = countries.filter(function(c) { return COUNTRY_MAP_ANCHORS[c.code]; })
        .sort(function(a, b) { return b.count - a.count; }).slice(0, 6);
      var arcs = '';
      for (var i = 0; i < hubs.length - 1; i++) {
        var p1 = COUNTRY_MAP_ANCHORS[hubs[i].code], p2 = COUNTRY_MAP_ANCHORS[hubs[i + 1].code];
        var dist = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
        arcs += '<path d="M' + p1[0] + ',' + p1[1] + ' Q' + (p1[0] + p2[0]) / 2 + ',' +
          (Math.min(p1[1], p2[1]) - dist * 0.22) + ' ' + p2[0] + ',' + p2[1] + '" />';
      }
      var arcLayer = document.getElementById('backbone-arcs-layer');
      if (arcLayer) arcLayer.innerHTML = arcs;

      /* Big nodes first so small ones stay clickable on top */
      var html = '';
      countries.filter(function(c) { return COUNTRY_MAP_ANCHORS[c.code]; })
        .sort(function(a, b) { return b.count - a.count; })
        .forEach(function(c) {
          var a = COUNTRY_MAP_ANCHORS[c.code], count = c.count || 1;
          var sel = selectedMapCountryCode === c.code;
          var r = Math.min(3.6 + Math.log2(count + 1) * 1.15, 11);
          var color = sel ? '#C6FF00' : (count > 500 ? '#00E5FF' : '#00F5D4');
          var code = mapEsc(c.code);
          html += '<g class="map-node-group' + (sel ? ' active-node' : '') + '" data-code="' + code + '" ' +
            'tabindex="0" role="button" aria-label="' + mapEsc(mapName(c)) + ', ' + count + ' nodes" ' +
            'onmouseenter="showMapTooltip(this, event)" onmouseleave="hideMapTooltip()" ' +
            'onfocus="showMapTooltip(this, null)" onblur="hideMapTooltip()" ' +
            'onkeydown="mapNodeKey(event, this)" ' +
            'onclick="selectMapCountry(this.dataset.code)">';
          if (count >= 300 || sel) {
            html += '<circle class="radar-pulse-ring" cx="' + a[0] + '" cy="' + a[1] + '" r="' + (r + 3) + '" data-r="' + (r + 3) + '" fill="none" stroke="' + color + '" />';
          }
          html += '<circle class="map-node-core" cx="' + a[0] + '" cy="' + a[1] + '" r="' + r + '" data-r="' + r + '" fill="' + color + '" stroke="#060913" stroke-width="1.8" />';
          html += '</g>';
        });
      layer.innerHTML = html;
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

    function mapNodeKey(e, el) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectMapCountry(el.dataset.code); }
    }

    /* ── Tooltip ── */
    window.showMapTooltip = function(el, e) {
      var tt = document.getElementById('map-tooltip'), vp = document.getElementById('cyber-map-viewport');
      var c = mapIdx[el.dataset.code];
      if (!tt || !vp || !c) { hideMapTooltip(); return; }
      document.getElementById('tt-flag').textContent = c.flag || '🌐';
      document.getElementById('tt-country').textContent = mapName(c);
      document.getElementById('tt-code').textContent = c.code + ' // REGIONAL POP';
      document.getElementById('tt-count').textContent = Number(c.count || 0).toLocaleString() + ' Nodes';
      document.getElementById('tt-ping').textContent = pingText(countryPing(c));
      var protoRow = document.getElementById('tt-proto');
      if (protoRow && protoRow.parentNode) protoRow.parentNode.style.display = 'none';

      var vr = vp.getBoundingClientRect(), x, y;
      if (el.classList.contains('country-poly') && e && e.clientX != null) {
        x = e.clientX - vr.left; y = e.clientY - vr.top - 10;
      } else {
        var r = el.getBoundingClientRect();
        x = r.left + r.width / 2 - vr.left; y = r.top - vr.top - 8;
      }
      tt.style.left = Math.max(125, Math.min(vr.width - 125, x)) + 'px';
      tt.style.top = Math.max(190, y) + 'px';
      tt.classList.add('visible');
    };
    window.hideMapTooltip = function() {
      var tt = document.getElementById('map-tooltip');
      if (tt) tt.classList.remove('visible');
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

