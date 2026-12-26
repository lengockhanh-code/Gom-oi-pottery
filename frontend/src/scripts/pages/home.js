/* ==========================================================================
   Gốm Ơi — Home Page Script (index.html)
   ========================================================================== */

(function (global) {
  'use strict';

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

  function applyImgFallback(imgEl) {
    if (!imgEl) return;
    imgEl.onerror = function () {
      this.onerror = null;
      var fb = getFallbackImage();
      if (fb && this.src !== fb) {
        this.src = fb;
      }
    };
  }

  function renderHeroAndBannerMedia() {
    var media = global.GOM_MEDIA || {};
    var heroImg = document.getElementById('hero-main-img');
    if (heroImg) {
      var heroData = media.hero || {};
      heroImg.src = heroData.url || getFallbackImage();
      if (heroData.alt) heroImg.alt = heroData.alt;
      applyImgFallback(heroImg);
    }

    var craftImg = document.getElementById('home-craft-img');
    if (craftImg) {
      var craftData = media.craftBanner || {};
      craftImg.src = craftData.url || getFallbackImage();
      if (craftData.alt) craftImg.alt = craftData.alt;
      applyImgFallback(craftImg);
    }
  }

  function renderCategories() {
    var grid = document.getElementById('home-categories-grid');
    if (!grid) return;

    var categories = Array.isArray(global.GOM_CATEGORIES) ? global.GOM_CATEGORIES : [];
    var catMedia = (global.GOM_MEDIA && global.GOM_MEDIA.categories) || {};
    var products = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    var fallback = getFallbackImage();

    var counts = {};
    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      if (p && p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    }

    grid.innerHTML = categories.map(function (cat) {
      var imgUrl = catMedia[cat.id] || fallback;
      var count = counts[cat.id] || 0;
      var href = 'products.html?category=' + encodeURIComponent(cat.id);

      return '<a href="' + href + '" class="category-card">' +
        '<img class="category-card-img" src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(cat.name) + '" loading="lazy" decoding="async" onerror="this.onerror=null;if(window.GOM_MEDIA&&window.GOM_MEDIA.fallbackImage)this.src=window.GOM_MEDIA.fallbackImage;">' +
        '<div class="category-card-overlay" aria-hidden="true"></div>' +
        '<div class="category-card-body">' +
          '<span class="category-card-count">' + count + ' tác phẩm</span>' +
          '<h3 class="category-card-title">' + escapeHtml(cat.name) + '</h3>' +
          '<p class="category-card-desc">' + escapeHtml(cat.shortDesc || '') + '</p>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  function initCategoryMarquee() {
    var grid = document.getElementById('home-categories-grid');
    if (!grid || !grid.children.length) return;

    var group = document.createElement('div');
    group.className = 'category-marquee-group';
    while (grid.firstChild) group.appendChild(grid.firstChild);
    var copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach(function (link) {
      link.tabIndex = -1;
    });
    var track = document.createElement('div');
    track.className = 'category-marquee-track';
    track.appendChild(group);
    track.appendChild(copy);
    track.querySelectorAll('img').forEach(function (img) {
      img.loading = 'eager';
    });
    grid.appendChild(track);
    grid.classList.add('category-marquee');

    var reduced = global.matchMedia('(prefers-reduced-motion: reduce)');
    function syncMotionPreference() {
      grid.classList.toggle('is-reduced-motion', reduced.matches);
    }
    syncMotionPreference();
    reduced.addEventListener('change', syncMotionPreference);

    if ('IntersectionObserver' in global) {
      var observer = new IntersectionObserver(function (entries) {
        grid.classList.toggle('is-offscreen', !entries[0].isIntersecting);
      });
      observer.observe(grid);
    }
    document.addEventListener('visibilitychange', function () {
      grid.classList.toggle('is-page-hidden', document.hidden);
    });
  }

  function renderBestSellers() {
    var grid = document.getElementById('home-bestsellers-grid');
    if (!grid || !global.GomLayout) return;

    var products = Array.isArray(global.GOM_PRODUCTS) ? global.GOM_PRODUCTS : [];
    var chosen = products.filter(function (p) {
      return p && (p.bestSeller || p.featured);
    });

    if (chosen.length < 8) {
      var seen = {};
      chosen.forEach(function (p) { seen[p.id] = true; });
      for (var i = 0; i < products.length && chosen.length < 8; i++) {
        if (products[i] && !seen[products[i].id]) {
          chosen.push(products[i]);
          seen[products[i].id] = true;
        }
      }
    }

    var topEight = chosen.slice(0, 8);
    grid.innerHTML = topEight.map(function (product) {
      return global.GomLayout.renderProductCard(product);
    }).join('');
  }

  function renderCollections() {
    var grid = document.getElementById('home-collections-grid');
    if (!grid) return;

    var collections = (global.GOM_MEDIA && Array.isArray(global.GOM_MEDIA.collections))
      ? global.GOM_MEDIA.collections
      : [];
    var fallback = getFallbackImage();

    grid.innerHTML = collections.map(function (col) {
      var href = col.category
        ? 'products.html?category=' + encodeURIComponent(col.category)
        : 'products.html';
      var imgUrl = col.url || fallback;

      return '<a href="' + href + '" class="collection-card">' +
        '<div class="collection-card-media">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(col.title) + '" loading="lazy" decoding="async" onerror="this.onerror=null;if(window.GOM_MEDIA&&window.GOM_MEDIA.fallbackImage)this.src=window.GOM_MEDIA.fallbackImage;">' +
        '</div>' +
        '<div class="collection-card-body">' +
          '<span class="section-eyebrow">Không gian sống</span>' +
          '<h3 class="collection-card-title">' + escapeHtml(col.title) + '</h3>' +
          '<p class="collection-card-subtitle">' + escapeHtml(col.subtitle || '') + '</p>' +
          '<span class="collection-card-link">Xem bộ sưu tập &rarr;</span>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  function bindNewsletterForm() {
    var form = document.getElementById('newsletter-form');
    var input = document.getElementById('newsletter-email');
    var errorEl = document.getElementById('newsletter-error');
    if (!form || !input || !errorEl) return;

    input.addEventListener('input', function () {
      input.classList.remove('is-invalid');
      errorEl.textContent = '';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        input.classList.add('is-invalid');
        errorEl.textContent = 'Vui lòng nhập địa chỉ email của bạn.';
        input.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        input.classList.add('is-invalid');
        errorEl.textContent = 'Địa chỉ email chưa đúng định dạng (vd: ten@domain.vn).';
        input.focus();
        return;
      }

      input.classList.remove('is-invalid');
      errorEl.textContent = '';
      form.reset();

      if (global.GomLayout) {
        global.GomLayout.showToast('Đăng ký thành công! Mã ưu đãi GOMVIET10 đã sẵn sàng cho đơn đầu tiên.', 'success');
      }
    });
  }

  function formatCounterValue(value, useDotSeparator) {
    var rounded = Math.round(value);
    if (!useDotSeparator) return String(rounded);
    return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function animateHeroMetric(el) {
    if (!el || el.getAttribute('data-counted') === 'true') return;
    var raw = (el.textContent || '').trim();
    var match = raw.match(/^([\d.]+)(.*)$/);
    if (!match) return;

    var numStr = match[1];
    var suffix = match[2] || '';
    var useDot = numStr.indexOf('.') !== -1;
    var target = parseInt(numStr.replace(/\./g, ''), 10);
    if (isNaN(target) || target <= 0) return;

    el.setAttribute('data-counted', 'true');
    var duration = 1100;
    var startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatCounterValue(target * eased, useDot) + suffix;
      if (progress < 1) {
        global.requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }

    global.requestAnimationFrame(step);
  }

  function initHeroCounters() {
    var metrics = document.querySelectorAll('.hero-metric strong');
    if (!metrics.length) return;
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (!('IntersectionObserver' in global)) {
      for (var i = 0; i < metrics.length; i++) {
        animateHeroMetric(metrics[i]);
      }
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          animateHeroMetric(entries[j].target);
          observer.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.4 });

    for (var k = 0; k < metrics.length; k++) {
      observer.observe(metrics[k]);
    }
  }

  function initHeroParallax() {
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (global.matchMedia && !global.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var visual = document.querySelector('.hero-visual');
    var frame = document.querySelector('.hero-frame');
    if (!visual || !frame) return;

    var rafId = null;
    var targetX = 0;
    var targetY = 0;

    function applyTransform() {
      rafId = null;
      frame.style.transform =
        'perspective(900px) rotateX(' + targetY.toFixed(2) + 'deg) rotateY(' + targetX.toFixed(2) + 'deg) translate3d(0, -2px, 0)';
    }

    visual.addEventListener('mousemove', function (e) {
      var rect = visual.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var normX = ((e.clientX - rect.left) / rect.width) - 0.5;
      var normY = ((e.clientY - rect.top) / rect.height) - 0.5;
      targetX = normX * 6;
      targetY = -normY * 6;
      if (!rafId) {
        rafId = global.requestAnimationFrame(applyTransform);
      }
    });

    visual.addEventListener('mouseleave', function () {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = null;
      }
      frame.style.transform = '';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (global.GomLayout) {
      global.GomLayout.init('home');
    }
    renderHeroAndBannerMedia();
    renderCategories();
    initCategoryMarquee();
    renderBestSellers();
    renderCollections();
    bindNewsletterForm();
    initHeroCounters();
    initHeroParallax();
    if (global.GomLayout && typeof global.GomLayout.observeReveals === 'function') {
      global.GomLayout.observeReveals(document);
    }
  });
})(window);
