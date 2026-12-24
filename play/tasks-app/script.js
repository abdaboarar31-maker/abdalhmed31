const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// المهام تُحفظ في المتصفح، فتبقى بعد إغلاق التطبيق
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
let filter = 'all';
let lastDeleted = null;
const save = () => localStorage.setItem('tasks', JSON.stringify(tasks));

// التاريخ والتحية
const now = new Date();
$('#today').textContent = now.toLocaleDateString('ar-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
const h = now.getHours();
$('#hello').textContent = h < 12 ? 'صباح الخير ☀️' : h < 18 ? 'مساء الخير 🌤️' : 'مساء الخير 🌙';

// الوضع الليلي
if (localStorage.getItem('dark') === '1') document.body.classList.add('dark');
const icon = () => $('#themeBtn').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
icon();
$('#themeBtn').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('dark', document.body.classList.contains('dark') ? '1' : '0');
  icon();
});

// إضافة مهمة
$('#addForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = $('#title').value.trim();
  if (!title) { $('#title').focus(); $('#addForm').classList.add('shake'); setTimeout(() => $('#addForm').classList.remove('shake'), 400); return; }
  tasks.unshift({ id: Date.now(), title, prio: +$('#prio').value, due: $('#due').value, done: false });
  save(); draw();
  $('#title').value = ''; $('#due').value = '';
});

// نص الموعد
function dueText(d) {
  if (!d) return '';
  const day = 864e5, t = new Date(d + 'T00:00'), today = new Date(new Date().toDateString());
  const diff = Math.round((t - today) / day);
  if (diff < 0) return '<span class="late">متأخرة</span>';
  if (diff === 0) return '<span class="soon">اليوم</span>';
  if (diff === 1) return '<span class="soon">غداً</span>';
  return t.toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short' });
}

// رسم القائمة
function draw() {
  const q = $('#search').value.trim();
  const list = tasks
    .filter((t) => filter === 'all' || (filter === 'done' ? t.done : !t.done))
    .filter((t) => t.title.includes(q))
    .sort((a, b) => a.done - b.done || b.prio - a.prio);

  $('#list').innerHTML = list.map((t) => `
    <li class="task p${t.prio} ${t.done ? 'done' : ''}" data-id="${t.id}">
      <button class="check" data-act="toggle" aria-label="${t.done ? 'إلغاء الإنجاز' : 'إنجاز'}">${t.done ? '✓' : ''}</button>
      <div class="body">
        <span class="name" data-act="edit" title="اضغط مرتين للتعديل">${esc(t.title)}</span>
        <small>${t.done ? 'منجزة' : dueText(t.due)}</small>
      </div>
      <button class="del" data-act="del" aria-label="حذف">✕</button>
    </li>`).join('');
  $('#empty').style.display = list.length ? 'none' : 'block';

  const total = tasks.length, done = tasks.filter((t) => t.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  $('#pct').textContent = pct + '%';
  $('#ptxt').textContent = total ? `أنجزت ${done} من ${total} مهام` + (pct === 100 ? ' 🎉' : '') : 'لا توجد مهام بعد';
  $('#ring').style.strokeDashoffset = 264 - (264 * pct) / 100;
  $('#clear').hidden = done === 0;
}

// إنجاز وحذف
$('#list').addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const li = b.closest('.task'), id = +li.dataset.id, t = tasks.find((x) => x.id === id);
  if (b.dataset.act === 'toggle') { t.done = !t.done; save(); draw(); }
  if (b.dataset.act === 'del') {
    li.classList.add('out');
    setTimeout(() => {
      lastDeleted = { task: t, index: tasks.indexOf(t) };
      tasks = tasks.filter((x) => x.id !== id); save(); draw();
      toast('حُذفت المهمة');
    }, 250);
  }
});

// تعديل المهمة بالضغط مرتين
$('#list').addEventListener('dblclick', (e) => {
  const n = e.target.closest('.name');
  if (!n) return;
  const id = +n.closest('.task').dataset.id, t = tasks.find((x) => x.id === id);
  n.contentEditable = 'true'; n.focus();
  document.getSelection().selectAllChildren(n);
  const finish = () => {
    n.contentEditable = 'false';
    const v = n.textContent.trim();
    if (v) t.title = v.slice(0, 80);
    save(); draw();
  };
  n.addEventListener('blur', finish, { once: true });
  n.addEventListener('keydown', (k) => { if (k.key === 'Enter') { k.preventDefault(); n.blur(); } });
});

// التصفية والبحث
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  filter = b.dataset.f;
  document.querySelectorAll('#filters button').forEach((x) => x.classList.toggle('on', x === b));
  draw();
});
$('#search').addEventListener('input', draw);

// حذف المنجزة
$('#clear').addEventListener('click', () => {
  if (!confirm('حذف كل المهام المنجزة؟')) return;
  tasks = tasks.filter((t) => !t.done); save(); draw();
});

// رسالة مع زر تراجع
function toast(msg) {
  $('#toastText').textContent = msg;
  $('#toast').classList.add('show');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => $('#toast').classList.remove('show'), 4000);
}
$('#undo').addEventListener('click', () => {
  if (!lastDeleted) return;
  tasks.splice(lastDeleted.index, 0, lastDeleted.task);
  lastDeleted = null; save(); draw();
  $('#toast').classList.remove('show');
});

// تثبيت التطبيق على الجهاز والعمل دون إنترنت
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

draw();
