(function () {
  'use strict';

  var EXPRESS_EXTRA = 30000;
  var orderSubmitted = false;
  var lastOrder = null;

  var formState = {
    fullName: '',
    phone: '',
    email: '',
    province: 'Hà Nội',
    address: '',
    note: '',
    shippingMethod: 'standard',
    paymentMethod: 'COD'
  };

  var PROVINCES = [
    'Hà Nội',
    'TP. Hồ Chí Minh',
    'Đà Nẵng',
    'Hải Phòng',
    'Cần Thơ',
    'Bắc Ninh',
    'Hưng Yên',
    'Quảng Ninh',
    'Thừa Thiên Huế',
    'Khánh Hòa',
    'Lâm Đồng',
    'Bình Dương',
    'Đồng Nai',
    'Nghệ An',
    'Tỉnh / Thành phố khác'
  ];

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

  function computeTotals(summary) {
    var baseShipping = summary.shipping;
    var shipping = formState.shippingMethod === 'express'
      ? (baseShipping === 0 ? EXPRESS_EXTRA : baseShipping + EXPRESS_EXTRA)
      : baseShipping;
    var total = Math.max(0, summary.subtotal - summary.discount + shipping);
    return {
      shipping: shipping,
      total: total
    };
  }

  function generateOrderCode() {
    var rand = Math.floor(1000 + Math.random() * 9000);
    return '#GLV-2026' + rand;
  }

  function getPaymentLabel(method) {
    if (method === 'BANK') return 'Chuyển khoản ngân hàng';
    if (method === 'EWALLET') return 'Ví điện tử MoMo / VNPay';
    return 'Thanh toán khi nhận hàng (COD)';
  }

  function getShippingLabel(method) {
    if (method === 'express') return 'Giao hỏa tốc nội thành (4 giờ)';
    return 'Giao tiêu chuẩn (2–4 ngày)';
  }

  function renderQrSvg() {
    return (
      '<svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label="Mã QR chuyển khoản Gốm Ơi">' +
        '<rect width="100" height="100" fill="#FFFFFF"/>' +
        '<rect x="6" y="6" width="26" height="26" fill="none" stroke="#241E1A" stroke-width="5"/>' +
        '<rect x="14" y="14" width="10" height="10" fill="#8C4A27"/>' +
        '<rect x="68" y="6" width="26" height="26" fill="none" stroke="#241E1A" stroke-width="5"/>' +
        '<rect x="76" y="14" width="10" height="10" fill="#8C4A27"/>' +
        '<rect x="6" y="68" width="26" height="26" fill="none" stroke="#241E1A" stroke-width="5"/>' +
        '<rect x="14" y="76" width="10" height="10" fill="#8C4A27"/>' +
        '<rect x="40" y="10" width="6" height="6" fill="#241E1A"/>' +
        '<rect x="52" y="10" width="6" height="6" fill="#241E1A"/>' +
        '<rect x="40" y="22" width="12" height="6" fill="#241E1A"/>' +
        '<rect x="10" y="42" width="12" height="6" fill="#241E1A"/>' +
        '<rect x="28" y="42" width="6" height="14" fill="#241E1A"/>' +
        '<rect x="42" y="40" width="16" height="16" fill="#5E7860"/>' +
        '<rect x="64" y="42" width="10" height="6" fill="#241E1A"/>' +
        '<rect x="82" y="42" width="12" height="12" fill="#241E1A"/>' +
        '<rect x="42" y="64" width="12" height="6" fill="#241E1A"/>' +
        '<rect x="62" y="64" width="14" height="6" fill="#241E1A"/>' +
        '<rect x="42" y="78" width="6" height="14" fill="#241E1A"/>' +
        '<rect x="56" y="74" width="14" height="10" fill="#241E1A"/>' +
        '<rect x="78" y="76" width="14" height="16" fill="#241E1A"/>' +
      '</svg>'
    );
  }

  function renderEmptyNotice() {
    return (
      '<section class="checkout-notice-card">' +
        '<h2>Giỏ hàng của bạn hiện đang trống</h2>' +
        '<p>Vui lòng chọn ít nhất một sản phẩm gốm thủ công trước khi tiến hành đặt hàng và thanh toán.</p>' +
        '<a href="products.html" class="btn btn-primary">Quay lại trang sản phẩm</a>' +
      '</section>'
    );
  }

  function renderOrderConfirmation(order) {
    var itemsHtml = order.items.map(function (it) {
      var name = (it.product && it.product.name) || it.productId;
      var variant = it.variantName ? ' (' + it.variantName + ')' : '';
      return (
        '<div class="order-confirm-item-row">' +
          '<span>' + escapeHtml(name + variant) + ' × ' + it.qty + '</span>' +
          '<strong>' + GomStore.formatVND(it.lineTotal) + '</strong>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="order-confirm-card" id="order-confirmation">' +
        '<div class="order-confirm-head">' +
          '<div class="order-confirm-badge" aria-hidden="true">' +
            '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' +
          '</div>' +
          '<h2 class="order-confirm-title">Đặt hàng thành công!</h2>' +
          '<p>Cảm ơn bạn đã tin chọn tinh hoa gốm thủ công tại Gốm Ơi.</p>' +
          '<span class="order-confirm-code">Mã đơn hàng: ' + escapeHtml(order.code) + '</span>' +
        '</div>' +
        '<div class="order-confirm-grid">' +
          '<div class="order-confirm-box">' +
            '<h3>Thông tin người nhận</h3>' +
            '<p><strong>Họ tên:</strong> ' + escapeHtml(order.customer.fullName) + '</p>' +
            '<p><strong>Điện thoại:</strong> ' + escapeHtml(order.customer.phone) + '</p>' +
            '<p><strong>Email:</strong> ' + escapeHtml(order.customer.email) + '</p>' +
            '<p><strong>Địa chỉ:</strong> ' + escapeHtml(order.customer.address + ', ' + order.customer.province) + '</p>' +
            (order.customer.note ? '<p><strong>Ghi chú:</strong> ' + escapeHtml(order.customer.note) + '</p>' : '') +
          '</div>' +
          '<div class="order-confirm-box">' +
            '<h3>Giao nhận &amp; Thanh toán</h3>' +
            '<p><strong>Vận chuyển:</strong> ' + escapeHtml(getShippingLabel(order.shippingMethod)) + '</p>' +
            '<p><strong>Thanh toán:</strong> ' + escapeHtml(getPaymentLabel(order.paymentMethod)) + '</p>' +
            '<p><strong>Tạm tính:</strong> ' + GomStore.formatVND(order.subtotal) + '</p>' +
            (order.discount > 0 ? '<p><strong>Giảm giá:</strong> −' + GomStore.formatVND(order.discount) + '</p>' : '') +
            '<p><strong>Phí vận chuyển:</strong> ' + (order.shipping === 0 ? 'Miễn phí' : GomStore.formatVND(order.shipping)) + '</p>' +
            '<p><strong>Tổng thanh toán:</strong> ' + GomStore.formatVND(order.total) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="order-confirm-items">' +
          '<h3>Chi tiết sản phẩm đã đặt</h3>' +
          itemsHtml +
        '</div>' +
        '<div class="order-confirm-actions">' +
          '<a href="products.html" class="btn btn-primary">Tiếp tục khám phá sản phẩm</a>' +
          '<a href="index.html" class="btn btn-outline">Về trang chủ</a>' +
        '</div>' +
      '</section>'
    );
  }

  function renderCheckoutForm(summary) {
    var totals = computeTotals(summary);
    var fallback = getFallbackImage();
    var provinceOptions = PROVINCES.map(function (prov) {
      var selected = formState.province === prov ? ' selected' : '';
      return '<option value="' + escapeHtml(prov) + '"' + selected + '>' + escapeHtml(prov) + '</option>';
    }).join('');

    var standardFee = summary.shipping;
    var expressFee = standardFee === 0 ? EXPRESS_EXTRA : standardFee + EXPRESS_EXTRA;

    var miniItemsHtml = summary.items.map(function (item) {
      var product = item.product || {};
      var imgUrl = (product.images && product.images[0]) || fallback;
      var name = product.name || item.productId;
      return (
        '<div class="checkout-mini-item">' +
          '<div class="checkout-mini-thumb">' +
            '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(name) + '" onerror="this.onerror=null;this.src=\'' + escapeHtml(fallback) + '\'">' +
          '</div>' +
          '<div class="checkout-mini-info">' +
            '<p class="checkout-mini-name">' + escapeHtml(name) + '</p>' +
            '<div class="checkout-mini-meta">' +
              (item.variantName ? escapeHtml(item.variantName) + ' · ' : '') +
              'SL: ' + item.qty +
            '</div>' +
          '</div>' +
          '<div class="checkout-mini-price">' + GomStore.formatVND(item.lineTotal) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<form class="checkout-layout" id="checkout-form" novalidate>' +
        '<div class="checkout-form-col">' +
          '<section class="checkout-card">' +
            '<div class="checkout-section-head">' +
              '<span class="checkout-step-num">1</span>' +
              '<h2 class="checkout-section-title">Thông tin người nhận</h2>' +
            '</div>' +
            '<div class="checkout-grid">' +
              '<div class="checkout-field" data-field="fullName">' +
                '<label for="co-fullName">Họ và tên <span class="checkout-req">*</span></label>' +
                '<input id="co-fullName" name="fullName" type="text" value="' + escapeHtml(formState.fullName) + '" placeholder="Ví dụ: Nguyễn Minh Anh" required>' +
                '<span class="field-error-msg" id="err-fullName"></span>' +
              '</div>' +
              '<div class="checkout-field" data-field="phone">' +
                '<label for="co-phone">Số điện thoại (10 số) <span class="checkout-req">*</span></label>' +
                '<input id="co-phone" name="phone" type="tel" value="' + escapeHtml(formState.phone) + '" placeholder="Ví dụ: 0912345678" required>' +
                '<span class="field-error-msg" id="err-phone"></span>' +
              '</div>' +
              '<div class="checkout-field" data-field="email">' +
                '<label for="co-email">Email nhận thông báo <span class="checkout-req">*</span></label>' +
                '<input id="co-email" name="email" type="email" value="' + escapeHtml(formState.email) + '" placeholder="ban@example.com" required>' +
                '<span class="field-error-msg" id="err-email"></span>' +
              '</div>' +
              '<div class="checkout-field" data-field="province">' +
                '<label for="co-province">Tỉnh / Thành phố <span class="checkout-req">*</span></label>' +
                '<select id="co-province" name="province" required>' + provinceOptions + '</select>' +
                '<span class="field-error-msg" id="err-province"></span>' +
              '</div>' +
              '<div class="checkout-field is-full" data-field="address">' +
                '<label for="co-address">Địa chỉ chi tiết <span class="checkout-req">*</span></label>' +
                '<input id="co-address" name="address" type="text" value="' + escapeHtml(formState.address) + '" placeholder="Số nhà, tên đường, phường/xã, quận/huyện" required>' +
                '<span class="field-error-msg" id="err-address"></span>' +
              '</div>' +
              '<div class="checkout-field is-full" data-field="note">' +
                '<label for="co-note">Ghi chú đơn hàng</label>' +
                '<textarea id="co-note" name="note" rows="2" placeholder="Yêu cầu gói quà, thời gian nhận hàng...">' + escapeHtml(formState.note) + '</textarea>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="checkout-card">' +
            '<div class="checkout-section-head">' +
              '<span class="checkout-step-num">2</span>' +
              '<h2 class="checkout-section-title">Phương thức vận chuyển</h2>' +
            '</div>' +
            '<div class="option-group">' +
              '<label class="option-card ' + (formState.shippingMethod === 'standard' ? 'is-selected' : '') + '">' +
                '<input type="radio" name="shippingMethod" value="standard"' + (formState.shippingMethod === 'standard' ? ' checked' : '') + '>' +
                '<div class="option-card-body">' +
                  '<div class="option-card-top">' +
                    '<span>Giao tiêu chuẩn (2–4 ngày)</span>' +
                    '<span class="option-card-price">' + (standardFee === 0 ? 'Miễn phí' : GomStore.formatVND(standardFee)) + '</span>' +
                  '</div>' +
                  '<p class="option-card-desc">Đóng gói chống sốc 3 lớp, giao toàn quốc. Miễn phí với đơn từ 1.000.000₫ hoặc mã FREESHIP.</p>' +
                '</div>' +
              '</label>' +
              '<label class="option-card ' + (formState.shippingMethod === 'express' ? 'is-selected' : '') + '">' +
                '<input type="radio" name="shippingMethod" value="express"' + (formState.shippingMethod === 'express' ? ' checked' : '') + '>' +
                '<div class="option-card-body">' +
                  '<div class="option-card-top">' +
                    '<span>Giao hỏa tốc nội thành (trong 4 giờ)</span>' +
                    '<span class="option-card-price">' + GomStore.formatVND(expressFee) + '</span>' +
                  '</div>' +
                  '<p class="option-card-desc">Áp dụng tại nội thành Hà Nội &amp; TP. Hồ Chí Minh trong khung giờ 08:30 – 18:00.</p>' +
                '</div>' +
              '</label>' +
            '</div>' +
          '</section>' +

          '<section class="checkout-card">' +
            '<div class="checkout-section-head">' +
              '<span class="checkout-step-num">3</span>' +
              '<h2 class="checkout-section-title">Hình thức thanh toán</h2>' +
            '</div>' +
            '<div class="option-group">' +
              '<label class="option-card ' + (formState.paymentMethod === 'COD' ? 'is-selected' : '') + '">' +
                '<input type="radio" name="paymentMethod" value="COD"' + (formState.paymentMethod === 'COD' ? ' checked' : '') + '>' +
                '<div class="option-card-body">' +
                  '<div class="option-card-top"><span>Thanh toán khi nhận hàng (COD)</span></div>' +
                  '<p class="option-card-desc">Kiểm tra ngoại quan kiện hàng nguyên vẹn trước khi thanh toán cho đơn vị vận chuyển.</p>' +
                '</div>' +
              '</label>' +

              '<div>' +
                '<label class="option-card ' + (formState.paymentMethod === 'BANK' ? 'is-selected' : '') + '">' +
                  '<input type="radio" name="paymentMethod" value="BANK"' + (formState.paymentMethod === 'BANK' ? ' checked' : '') + '>' +
                  '<div class="option-card-body">' +
                    '<div class="option-card-top"><span>Chuyển khoản ngân hàng (VietQR)</span></div>' +
                    '<p class="option-card-desc">Xác nhận đơn tự động nhanh chóng qua mã QR ngân hàng.</p>' +
                  '</div>' +
                '</label>' +
                (formState.paymentMethod === 'BANK'
                  ? '<div class="payment-extra-panel" id="bank-transfer-panel">' +
                      '<div class="bank-panel-grid">' +
                        '<div class="bank-qr-box">' + renderQrSvg() + '</div>' +
                        '<ul class="bank-details-list">' +
                          '<li><strong>Ngân hàng:</strong> Vietcombank — Chi nhánh Hà Nội</li>' +
                          '<li><strong>Số tài khoản:</strong> 1029 8866 2026</li>' +
                          '<li><strong>Chủ tài khoản:</strong> CONG TY GOM LAC VIET</li>' +
                          '<li><strong>Số tiền:</strong> ' + GomStore.formatVND(totals.total) + '</li>' +
                          '<li><strong>Nội dung CK:</strong> GLV + Số điện thoại của bạn</li>' +
                        '</ul>' +
                      '</div>' +
                    '</div>'
                  : '') +
              '</div>' +

              '<div>' +
                '<label class="option-card ' + (formState.paymentMethod === 'EWALLET' ? 'is-selected' : '') + '">' +
                  '<input type="radio" name="paymentMethod" value="EWALLET"' + (formState.paymentMethod === 'EWALLET' ? ' checked' : '') + '>' +
                  '<div class="option-card-body">' +
                    '<div class="option-card-top"><span>Ví điện tử MoMo / VNPay</span></div>' +
                    '<p class="option-card-desc">Quét mã thanh toán qua ứng dụng MoMo hoặc cổng VNPay-QR an toàn.</p>' +
                  '</div>' +
                '</label>' +
                (formState.paymentMethod === 'EWALLET'
                  ? '<div class="payment-extra-panel" id="ewallet-panel">' +
                      '<p class="wallet-note">Sau khi nhấn <strong>Đặt hàng ngay</strong>, hệ thống sẽ tạo mã đơn và gửi hướng dẫn quét mã MoMo / VNPay trực tiếp qua email và Zalo của bạn.</p>' +
                    '</div>'
                  : '') +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="checkout-summary-card" aria-label="Tóm tắt đơn hàng">' +
          '<h2 class="checkout-summary-title">Đơn hàng của bạn (' + summary.count + ')</h2>' +
          '<div class="checkout-mini-items">' + miniItemsHtml + '</div>' +
          '<div class="checkout-totals">' +
            '<div class="checkout-total-row"><span>Tạm tính</span><strong>' + GomStore.formatVND(summary.subtotal) + '</strong></div>' +
            '<div class="checkout-total-row is-discount"><span>Giảm giá' + (summary.promoCode ? ' (' + escapeHtml(summary.promoCode) + ')' : '') + '</span><strong>' + (summary.discount > 0 ? '−' + GomStore.formatVND(summary.discount) : '0₫') + '</strong></div>' +
            '<div class="checkout-total-row"><span>Phí vận chuyển</span><strong id="co-shipping-val">' + (totals.shipping === 0 ? 'Miễn phí' : GomStore.formatVND(totals.shipping)) + '</strong></div>' +
            '<div class="checkout-total-row is-grand"><span>Tổng thanh toán</span><strong id="co-grand-val">' + GomStore.formatVND(totals.total) + '</strong></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary checkout-submit-btn">Đặt hàng ngay</button>' +
          '<a href="cart.html" class="checkout-back-link">← Quay lại chỉnh sửa giỏ hàng</a>' +
        '</aside>' +
      '</form>'
    );
  }

  function render() {
    var root = document.getElementById('checkout-root');
    if (!root) return;

    if (orderSubmitted && lastOrder) {
      root.innerHTML = renderOrderConfirmation(lastOrder);
      return;
    }

    var summary = GomStore.getCartSummary();
    if (!summary.items || summary.items.length === 0) {
      root.innerHTML = renderEmptyNotice();
      return;
    }

    root.innerHTML = renderCheckoutForm(summary);
  }

  function setFieldError(field, message) {
    var wrapper = document.querySelector('[data-field="' + field + '"]');
    var errEl = document.getElementById('err-' + field);
    if (wrapper) {
      if (message) wrapper.classList.add('has-error');
      else wrapper.classList.remove('has-error');
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  function validateForm() {
    var valid = true;
    var name = formState.fullName.trim();
    var phoneNormalized = formState.phone.replace(/[\s.-]/g, '');
    var email = formState.email.trim();
    var province = formState.province.trim();
    var address = formState.address.trim();

    if (name.length < 2) {
      setFieldError('fullName', 'Vui lòng nhập họ và tên hợp lệ.');
      valid = false;
    } else {
      setFieldError('fullName', '');
    }

    if (!/^0\d{9}$/.test(phoneNormalized)) {
      setFieldError('phone', 'Số điện thoại cần đúng 10 chữ số (bắt đầu bằng số 0).');
      valid = false;
    } else {
      setFieldError('phone', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('email', 'Vui lòng nhập địa chỉ email hợp lệ.');
      valid = false;
    } else {
      setFieldError('email', '');
    }

    if (!province) {
      setFieldError('province', 'Vui lòng chọn Tỉnh / Thành phố.');
      valid = false;
    } else {
      setFieldError('province', '');
    }

    if (address.length < 5) {
      setFieldError('address', 'Vui lòng nhập địa chỉ giao hàng chi tiết.');
      valid = false;
    } else {
      setFieldError('address', '');
    }

    return valid;
  }

  function bindEvents() {
    var root = document.getElementById('checkout-root');
    if (!root) return;

    root.addEventListener('input', function (e) {
      var target = e.target;
      if (!target || !target.name) return;
      if (Object.prototype.hasOwnProperty.call(formState, target.name)) {
        formState[target.name] = target.value;
        setFieldError(target.name, '');
      }
    });

    root.addEventListener('change', function (e) {
      var target = e.target;
      if (!target || !target.name) return;
      if (target.name === 'province') {
        formState.province = target.value;
        setFieldError('province', '');
      } else if (target.name === 'shippingMethod') {
        formState.shippingMethod = target.value;
        render();
      } else if (target.name === 'paymentMethod') {
        formState.paymentMethod = target.value;
        render();
      }
    });

    root.addEventListener('submit', function (e) {
      if (!e.target || e.target.id !== 'checkout-form') return;
      e.preventDefault();

      if (!validateForm()) {
        if (window.GomLayout && window.GomLayout.showToast) {
          window.GomLayout.showToast('Vui lòng kiểm tra lại thông tin giao nhận.', 'error');
        }
        var firstErr = root.querySelector('.has-error input, .has-error select');
        if (firstErr) firstErr.focus();
        return;
      }

      var summary = GomStore.getCartSummary();
      if (!summary.items || summary.items.length === 0) {
        render();
        return;
      }

      var totals = computeTotals(summary);
      var code = generateOrderCode();
      lastOrder = {
        code: code,
        items: summary.items.slice(),
        subtotal: summary.subtotal,
        discount: summary.discount,
        shipping: totals.shipping,
        total: totals.total,
        shippingMethod: formState.shippingMethod,
        paymentMethod: formState.paymentMethod,
        customer: {
          fullName: formState.fullName.trim(),
          phone: formState.phone.replace(/[\s.-]/g, ''),
          email: formState.email.trim(),
          province: formState.province,
          address: formState.address.trim(),
          note: formState.note.trim()
        }
      };

      orderSubmitted = true;
      GomStore.clearCart();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.GomLayout && window.GomLayout.showToast) {
        window.GomLayout.showToast('Đặt hàng thành công! Mã đơn ' + code, 'success');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.GomLayout && window.GomLayout.init) {
      window.GomLayout.init('checkout');
    }
    bindEvents();
    render();
    if (window.GomStore && window.GomStore.subscribe) {
      window.GomStore.subscribe(function () {
        if (!orderSubmitted) {
          render();
        }
      });
    }
  });
})();
