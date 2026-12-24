// اختصار لاختيار العناصر
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// 1) الوضع الليلي والنهاري، ويُحفظ اختيارك
const themeBtn = $('#themeBtn');
if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');
const setIcon = () => themeBtn.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
setIcon();
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
  setIcon();
});

// 2) قائمة الجوال
$('#menuBtn').addEventListener('click', () => $('#nav').classList.toggle('open'));
$$('#nav a').forEach((a) => a.addEventListener('click', () => $('#nav').classList.remove('open')));

// 3) كتابة المسمّى الوظيفي حرفاً حرفاً
const words = ['مواقع', 'متاجر', 'تطبيقات ويب'];
let w = 0, c = 0, del = false;
function type() {
  const word = words[w];
  $('#typed').textContent = word.slice(0, c);
  if (!del && c < word.length) c++;
  else if (del && c > 0) c--;
  else { del = !del; if (!del) w = (w + 1) % words.length; setTimeout(type, 900); return; }
  setTimeout(type, del ? 60 : 120);
}
type();

// 4) العدّادات
function count(el) {
  const end = +el.dataset.count;
  let n = 0;
  const step = () => { n++; el.textContent = n; if (n < end) setTimeout(step, 1200 / end); };
  step();
}
$$('[data-count]').forEach(count);

// 5) ظهور الأقسام عند النزول
const io = new IntersectionObserver((list) => {
  list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
$$('.reveal').forEach((s) => io.observe(s));

// 6) تصفية الأعمال
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  $$('#filters button').forEach((x) => x.classList.toggle('on', x === b));
  $$('.work').forEach((card) => {
    card.classList.toggle('hide', b.dataset.f !== 'all' && card.dataset.cat !== b.dataset.f);
  });
});

// 7) تمييز رابط القسم الحالي وزر الصعود
const sections = $$('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach((s) => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
  $$('#nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  $('#toTop').classList.toggle('show', scrollY > 500);
});
$('#toTop').addEventListener('click', () => scrollTo({ top: 0 }));

// 8) نموذج التواصل مع التحقق من الحقول
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  let msg = '';
  [...f.elements].forEach((el) => el.classList && el.classList.remove('bad'));
  if (f.fullname.value.trim().length < 2) { msg = 'اكتب اسمك (حرفان على الأقل).'; f.fullname.classList.add('bad'); }
  else if (!/^\S+@\S+\.\S+$/.test(f.email.value)) { msg = 'اكتب بريداً إلكترونياً صحيحاً.'; f.email.classList.add('bad'); }
  else if (f.msg.value.trim().length < 10) { msg = 'الرسالة قصيرة جداً.'; f.msg.classList.add('bad'); }
  $('#err').textContent = msg;
  if (msg) return;
  // هنا تربط النموذج بخدمة إرسال (مثل Formspree) لتصلك الرسائل على بريدك
  f.reset();
  toast('✅ وصلت رسالتك، شكراً لك!');
});

$('#year').textContent = new Date().getFullYear();
