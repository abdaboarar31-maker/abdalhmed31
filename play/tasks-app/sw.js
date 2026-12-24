// يحفظ ملفات التطبيق ليعمل دون إنترنت. غيّر الرقم عند كل تحديث.
const CACHE = 'tasks-v1';
const FILES = ['./', 'index.html', 'style.css', 'script.js', 'manifest.json', 'icon.svg', 'icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
