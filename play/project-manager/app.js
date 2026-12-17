const defaultProjects = [
  {
    id: 1,
    title: 'تصميم واجهة تطبيق متجر إلكتروني',
    client: 'شركة النور للتجارة',
    price: 320,
    status: 'progress',
    notes: 'تصميم 8 شاشات UI/UX متجاوبة بالوضع الليلي مع تسليم ملفات المصدر.'
  },
  {
    id: 2,
    title: 'برمجة صفحة هبوط تعريفية سريعة',
    client: 'أحمد العلي',
    price: 150,
    status: 'pending',
    notes: 'تشمل الربط مع واتساب وتحسين السرعة للهواتف، التسليم خلال يومين.'
  },
  {
    id: 3,
    title: 'تطوير لوحة تحكم إدارة الحجوزات',
    client: 'قاعة ليالي الأفق',
    price: 550,
    status: 'done',
    notes: 'تم التسليم بنجاح وتفعيل الإشعارات والتقارير الشهرية.'
  }
];

let projects = JSON.parse(localStorage.getItem('abdcode_projects_v1')) || defaultProjects;
let currentFilter = 'all';

const container = document.getElementById('projects-container');
const modalOverlay = document.getElementById('modal-overlay');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const projectForm = document.getElementById('project-form');
const filterBtns = document.querySelectorAll('.filter-btn');
const toastEl = document.getElementById('toast');

function saveProjects() {
  localStorage.setItem('abdcode_projects_v1', JSON.stringify(projects));
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function updateStats() {
  const totalAmount = projects.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const activeCount = projects.filter(p => p.status === 'progress' || p.status === 'pending').length;
  const doneCount = projects.filter(p => p.status === 'done').length;

  document.getElementById('stat-total-amount').textContent = `$${totalAmount}`;
  document.getElementById('stat-active-count').textContent = activeCount;
  document.getElementById('stat-done-count').textContent = doneCount;
}

function getStatusInfo(status) {
  if (status === 'pending') return { label: '⏳ بانتظار الموافقة', cls: 'status-pending', next: 'progress' };
  if (status === 'progress') return { label: '⚡ قيد التنفيذ', cls: 'status-progress', next: 'done' };
  return { label: '✅ مكتمل', cls: 'status-done', next: 'pending' };
}

function renderProjects() {
  updateStats();
  const filtered = currentFilter === 'all'
    ? projects
    : projects.filter(p => p.status === currentFilter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 1rem; font-weight: 700; color: var(--gold); margin-bottom: 6px;">لا توجد مشاريع في هذا القسم</p>
        <p style="font-size: 0.82rem;">اضغط على زر "+ طلب جديد" لإضافة أول مشروع أو عرض سعر.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(project => {
    const st = getStatusInfo(project.status);
    return `
      <div class="project-card ${project.status === 'done' ? 'completed' : ''}">
        <div class="project-header">
          <div>
            <div class="project-title">${escapeHTML(project.title)}</div>
            <div class="project-client">العميل: ${escapeHTML(project.client)}</div>
          </div>
          <div class="project-price">$${Number(project.price)}</div>
        </div>
        ${project.notes ? `<div class="project-notes">${escapeHTML(project.notes)}</div>` : ''}
        <div class="project-footer">
          <button class="status-pill ${st.cls}" onclick="cycleStatus(${project.id})" title="اضغط لتغيير الحالة">
            ${st.label}
          </button>
          <div class="card-actions">
            <button class="icon-btn" onclick="copyQuote(${project.id})" title="نسخ ملخص العرض">📋</button>
            <button class="icon-btn delete" onclick="deleteProject(${project.id})" title="حذف">🗑️</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

window.cycleStatus = function(id) {
  const item = projects.find(p => p.id === id);
  if (!item) return;
  item.status = getStatusInfo(item.status).next;
  saveProjects();
  renderProjects();
  showToast('تم تحديث حالة المشروع');
};

window.copyQuote = function(id) {
  const item = projects.find(p => p.id === id);
  if (!item) return;
  const st = getStatusInfo(item.status).label;
  const summary = `📌 عرض / تفاصيل مشروع:\n• المشروع: ${item.title}\n• العميل: ${item.client}\n• التكلفة: $${item.price}\n• الحالة: ${st}${item.notes ? `\n• التفاصيل: ${item.notes}` : ''}\n— abdcode`;
  navigator.clipboard.writeText(summary).then(() => {
    showToast('تم نسخ ملخص العرض لإرساله للعميل');
  }).catch(() => {
    showToast('تعذر النسخ التلقائي');
  });
};

window.deleteProject = function(id) {
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  renderProjects();
  showToast('تم حذف المشروع');
};

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

openModalBtn.addEventListener('click', () => {
  modalOverlay.classList.add('open');
});

closeModalBtn.addEventListener('click', () => {
  modalOverlay.classList.remove('open');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove('open');
});

projectForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('inp-title').value.trim();
  const client = document.getElementById('inp-client').value.trim();
  const price = Number(document.getElementById('inp-price').value);
  const status = document.getElementById('inp-status').value;
  const notes = document.getElementById('inp-notes').value.trim();

  if (!title || !client) return;

  projects.unshift({
    id: Date.now(),
    title,
    client,
    price,
    status,
    notes
  });

  saveProjects();
  renderProjects();
  projectForm.reset();
  modalOverlay.classList.remove('open');
  showToast('تمت إضافة المشروع بنجاح');
});

renderProjects();