const $ = (s) => document.querySelector(s);
const money = (n) => n.toLocaleString('en') + ' ₪';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// السلة تُحفظ في المتصفح حتى لا تضيع عند إغلاق الصفحة
let cart = JSON.parse(localStorage.getItem('cart') || '{}');
let cat = 'الكل';
const save = () => localStorage.setItem('cart', JSON.stringify(cart));
const find = (id) => PRODUCTS.find((p) => p.id === +id);

// ===== الأقسام =====
const cats = ['الكل', ...new Set(PRODUCTS.map((p) => p.cat))];
function drawCats() {
  $('#cats').innerHTML = cats.map((c) => `<button class="${c === cat ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('');
}
$('#cats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (b) { cat = b.dataset.cat; drawCats(); drawGrid(); }
});

// ===== عرض المنتجات =====
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
function drawGrid() {
  const q = $('#search').value.trim();
  let list = PRODUCTS.filter((p) => (cat === 'الكل' || p.cat === cat) && p.name.includes(q));
  const s = $('#sort').value;
  if (s === 'low') list.sort((a, b) => a.price - b.price);
  if (s === 'high') list.sort((a, b) => b.price - a.price);
  if (s === 'rate') list.sort((a, b) => b.rate - a.rate);
  $('#grid').innerHTML = list.map((p) => `
    <article class="card">
      <button class="pic" data-view="${p.id}" style="--c:${p.color}" aria-label="${esc(p.name)}">
        ${p.old ? `<span class="sale">-${Math.round(100 - (p.price / p.old) * 100)}%</span>` : ''}
        <span class="icon">${p.icon}</span>
      </button>
      <div class="info">
        <h3>${esc(p.name)}</h3>
        <p class="stars">${stars(p.rate)} <small>${p.rate}</small></p>
        <div class="price"><b>${money(p.price)}</b>${p.old ? `<s>${money(p.old)}</s>` : ''}</div>
        <button class="btn full" data-add="${p.id}">أضف إلى السلة</button>
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
}
$('#search').addEventListener('input', drawGrid);
$('#sort').addEventListener('change', drawGrid);

// ===== نافذة تفاصيل المنتج =====
function view(id) {
  const p = find(id);
  $('#detail').innerHTML = `
    <div class="d-pic" style="--c:${p.color}">${p.icon}</div>
    <h2>${esc(p.name)}</h2>
    <p class="stars">${stars(p.rate)} <small>${p.rate}</small></p>
    <p class="muted">${esc(p.desc)}</p>
    <div class="price big"><b>${money(p.price)}</b>${p.old ? `<s>${money(p.old)}</s>` : ''}</div>
    <button class="btn full" data-add="${p.id}" data-close>أضف إلى السلة</button>`;
  $('#modal').hidden = false;
}

// ===== السلة =====
function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  save(); drawCart(); toast('✅ أُضيف المنتج إلى السلة');
  $('#cartBtn').classList.remove('bump'); void $('#cartBtn').offsetWidth; $('#cartBtn').classList.add('bump');
}
function drawCart() {
  const ids = Object.keys(cart);
  let sub = 0, n = 0;
  $('#items').innerHTML = ids.length ? ids.map((id) => {
    const p = find(id), q = cart[id];
    sub += p.price * q; n += q;
    return `<div class="item">
      <span class="mini" style="--c:${p.color}">${p.icon}</span>
      <div class="it"><b>${esc(p.name)}</b><small>${money(p.price)}</small></div>
      <div class="qty">
        <button data-dec="${id}" aria-label="إنقاص">−</button><span>${q}</span><button data-inc="${id}" aria-label="زيادة">+</button>
      </div>
      <button class="del" data-del="${id}" aria-label="حذف">🗑️</button>
    </div>`;
  }).join('') : '<p class="empty-cart">السلة فارغة 🛒</p>';
  const ship = sub === 0 || sub >= FREE_FROM ? 0 : SHIPPING;
  $('#sub').textContent = money(sub);
  $('#ship').textContent = ship ? money(ship) : 'مجاني';
  $('#total').textContent = money(sub + ship);
  $('#count').textContent = n;
  $('#freeNote').textContent = sub > 0 && sub < FREE_FROM ? `أضف ${money(FREE_FROM - sub)} لتحصل على توصيل مجاني.` : '';
  $('#checkoutBtn').disabled = n === 0;
}
const openCart = (on) => { $('#cart').classList.toggle('open', on); $('#shade').hidden = !on; };
$('#cartBtn').addEventListener('click', () => openCart(true));
$('#closeCart').addEventListener('click', () => openCart(false));
$('#shade').addEventListener('click', () => openCart(false));

// ===== الضغطات في الصفحة كلها =====
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-add],[data-view],[data-inc],[data-dec],[data-del],[data-close]');
  if (!t) return;
  if (t.dataset.add) add(t.dataset.add);
  if (t.dataset.view) view(t.dataset.view);
  if (t.dataset.inc) { cart[t.dataset.inc]++; save(); drawCart(); }
  if (t.dataset.dec) { if (--cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec]; save(); drawCart(); }
  if (t.dataset.del) { delete cart[t.dataset.del]; save(); drawCart(); }
  if (t.hasAttribute('data-close')) t.closest('.modal').hidden = true;
});
document.querySelectorAll('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) m.hidden = true; }));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { document.querySelectorAll('.modal').forEach((m) => m.hidden = true); openCart(false); }
});

// ===== إتمام الطلب =====
$('#checkoutBtn').addEventListener('click', () => { openCart(false); $('#checkout').hidden = false; });
$('#orderForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  let msg = '';
  if (f.fullname.value.trim().length < 2) msg = 'اكتب اسمك الكامل.';
  else if (!/^0\d{8,9}$/.test(f.phone.value.replace(/\D/g, ''))) msg = 'اكتب رقم هاتف صحيحاً يبدأ بـ 0.';
  else if (!f.city.value.trim()) msg = 'اكتب اسم المدينة.';
  else if (!f.address.value.trim()) msg = 'اكتب العنوان.';
  $('#err').textContent = msg;
  if (msg) return;
  // هنا ترسل الطلب إلى بريدك أو إلى خدمة مثل Formspree أو واتساب
  const no = Math.floor(10000 + Math.random() * 90000);
  cart = {}; save(); drawCart(); f.reset();
  $('#checkout').hidden = true;
  toast(`🎉 تم استلام طلبك رقم ${no}، وسنتواصل معك قريباً.`, 4500);
});

function toast(msg, ms = 2200) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), ms);
}

$('#year').textContent = new Date().getFullYear();
drawCats(); drawGrid(); drawCart();
