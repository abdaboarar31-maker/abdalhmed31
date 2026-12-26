/* سجل الزوار للوحة التحكم الخاصة (قاعدة D1 باسم DB).
   POST /api/visit {id, path, ref, src, lang, tz, scr, old}  يسجّل فتح صفحة ويعيد رقم السطر
   POST /api/visit {id, n, sec}                              مدة البقاء في الصفحة
   POST /api/visit {id, del:true}                            يمسح سجل هذا الزائر بطلب منه
   GET  /api/visit  مع Authorization: Bearer <المفتاح>       القائمة، لصاحب الموقع فقط
   المفتاح نفسه غير موجود هنا؛ هذه بصمته فقط، ولا يمكن استخراج المفتاح منها. لا يُحفظ عنوان IP. */
const KEY_HASH = '42998e1025a1473b3dad72c80bdbe10ee1a0b76e7e442fd3f3f516b0c4a58901';
const KEEP = 365 * 864e5, SESSION = 30 * 60e3, PER_ID = 200, PER_DAY = 5000;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios|okhttp|java\/|go-http|facebookexternalhit|whatsapp|telegram|AbdCodePanel/i;
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim().slice(0, n);
async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export function agent(u) {
  const v = r => (u.match(r) || [])[1];
  const and = /Android/.test(u), ipad = /iPad/.test(u), iph = /iPhone|iPod/.test(u);
  const model = and ? clean((v(/Android [\d.]+; ([^;)]+?)(?: Build|\)|;)/) || ''), 40) : '';
  const os = iph || ipad ? 'iOS ' + (v(/OS (\d+)/) || '') : and ? 'Android ' + (v(/Android (\d+)/) || '')
    : /Windows/.test(u) ? 'Windows' : /CrOS/.test(u) ? 'ChromeOS' : /Mac OS/.test(u) ? 'macOS' : /Linux/.test(u) ? 'Linux' : '';
  const br = /Instagram/.test(u) ? 'Instagram' : /TikTok|musical_ly|BytedanceWebview/.test(u) ? 'TikTok' : /FBAN|FBAV/.test(u) ? 'Facebook' : /Edg/.test(u) ? 'Edge'
    : /OPR\//.test(u) ? 'Opera' : /SamsungBrowser/.test(u) ? 'Samsung Internet' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : '';
  const kind = ipad || (and && !/Mobile/.test(u)) ? 'tablet' : iph || and || /Mobile/.test(u) ? 'phone' : 'pc';
  return { kind, model: iph ? 'iPhone' : ipad ? 'iPad' : model.length > 1 ? model : '', os: os.trim(), br };
}
let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS people (id TEXT PRIMARY KEY, first INTEGER NOT NULL, last INTEGER NOT NULL, visits INTEGER NOT NULL DEFAULT 1, old INTEGER NOT NULL DEFAULT 0,
      src TEXT, ref TEXT, country TEXT, region TEXT, city TEXT, isp TEXT, kind TEXT, model TEXT, os TEXT, br TEXT, lang TEXT, tz TEXT, scr TEXT, name TEXT)`),
    db.prepare('CREATE TABLE IF NOT EXISTS hits (n INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT NOT NULL, at INTEGER NOT NULL, path TEXT NOT NULL, ref TEXT, sec INTEGER NOT NULL DEFAULT 0)'),
    db.prepare('CREATE INDEX IF NOT EXISTS hits_at ON hits (at)'),
    db.prepare('CREATE INDEX IF NOT EXISTS hits_id ON hits (id, at)'),
    db.prepare('CREATE INDEX IF NOT EXISTS people_last ON people (last)')
  ]);
  ready = true;
}

export async function onRequestGet({ request, env }) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get('Authorization') || '');
  if (!m || await sha(m[1]) !== KEY_HASH) return json({ error: 'key' }, 401);
  if (!env.DB) return json({ error: 'no-db' }, 503);
  try {
    await init(env.DB);
    const [p, h, t] = await env.DB.batch([
      env.DB.prepare('SELECT * FROM people ORDER BY last DESC LIMIT 300'),
      env.DB.prepare('SELECT id, at, path, ref, sec FROM hits ORDER BY n DESC LIMIT 1500'),
      env.DB.prepare('SELECT COUNT(*) c, MIN(first) f FROM people')
    ]);
    return json({ people: p.results, hits: h.results, total: t.results[0].c, since: t.results[0].f });
  } catch (e) { return json({ error: 'server' }, 500); }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'no-db' }, 503);
  /* الطلبات من موقعنا فقط */
  let host = ''; try { host = new URL(request.headers.get('Origin')).host; } catch (e) {}
  if (host !== new URL(request.url).host) return json({ error: 'origin' }, 403);
  const ua = request.headers.get('User-Agent') || '';
  if (!ua || BOT.test(ua)) return json({ ok: true });
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  if (!b || !/^[0-9a-f]{32}$/.test(b.id)) return json({ error: 'id' }, 400);
  const db = env.DB, now = Date.now();
  try {
    await init(db);
    if (b.del) { await db.batch([db.prepare('DELETE FROM hits WHERE id = ?').bind(b.id), db.prepare('DELETE FROM people WHERE id = ?').bind(b.id)]); return json({ ok: true }); }
    if (b.n) {
      const sec = Math.min(7200, Math.max(0, Math.round(Number(b.sec)) || 0));
      await db.batch([
        db.prepare('UPDATE hits SET sec = MAX(sec, ?) WHERE n = ? AND id = ?').bind(sec, Number(b.n) || 0, b.id),
        db.prepare('UPDATE people SET last = MAX(last, ?) WHERE id = ?').bind(now, b.id)
      ]);
      return json({ ok: true });
    }
    const c = await db.prepare('SELECT COUNT(*) d, COALESCE(SUM(id = ?1), 0) m FROM hits WHERE at > ?2').bind(b.id, now - 864e5).first();
    if (c.m >= PER_ID || c.d >= PER_DAY) return json({ error: 'many' }, 429);
    const f = request.cf || {}, a = agent(ua), ref = clean(b.ref, 80);
    const v = [f.country, f.region, f.city, f.asOrganization, a.kind, a.model, a.os, a.br, clean(b.lang, 12), clean(b.tz || f.timezone, 40), clean(b.scr, 12)].map(x => clean(x, 80));
    const [, r] = await db.batch([
      db.prepare(`INSERT INTO people (id, first, last, old, src, ref, country, region, city, isp, kind, model, os, br, lang, tz, scr) VALUES (?1,?2,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16)
        ON CONFLICT(id) DO UPDATE SET visits = visits + (?2 - last > ${SESSION}), last = ?2, country = ?6, region = ?7, city = ?8, isp = ?9, kind = ?10, model = ?11, os = ?12, br = ?13, lang = ?14, tz = ?15, scr = ?16`)
        .bind(b.id, now, b.old ? 1 : 0, clean(b.src, 40), ref, ...v),
      db.prepare('INSERT INTO hits (id, at, path, ref) VALUES (?,?,?,?) RETURNING n').bind(b.id, now, clean(b.path, 80) || '/', ref)
    ]);
    if (Math.random() < 0.01) await db.batch([db.prepare('DELETE FROM hits WHERE at < ?').bind(now - KEEP), db.prepare('DELETE FROM people WHERE last < ?').bind(now - KEEP)]);
    return json({ n: r.results[0].n });
  } catch (e) { return json({ error: 'server' }, 500); }
}
