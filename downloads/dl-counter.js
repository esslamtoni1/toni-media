/* Toni Media download counter — Abacus (free, no signup), same namespace as visitor counter.
   Read:  https://abacus.jasoncameron.dev/get/toni-media-esslamtoni1/dl-total
   Keys:  dl-<page>-molakhas|exams|answers (per file), dl-<page>-total (per subject), dl-total (all).
   Counts increase ONLY on a real click on a download button; page views only read (get). */
(function () {
  var NS = 'toni-media-esslamtoni1';
  function req(action, key, cb) {
    try {
      var x = new XMLHttpRequest();
      x.open('GET', 'https://abacus.jasoncameron.dev/' + action + '/' + NS + '/' + key, true);
      x.onreadystatechange = function () {
        if (x.readyState === 4) {
          var v = 0;
          try { var j = JSON.parse(x.responseText); if (j && j.value != null) v = j.value; } catch (e) {}
          if (cb) cb(v);
        }
      };
      x.send();
    } catch (e) { if (cb) cb(0); }
  }
  function fmt(v) { return Number(v || 0).toLocaleString('ar-EG'); }
  function slug() {
    var p = location.pathname.split('/').pop() || '';
    return p.replace(/\.html$/, '');
  }
  function init() {
    var page = slug();
    var dlBtns = document.querySelectorAll('a.btn[download]');
    if (dlBtns.length) {
      // Subject page: per-file counter under each download button.
      var totalEl = null;
      for (var i = 0; i < dlBtns.length; i++) {
        (function (btn) {
          var name = btn.getAttribute('download') || '';
          var type = name.split('-')[0] || 'file';
          var key = 'dl-' + page + '-' + type;
          var span = document.createElement('div');
          span.setAttribute('dir', 'rtl');
          span.style.cssText = 'text-align:center;font-size:13px;opacity:.75;margin:-8px 0 12px;font-family:inherit';
          span.textContent = '⬇ عدد مرات التحميل: …';
          btn.parentNode.insertBefore(span, btn.nextSibling);
          req('get', key, function (v) { span.textContent = '⬇ عدد مرات التحميل: ' + fmt(v); });
          btn.addEventListener('click', function () {
            req('hit', key, function (v) { span.textContent = '⬇ عدد مرات التحميل: ' + fmt(v); });
            req('hit', 'dl-' + page + '-total', function (v) {
              if (totalEl) totalEl.textContent = '📥 إجمالي تحميلات المادة: ' + fmt(v);
            });
            req('hit', 'dl-total', null);
          });
        })(dlBtns[i]);
      }
      totalEl = document.createElement('div');
      totalEl.setAttribute('dir', 'rtl');
      totalEl.style.cssText = 'text-align:center;font-size:14px;font-weight:700;opacity:.85;margin:6px 0 14px;font-family:inherit';
      totalEl.textContent = '📥 إجمالي تحميلات المادة: …';
      var last = dlBtns[dlBtns.length - 1];
      // place after the last button's counter span
      var anchor = last.nextSibling && last.nextSibling.nextSibling ? last.nextSibling.nextSibling : last.nextSibling;
      last.parentNode.insertBefore(totalEl, anchor);
      req('get', 'dl-' + page + '-total', function (v) {
        totalEl.textContent = '📥 إجمالي تحميلات المادة: ' + fmt(v);
      });
      return;
    }
    // Downloads index: grand total + per-subject counter on each card.
    var h1 = document.querySelector('h1');
    if (h1) {
      var banner = document.createElement('p');
      banner.setAttribute('dir', 'rtl');
      banner.style.cssText = 'text-align:center;font-size:16px;font-weight:700;color:#8a5d00;margin:10px 0';
      banner.textContent = '📥 إجمالي مرات التحميل: …';
      h1.parentNode.insertBefore(banner, h1.nextSibling);
      req('get', 'dl-total', function (v) {
        banner.textContent = '📥 إجمالي مرات التحميل: ' + fmt(v);
      });
    }
    var links = document.querySelectorAll('a.btn[href$=".html"]');
    var queue = [];
    for (var j = 0; j < links.length; j++) {
      var href = links[j].getAttribute('href') || '';
      var s = href.replace(/\.html$/, '');
      if (!s || s.indexOf('/') !== -1) continue;
      var sp = document.createElement('span');
      sp.setAttribute('dir', 'rtl');
      sp.style.cssText = 'display:inline-block;margin-inline-start:10px;font-size:13px;opacity:.8;font-family:inherit';
      sp.textContent = '⬇ التحميلات: …';
      links[j].parentNode.insertBefore(sp, links[j].nextSibling);
      queue.push({ key: 'dl-' + s + '-total', el: sp });
    }
    var idx = 0;
    function worker() {
      if (idx >= queue.length) return;
      var item = queue[idx++];
      req('get', item.key, function (v) {
        item.el.textContent = '⬇ التحميلات: ' + fmt(v);
        worker();
      });
    }
    for (var w = 0; w < 6; w++) worker();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
