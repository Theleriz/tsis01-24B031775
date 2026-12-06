/*
 * Language switching (FR-01, FR-02, FR-03, FR-13).
 * English is written in index.html; Kazakh and Russian come from locales/*.js.
 * Text is always inserted with textContent / setAttribute, never as HTML (NFR-05).
 */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'lang';

  var dictionaries = window.I18N || {};
  var en = {};
  var current = DEFAULT_LANG;

  var textNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var attrNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-attr]'));
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));

  // "attr:key; attr2:key2" -> [["attr", "key"], ["attr2", "key2"]]
  function parseAttrSpec(el) {
    return el.getAttribute('data-i18n-attr').split(';').map(function (part) {
      var i = part.indexOf(':');
      return [part.slice(0, i).trim(), part.slice(i + 1).trim()];
    }).filter(function (pair) { return pair[0] && pair[1]; });
  }

  // Read the English strings from the page once; they are the fallback for every key.
  textNodes.forEach(function (el) {
    en[el.getAttribute('data-i18n')] = el.textContent.trim();
  });
  attrNodes.forEach(function (el) {
    parseAttrSpec(el).forEach(function (pair) {
      en[pair[1]] = el.getAttribute(pair[0]) || '';
    });
  });
  dictionaries.en = en;

  function isAvailable(lang) {
    return SUPPORTED.indexOf(lang) !== -1 && !!dictionaries[lang];
  }

  function translate(dict, key) {
    var value = dict[key];
    return typeof value === 'string' ? value : en[key];
  }

  function apply(lang) {
    if (!isAvailable(lang)) {
      return false; // dictionary missing: keep the current (English) content
    }
    var dict = dictionaries[lang];

    textNodes.forEach(function (el) {
      var value = translate(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') { el.textContent = value; }
    });
    attrNodes.forEach(function (el) {
      parseAttrSpec(el).forEach(function (pair) {
        var value = translate(dict, pair[1]);
        if (typeof value === 'string') { el.setAttribute(pair[0], value); }
      });
    });

    document.documentElement.setAttribute('lang', lang);
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    current = lang;
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } }));
    return true;
  }

  function save(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: ignore */ }
  }

  function load() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function browserLanguage() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().split('-')[0];
      if (isAvailable(code)) { return code; }
    }
    return null;
  }

  function setLanguage(lang) {
    if (apply(lang)) { save(lang); }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  var saved = load();
  var initial = isAvailable(saved) ? saved : (browserLanguage() || DEFAULT_LANG);
  if (initial !== DEFAULT_LANG) { apply(initial); }

  window.I18n = {
    setLanguage: setLanguage,
    getLanguage: function () { return current; },
    t: function (key) { return translate(dictionaries[current] || en, key); }
  };
})();
