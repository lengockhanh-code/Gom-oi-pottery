(function () {
  'use strict';

  function setError(field, message) {
    var wrap = document.querySelector('[data-cfield="' + field + '"]');
    var err = document.getElementById('cerr-' + field);
    if (wrap) {
      if (message) wrap.classList.add('has-error');
      else wrap.classList.remove('has-error');
    }
    if (err) {
      err.textContent = message || '';
    }
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    var successBanner = document.getElementById('contact-success-banner');
    if (!form) return;

    form.addEventListener('input', function (e) {
      var target = e.target;
      if (target && target.name) {
        setError(target.name, '');
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('ct-name');
      var phoneEl = document.getElementById('ct-phone');
      var emailEl = document.getElementById('ct-email');
      var msgEl = document.getElementById('ct-message');

      var name = nameEl ? nameEl.value.trim() : '';
      var phone = phoneEl ? phoneEl.value.replace(/[\s.-]/g, '') : '';
      var email = emailEl ? emailEl.value.trim() : '';
      var message = msgEl ? msgEl.value.trim() : '';

      var valid = true;

      if (name.length < 2) {
        setError('name', 'Vui lòng nhập họ và tên của bạn.');
        valid = false;
      } else {
        setError('name', '');
      }

      if (!/^0\d{9}$/.test(phone)) {
        setError('phone', 'Số điện thoại cần đúng 10 chữ số (bắt đầu bằng 0).');
        valid = false;
      } else {
        setError('phone', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('email', 'Vui lòng nhập địa chỉ email hợp lệ.');
        valid = false;
      } else {
        setError('email', '');
      }

      if (message.length < 8) {
        setError('message', 'Vui lòng mô tả nhu cầu của bạn (tối thiểu 8 ký tự).');
        valid = false;
      } else {
        setError('message', '');
      }

      if (!valid) {
        if (window.GomLayout && window.GomLayout.showToast) {
          window.GomLayout.showToast('Vui lòng hoàn thiện các trường còn thiếu.', 'error');
        }
        return;
      }

      form.reset();
      if (successBanner) {
        successBanner.hidden = false;
      }
      if (window.GomLayout && window.GomLayout.showToast) {
        window.GomLayout.showToast('Đã gửi yêu cầu tư vấn thành công!', 'success');
      }
    });
  }

  function initFaqAccordion() {
    var list = document.getElementById('faq-list');
    if (!list) return;

    list.addEventListener('click', function (e) {
      var trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;

      var item = trigger.closest('.faq-item');
      var panelId = trigger.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      var isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      trigger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      if (item) {
        item.classList.toggle('is-open', !isExpanded);
      }
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.GomLayout && window.GomLayout.init) {
      window.GomLayout.init('contact');
    }
    initContactForm();
    initFaqAccordion();
  });
})();
