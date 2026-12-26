/* آراء الطلاب في الأكاديمية، في جدول التقييمات نفسه الذي يستخدمه المتجر (قاعدة D1 باسم DB).
   GET  /api/reviews                          آخر الآراء مع المتوسط
   POST /api/reviews {name, rating, text}     يضيف رأياً */
const ITEM = 'academy';
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim().slice(0, n);
async function hash(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}
let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS reviews (n INTEGER PRIMARY KEY AUTOINCREMENT, item TEXT NOT NULL, name TEXT NOT NULL, stars INTEGER NOT NULL, text TEXT NOT NULL, who TEXT NOT NULL, at INTEGER NOT NULL)'),
    db.prepare('CREATE INDEX IF NOT EXISTS reviews_item ON reviews (item, at)'),
    db.prepare('CREATE INDEX IF NOT EXISTS reviews_who ON reviews (who, at)')
  ]);
  ready = true;
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: 'no-db' }, 503);
  try {
    await init(env.DB);
    const [s, r] = await env.DB.batch([
      env.DB.prepare('SELECT COUNT(*) c, AVG(stars) a FROM reviews WHERE item = ?').bind(ITEM),
      env.DB.prepare('SELECT name, stars, text, at FROM reviews WHERE item = ? ORDER BY at DESC LIMIT 30').bind(ITEM)
    ]);
    const st = s.results[0] || { c: 0, a: 0 };
    return json({
      count: st.c, avg: st.c ? Math.round(st.a * 10) / 10 : 0,
      reviews: r.results.map(x => ({ name: x.name, rating: x.stars, text: x.text, at: new Date(x.at).toISOString().slice(0, 10) }))
    });
  } catch (e) { return json({ error: 'server' }, 500); }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'no-db' }, 503);
  const o = request.headers.get('Origin');
  if (!o || new URL(o).host !== new URL(request.url).host) return json({ error: 'origin' }, 403);
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  if (b.website) return json({ ok: true }); /* فخ للبرامج الآلية */
  const name = clean(b.name, 30) || 'طالب', text = clean(b.text, 400), stars = Math.round(Number(b.rating));
  if (text.length < 5) return json({ error: 'اكتب رأيك (خمسة أحرف على الأقل).' }, 400);
  if (!(stars >= 1 && stars <= 5)) return json({ error: 'اختر عدد النجوم أولاً.' }, 400);
  if (/https?:|www\.|\.(com|net|org|ru|xyz)\b/i.test(name + ' ' + text)) return json({ error: 'الروابط غير مسموحة في الآراء.' }, 400);
  try {
    await init(env.DB);
    const who = await hash('abdcode|' + (request.headers.get('CF-Connecting-IP') || '')), now = Date.now();
    const c = await env.DB.prepare('SELECT COUNT(*) total FROM reviews WHERE who = ? AND item = ? AND at > ?').bind(who, ITEM, now - 864e5).first();
    if (c.total >= 2) return json({ error: 'أضفت رأيك مسبقاً، جرّب غداً.' }, 429);
    await env.DB.prepare('INSERT INTO reviews (item, name, stars, text, who, at) VALUES (?,?,?,?,?,?)').bind(ITEM, name, stars, text, who, now).run();
    if (/^[0-9a-f]{32}$/.test(b.vid || '')) { try { await env.DB.prepare('UPDATE people SET name = ? WHERE id = ?').bind(name, b.vid).run(); } catch (e) {} }
    return json({ ok: true });
  } catch (e) { return json({ error: 'تعذّر الحفظ، حاول مرة أخرى.' }, 500); }
}
