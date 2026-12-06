/*
 * Mobile menu (FR-12), contact form (FR-10) and reveal animation.
 */
(function () {
  'use strict';

  /* ---------- Header height (R-05) ---------- */

  // The header can wrap to two lines (longer KK/RU labels), so the offset used by
  // scroll-margin-top and the mobile menu height is measured instead of fixed.
  // A separate variable is used: --header-h is also the header's min-height, and
  // writing the measured height into it would stop the header from shrinking again.
  var header = document.querySelector('.site-header');

  function updateHeaderHeight() {
    if (header) {
      document.documentElement.style.setProperty('--header-offset', header.offsetHeight + 'px');
    }
  }

  updateHeaderHeight();
  window.addEventListener('resize', updateHeaderHeight);
  document.addEventListener('languagechange', updateHeaderHeight);

  /* ---------- Mobile menu ---------- */

  var menuButton = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById('site-nav');
  var desktop = window.matchMedia('(min-width: 900px)');

  function setMenu(open, returnFocus) {
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open && returnFocus) { menuButton.focus(); }
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var open = menuButton.getAttribute('aria-expanded') !== 'true';
      setMenu(open, false);
      // Move focus into the opened menu: the button comes after <nav> in the source (R-02).
      if (open) { nav.querySelector('a').focus(); }
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setMenu(false, false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false, true);
      }
    });
    desktop.addEventListener('change', function (event) {
      if (event.matches) { setMenu(false, false); }
    });
  }

  /* ---------- Contact form ---------- */

  var form = document.getElementById('contact-form');

  if (form) {
    var submitButton = form.querySelector('[type="submit"]');
    // The button is disabled in the HTML: without JavaScript the form cannot work
    // and visitors use the e-mail link next to it (R-04).
    if (submitButton) { submitButton.disabled = false; }

    var status = document.getElementById('cf-status');
    var successText = document.getElementById('cf-success-text');
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var fields = [
      { input: form.elements.name, error: document.getElementById('cf-name-error'), max: 100,
        valid: function (v) { return v.length > 0 && v.length <= 100; } },
      { input: form.elements.email, error: document.getElementById('cf-email-error'), max: 254,
        valid: function (v) { return v.length <= 254 && EMAIL_PATTERN.test(v); } },
      { input: form.elements.message, error: document.getElementById('cf-message-error'), max: 2000,
        valid: function (v) { return v.length > 0 && v.length <= 2000; } }
    ];

    function showError(field, invalid) {
      field.error.hidden = !invalid;
      if (invalid) {
        field.input.setAttribute('aria-invalid', 'true');
        field.input.setAttribute('aria-describedby', field.error.id);
      } else {
        field.input.removeAttribute('aria-invalid');
        field.input.removeAttribute('aria-describedby');
      }
    }

    fields.forEach(function (field) {
      // Once a field has been marked invalid, re-check it while the visitor types.
      field.input.addEventListener('input', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          showError(field, !field.valid(field.input.value.trim()));
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.textContent = '';

      var firstInvalid = null;
      fields.forEach(function (field) {
        var ok = field.valid(field.input.value.trim());
        showError(field, !ok);
        if (!ok && !firstInvalid) { firstInvalid = field.input; }
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return; // nothing is sent (AC-10)
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var subject = form.getAttribute('data-subject') + ' — ' + name;
      var body = message + '\n\n— ' + name + ' <' + email + '>';

      // Hand the message to the visitor's own e-mail program (AC-11, design decision D-04).
      window.location.href = 'mailto:' + form.getAttribute('data-recipient') +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      // Set the text a moment after clearing it, so that a repeated
      // confirmation is announced again by screen readers (R-07).
      window.setTimeout(function () { status.textContent = successText.textContent; }, 100);
    });

    // Keep a visible status message in the newly selected language.
    document.addEventListener('languagechange', function () {
      if (status.textContent) { status.textContent = successText.textContent; }
    });
  }

  /* ---------- Reveal animation ---------- */

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var sections = document.querySelectorAll('main .section:not(.intro)');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(sections, function (section) {
      section.classList.add('reveal');
      observer.observe(section);
    });
  }
})();
