/* GET: هل الدفع مفعّل؟ — POST {id}: ينشئ طلباً في PayPal ويعيد رابط الدفع */
import { ITEMS, json, ready, sandbox, sameOrigin, paypal } from './_lib.js';
export const onRequestGet = ({ env }) => json({ ready: ready(env), test: sandbox(env) });
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!ready(env)) return json({ error: 'off' }, 503);
  const b = await request.json().catch(() => ({})), it = Object.hasOwn(ITEMS, b.id) ? ITEMS[b.id] : null, base = new URL(request.url).origin;
  if (!it) return json({ error: 'id' }, 404);
  try {
    const o = await paypal(env, '/v2/checkout/orders', 'POST', {
      intent: 'CAPTURE', purchase_units: [{ custom_id: b.id, description: it.name, amount: { currency_code: it.currency, value: it.price } }],
      payment_source: { paypal: { experience_context: { brand_name: 'Abd Code', shipping_preference: 'NO_SHIPPING', user_action: 'PAY_NOW', return_url: base + '/buy', cancel_url: base + '/buy?cancelled=1' } } }
    }, crypto.randomUUID());
    const url = o.links?.find(l => l.rel === 'payer-action' || l.rel === 'approve')?.href;
    return url ? json({ url }) : json({ error: 'paypal' }, 502);
  } catch (e) { console.error(e.message); return json({ error: 'paypal' }, 502); }
}
