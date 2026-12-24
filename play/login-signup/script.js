// ملاحظة: هذه واجهة أمامية فقط. لا تحفظ كلمات المرور في المتصفح أبداً.
// لتعمل فعلياً، اربطها بخادم أو بخدمة مثل Firebase أو Supabase.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const texts = {
  login: ['أهلاً بعودتك!', 'سجّل دخولك لتتابع من حيث توقفت.'],
  signup: ['انضم إلينا', 'أنشئ حسابك المجاني في أقل من دقيقة.'],
  forgot: ['لا تقلق', 'سنساعدك على استعادة حسابك.']
};

// التنقل بين النماذج
function show(id) {
  $$('.form, .done').forEach((f) => f.classList.toggle('on', f.id === id));
  $$('.tab').forEach((t) => t.classList.toggle('on', t.dataset.tab === id));
  $('.tabs').classList.toggle('second', id === 'signup');
  $('.tabs').classList.toggle('hide', id === 'forgot' || id === 'done');
  if (texts[id]) { $('#sideTitle').textContent = texts[id][0]; $('#sideText').textContent = texts[id][1]; }
  $$('.msg').forEach((m) => m.textContent = '');
  $$('.field').forEach((f) => f.classList.remove('bad'));
}
$$('.tab').forEach((t) => t.addEventListener('click', () => show(t.dataset.tab)));
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); show(g.dataset.go); }
});

// إظهار وإخفاء كلمة المرور
$$('.eye').forEach((b) => b.addEventListener('click', () => {
  const i = b.parentElement.querySelector('input');
  i.type = i.type === 'password' ? 'text' : 'password';
  b.classList.toggle('on', i.type === 'text');
}));

// قوة كلمة المرور
function strength(p) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}
$('#s-pass').addEventListener('input', (e) => {
  const s = strength(e.target.value);
  const look = [['0%', ''], ['25%', '#e5484d'], ['50%', '#f5a524'], ['75%', '#3b82f6'], ['100%', '#12a150']][s];
  $('#meter').style.width = look[0];
  $('#meter').style.background = look[1];
  const words = ['استخدم 8 أحرف على الأقل، مع رقم وحرف كبير.', 'ضعيفة', 'متوسطة', 'جيدة', 'قوية جداً 💪'];
  $('#hint').textContent = e.target.value ? 'قوة كلمة المرور: ' + words[s] : words[0];
  $('#hint').classList.toggle('good', s >= 3);
});

// أدوات التحقق
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
function fail(form, input, text) {
  form.querySelector('.msg').textContent = text;
  if (input) { input.closest('.field')?.classList.add('bad'); input.focus(); }
  $('#card').classList.remove('shake'); void $('#card').offsetWidth; $('#card').classList.add('shake');
  return false;
}
function busy(form, then) {
  const b = form.querySelector('.btn');
  b.classList.add('load'); b.disabled = true;
  setTimeout(() => { b.classList.remove('load'); b.disabled = false; then(); }, 1200);
}
function done(title, text) {
  $('#doneTitle').textContent = title;
  $('#doneText').textContent = text;
  show('done');
}
$$('.field input').forEach((i) => i.addEventListener('input', () => i.closest('.field').classList.remove('bad')));

// تسجيل الدخول
$('#login').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (!isEmail(f.email.value)) return fail(f, f.email, 'اكتب بريداً إلكترونياً صحيحاً.');
  if (f.pass.value.length < 6) return fail(f, f.pass, 'كلمة المرور قصيرة.');
  busy(f, () => { done('تم تسجيل الدخول', 'مرحباً بك من جديد 👋'); f.reset(); });
});

// إنشاء حساب
$('#signup').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.fullname.value.trim().length < 2) return fail(f, f.fullname, 'اكتب اسمك الكامل.');
  if (!isEmail(f.email.value)) return fail(f, f.email, 'اكتب بريداً إلكترونياً صحيحاً.');
  if (strength(f.pass.value) < 3) return fail(f, f.pass, 'اختر كلمة مرور أقوى.');
  if (f.pass.value !== f.pass2.value) return fail(f, f.pass2, 'كلمتا المرور غير متطابقتين.');
  if (!f.terms.checked) return fail(f, null, 'يجب الموافقة على الشروط والأحكام.');
  const name = f.fullname.value.trim().split(' ')[0];
  busy(f, () => {
    done('تم إنشاء حسابك', 'أهلاً بك يا ' + name + '! يمكنك الآن تسجيل الدخول.');
    f.reset(); $('#meter').style.width = '0';
  });
});

// نسيت كلمة المرور
$('#forgot').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (!isEmail(f.email.value)) return fail(f, f.email, 'اكتب بريداً إلكترونياً صحيحاً.');
  busy(f, () => { done('تحقّق من بريدك', 'إن كان البريد مسجلاً لدينا فستصلك رسالة خلال دقائق.'); f.reset(); });
});

// أزرار الدخول بالحسابات الأخرى (للعرض فقط)
$$('.soc').forEach((b) => b.addEventListener('click', () => {
  $('#login .msg').textContent = 'الدخول عبر ' + b.dataset.soc + ' يحتاج إلى ربط بخدمة خارجية.';
}));
