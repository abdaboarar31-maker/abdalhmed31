/* عدّاد التحميلات والتقييمات والتعليقات (قاعدة D1 باسم DB).
   GET  /api/items?ids=a,b      أرقام عدة برامج
   GET  /api/items?id=a         أرقام برنامج واحد مع تعليقاته
   POST /api/items  {id, act:'dl'}                         يزيد عدّاد التحميل
   POST /api/items  {id, act:'review', name, stars, text}  يضيف تقييماً */
const IDS = new Set(['restaurant-site', 'lamha', 'azm', 'adhkari', 'mawaqit', 'nabd-live', 'thakkirni', 'notebook', 'ayadi-amina',
  'dream-tower', 'space-game', 'moon-guard', 'forest-echo', 'bain-alamayn', 'masareefi', 'project-manager',
  'personal-site', 'online-store', 'login-signup', 'tasks-app', 'nour-island']);
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS items (id TEXT PRIMARY KEY, dl INTEGER NOT NULL DEFAULT 0)'),
    db.prepare('CREATE TABLE IF NOT EXISTS reviews (n INTEGER PRIMARY KEY AUTOINCREMENT, item TEXT NOT NULL, name TEXT NOT NULL, stars INTEGER NOT NULL, text TEXT NOT NULL, who TEXT NOT NULL, at INTEGER NOT NULL)'),
    db.prepare('CREATE INDEX IF NOT EXISTS reviews_item ON reviews (item, at)'),
    db.prepare('CREATE INDEX IF NOT EXISTS reviews_who ON reviews (who, at)')
  ]);
  ready = true;
}
async function stats(db, ids) {
  const q = ids.map(() => '?').join(',');
  const [a, b] = await db.batch([
    db.prepare(`SELECT id, dl FROM items WHERE id IN (${q})`).bind(...ids),
    db.prepare(`SELECT item, COUNT(*) c, AVG(stars) a FROM reviews WHERE item IN (${q}) GROUP BY item`).bind(...ids)
  ]);
  const out = {};
  ids.forEach(i => { out[i] = { dl: 0, count: 0, avg: 0 }; });
  a.results.forEach(r => { out[r.id].dl = r.dl; });
  b.results.forEach(r => { out[r.item].count = r.c; out[r.item].avg = Math.round(r.a * 10) / 10; });
  return out;
}
async function hash(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim().slice(0, n);

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: 'no-db' }, 503);
  try {
    await init(env.DB);
    const u = new URL(request.url), id = u.searchParams.get('id');
    if (id) {
      if (!IDS.has(id)) return json({ error: 'id' }, 404);
      const s = await stats(env.DB, [id]);
      const r = await env.DB.prepare('SELECT name, stars, text, at FROM reviews WHERE item = ? ORDER BY at DESC LIMIT 50').bind(id).all();
      return json({ ...s[id], reviews: r.results });
    }
    const ids = [...new Set((u.searchParams.get('ids') || '').split(','))].filter(i => IDS.has(i));
    return json(ids.length ? await stats(env.DB, ids) : {});
  } catch (e) { return json({ error: 'server' }, 500); }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'no-db' }, 503);
  /* الطلبات من موقعنا فقط */
  const o = request.headers.get('Origin');
  if (!o || new URL(o).host !== new URL(request.url).host) return json({ error: 'origin' }, 403);
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  if (!b || !IDS.has(b.id)) return json({ error: 'id' }, 404);
  try {
    await init(env.DB);
    if (b.act === 'dl') {
      const r = await env.DB.prepare('INSERT INTO items (id, dl) VALUES (?, 1) ON CONFLICT(id) DO UPDATE SET dl = dl + 1 RETURNING dl').bind(b.id).first();
      return json({ dl: r.dl });
    }
    if (b.act === 'review') {
      const name = clean(b.name, 30), text = clean(b.text, 300), stars = Number(b.stars);
      if (name.length < 2) return json({ error: 'اكتب اسمك (حرفان على الأقل).' }, 400);
      if (!Number.isInteger(stars) || stars < 1 || stars > 5) return json({ error: 'اختر عدد النجوم أولاً.' }, 400);
      if (/https?:|www\.|\.(com|net|org|ru|xyz)\b/i.test(name + ' ' + text)) return json({ error: 'الروابط غير مسموحة في التعليقات.' }, 400);
      const who = await hash('abdcode|' + (request.headers.get('CF-Connecting-IP') || '')), now = Date.now();
      const c = await env.DB.prepare('SELECT SUM(item = ?1 AND at > ?3) same, COUNT(*) total FROM reviews WHERE who = ?2 AND at > ?4').bind(b.id, who, now - 864e5, now - 864e5).first();
      if (c.same >= 2 || c.total >= 10) return json({ error: 'أضفت تقييمك مسبقاً، جرّب غداً.' }, 429);
      await env.DB.prepare('INSERT INTO reviews (item, name, stars, text, who, at) VALUES (?,?,?,?,?,?)').bind(b.id, name, stars, text, who, now).run();
      if (/^[0-9a-f]{32}$/.test(b.vid || '')) { try { await env.DB.prepare('UPDATE people SET name = ? WHERE id = ?').bind(name, b.vid).run(); } catch (e) {} }
      return json({ ok: true });
    }
    return json({ error: 'act' }, 400);
  } catch (e) { return json({ error: 'تعذّر الحفظ، حاول مرة أخرى.' }, 500); }
}
