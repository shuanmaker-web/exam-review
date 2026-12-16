const C='exam-review-v14';
const SHELL=['./','index.html','data.js','gloss.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','e4-q37.jpg','e4-essay.jpg','e3-q40.jpg','e3-gallery.jpg','e3-essay.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('index.html'))))});
