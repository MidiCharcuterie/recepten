// bewaart de tool zelf op het toestel, zodat ze ook zonder verbinding opent; nieuwste versie gaat voor
const C='tool-1',F=['./','manifest.webmanifest','icon-192.png','jspdf.umd.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('tool-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
 const k=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
