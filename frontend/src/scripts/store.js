/* ==========================================================================
   Gốm Ơi — Storefront State Management (window.GomStore)
   Classic script (compatible with both http:// and file://)
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_KEY = 'gom_lac_viet_store_v1';
  var FREE_SHIPPING_THRESHOLD = 1000000;
  var STANDARD_SHIPPING_FEE = 35000;

  var memoryFallback = null;
  var listeners = [];

  function normalizeVariant(variantName) {
    if (variantName === undefined || variantName === null) {
      return null;
    }
    var trimmed = String(variantName).trim();
    return trimmed === '' || trimmed === 'null' || trimmed === 'undefined' ? null : trimmed;
  }

  function sanitizeState(raw) {
    var safe = {
      cart: [],
      wishlist: [],
      promoCode: null
    };
    if (!raw || typeof raw !== 'object') {
      return safe;
    }

    if (Array.isArray(raw.cart)) {
      safe.cart = raw.cart
        .filter(function (item) {
          return item && item.productId && Number(item.qty) > 0;
        })
        .map(function (item) {
          return {
            productId: String(item.productId),
            variantName: normalizeVariant(item.variantName),
            qty: Math.max(1, parseInt(item.qty, 10) || 1)
          };
        });
    }

    if (Array.isArray(raw.wishlist)) {
      var seen = {};
      safe.wishlist = raw.wishlist
        .map(function (id) { return String(id); })
        .filter(function (id) {
          if (!id || seen[id]) return false;
          seen[id] = true;
          return true;
        });
    }

    if (raw.promoCode === 'GOMVIET10' || raw.promoCode === 'FREESHIP') {
      safe.promoCode = raw.promoCode;
    }

    return safe;
  }

  function loadState() {
    try {
      if (global.localStorage) {
        var rawStr = global.localStorage.getItem(STORAGE_KEY);
        if (rawStr) {
          return sanitizeState(JSON.parse(rawStr));
        }
      }
    } catch (e) {
      // Fallback to in-memory store if localStorage is restricted
    }
    return sanitizeState(memoryFallback);
  }

  var state = loadState();

  function persistState() {
    memoryFallback = JSON.parse(JSON.stringify(state));
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (e) {
      // Ignore storage quota / security errors cleanly
    }
  }

  function notify() {
    var snapshot = getCartSummary();
    listeners.slice().forEach(function (fn) {
      try {
        fn(snapshot);
      } catch (err) {
        if (global.console && global.console.error) {
          global.console.error('[GomStore] subscriber error:', err);
        }
      }
    });
  }

  function findProduct(productId) {
    var products = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    for (var i = 0; i < products.length; i++) {
      if (products[i] && products[i].id === productId) {
        return products[i];
      }
    }
    return null;
  }

  function computeUnitPrice(product, variantName) {
    if (!product) return 0;
    var base = Number(product.price) || 0;
    var normVariant = normalizeVariant(variantName);
    if (normVariant && Array.isArray(product.variants)) {
      for (var i = 0; i < product.variants.length; i++) {
        var v = product.variants[i];
        if (v && v.name === normVariant) {
          return Math.max(0, base + (Number(v.priceDelta) || 0));
        }
      }
    }
    return Math.max(0, base);
  }

  function formatVND(amount) {
    var num = Math.round(Number(amount) || 0);
    var sign = num < 0 ? '-' : '';
    var absStr = String(Math.abs(num)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return sign + absStr + '₫';
  }

  function getCart() {
    return state.cart.map(function (item) {
      return {
        productId: item.productId,
        variantName: item.variantName,
        qty: item.qty
      };
    });
  }

  function findCartIndex(productId, variantName) {
    var id = String(productId);
    var normVariant = normalizeVariant(variantName);
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].productId === id && state.cart[i].variantName === normVariant) {
        return i;
      }
    }
    return -1;
  }

  function addToCart(productId, qty, variantName) {
    if (!productId) return getCart();
    var addQty = Math.max(1, parseInt(qty, 10) || 1);
    var normVariant = normalizeVariant(variantName);
    var idx = findCartIndex(productId, normVariant);

    if (idx >= 0) {
      state.cart[idx].qty += addQty;
    } else {
      state.cart.push({
        productId: String(productId),
        variantName: normVariant,
        qty: addQty
      });
    }

    persistState();
    notify();
    return getCart();
  }

  function updateQty(productId, variantName, qty) {
    if (!productId) return getCart();
    var nextQty = parseInt(qty, 10);
    var idx = findCartIndex(productId, variantName);
    if (idx < 0) return getCart();

    if (isNaN(nextQty) || nextQty <= 0) {
      state.cart.splice(idx, 1);
    } else {
      state.cart[idx].qty = nextQty;
    }

    persistState();
    notify();
    return getCart();
  }

  function removeFromCart(productId, variantName) {
    if (!productId) return getCart();
    var idx = findCartIndex(productId, variantName);
    if (idx >= 0) {
      state.cart.splice(idx, 1);
      persistState();
      notify();
    }
    return getCart();
  }

  function clearCart() {
    state.cart = [];
    persistState();
    notify();
  }

  function getCartCount() {
    var total = 0;
    for (var i = 0; i < state.cart.length; i++) {
      total += state.cart[i].qty;
    }
    return total;
  }

  function getCartSubtotal() {
    var subtotal = 0;
    for (var i = 0; i < state.cart.length; i++) {
      var item = state.cart[i];
      var product = findProduct(item.productId);
      var unitPrice = computeUnitPrice(product, item.variantName);
      subtotal += unitPrice * item.qty;
    }
    return subtotal;
  }

  function applyPromo(code) {
    var clean = String(code || '').trim().toUpperCase();
    if (!clean) {
      return {
        ok: false,
        message: 'Vui lòng nhập mã ưu đãi.',
        code: state.promoCode
      };
    }

    if (clean === 'GOMVIET10') {
      state.promoCode = 'GOMVIET10';
      persistState();
      notify();
      return {
        ok: true,
        message: 'Đã áp dụng mã GOMVIET10 — Giảm 10% giá trị đơn hàng.',
        code: 'GOMVIET10'
      };
    }

    if (clean === 'FREESHIP') {
      state.promoCode = 'FREESHIP';
      persistState();
      notify();
      return {
        ok: true,
        message: 'Đã áp dụng mã FREESHIP — Miễn phí vận chuyển toàn quốc.',
        code: 'FREESHIP'
      };
    }

    return {
      ok: false,
      message: 'Mã ưu đãi "' + clean + '" không hợp lệ hoặc đã hết hạn.',
      code: state.promoCode
    };
  }

  function clearPromo() {
    if (state.promoCode !== null) {
      state.promoCode = null;
      persistState();
      notify();
    }
  }

  function getShippingFee(subtotal) {
    var sub = Number(subtotal) || 0;
    if (sub <= 0 || sub >= FREE_SHIPPING_THRESHOLD || state.promoCode === 'FREESHIP') {
      return 0;
    }
    return STANDARD_SHIPPING_FEE;
  }

  function getCartSummary() {
    var items = [];
    var subtotal = 0;
    var count = 0;

    for (var i = 0; i < state.cart.length; i++) {
      var rawItem = state.cart[i];
      var product = findProduct(rawItem.productId);
      var unitPrice = computeUnitPrice(product, rawItem.variantName);
      var lineTotal = unitPrice * rawItem.qty;
      subtotal += lineTotal;
      count += rawItem.qty;

      items.push({
        productId: rawItem.productId,
        variantName: rawItem.variantName,
        qty: rawItem.qty,
        product: product,
        unitPrice: unitPrice,
        lineTotal: lineTotal
      });
    }

    var discount = state.promoCode === 'GOMVIET10' ? Math.round(subtotal * 0.1) : 0;
    var shipping = getShippingFee(subtotal);
    var total = Math.max(0, subtotal - discount + shipping);

    return {
      items: items,
      count: count,
      subtotal: subtotal,
      discount: discount,
      shipping: shipping,
      total: total,
      promoCode: state.promoCode,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD
    };
  }

  function getWishlist() {
    return state.wishlist.slice();
  }

  function isWishlisted(productId) {
    return state.wishlist.indexOf(String(productId)) !== -1;
  }

  function toggleWishlist(productId) {
    if (!productId) return false;
    var id = String(productId);
    var idx = state.wishlist.indexOf(id);
    var added = false;

    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      added = false;
    } else {
      state.wishlist.push(id);
      added = true;
    }

    persistState();
    notify();
    return added;
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') {
      return function () {};
    }
    listeners.push(fn);
    return function unsubscribe() {
      var idx = listeners.indexOf(fn);
      if (idx >= 0) {
        listeners.splice(idx, 1);
      }
    };
  }

  global.GomStore = {
    formatVND: formatVND,
    getCart: getCart,
    addToCart: addToCart,
    updateQty: updateQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getCartSubtotal: getCartSubtotal,
    applyPromo: applyPromo,
    clearPromo: clearPromo,
    getShippingFee: getShippingFee,
    getCartSummary: getCartSummary,
    getWishlist: getWishlist,
    toggleWishlist: toggleWishlist,
    isWishlisted: isWishlisted,
    subscribe: subscribe
  };
})(window);
