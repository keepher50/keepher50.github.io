/* Steward Asset Recovery LLC — site interactions
   No backend, no tracking, no data collection.
   The contact form only builds a mailto: link for the visitor's own email app. */
(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  /* ---------- Service filter tabs ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.service-card'));
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !show;
      });
    });
  });

  /* ---------- Pre-select service from card links ---------- */
  var serviceSelect = document.getElementById('cfService');
  document.querySelectorAll('[data-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (!serviceSelect) return;
      var wanted = link.getAttribute('data-service');
      Array.prototype.forEach.call(serviceSelect.options, function (opt) {
        if (opt.text === wanted || opt.value === wanted) serviceSelect.value = opt.value || opt.text;
      });
    });
  });

  /* ---------- Fee estimator ---------- */
  var estType = document.getElementById('estType');
  var estAmount = document.getElementById('estAmount');
  var estRate = document.getElementById('estRate');
  var estRateLabel = document.getElementById('estRateLabel');
  var recallRateWrap = document.getElementById('recallRateWrap');
  var estFee = document.getElementById('estFee');
  var estKeep = document.getElementById('estKeep');
  var estNote = document.getElementById('estNote');

  function money(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function updateEstimator() {
    if (!estType || !estAmount || !estFee || !estKeep || !estNote) return;
    var amount = parseFloat(estAmount.value);
    if (!isFinite(amount) || amount < 0) amount = 0;
    var isRecall = estType.value === 'recall';
    var rate = isRecall ? (parseFloat(estRate.value) || 25) / 100 : 0.10; // Nebraska finder cap: 10%

    if (recallRateWrap) recallRateWrap.style.display = isRecall ? '' : 'none';
    if (estRateLabel) estRateLabel.textContent = String(Math.round(rate * 100)) + '%';

    var fee = amount * rate;
    estFee.textContent = money(fee);
    estKeep.textContent = money(amount - fee);

    if (isRecall) {
      estNote.textContent = amount > 0 && amount < 100
        ? 'Heads up: fee-after-paid Recall Recovery applies to qualifying recalls of $100 or more. The free check still applies — ask us.'
        : 'Qualifying recalls are $100 or more. Fee (' + Math.round(rate * 100) + '%) is due only after the refund lands. No refund, no fee.';
    } else {
      estNote.textContent = 'Nebraska: finder fee capped at 10%, no fee until 24 months after publication, and the owner can claim free directly from the Nebraska State Treasurer. Fee shown is the 10% maximum, due only after you are paid.';
    }
  }

  [estType, estAmount, estRate].forEach(function (el) {
    if (el) {
      el.addEventListener('input', updateEstimator);
      el.addEventListener('change', updateEstimator);
    }
  });
  updateEstimator();

  /* ---------- Contact form: validate, then build mailto ---------- */
  var form = document.getElementById('contactForm');
  var formError = document.getElementById('formError');
  var formOk = document.getElementById('formOk');

  function looksLikeContact(value) {
    var email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    var digits = value.replace(/\D/g, '');
    return email || digits.length >= 7;
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('cfName');
      var contact = document.getElementById('cfContact');
      var message = document.getElementById('cfMessage');
      var fields = [name, contact, serviceSelect, message];
      var problems = [];

      fields.forEach(function (f) { if (f) f.classList.remove('field-invalid'); });
      if (formOk) formOk.hidden = true;

      if (!name.value.trim()) { problems.push('your name'); name.classList.add('field-invalid'); }
      if (!contact.value.trim() || !looksLikeContact(contact.value.trim())) {
        problems.push('a valid phone number or email'); contact.classList.add('field-invalid');
      }
      if (!serviceSelect.value) { problems.push('the service you are asking about'); serviceSelect.classList.add('field-invalid'); }
      if (message.value.trim().length < 10) { problems.push('a short description (at least 10 characters)'); message.classList.add('field-invalid'); }

      if (problems.length) {
        formError.textContent = 'Please add ' + problems.join(', ') + ' before sending.';
        formError.hidden = false;
        var firstBad = form.querySelector('.field-invalid');
        if (firstBad) firstBad.focus();
        return;
      }

      formError.hidden = true;
      var subject = '[Steward Website Request] ' + serviceSelect.value + ' — ' + name.value.trim();
      var body = [
        'Name: ' + name.value.trim(),
        'Reach me at: ' + contact.value.trim(),
        'Service: ' + serviceSelect.value,
        '',
        message.value.trim(),
        '',
        '— Sent from keepher50.github.io. For Red: verify this request, then handle it or route it to the right agent.'
      ].join('\n');

      var mailto = 'mailto:jsteward50.sj@proton.me'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      if (formOk) formOk.hidden = false;
      window.location.href = mailto;
    });
  }
})();
