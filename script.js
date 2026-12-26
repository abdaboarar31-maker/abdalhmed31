(function () {
/* ===== الإعدادات: تُقرأ من config.js (مكان واحد لكل الموقع) ===== */
const SITE = window.SITE || {};
const CONFIG = {
  channelUrl: 'https://www.youtube.com/channel/' + (SITE.channelId || ''),
  email: SITE.email || '',
  ytApiKey: SITE.ytApiKey || '',
  channelId: SITE.channelId || '',
  counterKey: SITE.counterKey || 'abd-abu-arar-site',
  statsOverride: SITE.statsOverride || null
};

/* الفيديوهات من ملف videos-data.js */
const VIDEOS = (typeof VIDEO_LIST !== 'undefined' && Array.isArray(VIDEO_LIST)) ? VIDEO_LIST : [];
const HOME_COUNT = 3;

const PATH = [
  { t: 'HTML', d: 'هيكل الصفحة والوسوم الأساسية', ok: true },
  { t: 'CSS', d: 'الألوان والتنسيق والتصميم', ok: true },
  { t: 'JavaScript', d: 'التفاعل والحركة', ok: true },
  { t: 'انشر موقعك', d: 'انشره على الإنترنت مجاناً', ok: true }
];

const QUIZ = [
  { q: 'أي وسم نستخدمه للعنوان الرئيسي في الصفحة؟', o: ['<h1>', '<p>', '<a>'], a: 0 },
  { q: 'أي وسم يُنشئ رابطاً؟', o: ['<img>', '<a>', '<div>'], a: 1 },
  { q: 'ما هي HTML؟', o: ['لغة ترميز تبني هيكل صفحات الويب', 'لغة لإدارة قواعد البيانات', 'برنامج لتعديل الصور'], a: 0 }
];

const STARTER = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<style>
  body{font-family:sans-serif;text-align:center;padding:30px;background:#fff7f0}
  h1{color:#ff6a2b}
  button{padding:10px 22px;border:0;border-radius:10px;background:#ff6a2b;color:#fff;font-size:1rem;cursor:pointer}
</style>
</head>
<body>
  <h1>أهلاً يا عالم!</h1>
  <p>هذا أول موقع لي بلغة HTML</p>
  <button onclick="alert('أحسنت!')">اضغط هنا</button>
</body>
</html>`;

/* ===== الترجمات ===== */
const T = {
  ar: { name: 'العربية', dir: 'rtl', title: 'Abd Code — تعلّم HTML بالعربي',
    nav_videos: 'الفيديوهات', nav_play: 'جرّب بنفسك', nav_path: 'المسار', nav_store: 'المتجر', nav_quiz: 'اختبار', nav_about: 'عنّي', nav_contact: 'تواصل',
    subscribe: '▶ اشترك', sub_big: 'اشترك في قناتي على اليوتيوب', nav_home: 'الرئيسية', dl_count: 'تحميل', h1: 'تعلّم تصميم المواقع بـ <span class="grad">HTML</span> من الصفر', badge: '🔥 مجاني · بالعربي · للمبتدئين', stats_title: '📊 أرقام القناة والموقع', live_total: 'زائر زار الموقع', live_today: 'اليوم', live_none: 'كن أول زائر اليوم 👋', lead: 'شرح مبسّط باللغة العربية، خطوة بخطوة، مع تجارب حيّة تنفّذها بنفسك.',
    watch: '▶ شاهد أول فيديو', tryit: 'جرّب الكود الآن', goal: '🎯 هدفنا: زوّار حقيقيون', visitor: 'زائر',
    st_subs: 'مشترك', st_views: 'مشاهدة', st_vids: 'فيديو', sec_videos: 'الفيديوهات', sec_play: 'جرّب بنفسك',
    play_hint: 'عدّل الكود وشاهد النتيجة فوراً. لا يُحفظ أي شيء، فجرّب بحرية.', code: 'الكود', result: 'النتيجة', copy: 'نسخ', reset: 'إعادة',
    sec_path: 'مسار التعلّم', sec_quiz: 'اختبر نفسك', sec_about: 'عنّي',
    about: 'أنا صاحب <b>Abd Code</b>، أشرح تصميم المواقع بلغة HTML باللغة العربية وبأسلوب مبسّط، ليتمكّن أي شخص من البدء من الصفر وبناء موقعه الأول.',
    sec_contact: 'تواصل معي', lbl_name: 'اسمك', lbl_msg: 'رسالتك', send: 'إرسال', ytbtn: '▶ قناتي على اليوتيوب', foot_tag: 'تعلّم HTML بالعربي',
    how_t: 'كيف تبدأ؟', how_s: 'ثلاث خطوات فقط وتصبح جاهزاً.', how1_t: 'شاهد الدرس', how1_d: 'فيديو منظّم يشرح الفكرة من الصفر ودون تعقيد.', how2_t: 'حمّل الكود وجرّب', how2_d: 'أسفل كل فيديو زر تحميل؛ عدّل الكود وشاهد النتيجة فوراً.', how3_t: 'ابنِ موقعك', how3_d: 'اختر تصميماً جاهزاً أو مشروعاً من المتجر وطوّره كما تحب.',
    why_t: 'لماذا Abd Code؟', why1_t: 'مجاني', why1_d: 'الشروحات والتجارب الحيّة مجانية للجميع.', why2_t: 'بالعربية وبأسلوب بسيط', why2_d: 'شرح خطوة بخطوة بلغة واضحة وقريبة منك.', why3_t: 'أكواد جاهزة', why3_d: 'حمّل ملفات الكود وجرّبها بنفسك.', why4_t: 'جرّب مباشرة', why4_d: 'محرر حيّ داخل الموقع دون الحاجة إلى تثبيت أي برنامج.',
    faq_t: 'أسئلة شائعة', fq1_q: 'هل الشروحات مجانية؟', fq1_a: 'نعم، الشروحات والتجارب الحيّة مجانية، ويضم المتجر مشاريع وقوالب مدفوعة اختيارية.', fq2_q: 'ماذا أحتاج لأبدأ؟', fq2_a: 'جهاز واتصال بالإنترنت فقط. يمكنك تجربة الكود مباشرة من قسم «جرّب بنفسك» دون تثبيت أي برنامج.', fq3_q: 'أين أجد ملفات الكود؟', fq3_a: 'يوجد زر تحميل أسفل كل فيديو، وكذلك في صفحة «أكواد جاهزة».', fq4_q: 'كيف أتواصل معك؟', fq4_a: 'عبر نموذج التواصل أسفل الصفحة، وستصلني رسالتك مباشرة على بريدي الإلكتروني.',
    ct_h: 'لنتحدّث 👋', ct_p: 'هل لديك سؤال أو فكرة؟ اكتب رسالتك وستصلني مباشرة.', ct_1: 'اقتراح فيديو جديد', ct_2: 'سؤال عن منتج في المتجر', ct_3: 'مشكلة في الكود',
    credit: 'تصميم وتطوير: <b>Abd Code</b>',
    rights: '© {y} Abd Code — جميع الحقوق محفوظة. يُمنع نسخ المحتوى أو إعادة نشره دون إذن خطي.',
    c_title: 'أهلاً وسهلاً 👋', c_text: 'نسجّل بيانات الزيارة لتحسين الموقع: المدينة ونوع الجهاز والصفحات ومصدر الوصول. بضغطك «موافق» نتعرّف على جهازك عند عودتك. التفاصيل في سياسة الخصوصية.',
    c_ok: 'موافق', c_no: 'لا، شكراً', thanks: 'شكراً لك! أهلاً بك 🙌',
    sent: 'وصلت رسالتك، شكراً لك!', fill: 'اكتب اسمك ورسالتك أولاً', fail: 'تعذّر إرسال الرسالة، حاول مرة أخرى بعد قليل',
    yt_open: 'افتح على يوتيوب', dl: '⬇️ حمّل ملف الكود', all_videos: 'شاهد جميع الفيديوهات', soon: 'قريباً', premieres: 'ينزل',
    avail: 'متوفر', q_n: 'سؤال {a} من {b}', q_next: 'السؤال التالي', q_res: 'اعرض النتيجة', q_again: 'أعد الاختبار',
    q_best: 'ممتاز! أنت جاهز للدرس التالي 🔥', q_mid: 'اقتربت كثيراً. راجع الفيديو وحاول مرة أخرى.', q_low: 'لا بأس، ابدأ من الفيديو الأول وستتعلّم.',
    toast_reset: 'أُعيد الكود الأصلي', toast_copy: 'تم نسخ الكود', channel_missing: 'أضف معرّف القناة في ملف config.js' },
  en: { name: 'English', dir: 'ltr', title: 'Abd Code — Learn HTML',
    nav_videos: 'Videos', nav_play: 'Playground', nav_path: 'Roadmap', nav_store: 'Store', nav_quiz: 'Quiz', nav_about: 'About', nav_contact: 'Contact',
    subscribe: '▶ Subscribe', sub_big: 'Subscribe to my YouTube channel', nav_home: 'Home', dl_count: 'downloads', h1: 'Learn web design with <span class="grad">HTML</span> from scratch', badge: '🔥 Free · Arabic · Beginner-friendly', stats_title: '📊 My channel & site in numbers', live_total: 'visitors so far', live_today: 'today', live_none: 'Be the first visitor today 👋', lead: 'Simple, step-by-step lessons with live experiments you try yourself.',
    watch: '▶ Watch the first video', tryit: 'Try the code now', goal: '🎯 Our goal: real visitors', visitor: 'visitors',
    st_subs: 'subscribers', st_views: 'views', st_vids: 'videos', sec_videos: 'Videos', sec_play: 'Try it yourself',
    play_hint: 'Edit the code and see the result instantly. Nothing is saved, so experiment freely.', code: 'Code', result: 'Result', copy: 'Copy', reset: 'Reset',
    sec_path: 'Learning roadmap', sec_quiz: 'Test yourself', sec_about: 'About',
    about: "I run <b>Abd Code</b>. I teach web design with HTML in a simple way, so anyone can start from zero and build their first site.",
    sec_contact: 'Contact me', lbl_name: 'Your name', lbl_msg: 'Your message', send: 'Send', ytbtn: '▶ My YouTube channel', foot_tag: 'Learn HTML',
    how_t: 'How to start?', how_s: 'Just three steps and you are ready.', how1_t: 'Watch the lesson', how1_d: 'A well-organized video that explains the idea from zero.', how2_t: 'Download the code and try', how2_d: 'Every video has a download button. Edit the code and see the result instantly.', how3_t: 'Build your site', how3_d: 'Take a ready design or a project from the store and make it yours.',
    why_t: 'Why Abd Code?', why1_t: 'Free', why1_d: 'The lessons and live experiments are free for everyone.', why2_t: 'Simple Arabic', why2_d: 'Step-by-step lessons in a language close to you.', why3_t: 'Ready code', why3_d: 'Download the code files and try them yourself.', why4_t: 'Try it live', why4_d: 'A live editor on the site, no software to install.',
    faq_t: 'FAQ', fq1_q: 'Are the lessons free?', fq1_a: 'Yes, the lessons and live experiments are free. The store has optional paid projects and templates.', fq2_q: 'What do I need to start?', fq2_a: 'Just a device and internet. You can try code right away in the Playground, no software needed.', fq3_q: 'Where do I find the code files?', fq3_a: 'Under every video there is a download button, and also on the Ready Codes page.', fq4_q: 'How can I contact you?', fq4_a: 'Use the contact form at the bottom of the page. Your message reaches me directly by email.',
    ct_h: "Let's talk 👋", ct_p: 'Have a question or an idea? Write your message and it reaches me directly.', ct_1: 'Suggest a new video', ct_2: 'Question about a store product', ct_3: 'A problem with code',
    credit: 'Designed & developed by <b>Abd Code</b>',
    rights: '© {y} Abd Code. All rights reserved. Copying or republishing the content (tutorials, books, designs) without written permission is prohibited.',
    c_title: 'Welcome 👋', c_text: 'We log visit details to improve the site: city, device type, pages and referrer. If you agree, we recognise your device when you return. See the privacy policy.',
    c_ok: 'I agree', c_no: 'No, thanks', thanks: 'Thank you! Welcome 🙌',
    sent: 'Message sent, thank you!', fill: 'Please enter your name and message', fail: "Couldn't send, please try again soon",
    yt_open: 'Open on YouTube', dl: '⬇️ Download the code', all_videos: 'Watch all videos', soon: 'Coming soon', premieres: 'Premieres',
    avail: 'Available', q_n: 'Question {a} of {b}', q_next: 'Next question', q_res: 'See result', q_again: 'Retake quiz',
    q_best: "Excellent! You're ready for the next lesson 🔥", q_mid: 'Very close. Rewatch the video and try again.', q_low: 'No worries, start from the first video and you will learn.',
    toast_reset: 'Original code restored', toast_copy: 'Code copied', channel_missing: 'Add your channel link at the top of script.js' }
};
const EN = {
  path: [{ t: 'HTML', d: 'Page structure and core tags' }, { t: 'CSS', d: 'Colors, styling and layout' },
         { t: 'JavaScript', d: 'Interaction and motion' }, { t: 'Publish your site', d: 'Put it online for free' }],
  quiz: [{ q: 'Which tag is used for the main heading?', o: ['<h1>', '<p>', '<a>'] },
         { q: 'Which tag creates a link?', o: ['<img>', '<a>', '<div>'] },
         { q: 'What is HTML?', o: ['A markup language that builds the structure of web pages', 'A language for managing databases', 'A photo editing program'] }]
};

let LANG = 'ar';
try { LANG = localStorage.getItem('abd-lang') || 'ar'; } catch (e) {}
if (!T[LANG]) LANG = 'ar';
const t = k => (T[LANG] && T[LANG][k]) || T.ar[k] || k;

PATH.forEach((p, i) => { p.L = { ar: { t: p.t, d: p.d }, en: EN.path[i] }; });
QUIZ.forEach((q, i) => { q.L = { ar: { q: q.q, o: q.o }, en: EN.quiz[i] }; });

/* ===== أدوات ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* videos-data.js ممكن يكون معرّف isSoon و soonWhen، فنستخدمهم إذا موجودين */
const soonCheck = typeof isSoon === 'function' ? isSoon : (v => !!v.soon);
const soonText = typeof soonWhen === 'function'
  ? (v => soonWhen(v, LANG))
  : (v => { const w = v.when || ''; return typeof w === 'object' ? (w[LANG] || w.ar || '') : w; });

function toast(msg) {
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ===== أرقام منسّقة + عدّاد التحميلات ===== */
function fmtNum(n) { return new Intl.NumberFormat(LANG === 'ar' ? 'ar-u-nu-latn' : LANG).format(n); }
function fmtShort(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}
function setNum(el, n) {
  if (!el) return;
  if (n == null) { el.textContent = '—'; return; }
  const f = el.id === 'stViews' ? fmtShort : fmtNum;
  if (reduced || el.dataset.v === String(n)) { el.textContent = f(n); el.dataset.v = n; return; }
  el.dataset.v = n;
  const t0 = performance.now(), dur = 1100;
  (function step(now) {
    const p = Math.min(1, ((now || t0) - t0) / dur);
    el.textContent = f(Math.round(n * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
const DL = {};
const dlKey = v => 'dl-' + String(v.id || v.code || 'x').replace(/[^A-Za-z0-9_-]/g, '-').slice(0, 55);
const dlLabel = k => DL[k] > 0 ? '⬇ ' + fmtNum(DL[k]) + ' ' + t('dl_count') : '';
async function dlCall(op, k) {
  try {
    const r = await fetch('https://abacus.jasoncameron.dev/' + op + '/' + CONFIG.counterKey + '/' + k);
    return r.ok ? (await r.json()).value : (r.status === 404 ? 0 : null);
  } catch (e) { return null; }
}
function loadDlCounts() {
  $$('[data-dlc]').forEach(async el => {
    const k = el.dataset.dlc;
    if (DL[k] == null) { const n = await dlCall('get', k); if (n != null) DL[k] = n; }
    el.textContent = dlLabel(k);
  });
}
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-dl]'); if (!a) return;
  const k = a.dataset.dl, n = await dlCall('hit', k);
  if (n != null) { DL[k] = n; $$('[data-dlc="' + k + '"]').forEach(el => { el.textContent = dlLabel(k); }); }
});

/* الوضع الفاتح/الداكن والقائمة يتولاهما layout.js */

/* ===== روابط القناة ===== */
const channelLink = CONFIG.channelUrl
  ? CONFIG.channelUrl + (CONFIG.channelUrl.includes('?') ? '&' : '?') + 'sub_confirmation=1' : '';
$$('[data-channel]').forEach(a => {
  if (channelLink) { a.href = channelLink; a.target = '_blank'; a.rel = 'noopener'; }
  else a.addEventListener('click', e => { e.preventDefault(); toast(t('channel_missing')); });
});

/* ===== الكود اللي بينكتب ===== */
const TYPED = `<!DOCTYPE html>
<html lang="ar">
<head>
  <title>Abd Code</title>
</head>
<body>
  <h1>Abd Code</h1>
  <p>تعلّم HTML بالعربي</p>
</body>
</html>`;
const hl = s => esc(s).replace(/(&lt;\/?[a-z0-9!]+)/gi, '<span class="t">$1</span>');
const CUR = '<span class="cur"></span>';
if (reduced) $('#typed').innerHTML = hl(TYPED);
else {
  let ti = 0;
  const timer = setInterval(() => {
    ti++;
    $('#typed').innerHTML = hl(TYPED.slice(0, ti)) + CUR;
    if (ti >= TYPED.length) clearInterval(timer);
  }, 38);
}

/* ===== الفيديوهات ===== */
function renderVideos(){
  const grid = $('#vgrid'); if (!grid) return;
  grid.innerHTML = VIDEOS.slice(0, HOME_COUNT).map((v, i) => soonCheck(v) ? `
    <article class="vcard soon">
      <div class="thumb"><span class="ph">⏳</span><span class="soon-b">${t('soon')}</span></div>
      <div class="vinfo"><h3>${esc(v.title || '')}</h3><p>${esc(v.desc || '')}</p>
        <span class="btn small dl off">${t('premieres')} ${esc(soonText(v))}</span></div>
    </article>` : `
    <article class="vcard">
      <button class="thumbbtn" data-v="${i}" type="button" aria-label="${esc(v.title || '')}">
        <div class="thumb">${v.id
          ? `<img src="https://i.ytimg.com/vi/${esc(v.id)}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'">`
          : `<span class="ph">&lt;/&gt;</span>`}
          <span class="play-b">▶</span>${v.dur ? `<em>${esc(v.dur)}</em>` : ''}
        </div>
      </button>
      <div class="vinfo"><h3>${esc(v.title || '')}</h3><p>${esc(v.desc || '')}</p>
        ${v.code ? `<a class="btn small dl" data-dl="${dlKey(v)}" href="${esc(v.code)}" ${/^https?:/.test(v.code) ? 'target="_blank" rel="noopener"' : 'download'}>${t('dl')}</a><span class="dlc" data-dlc="${dlKey(v)}">${dlLabel(dlKey(v))}</span>` : ''}</div>
    </article>`).join('');
  loadDlCounts();
}
$('#vgrid').addEventListener('click', e => {
  const c = e.target.closest('[data-v]'); if (c) openVideo(+c.dataset.v);
});
const wf = $('#watchFirst');
if (wf) wf.addEventListener('click', () => {
  if (!VIDEOS.length) return;
  openVideo(Math.max(0, VIDEOS.findIndex(v => v.first)));
});

function openVideo(i) {
  const v = VIDEOS[i]; if (!v) return;
  $('#mt').textContent = v.title || '';
  $('#md').textContent = v.desc || '';
  $('#mplayer').innerHTML = v.id
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0" title="${esc(v.title || '')}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
    : `<div class="noid">...</div>`;
  $('#ml').innerHTML = v.id
    ? `<a class="btn small" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener">${t('yt_open')}</a>` : '';
  if (v.code) $('#ml').innerHTML += ` <a class="btn small ghost" data-dl="${dlKey(v)}" href="${esc(v.code)}" ${/^https?:/.test(v.code) ? 'target="_blank" rel="noopener"' : 'download'}>${t('dl')}</a> <span class="dlc" data-dlc="${dlKey(v)}">${dlLabel(dlKey(v))}</span>`;
  loadDlCounts();
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeVideo() {
  $('#modal').hidden = true;
  $('#mplayer').innerHTML = '';
  document.body.style.overflow = '';
}
$('#mclose').addEventListener('click', closeVideo);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeVideo(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeVideo();
});

/* ===== المحرر الحي ===== */
const code = $('#code'), prev = $('#preview');
code.value = STARTER;
let pt;
const run = () => { prev.srcdoc = code.value; };
code.addEventListener('input', () => { clearTimeout(pt); pt = setTimeout(run, 250); });
$('#reset').addEventListener('click', () => { code.value = STARTER; run(); toast(t('toast_reset')); });
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(code.value); }
  catch (e) { code.select(); document.execCommand('copy'); }
  toast(t('toast_copy'));
});
run();

/* ===== المسار ===== */
function renderPath() {
  $('#pathList').innerHTML = PATH.map((p, i) => `
    <li class="step ${p.ok ? 'done' : ''}"><b class="n">${i + 1}</b>
      <div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>
      <span class="state">${p.ok ? t('avail') : t('soon')}</span></li>`).join('');
}

/* ===== الاختبار ===== */
let qi = 0, score = 0, locked = false;
function renderQuiz() {
  const box = $('#quizBox');
  if (qi >= QUIZ.length) {
    const m = score === QUIZ.length ? t('q_best') : score >= 2 ? t('q_mid') : t('q_low');
    box.innerHTML = `<div class="result"><div class="big">${score}/${QUIZ.length}</div><p>${m}</p><button class="btn" id="qre" type="button">${t('q_again')}</button></div>`;
    return;
  }
  const q = QUIZ[qi]; locked = false;
  box.innerHTML = `<div class="qmeta">${t('q_n').replace('{a}', qi + 1).replace('{b}', QUIZ.length)}</div><h3>${esc(q.q)}</h3>
    <div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}" type="button" dir="auto">${esc(o)}</button>`).join('')}</div>
    <div class="qfoot"><button class="btn small" id="qnext" type="button" hidden>${qi === QUIZ.length - 1 ? t('q_res') : t('q_next')}</button></div>`;
}
$('#quizBox').addEventListener('click', e => {
  const opt = e.target.closest('.opt');
  if (opt && !locked) {
    locked = true;
    const pick = +opt.dataset.i, right = QUIZ[qi].a;
    if (pick === right) score++;
    $$('.opt').forEach((b, i) => { if (i === right) b.classList.add('ok'); else if (i === pick) b.classList.add('bad'); });
    $('#qnext').hidden = false;
    return;
  }
  if (e.target.id === 'qnext') { qi++; renderQuiz(); }
  if (e.target.id === 'qre') { qi = 0; score = 0; renderQuiz(); }
});

/* ===== عدّاد الزوار ===== */
let visitors = null, today = null;
const dayKey = 'd-' + new Date().toISOString().slice(0, 10);
function renderGoal() {
  setNum($('#stVisit'), visitors);
  const el = $('#liveTxt'); if (!el) return;
  if (visitors == null) { el.textContent = '…'; return; }
  el.textContent = today > 0 ? t('live_today') + ': ' + fmtNum(today) : t('live_none');
}
async function counter() {
  /* كل زيارة تُحتسب تلقائياً في قاعدة الموقع: الزائر مرة واحدة، وزائر اليوم مرة في اليوم */
  const D = new Date().toISOString().slice(0, 10);
  let isNew = true, isDay = true, me = false;
  try {
    /* صاحب الموقع يفتح abdcd.com/?me=abd مرة واحدة على كل جهاز فلا تُحتسب زياراته */
    if (new URLSearchParams(location.search).get('me') === 'abd') localStorage.setItem('abd_owner', '1');
    me = localStorage.getItem('abd_owner') === '1';
    isNew = !localStorage.getItem('abd_seen'); isDay = localStorage.getItem('abd_day') !== D;
  } catch (e) {}
  try {
    const r = me ? await fetch('/api/stats') : await fetch('/api/stats?page=home', { method: 'POST', body: JSON.stringify({ new: isNew, day: isDay }) });
    if (r.ok) {
      const d = await r.json(); visitors = d.visitors; today = d.today;
      try { localStorage.setItem('abd_seen', '1'); localStorage.setItem('abd_day', D); } catch (e) {}
    }
  } catch (e) {}
  renderGoal();
}
function accept() {
  try { localStorage.setItem('abd-consent', '1'); } catch (e) {}
  if (window.abdVisit) abdVisit.consent();
  $('#cmodal').hidden = true; toast(t('thanks'));
}
function decline() {
  try { sessionStorage.setItem('abd-skip', '1'); } catch (e) {}
  $('#cmodal').hidden = true;
}
$('#cok').addEventListener('click', accept);
$('#cno').addEventListener('click', decline);
{
  let c = null, s = null;
  try { c = localStorage.getItem('abd-consent'); s = sessionStorage.getItem('abd-skip'); } catch (e) {}
  counter();
  if (c !== '1' && !s) setTimeout(() => { $('#cmodal').hidden = false; }, 700);
}

/* ===== إحصائيات يوتيوب الحقيقية ===== */
let ST = {};
let statsDone = false;
function renderStats() {
  [['#stSubs', 'subs'], ['#stViews', 'views'], ['#stVids', 'vids']].forEach(([sel, k]) => {
    const el = $(sel); if (!el) return;
    setNum(el, ST[k]);
    /* إذا لم يصل الرقم من يوتيوب يُخفى مربعه بدلاً من عرض «—» */
    el.parentElement.hidden = statsDone && ST[k] == null;
  });
}
async function loadStats() {
  const cacheKey = 'abd-yt-stats';
  try {
    const c = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if (c && Date.now() - c.t < 30 * 60 * 1000) ST = c.s;
  } catch (e) {}
  if (!ST.views && CONFIG.ytApiKey && !/ضع_/.test(CONFIG.ytApiKey)) {
    try {
      const r = await fetch('https://www.googleapis.com/youtube/v3/channels?part=statistics&id=' + CONFIG.channelId + '&key=' + CONFIG.ytApiKey);
      const j = await r.json();
      if (j.error) console.warn('YouTube API:', j.error.message);
      const s = j.items[0].statistics;
      ST = { subs: s.hiddenSubscriberCount ? null : +s.subscriberCount, views: +s.viewCount, vids: +s.videoCount };
      try { localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), s: ST })); } catch (e) {}
    } catch (e) {}
  }
  if (CONFIG.statsOverride && !ST.views) ST = CONFIG.statsOverride;
  statsDone = true;
  renderStats();
}

/* ===== رسائل التواصل ===== */
$('#cform').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('#cname').value.trim(), msg = $('#cmsg').value.trim();
  if (!name || !msg) return toast(t('fill'));
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + CONFIG.email, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, message: msg, _subject: 'رسالة جديدة من موقعك: ' + name })
    });
    if (!r.ok) throw 0;
    $('#cform').reset(); toast(t('sent'));
  } catch (err) { toast(t('fail')); }
});

/* ===== تطبيق اللغة ===== */
function applyLang(l) {
  LANG = l;
  try { localStorage.setItem('abd-lang', l); } catch (e) {}
  const d = document.documentElement; d.lang = l; d.dir = T[l].dir; document.title = T[l].title;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml).replace('{y}', new Date().getFullYear()); });
  $$('main [data-en]').forEach(el => { if (el.dataset.ar0 == null) el.dataset.ar0 = el.innerHTML; el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.ar0; });
  VIDEOS.forEach(v => { if (v.L) Object.assign(v, v.L[l] || v.L.ar || {}); });
  PATH.forEach(p => Object.assign(p, p.L[l] || p.L.ar));
  QUIZ.forEach(q => Object.assign(q, q.L[l] || q.L.ar));
  qi = 0; score = 0;
  renderVideos(); renderPath(); renderQuiz(); renderGoal(); renderStats();
  $$('#langMenu button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
}
const langBtn = $('#langBtn'), langMenu = $('#langMenu');
langMenu.innerHTML = Object.keys(T).map(k => `<button type="button" data-l="${k}">${T[k].name}</button>`).join('');
langBtn.addEventListener('click', e => { e.stopPropagation(); langMenu.hidden = !langMenu.hidden; });
langMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-l]'); if (!b) return;
  langMenu.hidden = true; applyLang(b.dataset.l);
});
document.addEventListener('click', () => { langMenu.hidden = true; });
/* ===== فيديوهات يوتيوب التلقائية + شريط "فيديو جديد" ===== */
function showNewBar(v) {
  let seen = null; try { seen = localStorage.getItem('abd-newbar'); } catch (e) {}
  if (!v || seen === v.id || Date.now() - v.published > 7 * 864e5) return;
  const bar = document.createElement('div');
  bar.className = 'newbar';
  const i = VIDEOS.findIndex(x => x.id === v.id);
  const label = LANG === 'en' ? 'New video:' : 'فيديو جديد:';
  const go = LANG === 'en' ? 'Watch now' : 'شاهد الآن';
  bar.innerHTML = '<span>🆕 ' + label + ' <b>' + esc(v.title) + '</b></span>' +
    (v.short || i < 0 ? '<a class="btn small" href="css-designs.html#v-' + esc(v.id) + '">' + go + '</a>'
                      : '<button class="btn small" type="button" data-nb="' + i + '">' + go + '</button>') +
    '<button class="nb-x" type="button" aria-label="X">✕</button>';
  bar.addEventListener('click', e => {
    if (e.target.closest('[data-nb]')) openVideo(+e.target.closest('[data-nb]').dataset.nb);
    if (e.target.closest('.nb-x')) { try { localStorage.setItem('abd-newbar', v.id); } catch (er) {} bar.remove(); }
  });
  const top = document.getElementById('abd-top');
  if (top) top.after(bar);
}
async function loadAuto() {
  if (!window.YTAUTO) return;
  try {
    const all = await YTAUTO.load();
    if (!all || !all.length) return;
    const known = new Set(VIDEOS.map(v => v.id));
    const fresh = all.filter(v => !v.short && !known.has(v.id)).map(v => {
      const m = Math.max(1, Math.round(v.secs / 60));
      return { id: v.id, tag: 'full', code: '', title: v.title, desc: v.desc, dur: LANG === 'en' ? m + ' min' : m + ' دقيقة' };
    });
    VIDEOS.unshift(...fresh);
    /* الأحدث أولاً: الموعد القادم ثم تاريخ النشر على يوتيوب */
    const when = Object.fromEntries(all.map(v => [v.id, v.published]));
    const at = v => when[v.id] || (soonCheck(v) ? Infinity : 0);
    VIDEOS.sort((x, y) => at(x) === at(y) ? 0 : at(y) - at(x));
    renderVideos();
    showNewBar(all[0]);
  } catch (e) {}
}
applyLang(LANG);
loadStats();
loadAuto();
})();

