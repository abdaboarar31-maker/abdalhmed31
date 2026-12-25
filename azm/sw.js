/* عزم: يعمل دون إنترنت. ارفع رقم النسخة مع كل تحديث */
const NAME='azm-1.0.0',FONTS='azm-fonts';
const FILES=["./", "manifest.json", "icon-192.png", "three.min.js?v=1.0.0", "coach.js?v=1.0.0", "brows.png", "cloth_ao.jpg", "cloth_n.jpg", "coach.bin", "eyes.jpg", "hair.png", "lash.png", "shoes.jpg", "skin.jpg", "t/bbsquat.webp", "t/bench.webp", "t/birddog.webp", "t/bridge.webp", "t/calf.webp", "t/climber.webp", "t/crunch.webp", "t/curl.webp", "t/dblunge.webp", "t/deadlift.webp", "t/dips.webp", "t/donkey.webp", "t/fold.webp", "t/highknee.webp", "t/jack.webp", "t/kneepush.webp", "t/lateral.webp", "t/legraise.webp", "t/lunge.webp", "t/march.webp", "t/ohp.webp", "t/pike.webp", "t/plank.webp", "t/push.webp", "t/row.webp", "t/squat.webp", "t/sumo.webp", "t/superman.webp", "t/taps.webp", "t/wallsit.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('azm-')&&n!==NAME&&n!==FONTS).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(FONTS).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);c.put(r,n.clone());return n}));return}
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./')));return}
  e.respondWith(caches.open(NAME).then(c=>c.match(r)).then(h=>h||fetch(r)))});
