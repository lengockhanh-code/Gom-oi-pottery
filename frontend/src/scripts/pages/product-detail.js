/* ==========================================================================
   Gốm Ơi — Product Detail Page Script (product-detail.html)
   ========================================================================== */

(function (global) {
  'use strict';

  var currentProduct = null;
  var selectedVariantIndex = 0;
  var selectedQty = 1;
  var activeImageIndex = 0;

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

  function renderStarsHtml(rating) {
    var score = Math.max(0, Math.min(5, Number(rating) || 5));
    var full = Math.round(score);
    var starsStr = '';
    for (var i = 1; i <= 5; i++) {
      starsStr += i <= full ? '★' : '☆';
    }
    return '<span class="stars" aria-hidden="true">' + starsStr + '</span>';
  }

  function resolveProduct() {
    var products = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    if (!products.length) return null;

    var params = new URLSearchParams(global.location.search);
    var idParam = params.get('id');

    if (idParam) {
      for (var i = 0; i < products.length; i++) {
        if (products[i] && products[i].id === idParam) {
          return products[i];
        }
      }
    }

    return products[0];
  }

  function getSelectedVariant() {
    if (!currentProduct || !Array.isArray(currentProduct.variants) || !currentProduct.variants.length) {
      return null;
    }
    return currentProduct.variants[selectedVariantIndex] || currentProduct.variants[0];
  }

  function updatePriceDisplay() {
    if (!currentProduct) return;
    var variant = getSelectedVariant();
    var delta = variant ? (Number(variant.priceDelta) || 0) : 0;
    var currentPrice = Math.max(0, (Number(currentProduct.price) || 0) + delta);
    var hasBaseDiscount = Number(currentProduct.originalPrice) > Number(currentProduct.price);
    var effectiveOriginal = hasBaseDiscount ? (Number(currentProduct.originalPrice) + delta) : 0;
    var discountPct = (hasBaseDiscount && effectiveOriginal > currentPrice)
      ? Math.round(((effectiveOriginal - currentPrice) / effectiveOriginal) * 100)
      : 0;

    var curEl = document.getElementById('pdp-price-current');
    var origEl = document.getElementById('pdp-price-original');
    var discEl = document.getElementById('pdp-discount-badge');
    var variantLabelEl = document.getElementById('pdp-selected-variant-name');

    if (curEl) curEl.textContent = formatMoney(currentPrice);

    if (origEl) {
      if (hasBaseDiscount && effectiveOriginal > currentPrice) {
        origEl.textContent = formatMoney(effectiveOriginal);
        origEl.hidden = false;
      } else {
        origEl.hidden = true;
      }
    }

    if (discEl) {
      if (discountPct > 0) {
        discEl.textContent = '-' + discountPct + '%';
        discEl.hidden = false;
      } else {
        discEl.hidden = true;
      }
    }

    if (variantLabelEl && variant) {
      variantLabelEl.textContent = variant.name;
    }
  }

  function renderGallery() {
    if (!currentProduct) return;
    var fallback = getFallbackImage();
    var images = (Array.isArray(currentProduct.images) && currentProduct.images.length)
      ? currentProduct.images
      : [fallback];

    var mainImg = document.getElementById('pdp-main-img');
    var thumbsEl = document.getElementById('pdp-thumbs');
    var badgesEl = document.getElementById('pdp-badges');

    if (badgesEl) {
      badgesEl.innerHTML = currentProduct.badge
        ? '<span class="badge badge-primary">' + escapeHtml(currentProduct.badge) + '</span>'
        : '';
    }

    function setActiveImage(index) {
      activeImageIndex = index;
      var url = images[index] || fallback;
      if (mainImg) {
        mainImg.src = url;
        mainImg.alt = currentProduct.name + ' - Ảnh ' + (index + 1);
        mainImg.onerror = function () {
          this.onerror = null;
          if (fallback && this.src !== fallback) this.src = fallback;
        };
      }
      if (thumbsEl) {
        var thumbBtns = thumbsEl.querySelectorAll('.pdp-thumb-btn');
        for (var i = 0; i < thumbBtns.length; i++) {
          var isAct = i === index;
          thumbBtns[i].classList.toggle('active', isAct);
          thumbBtns[i].setAttribute('aria-pressed', isAct ? 'true' : 'false');
        }
      }
    }

    if (thumbsEl) {
      thumbsEl.innerHTML = images.map(function (imgUrl, idx) {
        return '<button type="button" class="pdp-thumb-btn' + (idx === 0 ? ' active' : '') + '" data-thumb-idx="' + idx + '" aria-label="Xem ảnh ' + (idx + 1) + '" aria-pressed="' + (idx === 0 ? 'true' : 'false') + '">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(currentProduct.name) + ' thu nhỏ ' + (idx + 1) + '" onerror="this.onerror=null;if(window.GOM_MEDIA&&window.GOM_MEDIA.fallbackImage)this.src=window.GOM_MEDIA.fallbackImage;">' +
        '</button>';
      }).join('');

      thumbsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-thumb-idx]');
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-thumb-idx'), 10);
        if (!isNaN(idx)) {
          setActiveImage(idx);
        }
      });
    }

    setActiveImage(0);
  }

  function renderBreadcrumb() {
    var bcEl = document.getElementById('pdp-breadcrumb');
    if (!bcEl || !currentProduct) return;

    var catHref = 'products.html?category=' + encodeURIComponent(currentProduct.category || '');
    var catLabel = currentProduct.categoryLabel || currentProduct.category || 'Danh mục';

    bcEl.innerHTML =
      '<li class="breadcrumb-item"><a href="index.html">Trang chủ</a></li>' +
      '<li class="breadcrumb-sep" aria-hidden="true">/</li>' +
      '<li class="breadcrumb-item"><a href="products.html">Sản phẩm</a></li>' +
      '<li class="breadcrumb-sep" aria-hidden="true">/</li>' +
      '<li class="breadcrumb-item"><a href="' + catHref + '">' + escapeHtml(catLabel) + '</a></li>' +
      '<li class="breadcrumb-sep" aria-hidden="true">/</li>' +
      '<li class="breadcrumb-item active" aria-current="page">' + escapeHtml(currentProduct.name) + '</li>';
  }

  function renderProductInfo() {
    if (!currentProduct) return;

    document.title = currentProduct.name + ' — Gốm Ơi';

    var catLink = document.getElementById('pdp-category-link');
    var stockPill = document.getElementById('pdp-stock-pill');
    var titleEl = document.getElementById('pdp-title');
    var ratingStarsEl = document.getElementById('pdp-rating-stars');
    var reviewsJumpEl = document.getElementById('pdp-reviews-jump');
    var shortDescEl = document.getElementById('pdp-short-desc');
    var variantsBlock = document.getElementById('pdp-variants-block');
    var swatchesEl = document.getElementById('pdp-variant-swatches');
    var wishBtn = document.getElementById('pdp-wishlist-btn');
    var relatedAllLink = document.getElementById('pdp-related-all-link');

    if (catLink) {
      catLink.textContent = currentProduct.categoryLabel || currentProduct.category || 'Gốm thủ công';
      catLink.href = 'products.html?category=' + encodeURIComponent(currentProduct.category || '');
    }

    if (stockPill) {
      var inStock = currentProduct.inStock !== false;
      if (currentProduct.preOrder) {
        stockPill.textContent = 'Đặt trước · Kệ trưng bày';
        stockPill.className = 'badge badge-primary';
      } else {
        stockPill.textContent = inStock ? 'Còn hàng · Sẵn sàng giao' : 'Tạm hết hàng';
        stockPill.className = 'badge ' + (inStock ? 'badge-accent' : 'badge-neutral');
      }
    }

    if (titleEl) titleEl.textContent = currentProduct.name;

    var ratingVal = currentProduct.rating !== undefined ? Number(currentProduct.rating).toFixed(1) : '5.0';
    var reviewCount = Number(currentProduct.reviewCount) || 0;

    if (ratingStarsEl) {
      ratingStarsEl.innerHTML = renderStarsHtml(currentProduct.rating) +
        '<span class="rating-score">' + ratingVal + '</span>';
    }

    if (reviewsJumpEl) {
      reviewsJumpEl.textContent = reviewCount + ' đánh giá từ khách hàng';
    }

    if (shortDescEl) {
      shortDescEl.textContent = currentProduct.shortDesc || '';
    }

    if (relatedAllLink && currentProduct.category) {
      relatedAllLink.href = 'products.html?category=' + encodeURIComponent(currentProduct.category);
    }

    // Wishlist button sync
    if (wishBtn) {
      wishBtn.setAttribute('data-wishlist-id', currentProduct.id);
      syncWishlistLabel();
    }

    // Variants
    var variants = Array.isArray(currentProduct.variants) ? currentProduct.variants : [];
    if (variantsBlock && swatchesEl) {
      if (!variants.length) {
        variantsBlock.hidden = true;
      } else {
        variantsBlock.hidden = false;
        swatchesEl.innerHTML = variants.map(function (v, idx) {
          var delta = Number(v.priceDelta) || 0;
          var deltaText = delta > 0 ? ' (+' + formatMoney(delta) + ')' : (delta < 0 ? ' (' + formatMoney(delta) + ')' : '');
          return '<button type="button" class="variant-swatch-btn' + (idx === 0 ? ' active' : '') + '" data-variant-idx="' + idx + '" role="radio" aria-checked="' + (idx === 0 ? 'true' : 'false') + '">' +
            '<span class="variant-swatch-dot" style="background-color:' + escapeHtml(v.colorHex || '#8C4A27') + ';" aria-hidden="true"></span>' +
            '<span>' + escapeHtml(v.name) + '</span>' +
            (deltaText ? '<span class="variant-delta-tag">' + escapeHtml(deltaText) + '</span>' : '') +
          '</button>';
        }).join('');

        swatchesEl.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-variant-idx]');
          if (!btn) return;
          var idx = parseInt(btn.getAttribute('data-variant-idx'), 10);
          if (isNaN(idx)) return;
          selectedVariantIndex = idx;

          var allSwatches = swatchesEl.querySelectorAll('.variant-swatch-btn');
          for (var i = 0; i < allSwatches.length; i++) {
            var act = i === idx;
            allSwatches[i].classList.toggle('active', act);
            allSwatches[i].setAttribute('aria-checked', act ? 'true' : 'false');
          }
          updatePriceDisplay();
        });
      }
    }

    updatePriceDisplay();
  }

  function syncWishlistLabel() {
    var wishBtn = document.getElementById('pdp-wishlist-btn');
    var wishLabel = document.getElementById('pdp-wishlist-label');
    if (!wishBtn || !currentProduct || !global.GomStore) return;
    var active = global.GomStore.isWishlisted(currentProduct.id);
    wishBtn.classList.toggle('active', active);
    wishBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (wishLabel) {
      wishLabel.textContent = active ? 'Đã yêu thích' : 'Yêu thích';
    }
  }

  function renderTabsContent() {
    if (!currentProduct) return;

    // Tab 1: Description
    var descEl = document.getElementById('pdp-desc-content');
    if (descEl) {
      descEl.innerHTML =
        '<p>' + escapeHtml(currentProduct.description || currentProduct.shortDesc || '') + '</p>' +
        '<div class="pdp-desc-notes">' +
          '<strong>Lưu ý từ nghệ nhân:</strong> Vì sản phẩm được chuốt tay và nung khử tự nhiên ở 1.250°C, độ loang màu men và đường vân đất giữa các sản phẩm có thể chênh lệch nhẹ — đó chính là dấu ấn độc bản của gốm thủ công.' +
        '</div>';
    }

    // Tab 2: Specs table
    var specsBody = document.getElementById('pdp-specs-body');
    if (specsBody) {
      var specs = currentProduct.specs || {};
      var specRows = [
        { label: 'Chất liệu cốt gốm', value: specs.material },
        { label: 'Dòng men phủ', value: specs.glaze },
        { label: 'Nhiệt độ nung', value: specs.firingTemp },
        { label: 'Kích thước tham khảo', value: specs.dimensions },
        { label: 'Xuất xứ chế tác', value: specs.origin }
      ].filter(function (row) { return !!row.value; });

      specsBody.innerHTML = specRows.map(function (row) {
        return '<tr>' +
          '<th scope="row">' + escapeHtml(row.label) + '</th>' +
          '<td>' + escapeHtml(row.value) + '</td>' +
        '</tr>';
      }).join('');
    }

    // Tab 3: Reviews
    var reviewsEl = document.getElementById('pdp-reviews-content');
    if (reviewsEl) {
      var reviews = Array.isArray(currentProduct.reviews) ? currentProduct.reviews : [];
      var ratingVal = currentProduct.rating !== undefined ? Number(currentProduct.rating).toFixed(1) : '5.0';
      var reviewCount = Number(currentProduct.reviewCount) || reviews.length;

      var summaryHtml =
        '<div class="pdp-reviews-summary">' +
          '<div class="pdp-reviews-score">' +
            '<span class="pdp-score-num">' + ratingVal + '</span>' +
            '<div>' +
              renderStarsHtml(currentProduct.rating) +
              '<div class="text-sm text-muted">Dựa trên ' + reviewCount + ' lượt đánh giá thực tế</div>' +
            '</div>' +
          '</div>' +
          '<span class="badge badge-accent">100% Khách hàng đã mua xác thực</span>' +
        '</div>';

      var listHtml = reviews.length
        ? '<div class="pdp-reviews-list">' + reviews.map(function (rev) {
            return '<article class="pdp-review-card">' +
              '<div class="pdp-review-head">' +
                '<div>' +
                  '<span class="pdp-review-author">' + escapeHtml(rev.author || 'Khách hàng') + '</span> · ' +
                  renderStarsHtml(rev.rating || 5) +
                '</div>' +
                '<span class="pdp-review-date">' + escapeHtml(rev.date || '') + '</span>' +
              '</div>' +
              '<p class="pdp-review-comment">' + escapeHtml(rev.comment || '') + '</p>' +
            '</article>';
          }).join('') + '</div>'
        : '<p class="text-muted">Chưa có nhận xét chi tiết cho sản phẩm này.</p>';

      reviewsEl.innerHTML = summaryHtml + listHtml;
    }
  }

  function renderRelatedProducts() {
    var grid = document.getElementById('pdp-related-grid');
    if (!grid || !currentProduct || !global.GomLayout) return;

    var all = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    var sameCat = all.filter(function (p) {
      return p && p.id !== currentProduct.id && p.category === currentProduct.category;
    });
    var others = all.filter(function (p) {
      return p && p.id !== currentProduct.id && p.category !== currentProduct.category;
    });

    var related = sameCat.concat(others).slice(0, 4);
    grid.innerHTML = related.map(function (prod) {
      return global.GomLayout.renderProductCard(prod);
    }).join('');
    if (global.GomLayout && typeof global.GomLayout.observeReveals === 'function') {
      global.GomLayout.observeReveals(grid);
    }
  }

  function bindTabs() {
    var tabButtons = document.querySelectorAll('.tab-btn[data-tab]');
    var panels = {
      desc: document.getElementById('tab-panel-desc'),
      specs: document.getElementById('tab-panel-specs'),
      reviews: document.getElementById('tab-panel-reviews')
    };

    function activateTab(tabKey) {
      for (var i = 0; i < tabButtons.length; i++) {
        var btn = tabButtons[i];
        var active = btn.getAttribute('data-tab') === tabKey;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      }
      Object.keys(panels).forEach(function (key) {
        if (panels[key]) {
          panels[key].hidden = key !== tabKey;
        }
      });
    }

    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].addEventListener('click', function () {
        activateTab(this.getAttribute('data-tab'));
      });
    }

    var jumpLink = document.getElementById('pdp-reviews-jump');
    if (jumpLink) {
      jumpLink.addEventListener('click', function () {
        activateTab('reviews');
      });
    }
  }

  function bindPurchaseActions() {
    var decBtn = document.getElementById('pdp-qty-dec');
    var incBtn = document.getElementById('pdp-qty-inc');
    var qtyValEl = document.getElementById('pdp-qty-value');
    var addBtn = document.getElementById('pdp-add-to-cart');
    var buyBtn = document.getElementById('pdp-buy-now');

    function updateQtyUi() {
      if (qtyValEl) qtyValEl.textContent = String(selectedQty);
      if (decBtn) decBtn.disabled = selectedQty <= 1;
    }

    if (decBtn) {
      decBtn.addEventListener('click', function () {
        if (selectedQty > 1) {
          selectedQty -= 1;
          updateQtyUi();
        }
      });
    }

    if (incBtn) {
      incBtn.addEventListener('click', function () {
        if (selectedQty < 99) {
          selectedQty += 1;
          updateQtyUi();
        }
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        if (!currentProduct || !global.GomStore) return;
        var variant = getSelectedVariant();
        var variantName = variant ? variant.name : null;

        global.GomStore.addToCart(currentProduct.id, selectedQty, variantName);
        if (global.GomLayout) {
          var suffix = variantName ? ' (' + variantName + ')' : '';
          global.GomLayout.showToast('Đã thêm ' + selectedQty + ' × "' + currentProduct.name + '"' + suffix + ' vào giỏ hàng', 'success');
          global.GomLayout.openCartDrawer();
        }
      });
    }

    if (buyBtn) {
      buyBtn.addEventListener('click', function () {
        if (!currentProduct || !global.GomStore) return;
        var variant = getSelectedVariant();
        var variantName = variant ? variant.name : null;

        global.GomStore.addToCart(currentProduct.id, selectedQty, variantName);
        global.location.href = 'checkout.html';
      });
    }

    updateQtyUi();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (global.GomLayout) {
      global.GomLayout.init('product-detail');
    }

    currentProduct = resolveProduct();
    if (!currentProduct) return;

    renderBreadcrumb();
    renderGallery();
    renderProductInfo();
    renderTabsContent();
    renderRelatedProducts();
    bindTabs();
    bindPurchaseActions();

    if (global.GomStore) {
      global.GomStore.subscribe(function () {
        syncWishlistLabel();
      });
    }
  });
})(window);
