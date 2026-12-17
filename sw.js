/* Bossaball – Microsoft Store / PWA service worker. Precaches the whole game so it runs offline. */
const CACHE='bossaball-03dd9bfc3a';
const FILES=["./", "favicon.png", "game/index.html", "game/music/arena.mp3", "game/music/theme.mp3", "icons/apple-touch-icon.png", "icons/icon-144.png", "icons/icon-192.png", "icons/icon-256.png", "icons/icon-384.png", "icons/icon-48.png", "icons/icon-512.png", "icons/icon-72.png", "icons/icon-96.png", "icons/maskable-192.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest", "privacy.html", "screenshots/01.jpg", "screenshots/02.jpg", "screenshots/03.jpg", "screenshots/04.jpg", "screenshots/05.jpg"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./index.html')||caches.match('./'))));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));});
