/* POST {order}: يُكمل الدفع ويتحقق منه لدى PayPal، ثم يعيد رابط التنزيل. تكراره آمن ولا يخصم مرتين */
import { json, ready, sandbox, sameOrigin, paypal, check, sign, table } from './_lib.js';
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!ready(env)) return json({ error: 'off' }, 503);
  const { order } = await request.json().catch(() => ({}));
  if (!/^[A-Z0-9]{10,30}$/.test(order || '')) return json({ error: 'order' }, 400);
  try {
    let o = await paypal(env, '/v2/checkout/orders/' + order), c = check(o);
    if (c.bad) return json({ error: 'order' }, 400);
    if (o.status === 'APPROVED') {
      try { await paypal(env, `/v2/checkout/orders/${order}/capture`, 'POST', {}, 'cap-' + order); } catch (e) { console.error(e.message); }
      o = await paypal(env, '/v2/checkout/orders/' + order); c = check(o);
    }
    if (!c.paid) return json({ error: c.pending ? 'pending' : 'unpaid' }, 402);
    await table(env);
    await env.DB.prepare('INSERT OR IGNORE INTO sales (order_id, item, at, test) VALUES (?,?,?,?)').bind(order, c.id, Date.now(), sandbox(env) ? 1 : 0).run();
    return json({ file: c.it.out, url: `/api/buy/file?o=${order}&s=${await sign(env, order)}` });
  } catch (e) { console.error(e.message); return json({ error: 'paypal' }, 502); }
}
