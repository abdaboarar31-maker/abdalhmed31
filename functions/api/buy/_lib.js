/* البيع عبر PayPal مع تسليم الملف تلقائياً.
   المتغيّرات السرية في Cloudflare (Pages ← abdcode ← Settings ← Variables and Secrets):
     PAYPAL_ID, PAYPAL_SECRET  من developer.paypal.com
     FILES_KEY                 مفتاح فك تشفير ملفات البيع (64 حرفاً)
     PAYPAL_ENV = sandbox      اختياري للتجربة: يسلّم ملفاً تجريبياً وليس المنتج الحقيقي
   الملفات في store/files مشفّرة، ولا يفتحها أحد دون FILES_KEY. */
export const ITEMS = { 'matjar-pro': { name: 'Matjar Pro - Online store with admin panel', price: '199.00', currency: 'USD', file: '/store/files/matjar-pro.bin', out: 'matjar-pro.zip' } };
export const json = (o, s = 200) => Response.json(o, { status: s, headers: { 'Cache-Control': 'no-store' } });
export const ready = env => !!(env.DB && env.PAYPAL_ID && env.PAYPAL_SECRET && /^[0-9a-f]{64}$/.test(env.FILES_KEY || ''));
export const sandbox = env => env.PAYPAL_ENV === 'sandbox';
const api = env => env.PAYPAL_API || (sandbox(env) ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com');
export const sameOrigin = r => { try { return new URL(r.headers.get('Origin')).host === new URL(r.url).host; } catch (e) { return false; } };

export async function paypal(env, path, method = 'GET', body, key) {
  const a = await fetch(api(env) + '/v1/oauth2/token', { method: 'POST', body: 'grant_type=client_credentials', headers: { Authorization: 'Basic ' + btoa(env.PAYPAL_ID + ':' + env.PAYPAL_SECRET), 'Content-Type': 'application/x-www-form-urlencoded' } });
  if (!a.ok) throw new Error('paypal auth ' + a.status);
  const t = (await a.json()).access_token;
  const r = await fetch(api(env) + path, { method, body: body ? JSON.stringify(body) : undefined, headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json', ...(key ? { 'PayPal-Request-Id': key } : {}) } });
  if (!r.ok) throw new Error('paypal ' + r.status);
  return r.json();
}
/* المبلغ والعملة والمنتج تُراجَع من PayPal نفسه، وليس من المتصفح */
export function check(o) {
  const u = o.purchase_units?.[0], c = u?.payments?.captures?.[0], it = ITEMS[u?.custom_id];
  if (!it || u.amount.value !== it.price || u.amount.currency_code !== it.currency) return { bad: true };
  return { id: u.custom_id, it, paid: o.status === 'COMPLETED' && c?.status === 'COMPLETED' && c.amount.value === it.price && c.amount.currency_code === it.currency, pending: c?.status === 'PENDING' };
}
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const bytes = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)));
export async function sign(env, s) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode('link|' + env.FILES_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(s)));
}
export async function decrypt(env, buf) {
  const k = await crypto.subtle.importKey('raw', bytes(env.FILES_KEY), 'AES-GCM', false, ['decrypt']);
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, k, buf.slice(12));
}
export const table = env => env.DB.prepare('CREATE TABLE IF NOT EXISTS sales (order_id TEXT PRIMARY KEY, item TEXT NOT NULL, at INTEGER NOT NULL, downloads INTEGER NOT NULL DEFAULT 0, test INTEGER NOT NULL DEFAULT 0)').run();
