(function () {
  'use strict';

  const PACKAGE_CONFIG = {
    've-voi': { label: 'Vẽ vời', price: 159000, mode: 'per_guest' },
    'xiu-xiu': { label: 'Nặn nặn - Xíu xiu', price: 149000, mode: 'per_guest' },
    'vua-van': { label: 'Nặn nặn - Vừa vặn', price: 199000, mode: 'per_guest' },
    'bu-bam': { label: 'Nặn nặn - Bụ bẫm', price: 269000, mode: 'per_guest' }
  };

  function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
  }

  function calculateTotal(pkgKey, guests) {
    const cfg = PACKAGE_CONFIG[pkgKey] || PACKAGE_CONFIG['ve-voi'];
    const count = Math.max(1, Number(guests) || 1);

    if (cfg.mode === 'per_pair') {
      return cfg.price * Math.ceil(count / 2);
    }
    if (cfg.mode === 'per_group') {
      return cfg.price * Math.ceil(count / 4);
    }
    return cfg.price * count;
  }

  function initWorkshopPage() {
    const packageSelect = document.getElementById('booking-package');
    const guestsInput = document.getElementById('booking-guests');
    const dateInput = document.getElementById('booking-date');
    const slotSelect = document.getElementById('booking-slot');
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const notesInput = document.getElementById('booking-notes');
    const totalEl = document.getElementById('booking-total');
    const noteEl = document.getElementById('booking-summary-note');
    const feedbackEl = document.getElementById('booking-feedback');
    const bookingSection = document.getElementById('booking-form');
    const bookingForm = document.getElementById('workshop-booking-form');

    // Set minimum date to today and default to tomorrow if empty
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      const todayStr = `${yyyy}-${mm}-${dd}`;
      dateInput.min = todayStr;
      if (!dateInput.value) {
        dateInput.value = todayStr;
      }
    }

    function syncSelectedPackageCard(pkgKey) {
      document.querySelectorAll('.package-card[data-package]').forEach((card) => {
        card.classList.toggle('is-selected', card.getAttribute('data-package') === pkgKey);
      });
    }

    function updatePriceEstimate() {
      if (!packageSelect || !guestsInput || !totalEl || !noteEl) return;
      const pkgKey = packageSelect.value;
      const guests = Math.max(1, Math.min(30, parseInt(guestsInput.value, 10) || 1));
      const cfg = PACKAGE_CONFIG[pkgKey] || PACKAGE_CONFIG['ve-voi'];
      const total = calculateTotal(pkgKey, guests);

      totalEl.textContent = formatCurrency(total);
      noteEl.textContent = `Tạm tính cho ${guests} khách · ${cfg.label}`;
      syncSelectedPackageCard(pkgKey);
    }

    // 1. Package selection from cards
    const selectButtons = document.querySelectorAll('.js-select-package[data-package]');
    selectButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkgKey = btn.getAttribute('data-package');
        if (packageSelect && pkgKey && PACKAGE_CONFIG[pkgKey]) {
          packageSelect.value = pkgKey;
          const cfg = PACKAGE_CONFIG[pkgKey];
          if (guestsInput && cfg.defaultGuests) {
            const current = parseInt(guestsInput.value, 10) || 1;
            if (cfg.minGuests && current < cfg.minGuests) {
              guestsInput.value = cfg.minGuests;
            } else if (pkgKey === 'cap-doi' || pkgKey === 'gia-dinh') {
              guestsInput.value = cfg.defaultGuests;
            }
          }
          updatePriceEstimate();
        }

        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (packageSelect) {
          setTimeout(() => packageSelect.focus({ preventScroll: true }), 400);
        }
      });
    });

    // 2. Live price estimator & guest +/- stepper
    if (packageSelect) {
      packageSelect.addEventListener('change', updatePriceEstimate);
    }
    if (guestsInput) {
      guestsInput.addEventListener('input', updatePriceEstimate);
      guestsInput.addEventListener('change', () => {
        const val = parseInt(guestsInput.value, 10);
        if (isNaN(val) || val < 1) guestsInput.value = 1;
        if (val > 30) guestsInput.value = 30;
        updatePriceEstimate();
      });
    }

    const minusBtn = document.querySelector('.js-guest-minus');
    const plusBtn = document.querySelector('.js-guest-plus');
    if (minusBtn && guestsInput) {
      minusBtn.addEventListener('click', () => {
        const current = parseInt(guestsInput.value, 10) || 1;
        if (current > 1) {
          guestsInput.value = current - 1;
          updatePriceEstimate();
        }
      });
    }
    if (plusBtn && guestsInput) {
      plusBtn.addEventListener('click', () => {
        const current = parseInt(guestsInput.value, 10) || 1;
        if (current < 30) {
          guestsInput.value = current + 1;
          updatePriceEstimate();
        }
      });
    }

    // Interactive time-slot pill buttons (.slot-pill.is-active) synced with #booking-slot
    const slotPills = document.querySelectorAll('.slot-pill');
    slotPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        slotPills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        if (slotSelect) {
          const val = pill.getAttribute('data-slot') || pill.textContent.trim();
          slotSelect.value = val;
        }
      });
    });

    updatePriceEstimate();

    // 3. Form validation & submission
    function showFeedback(type, message) {
      if (!feedbackEl) return;
      feedbackEl.className = `booking-feedback is-${type}`;
      feedbackEl.textContent = message;
    }

    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const pkgKey = packageSelect ? packageSelect.value : 'co-ban';
        const cfg = PACKAGE_CONFIG[pkgKey] || PACKAGE_CONFIG['ve-voi'];
        const guests = guestsInput ? parseInt(guestsInput.value, 10) : 2;
        const dateVal = dateInput ? dateInput.value : '';
        const slotVal = slotSelect ? slotSelect.value : '';
        const nameVal = nameInput ? nameInput.value.trim() : '';
        const phoneVal = phoneInput ? phoneInput.value.trim() : '';
        const notesVal = notesInput ? notesInput.value.trim() : '';

        if (!nameVal) {
          showFeedback('error', 'Vui lòng nhập họ và tên của bạn.');
          if (nameInput) nameInput.focus();
          return;
        }

        const cleanPhone = phoneVal.replace(/[\s.-]/g, '');
        if (!/^(0|\+84)\d{8,10}$/.test(cleanPhone)) {
          showFeedback('error', 'Vui lòng nhập số điện thoại hợp lệ (ví dụ: 0912 345 678).');
          if (phoneInput) phoneInput.focus();
          return;
        }

        if (!dateVal) {
          showFeedback('error', 'Vui lòng chọn ngày tham gia workshop.');
          if (dateInput) dateInput.focus();
          return;
        }

        const total = calculateTotal(pkgKey, guests);
        const confirmMsg = `Đã ghi nhận đặt lịch "${cfg.label}" cho ${guests} khách vào ${slotVal} ngày ${dateVal} (tạm tính ${formatCurrency(total)}). Xưởng sẽ liên hệ ${phoneVal} để xác nhận!`;

        showFeedback('success', confirmMsg);

        if (window.GomLayout && typeof window.GomLayout.showToast === 'function') {
          window.GomLayout.showToast('Đặt lịch workshop thành công! Xưởng sẽ sớm liên hệ xác nhận.');
        }

        if (notesVal) {
          notesInput.value = '';
        }
      });
    }

    // 4. FAQ accordion toggle (close other items when one opens)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (item.open) {
          faqItems.forEach((other) => {
            if (other !== item && other.open) {
              other.open = false;
            }
          });
        }
      });
    });

    // 5. Scroll reveal observation
    if (window.GomLayout && typeof window.GomLayout.observeReveals === 'function') {
      window.GomLayout.observeReveals(document);
    }

    // 6. Interactive motion effects (desktop, respects reduced motion)
    initWorkshopMotion();
    initScrollProgressBar();
  }

  function initScrollProgressBar() {
    let bar = document.getElementById('workshop-scroll-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'workshop-scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#9C4D2B,#D48C66);z-index:9999;pointer-events:none;transition:width 0.1s ease-out;';
      document.body.appendChild(bar);
    }

    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = `${pct.toFixed(1)}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  function initWorkshopMotion() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    // Subtle mouse-move parallax on .workshop-hero-bg
    const heroSection = document.querySelector('.workshop-hero');
    const heroBg = document.querySelector('.workshop-hero-bg');
    if (heroSection && heroBg) {
      let rafId = null;
      heroSection.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = heroSection.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          heroBg.style.transform = `scale(1.06) translate3d(${(-x * 16).toFixed(1)}px, ${(-y * 12).toFixed(1)}px, 0)`;
        });
      });
      heroSection.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        heroBg.style.transform = '';
      });
    }

    // Interactive 3D tilt + spotlight glow on .package-card and .process-step
    const cards = document.querySelectorAll('.package-card, .process-step');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        const px = relX / rect.width - 0.5;
        const py = relY / rect.height - 0.5;

        const rotateX = (-py * 6).toFixed(2);
        const rotateY = (px * 6).toFixed(2);

        card.style.setProperty('--mouse-x', `${relX.toFixed(0)}px`);
        card.style.setProperty('--mouse-y', `${relY.toFixed(0)}px`);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.backgroundImage = `radial-gradient(280px circle at ${relX.toFixed(0)}px ${relY.toFixed(0)}px, rgba(156, 77, 43, 0.08), transparent 70%)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.backgroundImage = '';
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorkshopPage);
  } else {
    initWorkshopPage();
  }
})();
