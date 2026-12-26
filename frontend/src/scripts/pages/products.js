/* ==========================================================================
   Gốm Ơi — Products Catalog Page Script (products.html)
   ========================================================================== */

(function (global) {
  'use strict';

  var state = {
    query: '',
    categories: [],
    priceRange: 'all',
    sort: 'popular',
    wishlistOnly: false,
    page: 1,
    pageSize: 12
  };

  function escapeHtml(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    var s = String(str || '').toLowerCase();
    if (typeof s.normalize === 'function') {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }
    return s;
  }

  function readUrlParams() {
    var params = new URLSearchParams(global.location.search);
    var catParam = params.get('category');
    var qParam = params.get('q');
    var wishlistParam = params.get('wishlist');

    if (catParam) {
      var validCats = (Array.isArray(global.GOM_CATEGORIES) ? global.GOM_CATEGORIES : []).map(function (c) {
        return c.id;
      });
      var requested = catParam.split(',').map(function (c) { return c.trim(); }).filter(Boolean);
      state.categories = requested.filter(function (c) {
        return !validCats.length || validCats.indexOf(c) >= 0;
      });
    }

    if (qParam) {
      state.query = qParam.trim();
    }

    if (wishlistParam === '1' || wishlistParam === 'true') {
      state.wishlistOnly = true;
    }
  }

  function syncUrlParams() {
    try {
      var params = new URLSearchParams();
      if (state.categories.length) {
        params.set('category', state.categories.join(','));
      }
      if (state.query) {
        params.set('q', state.query);
      }
      if (state.wishlistOnly) {
        params.set('wishlist', '1');
      }
      var queryStr = params.toString();
      var nextUrl = global.location.pathname + (queryStr ? '?' + queryStr : '');
      global.history.replaceState(null, '', nextUrl);
    } catch (e) {
      // Ignore history restriction on strict origins
    }
  }

  function getCategoryName(catId) {
    var cats = Array.isArray(global.GOM_CATEGORIES) ? global.GOM_CATEGORIES : [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].id === catId) return cats[i].name;
    }
    return catId;
  }

  function getPriceLabel(range) {
    if (range === 'under-300') return 'Dưới 300.000₫';
    if (range === '300-600') return '300.000₫ - 600.000₫';
    if (range === 'over-600') return 'Trên 600.000₫';
    return 'Tất cả mức giá';
  }

  function renderCategoryFilters() {
    var listEl = document.getElementById('filter-categories-list');
    if (!listEl) return;

    var categories = Array.isArray(global.GOM_CATEGORIES) ? global.GOM_CATEGORIES : [];
    var products = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    var counts = {};

    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      if (p && p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    }

    listEl.innerHTML = categories.map(function (cat) {
      var checked = state.categories.indexOf(cat.id) >= 0 ? ' checked' : '';
      return '<label class="filter-checkbox-option">' +
        '<span class="filter-option-left">' +
          '<input type="checkbox" class="filter-cat-checkbox" value="' + escapeHtml(cat.id) + '"' + checked + '>' +
          '<span>' + escapeHtml(cat.name) + '</span>' +
        '</span>' +
        '<span class="filter-option-count">' + (counts[cat.id] || 0) + '</span>' +
      '</label>';
    }).join('');
  }

  function syncControlsFromState() {
    var searchInput = document.getElementById('catalog-search-input');
    var clearSearchBtn = document.getElementById('catalog-search-clear');
    var wishlistCb = document.getElementById('filter-wishlist-only');
    var sortSelect = document.getElementById('catalog-sort-select');

    if (searchInput) searchInput.value = state.query;
    if (clearSearchBtn) clearSearchBtn.hidden = !state.query;
    if (wishlistCb) wishlistCb.checked = state.wishlistOnly;
    if (sortSelect) sortSelect.value = state.sort;

    var catBoxes = document.querySelectorAll('.filter-cat-checkbox');
    for (var i = 0; i < catBoxes.length; i++) {
      catBoxes[i].checked = state.categories.indexOf(catBoxes[i].value) >= 0;
    }

    var priceRadios = document.querySelectorAll('input[name="price-range"]');
    for (var j = 0; j < priceRadios.length; j++) {
      priceRadios[j].checked = priceRadios[j].value === state.priceRange;
    }
  }

  function getFilteredProducts() {
    var products = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS.slice() : [];
    var normQuery = normalizeText(state.query);
    var wishlistIds = global.GomStore ? global.GomStore.getWishlist() : [];

    var filtered = products.filter(function (p) {
      if (!p) return false;

      if (state.wishlistOnly && wishlistIds.indexOf(p.id) < 0) {
        return false;
      }

      if (state.categories.length > 0 && state.categories.indexOf(p.category) < 0) {
        return false;
      }

      var price = Number(p.price) || 0;
      if (state.priceRange === 'under-300' && price >= 300000) return false;
      if (state.priceRange === '300-600' && (price < 300000 || price > 600000)) return false;
      if (state.priceRange === 'over-600' && price <= 600000) return false;

      if (normQuery) {
        if (global.GomLayout.productSearchScore(p, state.query) < 0) return false;
      }

      return true;
    });

    filtered.sort(function (a, b) {
      if (state.sort === 'price-asc') {
        return (Number(a.price) || 0) - (Number(b.price) || 0);
      }
      if (state.sort === 'price-desc') {
        return (Number(b.price) || 0) - (Number(a.price) || 0);
      }
      if (state.sort === 'rating-desc') {
        var rDiff = (Number(b.rating) || 0) - (Number(a.rating) || 0);
        return rDiff !== 0 ? rDiff : (Number(b.reviewCount) || 0) - (Number(a.reviewCount) || 0);
      }
      // popular
      var scoreA = (a.bestSeller ? 1000 : 0) + (a.featured ? 500 : 0) + (Number(a.reviewCount) || 0);
      var scoreB = (b.bestSeller ? 1000 : 0) + (b.featured ? 500 : 0) + (Number(b.reviewCount) || 0);
      return scoreB - scoreA;
    });

    return filtered;
  }

  function updatePageHeading() {
    var titleEl = document.getElementById('catalog-page-title');
    var subEl = document.getElementById('catalog-page-subtitle');
    var eyebrowEl = document.getElementById('catalog-eyebrow');
    var bcEl = document.getElementById('catalog-breadcrumb-current');

    if (!titleEl || !subEl || !eyebrowEl || !bcEl) return;

    if (state.wishlistOnly) {
      eyebrowEl.textContent = 'Danh sách đã lưu';
      titleEl.textContent = 'Tác Phẩm Gốm Bạn Yêu Thích';
      subEl.textContent = 'Những mẫu gốm bạn đã đánh dấu yêu thích để dễ dàng so sánh và đặt mua.';
      bcEl.textContent = 'Sản phẩm yêu thích';
    } else if (state.categories.length === 1) {
      var catName = getCategoryName(state.categories[0]);
      var catObj = (Array.isArray(global.GOM_CATEGORIES) ? global.GOM_CATEGORIES : []).filter(function (c) {
        return c.id === state.categories[0];
      })[0];
      eyebrowEl.textContent = 'Danh mục sản phẩm';
      titleEl.textContent = catName;
      subEl.textContent = (catObj && catObj.shortDesc) || 'Các tác phẩm gốm thủ công Bát Tràng được chọn lọc tinh tế.';
      bcEl.textContent = catName;
    } else {
      eyebrowEl.textContent = 'Bộ sưu tập gốm thủ công';
      titleEl.textContent = 'Tất Cả Tác Phẩm Gốm Ơi';
      subEl.textContent = 'Tuyển chọn những chế tác gốm Bát Tràng chuốt tay, men khoáng tự nhiên, phù hợp cho bàn trà, bàn ăn và không gian sống đương đại.';
      bcEl.textContent = 'Sản phẩm';
    }
  }

  function renderActiveChips() {
    var bar = document.getElementById('active-filters-bar');
    var chipsContainer = document.getElementById('active-filter-chips');
    var mobileBadge = document.getElementById('mobile-filter-badge');
    if (!bar || !chipsContainer) return;

    var chips = [];

    if (state.wishlistOnly) {
      chips.push({ type: 'wishlist', value: '1', label: 'Đang xem: Yêu thích' });
    }
    if (state.query) {
      chips.push({ type: 'query', value: state.query, label: 'Từ khóa: "' + state.query + '"' });
    }
    state.categories.forEach(function (catId) {
      chips.push({ type: 'category', value: catId, label: getCategoryName(catId) });
    });
    if (state.priceRange !== 'all') {
      chips.push({ type: 'price', value: state.priceRange, label: 'Giá: ' + getPriceLabel(state.priceRange) });
    }

    if (mobileBadge) {
      mobileBadge.textContent = String(chips.length);
      mobileBadge.hidden = chips.length === 0;
    }

    if (!chips.length) {
      bar.hidden = true;
      chipsContainer.innerHTML = '';
      return;
    }

    bar.hidden = false;
    chipsContainer.innerHTML = chips.map(function (chip) {
      return '<span class="filter-chip">' +
        '<span>' + escapeHtml(chip.label) + '</span>' +
        '<button type="button" data-remove-chip="' + escapeHtml(chip.type) + '" data-chip-val="' + escapeHtml(chip.value) + '" aria-label="Bỏ lọc ' + escapeHtml(chip.label) + '">&times;</button>' +
      '</span>';
    }).join('');
  }

  function renderCatalog() {
    var gridEl = document.getElementById('catalog-products-grid');
    var emptyEl = document.getElementById('catalog-empty-state');
    var countEl = document.getElementById('catalog-result-count');
    var emptyTitleEl = document.getElementById('empty-state-title');
    var emptyDescEl = document.getElementById('empty-state-desc');
    if (!gridEl || !emptyEl || !countEl) return;

    var results = getFilteredProducts();

    updatePageHeading();
    renderActiveChips();

    if (!results.length) {
      countEl.textContent = 'Không có sản phẩm phù hợp';
      gridEl.innerHTML = '';
      gridEl.hidden = true;
      emptyEl.hidden = false;
      var pagElEmpty = document.getElementById('catalog-pagination');
      if (pagElEmpty) {
        pagElEmpty.innerHTML = '';
        pagElEmpty.hidden = true;
      }
      if (state.wishlistOnly && global.GomStore && global.GomStore.getWishlist().length === 0) {
        if (emptyTitleEl) emptyTitleEl.textContent = 'Danh sách yêu thích đang trống';
        if (emptyDescEl) emptyDescEl.textContent = 'Hãy nhấn vào biểu tượng trái tim trên các tác phẩm bạn ưng ý để lưu lại tại đây.';
      } else {
        if (emptyTitleEl) emptyTitleEl.textContent = 'Không tìm thấy sản phẩm phù hợp';
        if (emptyDescEl) emptyDescEl.textContent = 'Thử bỏ bớt điều kiện lọc hoặc tìm kiếm với từ khóa khác như "men ngọc", "bình hoa", "ấm trà".';
      }
      return;
    }

    var totalPages = Math.max(1, Math.ceil(results.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;
    var startIdx = (state.page - 1) * state.pageSize;
    var pageItems = results.slice(startIdx, startIdx + state.pageSize);
    countEl.innerHTML = 'Hiển thị <strong>' + (startIdx + 1) + '–' +
      (startIdx + pageItems.length) + '</strong> / ' + results.length + ' tác phẩm gốm';

    emptyEl.hidden = true;
    gridEl.hidden = false;
    gridEl.innerHTML = pageItems.map(function (prod) {
      return global.GomLayout ? global.GomLayout.renderProductCard(prod) : '';
    }).join('');
    if (global.GomLayout && typeof global.GomLayout.observeReveals === 'function') {
      global.GomLayout.observeReveals(gridEl);
    }
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    var pagEl = document.getElementById('catalog-pagination');
    if (!pagEl) return;

    if (totalPages <= 1) {
      pagEl.innerHTML = '';
      pagEl.hidden = true;
      return;
    }

    var html = '<button type="button" class="pagination-btn" data-page="' + (state.page - 1) + '"' +
      (state.page <= 1 ? ' disabled' : '') + ' aria-label="Trang trước">&laquo; Trước</button>';

    for (var i = 1; i <= totalPages; i++) {
      html += '<button type="button" class="pagination-btn' + (i === state.page ? ' active' : '') +
        '" data-page="' + i + '" aria-label="Trang ' + i + '"' +
        (i === state.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    }

    html += '<button type="button" class="pagination-btn" data-page="' + (state.page + 1) + '"' +
      (state.page >= totalPages ? ' disabled' : '') + ' aria-label="Trang sau">Sau &raquo;</button>';

    pagEl.innerHTML = html;
    pagEl.hidden = false;
  }

  function resetAllFilters() {
    state.query = '';
    state.categories = [];
    state.priceRange = 'all';
    state.wishlistOnly = false;
    state.page = 1;
    syncControlsFromState();
    syncUrlParams();
    renderCatalog();
  }

  function openMobileFilter() {
    var sidebar = document.getElementById('catalog-sidebar');
    var backdrop = document.getElementById('catalog-filter-backdrop');
    var trigger = document.getElementById('mobile-filter-trigger');
    if (sidebar) sidebar.classList.add('open');
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMobileFilter() {
    var sidebar = document.getElementById('catalog-sidebar');
    var backdrop = document.getElementById('catalog-filter-backdrop');
    var trigger = document.getElementById('mobile-filter-trigger');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  function bindEvents() {
    var searchInput = document.getElementById('catalog-search-input');
    var searchClear = document.getElementById('catalog-search-clear');
    var wishlistCb = document.getElementById('filter-wishlist-only');
    var catAllBtn = document.getElementById('filter-cat-all-btn');
    var sortSelect = document.getElementById('catalog-sort-select');
    var sidebarReset = document.getElementById('sidebar-reset-btn');
    var clearAllBtn = document.getElementById('clear-all-filters-btn');
    var emptyResetBtn = document.getElementById('empty-reset-btn');

    var mobileTrigger = document.getElementById('mobile-filter-trigger');
    var mobileClose = document.getElementById('mobile-filter-close');
    var mobileApply = document.getElementById('mobile-filter-apply');
    var backdrop = document.getElementById('catalog-filter-backdrop');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value.trim();
        state.page = 1;
        if (searchClear) searchClear.hidden = !state.query;
        syncUrlParams();
        renderCatalog();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        state.query = '';
        state.page = 1;
        if (searchInput) searchInput.value = '';
        searchClear.hidden = true;
        syncUrlParams();
        renderCatalog();
      });
    }

    if (wishlistCb) {
      wishlistCb.addEventListener('change', function () {
        state.wishlistOnly = !!wishlistCb.checked;
        state.page = 1;
        syncUrlParams();
        renderCatalog();
      });
    }

    var catList = document.getElementById('filter-categories-list');
    if (catList) {
      catList.addEventListener('change', function (e) {
        if (!e.target || !e.target.classList.contains('filter-cat-checkbox')) return;
        var checked = Array.prototype.slice.call(document.querySelectorAll('.filter-cat-checkbox:checked'))
          .map(function (el) { return el.value; });
        state.categories = checked;
        state.page = 1;
        syncUrlParams();
        renderCatalog();
      });
    }

    if (catAllBtn) {
      catAllBtn.addEventListener('click', function () {
        state.categories = [];
        state.page = 1;
        syncControlsFromState();
        syncUrlParams();
        renderCatalog();
      });
    }

    var priceList = document.getElementById('filter-price-list');
    if (priceList) {
      priceList.addEventListener('change', function (e) {
        if (e.target && e.target.name === 'price-range') {
          state.priceRange = e.target.value;
          state.page = 1;
          renderCatalog();
        }
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        state.page = 1;
        renderCatalog();
      });
    }

    var pagEl = document.getElementById('catalog-pagination');
    if (pagEl) {
      pagEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-page]');
        if (!btn || btn.disabled) return;
        var nextPage = parseInt(btn.getAttribute('data-page'), 10);
        if (!isNaN(nextPage) && nextPage !== state.page) {
          state.page = nextPage;
          renderCatalog();
          var gridEl = document.getElementById('catalog-products-grid');
          if (gridEl && typeof gridEl.scrollIntoView === 'function') {
            gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    if (sidebarReset) sidebarReset.addEventListener('click', resetAllFilters);
    if (clearAllBtn) clearAllBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    var chipsBar = document.getElementById('active-filter-chips');
    if (chipsBar) {
      chipsBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-remove-chip]');
        if (!btn) return;
        var type = btn.getAttribute('data-remove-chip');
        var val = btn.getAttribute('data-chip-val');

        if (type === 'wishlist') state.wishlistOnly = false;
        if (type === 'query') state.query = '';
        if (type === 'price') state.priceRange = 'all';
        if (type === 'category') {
          state.categories = state.categories.filter(function (c) { return c !== val; });
        }

        state.page = 1;
        syncControlsFromState();
        syncUrlParams();
        renderCatalog();
      });
    }

    if (mobileTrigger) mobileTrigger.addEventListener('click', openMobileFilter);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileFilter);
    if (mobileApply) mobileApply.addEventListener('click', closeMobileFilter);
    if (backdrop) backdrop.addEventListener('click', closeMobileFilter);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMobileFilter();
      }
    });

    if (global.GomStore) {
      global.GomStore.subscribe(function () {
        if (state.wishlistOnly) {
          renderCatalog();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (global.GomLayout) {
      global.GomLayout.init('products');
    }
    readUrlParams();
    renderCategoryFilters();
    syncControlsFromState();
    bindEvents();
    renderCatalog();
  });
})(window);
