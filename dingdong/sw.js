// 인터넷이 없어도 열리게 앱 파일을 담아 둔다. 같은 주소의 다른 앱 것은 건드리지 않는다
const NAME = 'dingdong-886db80498', FILES = ["./", "apple-180.png", "fonts/OFL.txt", "fonts/gowun-batang.woff2", "fonts/gowun-dodum.woff2", "icon-192.png", "icon-512.png", "js/art.js", "js/audio.js", "js/core.js", "js/course.js", "js/draw-lib.js", "js/draw.js", "js/drawings.js", "js/ear.js", "js/judge.js", "js/lessons.js", "js/main.js", "js/perform.js", "js/piano.js", "js/pictures.js", "js/scenes.js", "js/shade.js", "js/songs-more.js", "js/songs-new.js", "js/songs.js", "manifest.webmanifest", "mask-512.png", "pics/0.webp", "pics/1.webp", "pics/2.webp", "pics/3.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dingdong-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const q = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then(c => c.match(q, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
