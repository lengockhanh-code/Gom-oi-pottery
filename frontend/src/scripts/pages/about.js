(function () {
  'use strict';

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

  function applyImgWithFallback(imgEl, url, alt) {
    if (!imgEl) return;
    var fallback = getFallbackImage();
    imgEl.src = url || fallback;
    if (alt) imgEl.alt = alt;
    imgEl.onerror = function () {
      imgEl.onerror = null;
      if (fallback && imgEl.src !== fallback) {
        imgEl.src = fallback;
      }
    };
  }

  function renderProcessSteps(media) {
    var container = document.getElementById('process-steps-grid');
    if (!container) return;

    var steps = Array.isArray(media.processSteps) ? media.processSteps : [];
    var fallback = getFallbackImage();

    container.innerHTML = steps.map(function (item, idx) {
      var stepLabel = item.step || ('Bước ' + (idx + 1));
      var alt = item.alt || item.title || 'Quy trình làm gốm';
      return (
        '<article class="process-card">' +
          '<div class="process-card-img">' +
            '<img src="' + escapeHtml(item.url || fallback) + '" alt="' + escapeHtml(alt) + '" onerror="this.onerror=null;this.src=\'' + escapeHtml(fallback) + '\'">' +
            '<span class="process-step-badge">' + escapeHtml(stepLabel) + '</span>' +
          '</div>' +
          '<div class="process-card-body">' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
            '<p>' + escapeHtml(item.desc) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderArtisans(media) {
    var container = document.getElementById('artisans-grid');
    if (!container) return;

    var artisans = Array.isArray(media.artisans) ? media.artisans : [];
    var fallback = getFallbackImage();

    container.innerHTML = artisans.map(function (artisan) {
      return (
        '<article class="artisan-card">' +
          '<div class="artisan-photo">' +
            '<img src="' + escapeHtml(artisan.url || fallback) + '" alt="' + escapeHtml(artisan.alt || artisan.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + escapeHtml(fallback) + '\'">' +
          '</div>' +
          '<div class="artisan-body">' +
            '<span class="artisan-role">' + escapeHtml(artisan.role) + '</span>' +
            '<h3 class="artisan-name">' + escapeHtml(artisan.name) + '</h3>' +
            '<p class="artisan-bio">' + escapeHtml(artisan.bio) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function initWorkshopCarousel(media) {
    var region = document.querySelector('.workshop-media');
    if (!region) return;
    var workshop = media.workshop || {};
    var slides = Array.isArray(workshop.slides) && workshop.slides.length
      ? workshop.slides : [{ url: workshop.url || getFallbackImage(), alt: workshop.alt || 'Workshop làm gốm', caption: 'Trải nghiệm làm gốm thủ công.' }];
    var stage = region.querySelector('.workshop-slides');
    var caption = region.querySelector('.workshop-photo-caption');
    stage.innerHTML = slides.map(function (slide, i) {
      return '<div class="workshop-slide' + (i === 0 ? ' is-active' : '') + '" aria-hidden="' + (i !== 0) + '">' +
        '<img ' + (i === 0 ? 'id="workshop-img" ' : '') + 'src="' + escapeHtml(slide.url) + '" alt="' + escapeHtml(slide.alt) + '" loading="lazy" decoding="async"></div>';
    }).join('');
    var panels = stage.querySelectorAll('.workshop-slide');
    var active = 0;
    var timer = null;
    var visible = !('IntersectionObserver' in window);
    var hovered = false;
    var focused = false;
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var paused = motion.matches;

    function show(index) {
      active = (index + slides.length) % slides.length;
      for (var i = 0; i < panels.length; i++) {
        panels[i].classList.toggle('is-active', i === active);
        panels[i].setAttribute('aria-hidden', String(i !== active));
      }
      caption.textContent = slides[active].caption || '';
    }
    function sync() {
      window.clearInterval(timer);
      timer = null;
      if (!paused && visible && !hovered && !focused && !document.hidden && slides.length > 1) {
        timer = window.setInterval(function () { show(active + 1); }, 5000);
      }
    }
    region.addEventListener('mouseenter', function () { hovered = true; sync(); });
    region.addEventListener('mouseleave', function () { hovered = false; sync(); });
    region.addEventListener('focusin', function () { focused = true; sync(); });
    region.addEventListener('focusout', function (event) {
      focused = region.contains(event.relatedTarget);
      sync();
    });
    document.addEventListener('visibilitychange', sync);
    if (motion.addEventListener) motion.addEventListener('change', function (event) { paused = event.matches; sync(); });
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.15 });
      observer.observe(region);
    }
    show(0);
    sync();
  }

  function initWorkshopModal() {
    var modal = document.getElementById('workshop-modal');
    var openBtn = document.getElementById('open-workshop-modal');
    var closeBtn = document.getElementById('close-workshop-modal');
    var form = document.getElementById('workshop-booking-form');
    if (!modal || !openBtn) return;

    function openModal() {
      modal.hidden = false;
      var firstInput = document.getElementById('ws-name');
      if (firstInput) firstInput.focus();
    }

    function closeModal() {
      modal.hidden = true;
    }

    openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = document.getElementById('ws-name');
        var phoneInput = document.getElementById('ws-phone');
        var name = nameInput ? nameInput.value.trim() : '';
        var phone = phoneInput ? phoneInput.value.replace(/[\s.-]/g, '') : '';

        if (name.length < 2 || !/^0\d{9}$/.test(phone)) {
          if (window.GomLayout && window.GomLayout.showToast) {
            window.GomLayout.showToast('Vui lòng nhập họ tên và SĐT 10 chữ số hợp lệ.', 'error');
          }
          return;
        }

        form.reset();
        closeModal();
        if (window.GomLayout && window.GomLayout.showToast) {
          window.GomLayout.showToast('Đăng ký Workshop thành công! Chúng tôi sẽ liên hệ xác nhận sớm.', 'success');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.GomLayout && window.GomLayout.init) {
      window.GomLayout.init('about');
    }

    var media = window.GOM_MEDIA || {};
    var heroImg = document.getElementById('about-hero-img');

    if (media.aboutHero) {
      applyImgWithFallback(heroImg, media.aboutHero.url, media.aboutHero.alt);
    } else {
      applyImgWithFallback(heroImg, media.fallbackImage, 'Gốm Ơi');
    }

    initWorkshopCarousel(media);

    renderProcessSteps(media);
    renderArtisans(media);
    initWorkshopModal();
  });
})();
