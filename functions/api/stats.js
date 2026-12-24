/* عدّاد الزوار والطلاب (قاعدة D1 باسم DB).
   GET  /api/stats                 الأرقام فقط
   POST /api/stats?page=home  {new, day, student}  يسجّل زيارة ثم يعيد الأرقام
   new: أول زيارة لهذا المتصفح، day: أول زيارة له اليوم، student: بدأ التعلّم */
const BASE_VISITORS = 102; /* الزوار المحتسبون في العدّاد القديم قبل الانتقال إلى هذه القاعدة */
const PAGES = new Set(['home', 'academy', 'lesson', 'store', 'apps', 'codes', 'videos']);
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
let ready = false;
const day = () => 'd-' + new Date().toISOString().slice(0, 10);

async function read(db) {
  const keys = ['visitors', 'views', 'students', 'page_academy', day()];
  const r = await db.prepare(`SELECT k, n FROM counters WHERE k IN (?,?,?,?,?)`).bind(...keys).all();
  const m = {}; r.results.forEach(x => { m[x.k] = x.n; });
  return {
    visitors: (m.visitors || 0) + BASE_VISITORS,
    views: m.views || 0,
    students: m.students || 0,
    academy: m.page_academy || 0,
    today: m[day()] || 0
  };
}

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: 'no-db' }, 503);
  try {
    if (!ready) { await env.DB.prepare('CREATE TABLE IF NOT EXISTS counters (k TEXT PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0)').run(); ready = true; }
    if (request.method === 'POST') {
      const o = request.headers.get('Origin');
      if (o && new URL(o).host !== new URL(request.url).host) return json({ error: 'origin' }, 403);
      let b = {}; try { b = await request.json(); } catch (e) {}
      const p = new URL(request.url).searchParams.get('page');
      const keys = ['views'];
      if (PAGES.has(p)) keys.push('page_' + p);
      if (b.new) keys.push('visitors');
      if (b.day) keys.push(day());
      if (b.student) keys.push('students');
      const up = env.DB.prepare('INSERT INTO counters (k, n) VALUES (?, 1) ON CONFLICT(k) DO UPDATE SET n = n + 1');
      await env.DB.batch(keys.map(k => up.bind(k)));
    } else if (request.method !== 'GET') return json({ error: 'method' }, 405);
    return json(await read(env.DB));
  } catch (e) { return json({ error: 'server' }, 500); }
}
