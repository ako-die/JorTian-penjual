const CACHE_NAME='jt-food-penjual-v15';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./splash.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE_NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(CACHE_NAME).then(async c=>(await c.match(e.request))||fetch(e.request)));});