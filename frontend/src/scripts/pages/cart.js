(function () {
  'use strict';

  var FREE_SHIPPING_THRESHOLD = 1000000;
  var promoFeedback = null;
  var promoDraft = '';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFallbackImage() {
    return (window.GOM_MEDIA && window.GOM_MEDIA.fallbackImage) || '';
  }

  function getSuggestedProducts() {
    var list = Array.isArray(window.GOM_PRODUCTS) ? window.GOM_PRODUCTS : [];
    var picked = list.filter(function (p) {
      return p.bestSeller || p.featured;
    });
    if (picked.length < 4) {
      picked = list;
    }
    return picked.slice(0, 4);
  }

  function renderShippingBar(subtotal) {
    var qualified = subtotal >= FREE_SHIPPING_THRESHOLD;
    var remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    var pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

    return (
      '<div class="shipping-progress-card ' + (qualified ? 'is-qualified' : '') + '">' +
        '<div class="shipping-progress-head">' +
          '<span>' +
            (qualified
              ? 'Đã đủ điều kiện miễn phí vận chuyển!'
              : 'Mua thêm <strong>' + GomStore.formatVND(remaining) + '</strong> để được miễn phí vận chuyển (từ 1.000.000₫)') +
          '</span>' +
          '<span class="shipping-progress-pct">' + pct + '%</span>' +
        '</div>' +
        '<div class="shipping-progress-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' +
          '<div class="shipping-progress-fill" style="width:' + pct + '%"></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderCartRow(item) {
    var product = item.product || {};
    var productId = item.productId;
    var variantName = item.variantName || '';
    var imgUrl = (product.images && product.images[0]) || getFallbackImage();
    var fallback = getFallbackImage();
    var title = product.name || 'Sản phẩm gốm thủ công';
    var catLabel = product.categoryLabel || 'Gốm Bát Tràng';

    return (
      '<article class="cart-item-row" data-product-id="' + escapeHtml(productId) + '" data-variant="' + escapeHtml(variantName) + '">' +
        '<div class="cart-item-product">' +
          '<a class="cart-item-thumb" href="product-detail.html?id=' + encodeURIComponent(productId) + '">' +
            '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(title) + '" onerror="this.onerror=null;this.src=\'' + escapeHtml(fallback) + '\'">' +
          '</a>' +
          '<div class="cart-item-info">' +
            '<span class="cart-item-cat">' + escapeHtml(catLabel) + '</span>' +
            '<a class="cart-item-title" href="product-detail.html?id=' + encodeURIComponent(productId) + '">' + escapeHtml(title) + '</a>' +
            (variantName ? '<span class="cart-item-variant">Phân loại: ' + escapeHtml(variantName) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="cart-item-unit">' +
          '<span class="cart-mobile-label">Đơn giá:</span>' +
          '<span>' + GomStore.formatVND(item.unitPrice) + '</span>' +
        '</div>' +
        '<div class="cart-qty-control" role="group" aria-label="Số lượng ' + escapeHtml(title) + '">' +
          '<button type="button" class="cart-qty-btn" data-qty-action="dec" aria-label="Giảm số lượng">−</button>' +
          '<span class="cart-qty-val" aria-live="polite">' + item.qty + '</span>' +
          '<button type="button" class="cart-qty-btn" data-qty-action="inc" aria-label="Tăng số lượng">+</button>' +
        '</div>' +
        '<div class="cart-item-total">' +
          '<span class="cart-mobile-label">Thành tiền:</span>' +
          '<span>' + GomStore.formatVND(item.lineTotal) + '</span>' +
        '</div>' +
        '<button type="button" class="cart-remove-btn" data-remove-item aria-label="Xóa ' + escapeHtml(title) + ' khỏi giỏ hàng" title="Xóa sản phẩm">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>' +
        '</button>' +
      '</article>'
    );
  }

  function renderEmptyState() {
    var suggestions = getSuggestedProducts();
    var cardsHtml = suggestions
      .map(function (product) {
        return window.GomLayout && window.GomLayout.renderProductCard
          ? window.GomLayout.renderProductCard(product)
          : '';
      })
      .join('');

    return (
      '<section class="cart-empty-box">' +
        '<div class="cart-empty-icon" aria-hidden="true">' +
          '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
        '</div>' +
        '<h2 class="cart-empty-title">Giỏ hàng của bạn đang trống</h2>' +
        '<p class="cart-empty-desc">Hãy dạo một vòng phòng trưng bày để chọn những tác phẩm gốm thủ công mộc mạc, tinh tế cho không gian sống của bạn.</p>' +
        '<a href="products.html" class="btn btn-primary">Khám phá sản phẩm gốm</a>' +
      '</section>' +
      (cardsHtml
        ? '<section class="cart-suggestions" aria-label="Gợi ý sản phẩm">' +
            '<div class="cart-suggestions-head">' +
              '<h2 class="cart-suggestions-title">Gợi ý được yêu thích</h2>' +
              '<a href="products.html" class="btn btn-outline">Xem tất cả</a>' +
            '</div>' +
            '<div class="cart-suggestions-grid">' + cardsHtml + '</div>' +
          '</section>'
        : '')
    );
  }

  function renderSummary(summary) {
    var promoInputVal = promoDraft || summary.promoCode || '';
    var shippingLabel = summary.shipping === 0 ? 'Miễn phí' : GomStore.formatVND(summary.shipping);

    return (
      '<aside class="cart-summary-card" aria-label="Tóm tắt đơn hàng">' +
        '<h2 class="cart-summary-title">Tóm tắt đơn hàng</h2>' +
        '<form class="promo-box" id="promo-form" novalidate>' +
          '<label class="promo-label" for="promo-code-input">Mã ưu đãi</label>' +
          '<div class="promo-input-group">' +
            '<input id="promo-code-input" type="text" value="' + escapeHtml(promoInputVal) + '" placeholder="GOMVIET10 hoặc FREESHIP" autocomplete="off">' +
            '<button type="submit" class="btn btn-secondary">Áp dụng</button>' +
          '</div>' +
          '<div class="promo-hints">' +
            '<span>Mã khả dụng:</span>' +
            '<button type="button" class="promo-hint-chip" data-quick-promo="GOMVIET10">GOMVIET10 (-10%)</button>' +
            '<button type="button" class="promo-hint-chip" data-quick-promo="FREESHIP">FREESHIP</button>' +
          '</div>' +
          (summary.promoCode
            ? '<div class="promo-active-tag">' +
                '<span>Đang áp dụng mã: <strong>' + escapeHtml(summary.promoCode) + '</strong></span>' +
                '<button type="button" class="promo-clear-btn" id="clear-promo-btn">Bỏ mã</button>' +
              '</div>'
            : '') +
          (promoFeedback
            ? '<p class="promo-feedback ' + (promoFeedback.ok ? 'is-success' : 'is-error') + '" id="promo-feedback">' + escapeHtml(promoFeedback.message) + '</p>'
            : '') +
        '</form>' +
        '<div class="summary-rows">' +
          '<div class="summary-row"><span>Tạm tính (' + summary.count + ' sản phẩm)</span><strong>' + GomStore.formatVND(summary.subtotal) + '</strong></div>' +
          '<div class="summary-row is-discount"><span>Giảm giá</span><strong>' + (summary.discount > 0 ? '−' + GomStore.formatVND(summary.discount) : '0₫') + '</strong></div>' +
          '<div class="summary-row"><span>Phí vận chuyển</span><strong>' + shippingLabel + '</strong></div>' +
          '<div class="summary-row is-total"><span>Tổng cộng</span><strong>' + GomStore.formatVND(summary.total) + '</strong></div>' +
        '</div>' +
        '<a href="checkout.html" class="btn btn-primary cart-checkout-btn">Tiến hành thanh toán</a>' +
        '<ul class="cart-trust-notes">' +
          '<li>✓ Đóng gói xốp định hình 3 lớp chống va đập</li>' +
          '<li>✓ Bảo hành đổi mới miễn phí nếu nứt vỡ khi vận chuyển</li>' +
          '<li>✓ Thanh toán khi nhận hàng (COD) hoặc chuyển khoản</li>' +
        '</ul>' +
      '</aside>'
    );
  }

  function renderCart() {
    var root = document.getElementById('cart-root');
    var headerCount = document.getElementById('cart-header-count');
    if (!root) return;

    var summary = GomStore.getCartSummary();
    if (headerCount) {
      headerCount.textContent = summary.count > 0
        ? summary.count + ' sản phẩm trong giỏ'
        : 'Chưa có sản phẩm nào';
    }

    if (!summary.items || summary.items.length === 0) {
      root.innerHTML = renderEmptyState();
      return;
    }

    var rowsHtml = summary.items.map(renderCartRow).join('');
    root.innerHTML = (
      '<div class="cart-layout">' +
        '<div class="cart-main-col">' +
          renderShippingBar(summary.subtotal) +
          '<div class="cart-table-wrap">' +
            '<div class="cart-table-head">' +
              '<span>Sản phẩm</span>' +
              '<span>Đơn giá</span>' +
              '<span>Số lượng</span>' +
              '<span>Thành tiền</span>' +
              '<span aria-hidden="true"></span>' +
            '</div>' +
            '<div class="cart-items-list">' + rowsHtml + '</div>' +
          '</div>' +
          '<div class="cart-actions-bar">' +
            '<a href="products.html" class="btn btn-outline">← Tiếp tục chọn gốm</a>' +
            '<button type="button" class="btn btn-outline" id="clear-cart-btn">Xóa toàn bộ giỏ hàng</button>' +
          '</div>' +
        '</div>' +
        renderSummary(summary) +
      '</div>'
    );
  }

  function handlePromoApply(code) {
    var normalized = String(code || '').trim().toUpperCase();
    promoDraft = normalized;
    if (!normalized) {
      promoFeedback = { ok: false, message: 'Vui lòng nhập mã ưu đãi trước khi áp dụng.' };
      renderCart();
      return;
    }
    var res = GomStore.applyPromo(normalized);
    promoFeedback = {
      ok: Boolean(res && res.ok),
      message: (res && res.message) || (res && res.ok ? 'Áp dụng mã ưu đãi thành công.' : 'Mã ưu đãi không hợp lệ.')
    };
    if (window.GomLayout && window.GomLayout.showToast) {
      window.GomLayout.showToast(promoFeedback.message, promoFeedback.ok ? 'success' : 'error');
    }
    renderCart();
  }

  function bindEvents() {
    var root = document.getElementById('cart-root');
    if (!root) return;

    root.addEventListener('click', function (e) {
      var qtyBtn = e.target.closest('[data-qty-action]');
      if (qtyBtn) {
        var row = qtyBtn.closest('.cart-item-row');
        if (!row) return;
        var productId = row.getAttribute('data-product-id');
        var variantName = row.getAttribute('data-variant') || null;
        var current = GomStore.getCart().find(function (it) {
          return it.productId === productId && (it.variantName || '') === (variantName || '');
        });
        if (!current) return;
        var delta = qtyBtn.getAttribute('data-qty-action') === 'inc' ? 1 : -1;
        GomStore.updateQty(productId, variantName, current.qty + delta);
        return;
      }

      var removeBtn = e.target.closest('[data-remove-item]');
      if (removeBtn) {
        var itemRow = removeBtn.closest('.cart-item-row');
        if (!itemRow) return;
        var pid = itemRow.getAttribute('data-product-id');
        var vname = itemRow.getAttribute('data-variant') || null;
        GomStore.removeFromCart(pid, vname);
        if (window.GomLayout && window.GomLayout.showToast) {
          window.GomLayout.showToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'info');
        }
        return;
      }

      var quickPromo = e.target.closest('[data-quick-promo]');
      if (quickPromo) {
        handlePromoApply(quickPromo.getAttribute('data-quick-promo'));
        return;
      }

      if (e.target.closest('#clear-promo-btn')) {
        promoDraft = '';
        promoFeedback = { ok: true, message: 'Đã gỡ mã ưu đãi.' };
        GomStore.clearPromo();
        renderCart();
        return;
      }

      if (e.target.closest('#clear-cart-btn')) {
        promoFeedback = null;
        GomStore.clearCart();
        if (window.GomLayout && window.GomLayout.showToast) {
          window.GomLayout.showToast('Đã làm trống giỏ hàng.', 'info');
        }
      }
    });

    root.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'promo-code-input') {
        promoDraft = e.target.value;
      }
    });

    root.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'promo-form') {
        e.preventDefault();
        var input = document.getElementById('promo-code-input');
        handlePromoApply(input ? input.value : '');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.GomLayout && window.GomLayout.init) {
      window.GomLayout.init('cart');
    }
    bindEvents();
    renderCart();
    if (window.GomStore && window.GomStore.subscribe) {
      window.GomStore.subscribe(renderCart);
    }
  });
})();
