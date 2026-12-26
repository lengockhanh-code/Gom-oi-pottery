/* ==========================================================================
   Gốm Ơi — Shared Layout, Drawers, Search & Cards (window.GomLayout)
   Classic script (compatible with both http:// and file://)
   ========================================================================== */

(function (global) {
  'use strict';

  var isDelegatedBound = false;
  var isSubscribed = false;
  var isScrollBound = false;
  var lastCartCount = null;
  var revealObserver = null;
  var currentActivePage = 'home';

  var ICONS = {
    vase: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v2.5c0 1-.8 1.8-1.5 2.5C6.8 9.7 6 11.7 6 14c0 3.5 2.2 6.5 6 7 3.8-.5 6-3.5 6-7 0-2.3-.8-4.3-2.5-6-.7-.7-1.5-1.5-1.5-2.5V3"/></svg>',
    search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    cart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    mapPin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    alert: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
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

  function getFallbackImage() {
    return (global.GOM_MEDIA && global.GOM_MEDIA.fallbackImage) || '';
  }

  function formatMoney(amount) {
    if (global.GomStore && typeof global.GomStore.formatVND === 'function') {
      return global.GomStore.formatVND(amount);
    }
    var num = Math.round(Number(amount) || 0);
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₫';
  }

  function findProductById(productId) {
    var list = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === productId) {
        return list[i];
      }
    }
    return null;
  }

  function getNavItems() {
    return [
      { id: 'home', label: 'Trang chủ', href: 'index.html' },
      { id: 'products', label: 'Sản phẩm', href: 'products.html' },
      { id: 'workshop', label: 'Workshop', href: 'workshop.html' },
      { id: 'about', label: 'Câu chuyện nghề', href: 'about.html' },
      { id: 'contact', label: 'Liên hệ', href: 'contact.html' }
    ];
  }

  function isNavActive(navId, activePage) {
    if (navId === 'products' && activePage === 'product-detail') return true;
    return navId === activePage;
  }

  function renderHeader(activePage) {
    var headerEl = document.getElementById('site-header');
    if (!headerEl) return;

    headerEl.className = 'site-header';
    var navHtml = getNavItems().map(function (item) {
      var active = isNavActive(item.id, activePage);
      return '<a href="' + item.href + '" class="nav-link' + (active ? ' active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' + escapeHtml(item.label) + '</a>';
    }).join('');

    headerEl.innerHTML =
      '<div class="header-topbar">' +
        'Miễn phí vận chuyển toàn quốc cho đơn từ <strong>1.000.000₫</strong> · Nhập mã <strong>GOMOI</strong> giảm 10%' +
      '</div>' +
      '<div class="container header-inner">' +
        '<div class="header-left">' +
          '<button type="button" id="mobile-menu-toggle" class="btn-icon mobile-menu-btn" aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-nav-drawer">' +
            ICONS.menu +
          '</button>' +
          '<a href="index.html" class="brand-logo" aria-label="Gốm Ơi - Trang chủ">' +
            '<span class="brand-emblem"><img src="public/assets/logo-gom-oi-brush-transparent-v6.png" alt="" width="52" height="52"></span>' +
            '<span class="brand-text">' +
              '<span class="brand-name">Gốm Ơi</span>' +
              '<span class="brand-tagline">Nơi cảm xúc hóa hình</span>' +
            '</span>' +
          '</a>' +
        '</div>' +
        '<nav class="main-nav" aria-label="Điều hướng chính">' + navHtml + '</nav>' +
        '<div class="header-actions">' +
          '<button type="button" id="search-toggle-btn" class="btn-icon" aria-label="Tìm kiếm sản phẩm" aria-expanded="false" aria-controls="search-overlay">' +
            ICONS.search +
          '</button>' +
          '<a href="products.html?wishlist=1" id="wishlist-header-link" class="btn-icon" aria-label="Sản phẩm yêu thích">' +
            ICONS.heart +
            '<span id="header-wishlist-count" class="badge-count accent is-empty">0</span>' +
          '</a>' +
          '<button type="button" id="cart-drawer-toggle" class="btn-icon" aria-label="Mở giỏ hàng" aria-expanded="false" aria-controls="cart-drawer">' +
            ICONS.cart +
            '<span id="header-cart-count" class="badge-count is-empty">0</span>' +
          '</button>' +
        '</div>' +
      '</div>';

    function syncHeaderHeight() {
      document.documentElement.style.setProperty('--site-header-height', headerEl.offsetHeight + 'px');
    }
    syncHeaderHeight();
    if (global.ResizeObserver) {
      new global.ResizeObserver(syncHeaderHeight).observe(headerEl);
    } else {
      global.addEventListener('resize', syncHeaderHeight);
    }
  }

  function renderFooter() {
    var footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    footerEl.className = 'site-footer';
    footerEl.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a href="index.html" class="brand-logo">' +
              '<span class="brand-emblem"><img src="public/assets/logo-gom-oi-brush-transparent-v6.png" alt="" width="52" height="52"></span>' +
              '<span class="brand-text">' +
                '<span class="brand-name">Gốm Ơi</span>' +
                '<span class="brand-tagline">Nơi cảm xúc hóa hình</span>' +
              '</span>' +
            '</a>' +
            '<p class="footer-desc">Gìn giữ nét đẹp của gốm Việt, mang nghệ thuật gốm đến gần hơn, lan toả tình yêu nghệ thuật và để mỗi người tự tay tạo nên câu chuyện của riêng mình.</p>' +
            '<div class="footer-badges">' +
              '<span class="footer-pill">Thủ công 100%</span>' +
              '<span class="footer-pill">Men không chì</span>' +
              '<span class="footer-pill">Nung 1.250°C</span>' +
            '</div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h3 class="footer-col-title">Bộ Sưu Tập</h3>' +
            '<ul class="footer-links">' +
              '<li><a href="products.html">Tất cả sản phẩm</a></li>' +
              '<li><a href="products.html?category=binh-hoa">Bình hoa nghệ thuật</a></li>' +
              '<li><a href="products.html?category=am-tra">Bộ ấm trà đạo</a></li>' +
              '<li><a href="products.html?category=bat-dia">Bát đĩa bàn ăn</a></li>' +
              '<li><a href="products.html?category=chau-cay">Chậu cây trang trí</a></li>' +
              '<li><a href="products.html?category=qua-tang">Quà tặng gốm cao cấp</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h3 class="footer-col-title">Hỗ Trợ Khách Hàng</h3>' +
            '<ul class="footer-links">' +
              '<li><a href="about.html">Câu chuyện làng gốm</a></li>' +
              '<li><a href="workshop.html">Workshop làm gốm</a></li>' +
              '<li><a href="cart.html">Giỏ hàng của bạn</a></li>' +
              '<li><a href="checkout.html">Thanh toán đơn hàng</a></li>' +
              '<li><a href="contact.html">Đặt gốm theo yêu cầu</a></li>' +
              '<li><a href="contact.html#faq">Chính sách đổi trả &amp; bảo hành</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h3 class="footer-col-title">Xưởng &amp; Showroom</h3>' +
            '<div class="footer-contact-list">' +
              '<div class="footer-contact-item">' + ICONS.mapPin + '<span><strong>Hưng Yên:</strong> Thôn Song An, xã Nguyễn Văn Linh, tỉnh Hưng Yên</span></div>' +
              '<div class="footer-contact-item">' + ICONS.phone + '<span>Hotline: <a href="tel:0978911843">0978 911 843</a> (8:30 – 20:30)</span></div>' +
              '<div class="footer-contact-item">' + ICONS.mail + '<span>Email: <a href="mailto:gomoiyeugom@gmail.com">gomoiyeugom@gmail.com</a></span></div>' +
            '</div>' +
            '<a class="footer-fanpage" href="https://www.facebook.com/profile.php?id=61574375342633" target="_blank" rel="noopener noreferrer" aria-label="Mở fanpage Gốm Ơi - Workshop và Decor trên Facebook">' +
              '<span class="footer-fanpage-qr">' +
                '<img src="public/assets/images/fanpage-gom-oi-qr.png" width="108" height="108" alt="Mã QR dẫn tới fanpage Facebook Gốm Ơi - Workshop và Decor" loading="lazy">' +
              '</span>' +
              '<div class="footer-fanpage-info">' +
                '<h4>Gốm Ơi<span>Workshop &amp; Decor</span></h4>' +
                '<p>Quét mã để theo dõi xưởng.</p>' +
              '</div>' +
            '</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>&copy; 2026 Gốm Ơi. Nơi cảm xúc hóa hình.</span>' +
          '<div class="footer-trust">' +
            '<span>Đóng gói 3 lớp chống vỡ</span>' +
            '<span>·</span>' +
            '<span>Đổi mới miễn phí nếu bể vỡ khi vận chuyển</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function ensureOverlays() {
    if (!document.getElementById('drawer-backdrop')) {
      var backdrop = document.createElement('div');
      backdrop.id = 'drawer-backdrop';
      backdrop.className = 'drawer-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
    }

    if (!document.getElementById('cart-drawer')) {
      var cartDrawer = document.createElement('aside');
      cartDrawer.id = 'cart-drawer';
      cartDrawer.className = 'cart-drawer';
      cartDrawer.setAttribute('role', 'dialog');
      cartDrawer.setAttribute('aria-modal', 'true');
      cartDrawer.setAttribute('aria-label', 'Giỏ hàng');
      cartDrawer.setAttribute('aria-hidden', 'true');
      cartDrawer.innerHTML =
        '<div class="drawer-header">' +
          '<h2 class="drawer-title">Giỏ hàng <span id="drawer-cart-count" class="badge badge-neutral">0</span></h2>' +
          '<button type="button" id="cart-drawer-close" class="btn-icon" aria-label="Đóng giỏ hàng">' + ICONS.close + '</button>' +
        '</div>' +
        '<div id="cart-drawer-body" class="drawer-body"></div>' +
        '<div id="cart-drawer-footer" class="drawer-footer"></div>';
      document.body.appendChild(cartDrawer);
    }

    if (!document.getElementById('mobile-nav-drawer')) {
      var mobileDrawer = document.createElement('aside');
      mobileDrawer.id = 'mobile-nav-drawer';
      mobileDrawer.className = 'mobile-nav-drawer';
      mobileDrawer.setAttribute('role', 'dialog');
      mobileDrawer.setAttribute('aria-modal', 'true');
      mobileDrawer.setAttribute('aria-label', 'Menu điều hướng');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(mobileDrawer);
    }
    renderMobileNavDrawer();

    if (!document.getElementById('search-overlay')) {
      var searchOverlay = document.createElement('div');
      searchOverlay.id = 'search-overlay';
      searchOverlay.className = 'search-overlay';
      searchOverlay.setAttribute('role', 'dialog');
      searchOverlay.setAttribute('aria-modal', 'true');
      searchOverlay.setAttribute('aria-label', 'Tìm kiếm sản phẩm');
      searchOverlay.setAttribute('aria-hidden', 'true');
      searchOverlay.innerHTML =
        '<div class="container search-overlay-inner">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
            '<span class="section-eyebrow">Tìm kiếm tác phẩm gốm</span>' +
            '<button type="button" id="search-overlay-close" class="btn-icon" aria-label="Đóng tìm kiếm">' + ICONS.close + '</button>' +
          '</div>' +
          '<form id="global-search-form" class="search-form" role="search">' +
            '<div class="search-input-wrap">' +
              ICONS.search +
              '<input type="search" id="global-search-input" class="search-input" placeholder="Tìm bình hoa men ngọc, bộ ấm trà, chậu cây..." autocomplete="off" />' +
            '</div>' +
            '<button type="submit" class="btn btn-primary">Tìm kiếm</button>' +
          '</form>' +
          '<div id="global-search-results" class="search-results" hidden></div>' +
        '</div>';
      document.body.appendChild(searchOverlay);
    }

    if (!document.getElementById('toast-container')) {
      var toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.className = 'toast-container';
      toastContainer.setAttribute('aria-live', 'polite');
      toastContainer.setAttribute('aria-atomic', 'false');
      document.body.appendChild(toastContainer);
    }
  }

  function renderMobileNavDrawer() {
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!drawer) return;

    var linksHtml = getNavItems().map(function (item) {
      var active = isNavActive(item.id, currentActivePage);
      return '<a href="' + item.href + '" class="mobile-nav-link' + (active ? ' active' : '') + '">' +
        '<span>' + escapeHtml(item.label) + '</span>' +
        '<span aria-hidden="true">&rsaquo;</span>' +
      '</a>';
    }).join('');

    drawer.innerHTML =
      '<div class="drawer-header">' +
        '<span class="brand-name" style="font-size:1.15rem;">Gốm Ơi</span>' +
        '<button type="button" id="mobile-nav-close" class="btn-icon" aria-label="Đóng menu">' + ICONS.close + '</button>' +
      '</div>' +
      '<div class="drawer-body">' +
        '<nav class="mobile-nav-list" aria-label="Menu di động">' +
          linksHtml +
          '<a href="products.html?wishlist=1" class="mobile-nav-link">' +
            '<span>Sản phẩm yêu thích</span>' +
            '<span aria-hidden="true">&rsaquo;</span>' +
          '</a>' +
          '<a href="cart.html" class="mobile-nav-link">' +
            '<span>Giỏ hàng</span>' +
            '<span aria-hidden="true">&rsaquo;</span>' +
          '</a>' +
        '</nav>' +
        '<hr class="divider" />' +
        '<div style="font-size:0.85rem;color:var(--color-text-muted);display:flex;flex-direction:column;gap:8px;">' +
          '<div><strong>Xưởng Gốm Ơi:</strong> Thôn Song An, xã Nguyễn Văn Linh, tỉnh Hưng Yên</div>' +
          '<div><strong>Hotline:</strong> <a href="tel:0978911843" style="color:var(--color-primary);font-weight:600;">0978 911 843</a></div>' +
        '</div>' +
      '</div>';
  }

  function closeAllOverlays() {
    var backdrop = document.getElementById('drawer-backdrop');
    var cartDrawer = document.getElementById('cart-drawer');
    var mobileDrawer = document.getElementById('mobile-nav-drawer');
    var searchOverlay = document.getElementById('search-overlay');

    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    if (cartDrawer) {
      cartDrawer.classList.remove('open');
      cartDrawer.setAttribute('aria-hidden', 'true');
    }
    if (mobileDrawer) {
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }
    if (searchOverlay) {
      searchOverlay.classList.remove('open');
      searchOverlay.setAttribute('aria-hidden', 'true');
    }

    var cartBtn = document.getElementById('cart-drawer-toggle');
    var menuBtn = document.getElementById('mobile-menu-toggle');
    var searchBtn = document.getElementById('search-toggle-btn');
    if (cartBtn) cartBtn.setAttribute('aria-expanded', 'false');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');

    document.body.classList.remove('no-scroll');
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    var backdrop = document.getElementById('drawer-backdrop');
    var cartDrawer = document.getElementById('cart-drawer');
    var cartBtn = document.getElementById('cart-drawer-toggle');
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (cartDrawer) {
      cartDrawer.classList.add('open');
      cartDrawer.setAttribute('aria-hidden', 'false');
    }
    if (cartBtn) cartBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeCartDrawer() {
    closeAllOverlays();
  }

  function openMobileDrawer() {
    closeAllOverlays();
    var backdrop = document.getElementById('drawer-backdrop');
    var mobileDrawer = document.getElementById('mobile-nav-drawer');
    var menuBtn = document.getElementById('mobile-menu-toggle');
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (mobileDrawer) {
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
    }
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function openSearchOverlay() {
    closeAllOverlays();
    var backdrop = document.getElementById('drawer-backdrop');
    var searchOverlay = document.getElementById('search-overlay');
    var searchBtn = document.getElementById('search-toggle-btn');
    var input = document.getElementById('global-search-input');
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (searchOverlay) {
      searchOverlay.classList.add('open');
      searchOverlay.setAttribute('aria-hidden', 'false');
    }
    if (searchBtn) searchBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    if (input) {
      setTimeout(function () { input.focus(); }, 80);
    }
  }

  function productSearchScore(product, query) {
    function words(value) {
      return String(value || '').toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
        .match(/[a-z0-9]+/g) || [];
    }
    var terms = words(query);
    if (!terms.length) return -1;
    var name = words(product.name);
    var category = words(product.categoryLabel);
    var searchable = name.concat(category);
    var matches = terms.every(function (term, index) {
      return searchable.some(function (word) {
        return index === terms.length - 1 ? word.indexOf(term) === 0 : word === term;
      });
    });
    if (!matches) return -1;
    var phrase = terms.join(' ');
    var nameText = name.join(' ');
    var score = nameText === phrase ? 100 : nameText.indexOf(phrase) === 0 ? 80 : 0;
    terms.forEach(function (term) {
      if (name.indexOf(term) !== -1) score += 10;
      else if (name.some(function (word) { return word.indexOf(term) === 0; })) score += 5;
    });
    return score;
  }

  function renderSearchResults() {
    var input = document.getElementById('global-search-input');
    var container = document.getElementById('global-search-results');
    if (!input || !container) return;
    var query = input.value.trim();
    container.hidden = !query;
    if (!query) { container.innerHTML = ''; return; }

    var products = (global.GOM_PRODUCTS || []).filter(function (product) {
      return productSearchScore(product, query) >= 0;
    }).sort(function (a, b) {
      return productSearchScore(b, query) - productSearchScore(a, query);
    });
    var summary = products.length ? products.length + ' sản phẩm phù hợp' : 'Chưa tìm thấy sản phẩm phù hợp. Thử từ khóa khác nhé.';
    container.innerHTML = '<p class="search-result-summary" role="status">' + summary + '</p>' +
      '<div class="search-result-grid">' + products.slice(0, 6).map(function (product) {
        var image = (product.images && product.images[0]) || getFallbackImage();
        return '<a class="search-result-item" href="product-detail.html?id=' + encodeURIComponent(product.id) + '">' +
          '<img src="' + escapeHtml(image) + '" alt="" width="76" height="76">' +
          '<span class="search-result-info"><strong>' + escapeHtml(product.name) + '</strong>' +
          '<span>' + escapeHtml(product.categoryLabel) + '</span>' +
          '<b>' + formatMoney(product.price) + '</b></span></a>';
      }).join('') + '</div>' +
      (products.length ? '<a class="search-results-all" href="products.html?q=' + encodeURIComponent(query) + '">Xem tất cả kết quả →</a>' : '');
  }

  function renderCartDrawer() {
    var bodyEl = document.getElementById('cart-drawer-body');
    var footerEl = document.getElementById('cart-drawer-footer');
    var drawerCountEl = document.getElementById('drawer-cart-count');
    if (!bodyEl || !footerEl || !global.GomStore) return;

    var summary = global.GomStore.getCartSummary();
    if (drawerCountEl) {
      drawerCountEl.textContent = String(summary.count);
    }

    var threshold = summary.freeShippingThreshold || 1000000;
    var remaining = Math.max(0, threshold - summary.subtotal);
    var progressPct = Math.min(100, Math.round((summary.subtotal / threshold) * 100));
    var isFree = summary.subtotal >= threshold || summary.promoCode === 'FREESHIP';

    var shippingHintHtml =
      '<div class="shipping-progress">' +
        (isFree && summary.count > 0
          ? '<div class="shipping-progress-text is-free">Bạn đã đủ điều kiện miễn phí vận chuyển toàn quốc!</div>'
          : '<div class="shipping-progress-text">Mua thêm <strong>' + formatMoney(remaining) + '</strong> để được miễn phí vận chuyển</div>') +
        '<div class="shipping-progress-track">' +
          '<div class="shipping-progress-bar" style="width:' + (summary.count > 0 ? (isFree ? 100 : progressPct) : 0) + '%"></div>' +
        '</div>' +
      '</div>';

    if (!summary.items.length) {
      bodyEl.innerHTML =
        shippingHintHtml +
        '<div class="drawer-empty">' +
          '<div class="empty-state-icon">' + ICONS.cart + '</div>' +
          '<h3 style="margin:0;font-size:1.1rem;">Giỏ hàng đang trống</h3>' +
          '<p class="text-muted text-sm">Hãy khám phá những tác phẩm gốm thủ công tinh xảo cho không gian sống của bạn.</p>' +
          '<a href="products.html" class="btn btn-primary">Khám phá sản phẩm</a>' +
        '</div>';
      footerEl.innerHTML = '';
      footerEl.style.display = 'none';
      return;
    }

    footerEl.style.display = 'flex';
    var fallback = getFallbackImage();

    var itemsHtml = summary.items.map(function (item) {
      var prod = item.product || {};
      var imgUrl = (prod.images && prod.images[0]) || fallback;
      var title = prod.name || ('Sản phẩm #' + item.productId);
      var detailHref = 'product-detail.html?id=' + encodeURIComponent(item.productId);
      var variantAttr = escapeHtml(item.variantName || '');
      var prodIdAttr = escapeHtml(item.productId);

      return '<div class="drawer-item">' +
        '<a href="' + detailHref + '" class="drawer-item-img">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(title) + '" loading="lazy" onerror="this.onerror=null;if(window.GOM_MEDIA&&window.GOM_MEDIA.fallbackImage)this.src=window.GOM_MEDIA.fallbackImage;">' +
        '</a>' +
        '<div class="drawer-item-info">' +
          '<div class="drawer-item-top">' +
            '<a href="' + detailHref + '" class="drawer-item-title">' + escapeHtml(title) + '</a>' +
            '<button type="button" class="drawer-item-remove" data-drawer-remove="' + prodIdAttr + '" data-variant="' + variantAttr + '" aria-label="Xóa ' + escapeHtml(title) + '">' + ICONS.trash + '</button>' +
          '</div>' +
          (item.variantName ? '<div class="drawer-item-variant">Phân loại: ' + escapeHtml(item.variantName) + '</div>' : '') +
          '<div class="drawer-item-bottom">' +
            '<div class="qty-stepper">' +
              '<button type="button" class="qty-btn" data-drawer-qty="dec" data-id="' + prodIdAttr + '" data-variant="' + variantAttr + '" data-current="' + item.qty + '" aria-label="Giảm số lượng">−</button>' +
              '<span class="qty-value">' + item.qty + '</span>' +
              '<button type="button" class="qty-btn" data-drawer-qty="inc" data-id="' + prodIdAttr + '" data-variant="' + variantAttr + '" data-current="' + item.qty + '" aria-label="Tăng số lượng">+</button>' +
            '</div>' +
            '<span class="drawer-item-price">' + formatMoney(item.lineTotal) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    bodyEl.innerHTML = shippingHintHtml + '<div class="drawer-items">' + itemsHtml + '</div>';

    footerEl.innerHTML =
      '<div class="drawer-subtotal-row">' +
        '<span>Tạm tính</span>' +
        '<span class="drawer-subtotal-value">' + formatMoney(summary.subtotal) + '</span>' +
      '</div>' +
      '<div class="text-xs text-muted">Phí vận chuyển &amp; mã ưu đãi được tính ở bước thanh toán.</div>' +
      '<div class="drawer-actions">' +
        '<a href="cart.html" class="btn btn-outline btn-block">Xem giỏ hàng</a>' +
        '<a href="checkout.html" class="btn btn-primary btn-block">Thanh toán</a>' +
      '</div>';
  }

  function updateHeaderBadges() {
    if (!global.GomStore) return;
    var cartBadge = document.getElementById('header-cart-count');
    var wishlistBadge = document.getElementById('header-wishlist-count');

    var cartCount = global.GomStore.getCartCount();
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.classList.toggle('is-empty', cartCount <= 0);
      if (lastCartCount !== null && cartCount > lastCartCount) {
        cartBadge.classList.remove('cart-bump');
        void cartBadge.offsetWidth;
        cartBadge.classList.add('cart-bump');
        setTimeout(function () {
          if (cartBadge) cartBadge.classList.remove('cart-bump');
        }, 600);
      }
    }
    lastCartCount = cartCount;

    var wishCount = global.GomStore.getWishlist().length;
    if (wishlistBadge) {
      wishlistBadge.textContent = String(wishCount);
      wishlistBadge.classList.toggle('is-empty', wishCount <= 0);
    }
  }

  function syncWishlistButtons() {
    if (!global.GomStore) return;
    var btns = document.querySelectorAll('[data-wishlist-id]');
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var id = btn.getAttribute('data-wishlist-id');
      var active = global.GomStore.isWishlisted(id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function showToast(message, type) {
    ensureOverlays();
    var container = document.getElementById('toast-container');
    if (!container) return;

    var toastType = type || 'success';
    var iconSvg = ICONS.check;
    if (toastType === 'error' || toastType === 'warning') {
      iconSvg = ICONS.alert;
    } else if (toastType === 'info') {
      iconSvg = ICONS.info;
    }

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + toastType;
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      '<span class="toast-icon">' + iconSvg + '</span>' +
      '<span class="toast-msg">' + escapeHtml(message) + '</span>';

    container.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add('show');
    });

    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 280);
    }, 3000);
  }

  function renderStars(rating) {
    var score = Math.max(0, Math.min(5, Number(rating) || 5));
    var full = Math.round(score);
    var starsStr = '';
    for (var i = 1; i <= 5; i++) {
      starsStr += i <= full ? '★' : '☆';
    }
    return '<span class="stars" aria-hidden="true">' + starsStr + '</span>';
  }

  function renderProductCard(product) {
    if (!product) return '';

    var id = escapeHtml(product.id);
    var name = escapeHtml(product.name || 'Sản phẩm gốm');
    var catLabel = escapeHtml(product.categoryLabel || product.category || 'Gốm thủ công');
    var detailUrl = 'product-detail.html?id=' + encodeURIComponent(product.id);
    var imgUrl = escapeHtml((product.images && product.images[0]) || getFallbackImage());
    var isWished = global.GomStore ? global.GomStore.isWishlisted(product.id) : false;
    var hasDiscount = Number(product.originalPrice) > Number(product.price);
    var discountPct = hasDiscount
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;
    var ratingVal = product.rating !== undefined ? Number(product.rating).toFixed(1) : '5.0';
    var reviewCount = Number(product.reviewCount) || 0;
    var inStock = product.inStock !== false;

    var badgesHtml = '';
    if (product.badge || hasDiscount) {
      badgesHtml = '<div class="product-card-badges">' +
        (product.badge ? '<span class="badge badge-primary">' + escapeHtml(product.badge) + '</span>' : '') +
        (hasDiscount && discountPct > 0 ? '<span class="badge badge-discount">-' + discountPct + '%</span>' : '') +
      '</div>';
    }

    return '<article class="product-card">' +
      '<div class="product-card-img">' +
        badgesHtml +
        '<button type="button" class="wishlist-btn' + (isWished ? ' active' : '') + '" data-wishlist-id="' + id + '" aria-label="Yêu thích ' + name + '" aria-pressed="' + (isWished ? 'true' : 'false') + '">' +
          ICONS.heart +
        '</button>' +
        '<a href="' + detailUrl + '" aria-label="Xem chi tiết ' + name + '">' +
          '<img src="' + imgUrl + '" alt="' + name + '" loading="lazy" decoding="async" onerror="this.onerror=null;if(window.GOM_MEDIA&&window.GOM_MEDIA.fallbackImage)this.src=window.GOM_MEDIA.fallbackImage;">' +
        '</a>' +
      '</div>' +
      '<div class="product-card-body">' +
        '<div class="product-card-category">' + catLabel + '</div>' +
        '<h3 class="product-card-title"><a href="' + detailUrl + '">' + name + '</a></h3>' +
        '<div class="product-card-rating">' +
          renderStars(product.rating) +
          '<span class="rating-score">' + ratingVal + '</span>' +
          '<span class="rating-count">(' + reviewCount + ')</span>' +
        '</div>' +
        '<div class="product-card-price">' +
          '<span class="price-current">' + formatMoney(product.price) + '</span>' +
          (hasDiscount ? '<span class="price-original">' + formatMoney(product.originalPrice) + '</span>' : '') +
        '</div>' +
        '<div class="product-card-actions">' +
          (inStock
            ? '<button type="button" class="btn btn-primary btn-sm btn-block" data-add-cart="' + id + '">Thêm vào giỏ</button>'
            : '<button type="button" class="btn btn-outline btn-sm btn-block" disabled>Tạm hết hàng</button>') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function bindGlobalListeners() {
    if (isDelegatedBound) return;
    isDelegatedBound = true;

    document.addEventListener('click', function (e) {
      var target = e.target;

      // Backdrop click
      if (target && target.id === 'drawer-backdrop') {
        closeAllOverlays();
        return;
      }

      // Header & drawer trigger buttons
      if (target.closest('#cart-drawer-toggle')) {
        openCartDrawer();
        return;
      }
      if (target.closest('#cart-drawer-close')) {
        closeCartDrawer();
        return;
      }
      if (target.closest('#mobile-menu-toggle')) {
        openMobileDrawer();
        return;
      }
      if (target.closest('#mobile-nav-close')) {
        closeAllOverlays();
        return;
      }
      if (target.closest('#search-toggle-btn')) {
        openSearchOverlay();
        return;
      }
      if (target.closest('#search-overlay-close')) {
        closeAllOverlays();
        return;
      }

      // Search tag shortcut
      var tagBtn = target.closest('[data-search-tag]');
      if (tagBtn) {
        var tagQuery = tagBtn.getAttribute('data-search-tag') || '';
        var searchInput = document.getElementById('global-search-input');
        if (searchInput) { searchInput.value = tagQuery; searchInput.focus(); }
        renderSearchResults();
        return;
      }

      // Mini-cart drawer quantity stepper
      var drawerQtyBtn = target.closest('[data-drawer-qty]');
      if (drawerQtyBtn && global.GomStore) {
        var action = drawerQtyBtn.getAttribute('data-drawer-qty');
        var itemId = drawerQtyBtn.getAttribute('data-id');
        var itemVariant = drawerQtyBtn.getAttribute('data-variant') || null;
        var currentQty = parseInt(drawerQtyBtn.getAttribute('data-current') || '1', 10);
        var nextQty = action === 'inc' ? currentQty + 1 : currentQty - 1;
        global.GomStore.updateQty(itemId, itemVariant, nextQty);
        return;
      }

      // Mini-cart drawer item remove
      var drawerRemoveBtn = target.closest('[data-drawer-remove]');
      if (drawerRemoveBtn && global.GomStore) {
        var remId = drawerRemoveBtn.getAttribute('data-drawer-remove');
        var remVariant = drawerRemoveBtn.getAttribute('data-variant') || null;
        global.GomStore.removeFromCart(remId, remVariant);
        showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info');
        return;
      }

      // Global Add to Cart
      var addCartBtn = target.closest('[data-add-cart]');
      if (addCartBtn && global.GomStore) {
        var productId = addCartBtn.getAttribute('data-add-cart');
        var qty = parseInt(addCartBtn.getAttribute('data-qty') || '1', 10);
        var variant = addCartBtn.getAttribute('data-variant') || null;
        if (!productId) return;

        global.GomStore.addToCart(productId, qty, variant);
        var prod = findProductById(productId);
        var label = prod ? prod.name : 'Sản phẩm';
        showToast('Đã thêm "' + label + '" vào giỏ hàng', 'success');

        if (addCartBtn.getAttribute('data-open-drawer') === 'true') {
          openCartDrawer();
        }
        return;
      }

      // Global Wishlist toggle
      var wishBtn = target.closest('[data-wishlist-id]');
      if (wishBtn && global.GomStore) {
        var wishId = wishBtn.getAttribute('data-wishlist-id');
        if (!wishId) return;
        var added = global.GomStore.toggleWishlist(wishId);
        syncWishlistButtons();
        showToast(
          added ? 'Đã lưu vào danh sách yêu thích' : 'Đã bỏ khỏi danh sách yêu thích',
          added ? 'success' : 'info'
        );
      }
    });

    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'global-search-input') renderSearchResults();
    });

    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'global-search-form') {
        e.preventDefault();
        var input = document.getElementById('global-search-input');
        var query = input ? input.value.trim() : '';
        if (query) {
          global.location.href = 'products.html?q=' + encodeURIComponent(query);
        } else {
          global.location.href = 'products.html';
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    });
  }

  function prefersReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function bindHeaderScrollState() {
    if (isScrollBound) return;
    isScrollBound = true;
    var ticking = false;

    function syncHeaderScroll() {
      ticking = false;
      var headerEl = document.getElementById('site-header');
      if (!headerEl) return;
      headerEl.classList.toggle('is-scrolled', (global.scrollY || global.pageYOffset || 0) > 24);
    }

    syncHeaderScroll();
    global.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        if (global.requestAnimationFrame) {
          global.requestAnimationFrame(syncHeaderScroll);
        } else {
          syncHeaderScroll();
        }
      }
    }, { passive: true });
  }

  function ensureRevealObserver() {
    if (revealObserver || !('IntersectionObserver' in global)) return revealObserver;
    revealObserver = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          revealObserver.unobserve(entries[i].target);
        }
      }
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -36px 0px'
    });
    return revealObserver;
  }

  function observeReveals(root) {
    var scope = root || document;
    var reduced = prefersReducedMotion();
    var staggerContainers = scope.querySelectorAll(
      '.categories-grid, .products-grid, .collections-grid, .usp-grid, .testimonials-grid, .values-grid, .timeline-list, .artisan-grid'
    );

    for (var g = 0; g < staggerContainers.length; g++) {
      var children = staggerContainers[g].children;
      for (var c = 0; c < children.length; c++) {
        var child = children[c];
        if (!child.classList.contains('reveal') && !child.classList.contains('reveal-up') && !child.classList.contains('reveal-scale')) {
          child.classList.add('reveal');
        }
        if (!child.style.transitionDelay && !reduced) {
          child.style.transitionDelay = ((c % 4) * 70) + 'ms';
        }
      }
    }

    var targets = scope.querySelectorAll(
      '.reveal, .reveal-up, .reveal-scale, .section:not(.hero-section), .category-card, .product-card, .collection-card, .usp-item, .testimonial-card'
    );

    if (reduced || !('IntersectionObserver' in global)) {
      for (var j = 0; j < targets.length; j++) {
        targets[j].classList.add('is-visible');
      }
      return;
    }

    var observer = ensureRevealObserver();
    for (var k = 0; k < targets.length; k++) {
      var el = targets[k];
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    }
  }

  function init(activePage) {
    currentActivePage = activePage || 'home';
    renderHeader(currentActivePage);
    renderFooter();
    ensureOverlays();
    bindGlobalListeners();
    bindHeaderScrollState();

    if (!isSubscribed && global.GomStore) {
      isSubscribed = true;
      global.GomStore.subscribe(function () {
        updateHeaderBadges();
        renderCartDrawer();
        syncWishlistButtons();
      });
    }

    updateHeaderBadges();
    renderCartDrawer();
    syncWishlistButtons();
    observeReveals(document);
  }

  global.GomLayout = {
    productSearchScore: productSearchScore,
    init: init,
    openCartDrawer: openCartDrawer,
    closeCartDrawer: closeCartDrawer,
    showToast: showToast,
    renderProductCard: renderProductCard,
    observeReveals: observeReveals
  };
})(window);
