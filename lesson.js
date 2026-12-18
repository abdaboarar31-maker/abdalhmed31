/* lesson.js — المحرر المباشر وزر النسخ في صفحات الدروس */
(function () {
  var t = document.getElementById('t'), f = document.getElementById('f'), cp = document.getElementById('cp'), timer;
  function run() {
    f.srcdoc = '<!DOCTYPE html><base href="' + location.origin + '/"><body dir="rtl" style="margin:12px;font-family:Tahoma,sans-serif">' + t.value;
  }
  t.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 300); });
  run();
  cp.addEventListener('click', function () {
    navigator.clipboard.writeText(document.getElementById('src').textContent).then(function () {
      cp.textContent = 'تم النسخ';
      setTimeout(function () { cp.textContent = 'نسخ'; }, 1600);
    });
  });
})();
