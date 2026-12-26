/* items.js — نافذة التحميل + عدد التحميلات + التقييم والتعليقات، مشتركة بين المتجر والتطبيقات.
   الاستخدام: ITEMS.line(id, نوع) يعطي سطر الأرقام، و ITEMS.open({id, title, img, zip}) يفتح النافذة. */
(function () {
  'use strict';
  var CHANNEL = 'https://www.youtube.com/channel/UC6V8FpZwiLoSbL07uwB2TAg?sub_confirmation=1';
  var S = {}, cur = null, last = null, stars = 0;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var num = function (n) { return Number(n || 0).toLocaleString('en'); };
  var row = function (n) { var r = Math.round(n), s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= r ? 'f' : '') + '">★</i>'; return '<span class="it-st" aria-hidden="true">' + s + '</span>'; };

  var css = '.it-line{display:flex;align-items:center;gap:12px;flex-wrap:wrap;width:100%;margin:8px 0 2px;padding:8px 0 0;border:0;border-top:1px solid rgba(150,145,200,.25);background:none;color:inherit;font:inherit;font-size:.88rem;text-align:start;cursor:pointer}' +
    '.it-line:focus-visible,.it-m button:focus-visible,.it-m a:focus-visible,.it-m input:focus-visible,.it-m textarea:focus-visible{outline:3px solid #ffc23c;outline-offset:2px}' +
    '.it-line b{font-weight:800}.it-line .go{margin-inline-start:auto;text-decoration:underline;text-underline-offset:3px;opacity:.85}' +
    '.it-st{direction:ltr;letter-spacing:1px;white-space:nowrap}.it-st i{font-style:normal;color:rgba(140,135,180,.55)}.it-st i.f{color:#ffb020}' +
    '.it-m{position:fixed;inset:0;z-index:95;display:grid;place-items:center;background:rgba(5,4,18,.78);padding:14px;font-family:Tajawal,Tahoma,sans-serif;direction:rtl}.it-m[hidden]{display:none}' +
    '.it-b{position:relative;width:min(520px,100%);max-height:calc(100dvh - 28px);overflow:auto;background:#17133a;color:#f1f0ff;border:1px solid #3a3478;border-radius:22px;line-height:1.7}' +
    '.it-b>img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:21px 21px 0 0}.it-p{padding:18px 20px 22px}.it-b h3{margin:0 0 4px;font-size:1.35rem;color:#fff}.it-b h4{margin:22px 0 8px;font-size:1.08rem;color:#fff}' +
    '.it-x{position:absolute;top:12px;left:12px;z-index:2;width:40px;height:40px;border-radius:50%;border:0;background:#0d0b1fd9;color:#fff;font-size:1rem;cursor:pointer}' +
    '.it-mut{color:#b9b5e2;font-size:.92rem;margin:0}.it-sub{margin:14px 0;padding:14px;border-radius:16px;background:#241f55}.it-sub p{margin:0 0 10px}' +
    '.it-m .bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:8px 22px;border:0;border-radius:14px;font:inherit;font-weight:800;text-decoration:none;cursor:pointer}' +
    '.it-m .yt{background:#e0002d;color:#fff}.it-m .dw{background:#ffc23c;color:#1b1200;width:100%;font-size:1.08rem}.it-m .sn{background:#6d5ce8;color:#fff}.it-m .bt[disabled]{opacity:.6}' +
    '.it-pick{display:flex;direction:ltr;justify-content:flex-end;gap:2px;margin-bottom:8px}.it-pick button{width:44px;height:44px;border:0;background:none;font-size:1.9rem;line-height:1;color:#57509a;cursor:pointer}.it-pick button.f{color:#ffb020}' +
    '.it-m input,.it-m textarea{width:100%;box-sizing:border-box;margin:0 0 8px;padding:10px 12px;font:inherit;font-size:16px;color:#fff;background:#0f0c2a;border:1px solid #4a4390;border-radius:12px}.it-m textarea{min-height:76px;resize:vertical}' +
    '.it-msg{min-height:1.6em;margin:6px 0 0;font-size:.92rem}.it-r{padding:12px 0;border-top:1px solid #332d6b}.it-r p{margin:2px 0 0;overflow-wrap:anywhere}.it-r small{color:#a9a5d4}' +
    '.it-lb{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var m = document.createElement('div');
  m.className = 'it-m'; m.hidden = true;
  m.innerHTML = '<div class="it-b" role="dialog" aria-modal="true" aria-labelledby="it-t"><button class="it-x" type="button" aria-label="إغلاق">✕</button><img alt="" id="it-img"><div class="it-p">' +
    '<h3 id="it-t"></h3><p class="it-mut" id="it-n"></p>' +
    '<div id="it-d"><div class="it-sub"><p>إذا أعجبك العمل، ادعمني بالاشتراك في القناة. أنشر فيها شرح مشاريع مثل هذا خطوة بخطوة.</p><a class="bt yt" target="_blank" rel="noopener" href="' + CHANNEL + '">▶ اشترك في القناة</a></div>' +
    '<a class="bt dw" id="it-go"></a></div>' +
    '<h4>أضف تقييمك</h4><form id="it-f" novalidate><div class="it-pick" role="group" aria-label="عدد النجوم">' +
    [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-s="' + n + '" aria-label="' + n + ' من 5" aria-pressed="false">★</button>'; }).join('') + '</div>' +
    '<label class="it-lb" for="it-name">اسمك</label><input id="it-name" maxlength="30" placeholder="اسمك" autocomplete="nickname">' +
    '<label class="it-lb" for="it-text">تعليقك</label><textarea id="it-text" maxlength="300" placeholder="تعليقك (اختياري)"></textarea>' +
    '<button class="bt sn" type="submit">نشر التقييم</button><p class="it-msg" id="it-msg" role="status"></p></form>' +
    '<h4>التعليقات</h4><div id="it-l"></div></div></div>';
  document.body.appendChild(m);
  var q = function (s) { return m.querySelector(s); };

  function text(id, kind) {
    var s = S[id]; if (!s) return '<span>…</span>';
    return '<span>' + (kind === 'open' ? 'فُتح <b>' + num(s.dl) + '</b> مرة' : '⬇ <b>' + num(s.dl) + '</b> تحميل') + '</span><span>' +
      (s.count ? row(s.avg) + ' <b>' + s.avg + '</b> (' + num(s.count) + ')' : 'لا تقييمات بعد') + '</span><span class="go">قيّم وعلّق</span>';
  }
  function paint() {
    document.querySelectorAll('[data-it]').forEach(function (e) {
      e.hidden = S._off === true; if (S._off !== true) e.innerHTML = text(e.dataset.it, e.dataset.kind);
    });
    if (cur && S[cur.id]) q('#it-n').innerHTML = S._off === true ? '' : text(cur.id, cur.zip ? '' : 'open').replace(/<span class="go">.*?<\/span>/, '').replace('</span><span>', '</span> · <span>');
  }
  function load() {
    var ids = []; document.querySelectorAll('[data-it]').forEach(function (e) { if (ids.indexOf(e.dataset.it) < 0 && !S[e.dataset.it]) ids.push(e.dataset.it); });
    if (!ids.length) return paint();
    fetch('/api/items?ids=' + ids.join(',')).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { Object.assign(S, j); paint(); }).catch(function () { S._off = true; paint(); });
  }
  function post(b) {
    return fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), keepalive: true })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error); return j; }); });
  }
  /* يُحتسب التحميل مرة واحدة في اليوم لكل متصفح حتى يبقى الرقم صادقاً */
  function hit(id) {
    var k = 'abd-dl-' + id, d = new Date().toISOString().slice(0, 10);
    try { if (localStorage.getItem(k) === d) return; localStorage.setItem(k, d); } catch (e) {}
    post({ id: id, act: 'dl' }).then(function (j) { if (S[id]) { S[id].dl = j.dl; paint(); } }).catch(function () {});
  }
  function list(id) {
    var l = q('#it-l'); l.innerHTML = '<p class="it-mut">جارٍ التحميل…</p>';
    fetch('/api/items?id=' + id).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      if (!cur || cur.id !== id) return;
      S[id] = { dl: j.dl, count: j.count, avg: j.avg }; paint();
      l.innerHTML = j.reviews.length ? j.reviews.map(function (r) {
        return '<div class="it-r"><b>' + esc(r.name) + '</b> ' + row(r.stars) + ' <small>' + new Date(r.at).toLocaleDateString('en-GB') + '</small>' + (r.text ? '<p>' + esc(r.text) + '</p>' : '') + '</div>';
      }).join('') : '<p class="it-mut">لا توجد تعليقات بعد. كن أول من يكتب رأيه.</p>';
    }).catch(function () { l.innerHTML = '<p class="it-mut">تعذّر تحميل التعليقات الآن.</p>'; });
  }
  function pick(n) { stars = n; m.querySelectorAll('[data-s]').forEach(function (b) { b.classList.toggle('f', +b.dataset.s <= n); b.setAttribute('aria-pressed', String(+b.dataset.s === n)); }); }
  function open(o, review) {
    cur = o; last = document.activeElement; pick(0);
    q('#it-t').textContent = o.title; q('#it-img').src = o.img; q('#it-msg').textContent = ''; q('#it-text').value = '';
    q('#it-d').hidden = !o.zip;
    if (o.zip) { var g = q('#it-go'); g.href = o.zip; g.setAttribute('download', ''); g.textContent = '⬇ ' + (o.label || 'تحميل الملف'); }
    m.hidden = false; document.body.style.overflow = 'hidden'; q('.it-b').scrollTop = 0; paint(); list(o.id);
    if (review && o.zip) q('#it-f').scrollIntoView({ block: 'center' });
    q('.it-x').focus({ preventScroll: true });
  }
  function close() { m.hidden = true; cur = null; document.body.style.overflow = ''; if (last) last.focus(); }
  q('.it-x').addEventListener('click', close);
  m.addEventListener('click', function (e) { if (e.target === m) close(); var b = e.target.closest('[data-s]'); if (b) pick(+b.dataset.s); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
  q('#it-go').addEventListener('click', function () { if (cur) hit(cur.id); });
  q('#it-f').addEventListener('submit', function (e) {
    e.preventDefault(); if (!cur) return;
    var id = cur.id, msg = q('#it-msg'), b = q('.sn');
    b.disabled = true; msg.textContent = 'جارٍ النشر…';
    post({ id: id, act: 'review', name: q('#it-name').value, stars: stars, text: q('#it-text').value, vid: window.abdVisit ? abdVisit.id() : '' }).then(function () {
      msg.textContent = 'شكراً لك، نُشر تقييمك.'; q('#it-text').value = ''; pick(0); list(id);
    }).catch(function (x) { msg.textContent = x && x.message && /[\u0600-\u06ff]/.test(x.message) ? x.message : 'تعذّر النشر، حاول مرة أخرى.'; })
      .then(function () { b.disabled = false; });
  });
  window.ITEMS = {
    line: function (id, kind) { return '<button type="button" class="it-line" data-it="' + id + '" data-kind="' + (kind || '') + '"><span>…</span></button>'; },
    open: open, hit: hit, load: load
  };
})();
