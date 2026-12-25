/* GET: يسلّم الملف لمن دفع فقط، حتى 10 تنزيلات */
import { ITEMS, ready, sandbox, sign, decrypt } from './_lib.js';
const no = (m, s) => new Response(m, { status: s, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
export async function onRequestGet({ request, env }) {
  const u = new URL(request.url), o = u.searchParams.get('o') || '', s = u.searchParams.get('s') || '';
  if (!ready(env)) return no('الخدمة متوقفة مؤقتاً.', 503);
  if (s !== await sign(env, o)) return no('الرابط غير صحيح.', 403);
  const r = await env.DB.prepare('SELECT item, test FROM sales WHERE order_id = ?').bind(o).first();
  if (!r || !ITEMS[r.item]) return no('الرابط غير صحيح.', 403);
  const h = n => ({ 'Content-Disposition': `attachment; filename="${n}"`, 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
  if (r.test || sandbox(env)) return new Response('عملية شراء تجريبية ناجحة. الملف الحقيقي يُسلَّم عند الدفع الحقيقي فقط.', { headers: h('test.txt') });
  try {
    const f = await env.ASSETS.fetch(new URL(ITEMS[r.item].file, u.origin)); if (!f.ok) throw new Error('file ' + f.status);
    const d = await decrypt(env, await f.arrayBuffer());
    const c = await env.DB.prepare('UPDATE sales SET downloads = downloads + 1 WHERE order_id = ? AND downloads < 10').bind(o).run();
    if (!c.meta.changes) return no('انتهى عدد مرات التنزيل. راسلنا: abdaboarar31@gmail.com', 403);
    return new Response(d, { headers: h(ITEMS[r.item].out) });
  } catch (e) { console.error(e.message); return no('تعذّر تجهيز الملف. راسلنا: abdaboarar31@gmail.com', 500); }
}
