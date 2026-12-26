/* visit.js — يسجّل الزيارة للوحة التحكم الخاصة. التفاصيل في صفحة سياسة الخصوصية.
   رقم الزائر عشوائي: يبقى على الجهاز بعد الموافقة في نافذة الترحيب، وقبلها ينتهي بإغلاق الصفحة. */
(function () {
  'use strict';
  if (window.abdVisit || window.top !== window) return;
  var get = function (s, k) { try { return s().getItem(k); } catch (e) { return null; } };
  var set = function (s, k, v) { try { s().setItem(k, v); } catch (e) {} };
  var L = function () { return localStorage; }, S = function () { return sessionStorage; };
  var off = function () { return get(L, 'abd_owner') === '1' || get(L, 'abd_novisit') === '1' || navigator.globalPrivacyControl === true; };
  var id = get(L, 'abd_vid') || get(S, 'abd_vid'), n = 0, spent = 0, from = Date.now(), q = new URLSearchParams(location.search);
  if (!/^[0-9a-f]{32}$/.test(id || '')) id = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  var keep = function () { if (get(L, 'abd-consent') === '1') set(L, 'abd_vid', id); else set(S, 'abd_vid', id); };
  /* XMLHttpRequest لأن بعض النسخ التجريبية تستبدل fetch */
  var send = function (o) {
    o.id = id;
    return new Promise(function (ok, no) {
      var x = new XMLHttpRequest(); x.open('POST', '/api/visit'); x.onerror = no;
      x.onload = function () { var d = {}; try { d = JSON.parse(x.responseText); } catch (e) {} ok({ ok: x.status === 200, d: d }); };
      x.send(JSON.stringify(o));
    });
  };
  window.abdVisit = {
    id: function () { return off() ? '' : id; },
    consent: function () { if (!off()) keep(); },
    stop: function () { n = 0; set(L, 'abd_novisit', '1'); var r = send({ del: true }); try { localStorage.removeItem('abd_vid'); sessionStorage.removeItem('abd_vid'); } catch (e) {} return r; }
  };
  if (q.get('me') === 'abd') set(L, 'abd_owner', '1');
  if (off() || navigator.webdriver) return;
  keep();
  var ref = '';
  try { var u = new URL(document.referrer); if (u.host !== location.host) ref = u.host.replace(/^www\./, ''); } catch (e) {}
  send({
    path: location.pathname.replace(/(index)?(\.html)?$/, '') || '/', ref: ref, src: q.get('utm_source') || (q.has('fbclid') ? 'facebook' : q.has('ttclid') ? 'tiktok' : q.has('igsh') ? 'instagram' : ''),
    lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, scr: screen.width + 'x' + screen.height, old: get(L, 'abd_seen') === '1'
  }).then(function (r) { n = r.d.n || 0; }).catch(function () {});
  var leave = function () {
    if (!from) return;
    spent += Date.now() - from; from = 0;
    if (n) navigator.sendBeacon('/api/visit', JSON.stringify({ id: id, n: n, sec: spent / 1000 }));
  };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') from = Date.now(); else leave(); });
  addEventListener('pagehide', leave);
  addEventListener('pageshow', function () { if (!from) from = Date.now(); });
})();
