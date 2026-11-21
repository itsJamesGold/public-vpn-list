    /* ── Pagination (v2) ── */
    function pgRange(page, total) {
      var narrow = window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
      var span = narrow ? 1 : 2, out = [];
      var start = Math.max(1, page - span), end = Math.min(total, page + span);
      if (start > 1) { out.push(1); if (start > 2) out.push('gap'); }
      for (var i = start; i <= end; i++) out.push(i);
      if (end < total) { if (end < total - 1) out.push('gap'); out.push(total); }
      return out;
    }

    function renderPagination(totalPages, page) {
      var container = document.getElementById('pagination-container');
      var info = document.getElementById('pagination-info');
      var btnBox = document.getElementById('pagination-buttons');
      if (!container || !info || !btnBox) return;
      totalPages = Number(totalPages) || 1;
      page = Number(page) || 1;
      if (totalPages <= 1) { container.style.display = 'none'; return; }
      container.style.display = 'flex';

      var pfn = (translations[currentLang] || translations['en']).page_info;
      info.textContent = typeof pfn === 'function' ? pfn(page, totalPages) : ('Page ' + page + ' of ' + totalPages);

      var rtl = document.documentElement.dir === 'rtl';
      var html = '<button type="button" class="pg-btn pg-nav" data-page="' + (page - 1) + '" aria-label="Previous page"' +
        (page <= 1 ? ' disabled' : '') + '>' + (rtl ? '›' : '‹') + '</button>';
      pgRange(page, totalPages).forEach(function(x) {
        if (x === 'gap') { html += '<span class="pg-gap">…</span>'; return; }
        html += '<button type="button" class="pg-btn' + (x === page ? ' active' : '') + '" data-page="' + x + '"' +
          (x === page ? ' aria-current="page"' : '') + '>' + x + '</button>';
      });
      html += '<button type="button" class="pg-btn pg-nav" data-page="' + (page + 1) + '" aria-label="Next page"' +
        (page >= totalPages ? ' disabled' : '') + '>' + (rtl ? '‹' : '›') + '</button>';
      btnBox.innerHTML = html;

      if (!btnBox.getAttribute('data-bound')) {
        btnBox.setAttribute('data-bound', '1');
        btnBox.addEventListener('click', function(e) {
          var b = e.target.closest ? e.target.closest('.pg-btn') : null;
          if (!b || b.disabled) return;
          goToPage(b.getAttribute('data-page'));
        });
      }
    }

    function goToPage(p) {
      p = parseInt(p, 10);
      var last = (window.lastCatalogData && window.lastCatalogData.total_pages) || 1;
      if (!p || p < 1 || p > last || p === currentPage) return;
      currentPage = p;
      fetchServerCatalog();
      var target = document.getElementById(currentViewMode === 'table' ? 'servers-table-container' : 'servers-grid-container');
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
