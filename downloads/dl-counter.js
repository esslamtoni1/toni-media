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

/* TM STUDIOS identity for subject pages (2027-01-01): navy #0B234F / gold #C9A44A.
   Applied via this shared file so all 153 subject pages update in one publish. */
(function () {
  function apply() {
    if (!document.getElementById('tm-studios-identity-v2')) {
      var st = document.createElement('style');
      st.id = 'tm-studios-identity-v2';
      st.textContent =
        'body{background:#fbfcfe!important;color:#16283f!important}' +
        'h1,h2{color:#0B234F!important}' +
        '.card{background:#fff!important;border:1px solid #e3e9f2!important;border-radius:16px!important;box-shadow:0 8px 24px rgba(11,35,79,.08)!important}' +
        '.btn{background:#C9A44A!important;color:#0B234F!important;font-weight:700}' +
        '.btn2{background:#0B234F!important;color:#fff!important}' +
        'a{color:#0B234F}' +
        '.signature,.sig{font-family:"Great Vibes",cursive!important;color:#C9A44A!important;direction:ltr!important}' +
        '.tm-topbar{position:sticky;top:0;z-index:1000;box-shadow:0 8px 24px rgba(11,35,79,.18);background:#0B234F;color:#fff;border-bottom:3px solid #C9A44A;padding:12px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-family:Cairo,Tahoma,Arial,sans-serif}' +
        '.tm-topbar .signature{font-size:36px;line-height:1;color:#e8c97a!important}' +
        '.tm-topbar a{color:#e8c97a!important;font-weight:700;text-decoration:none}' +
        'html{scroll-padding-top:84px}img{max-width:100%}' +
        '@media (max-width:760px){html{scroll-padding-top:66px}' +
        '.tm-topbar{flex-wrap:nowrap!important;padding:8px 12px!important;gap:8px!important}' +
        '.tm-topbar .signature{font-size:26px!important;line-height:1.1;white-space:nowrap;flex:0 0 auto}' +
        '.tm-topbar span{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.tm-topbar a{white-space:nowrap;font-size:14px;flex:0 0 auto}}';
      document.head.appendChild(st);
    }
    var sigs = document.querySelectorAll('.sig,.signature');
    for (var i = 0; i < sigs.length; i++) {
      if (/^\s*(Toni Media|Tm Studios)\s*$/.test(sigs[i].textContent)) sigs[i].textContent = 'TM STUDIOS';
    }
    var slug = (location.pathname.split('/').pop() || '');
    if (/^grade/.test(slug) && !document.querySelector('.tm-topbar')) {
      var bar = document.createElement('div');
      bar.className = 'tm-topbar';
      bar.innerHTML = '<span class="signature" dir="ltr" lang="en">TM STUDIOS</span>' +
        '<span>ملخصات وامتحانات مجانية</span><a href="./">كل التحميلات</a>';
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
