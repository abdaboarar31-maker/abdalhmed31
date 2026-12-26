/* layout.js — الشريط العلوي والتذييل المشتركان لجميع صفحات Abd Code.
   أي تعديل هنا يظهر في كل الصفحات.

   طريقة الاستخدام في أي صفحة:
     1) <div id="site-header"></div>   أول عنصر داخل <body>
     2) <div id="site-footer"></div>   آخر الصفحة
     3) <script src="layout.js?v=4"></script>   قبل سكربتات الصفحة

   إعدادات اختيارية (توضع قبل layout.js):
     <script>window.LAYOUT = { theme: true, lang: true, foot: 'compact' };</script>
       theme  : يُظهر زر الوضع الفاتح/الداكن (للصفحات التي تدعم الوضع الفاتح فقط)
       lang   : يُظهر زر اللغة (الصفحة نفسها تتولى الترجمة عبر #langBtn و #langMenu)
       foot   : 'compact' لتذييل من سطر واحد (لصفحات التطبيقات مثل الستوديو)
*/
(function () {
  'use strict';

  /* سجل الزيارات للوحة التحكم الخاصة */
  var vs = document.createElement('script'); vs.src = '/visit.js'; document.head.appendChild(vs);

  var cfg = window.LAYOUT || {};
  var SITE_URL = 'https://abdcd.com';
  var YT_URL = 'https://www.youtube.com/channel/UC6V8FpZwiLoSbL07uwB2TAg';

  /* ===== روابط الشريط العلوي ===== */
  var LINKS = [
    { key: 'home',    href: 'index.html',       label: 'الرئيسية',    en: 'Home' },
    { key: 'academy', href: 'academy.html',     label: 'الأكاديمية',  en: 'Academy' },
    { key: 'apps',    href: 'apps.html',        label: 'التطبيقات',   en: 'Apps', badge: 'جديد' },
    { key: 'studio',  href: 'studio.html',      label: 'ستوديو الكود', en: 'Code Studio' },
    { key: 'videos',  href: 'videos.html',      label: 'الفيديوهات',  en: 'Videos' },
    { key: 'codes',   href: 'codes.html',       label: 'أكواد جاهزة', en: 'Ready code' },
    { key: 'css',     href: 'css-designs.html', label: 'تصاميم CSS',  en: 'CSS designs' },
    { key: 'store',   href: 'store.html',       label: 'المتجر',      en: 'Store' }
  ];

  var seg = location.pathname.split('/').pop().replace(/\.html$/i, '') || 'index';
  var isIndex = seg === 'index';
  var en = document.documentElement.lang === 'en';

  function linkHTML(l) {
    var active = l.href.replace('.html', '') === seg;
    return '<a href="' + l.href + '"' + (active ? ' class="on" aria-current="page"' : '') + ' data-en="' + l.en + '" data-ar="' + l.label + '">' +
      '<span class="abd-lbl">' + (en ? l.en : l.label) + '</span>' + (l.badge ? '<span class="abd-new" data-ft-ar="' + l.badge + '" data-ft-en="New">' + (en ? 'New' : l.badge) + '</span>' : '') + '</a>';
  }

  var header =
    '<header id="abd-top" class="abd-top">' +
      '<a class="abd-brand" href="' + (isIndex ? '#home' : 'index.html') + '"><img src="logo.svg" alt="" width="34" height="34"><span>Abd Code</span></a>' +
      '<nav id="nav" class="abd-nav" aria-label="القائمة الرئيسية">' + LINKS.map(linkHTML).join('') + '</nav>' +
      '<div class="abd-tools">' +
        (cfg.lang ? '<div class="abd-lg"><button id="langBtn" class="abd-ib" type="button" aria-label="Language">🌐</button><div id="langMenu" class="abd-menu" hidden></div></div>' : '') +
        (cfg.theme ? '<button id="theme" class="abd-ib" type="button" aria-label="تبديل الوضع">🌙</button>' : '') +
        '<button id="burger" class="abd-ib abd-burger" type="button" aria-label="القائمة" aria-expanded="false">☰</button>' +
      '</div>' +
    '</header>';

  var year = new Date().getFullYear();
  /* روابط التذييل: [الرابط، بالعربية، بالإنجليزية] */
  var FOOT = [
    ['lessons', 'كل الدروس', 'All lessons'], ['about.html', 'من نحن', 'About'], ['codes.html', 'أكواد جاهزة', 'Ready code'],
    ['safety.html', 'أمان التحميلات', 'Download safety'], ['terms.html', 'الشروط والاسترجاع', 'Terms and refunds'], ['privacy.html', 'سياسة الخصوصية', 'Privacy policy'],
    [(isIndex ? '' : 'index.html') + '#contact', 'تواصل معي', 'Contact me'], [YT_URL, 'قناة اليوتيوب', 'YouTube channel']
  ];
  function tr(ar, e) { return ' data-ft-ar="' + ar + '" data-ft-en="' + e + '">' + (en ? e : ar); }
  var footLinks = FOOT.map(function (f) {
    return '<a href="' + f[0] + '"' + (f[0] === YT_URL ? ' target="_blank" rel="noopener"' : '') + tr(f[1], f[2]) + '</a>';
  }).join(' · ');
  var footer = cfg.foot === 'compact'
    ? '<footer id="abd-foot" class="abd-foot abd-compact">© ' + year + ' Abd Code · ' + footLinks + '</footer>'
    : '<footer id="abd-foot" class="abd-foot">' +
        '<div class="abd-fbrand"><img src="logo.svg" alt="" width="32" height="32"><b>Abd Code</b></div>' +
        '<p' + tr('تعلّم تصميم المواقع بالعربية، خطوة بخطوة.', 'Learn web design in Arabic, step by step.') + '</p>' +
        '<p class="abd-flinks">' + footLinks + '</p>' +
        '<p class="abd-rights">© ' + year + ' Abd Code — <span' + tr('جميع الحقوق محفوظة', 'All rights reserved') + '</span> · <a href="' + SITE_URL + '">abdcd.com</a></p>' +
      '</footer>';

  /* ===== التنسيق (مستقل عن تنسيق كل صفحة) ===== */
  var css =
    '.abd-top{--h-bg:rgba(18,15,42,.78);--h-card:rgba(255,255,255,.07);--h-line:rgba(255,255,255,.12);--h-tx:#f1f0ff;--h-mut:#b4b0dd;' +
      'position:sticky;top:10px;z-index:50;display:flex;align-items:center;gap:10px;width:min(1180px,calc(100% - 24px));margin:10px auto 0;padding:6px 14px;box-sizing:border-box;' +
      'background:var(--h-bg);border:1px solid var(--h-line);border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.3);' +
      'backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);font-family:Tajawal,Tahoma,Arial,sans-serif;line-height:1.5;direction:rtl}' +
    ':root[data-theme="light"] .abd-top{--h-bg:rgba(255,255,255,.85);--h-card:rgba(15,22,53,.06);--h-line:rgba(15,22,53,.12);--h-tx:#0f1635;--h-mut:#55618f}' +
    '.abd-top *{box-sizing:border-box}' +
    '.abd-brand{display:flex;align-items:center;gap:8px;text-decoration:none;flex-shrink:0}' +
    '.abd-brand span{direction:ltr;font-weight:800;font-size:1.25rem;background:linear-gradient(90deg,#ff6a2b,#ffc23c);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:nowrap}' +
    '.abd-nav{display:flex;gap:2px;margin-inline-start:10px;margin-inline-end:auto;flex-wrap:nowrap}' +
    '.abd-nav a{display:flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;color:var(--h-mut);text-decoration:none;font-weight:500;font-size:.95rem;white-space:nowrap;transition:color .2s,background .2s}' +
    '.abd-nav a:hover,.abd-nav a.on{color:var(--h-tx);background:var(--h-card)}' +
    '.abd-nav a.on{font-weight:800}' +
    '.abd-new{padding:1px 7px;border-radius:99px;background:linear-gradient(90deg,#ff6a2b,#ec4899);color:#fff;font-size:10px;font-weight:800}' +
    '.abd-tools{display:flex;align-items:center;gap:6px}' +
    '.abd-ib{width:36px;height:36px;border-radius:11px;border:1px solid var(--h-line);background:var(--h-card);color:var(--h-tx);font-size:1rem;cursor:pointer;display:grid;place-items:center;padding:0}' +
    '.abd-ib:focus-visible,.abd-nav a:focus-visible,.abd-brand:focus-visible{outline:2px solid #ff6a2b;outline-offset:2px}' +
    '.abd-burger{display:none}' +
    '.abd-lg{position:relative}' +
    '.abd-menu{position:absolute;top:calc(100% + 8px);inset-inline-end:0;min-width:130px;background:#1e1a3d;border:1px solid var(--h-line);border-radius:12px;padding:6px;z-index:60;box-shadow:0 10px 30px rgba(0,0,0,.4)}' +
    '.abd-menu[hidden]{display:none}' +
    '.abd-menu button{display:block;width:100%;text-align:start;background:none;border:0;color:#fff;padding:9px 12px;border-radius:8px;font:inherit;cursor:pointer}' +
    '.abd-menu button:hover,.abd-menu button.on{background:rgba(255,255,255,.14)}' +
    '@media (max-width:1120px){' +
      '.abd-burger{display:grid}.abd-brand{margin-inline-end:auto}' +
      '.abd-nav{display:none;position:absolute;top:calc(100% + 8px);inset-inline:0;flex-direction:column;gap:2px;margin:0;padding:8px;background:var(--h-bg);border:1px solid var(--h-line);border-radius:16px;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 14px 30px rgba(0,0,0,.35)}' +
      ':root:not([data-theme="light"]) .abd-nav{background:#17143a}' +
      '.abd-nav.open{display:flex}.abd-nav a{padding:11px 12px;font-size:1rem}}' +
    '@media (max-width:420px){.abd-brand img{width:28px;height:28px}.abd-brand span{font-size:1.05rem}}' +
    '.abd-foot{margin-top:48px;padding:32px 5% 28px;text-align:center;font-family:Tajawal,Tahoma,Arial,sans-serif;line-height:1.8;color:#a9a5d4;background:rgba(21,18,46,.82);border-top:1px solid rgba(255,255,255,.08);direction:rtl}' +
    ':root[data-theme="light"] .abd-foot{color:#55618f;background:#e8ecff;border-color:#d6dcf5}' +
    '.abd-foot p{margin:4px 0}' +
    '.abd-foot a{color:inherit;text-decoration:underline;text-underline-offset:3px}' +
    '.abd-foot a:hover{color:#ff8a4c}' +
    '.abd-fbrand{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:4px}' +
    '.abd-fbrand b{direction:ltr;font-size:1.25rem;background:linear-gradient(90deg,#ff6a2b,#ffc23c);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '.abd-rights{font-size:.85rem;opacity:.85}' +
    '.abd-foot.abd-compact{margin:0;padding:6px 12px 10px;font-size:.8rem;background:none;border:0}';

  var st = document.createElement('style');
  st.setAttribute('data-layout', '');
  st.textContent = css;
  document.head.appendChild(st);

  /* خط Tajawal إن لم يكن محمّلاً في الصفحة */
  if (!document.querySelector('link[href*="family=Tajawal"]')) {
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;800&display=swap';
    document.head.appendChild(f);
  }

  function put(id, html) {
    var el = document.getElementById(id);
    if (el) el.outerHTML = html;
  }
  put('site-header', header);
  put('site-footer', footer);

  /* ===== الوضع الفاتح/الداكن ===== */
  var themeBtn = document.getElementById('theme');
  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    if (themeBtn) themeBtn.textContent = mode === 'light' ? '☀️' : '🌙';
    try { localStorage.setItem('abd-theme', mode); } catch (e) {}
  }
  if (cfg.theme) {
    var saved = 'dark';
    try { saved = localStorage.getItem('abd-theme') || 'dark'; } catch (e) {}
    setTheme(saved);
    themeBtn.addEventListener('click', function () {
      setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
    });
  }

  /* ===== قائمة الجوال ===== */
  var nav = document.getElementById('nav'), burger = document.getElementById('burger');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#abd-top')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* تبديل لغة نصوص الشريط عند تغيّر لغة الصفحة */
  if (window.MutationObserver) {
    new MutationObserver(function () {
      var isEn = document.documentElement.lang === 'en';
      [].forEach.call(document.querySelectorAll('.abd-nav a'), function (a) {
        a.querySelector('.abd-lbl').textContent = isEn ? a.dataset.en : a.dataset.ar;
      });
      [].forEach.call(document.querySelectorAll('[data-ft-en]'), function (a) { a.textContent = isEn ? a.dataset.ftEn : a.dataset.ftAr; });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  window.ABD_LAYOUT = { setTheme: setTheme, closeNav: closeNav };
})();
