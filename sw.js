// Guarda la app en el dispositivo para que funcione sin conexión.
// Responde siempre con lo guardado y, si hay internet, busca en segundo plano una versión nueva.
const C='datis-app-1',FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png'],MARK='datis-sim-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function refresh(){try{
  const r=await fetch('./index.html',{cache:'no-cache'});if(!r.ok||r.redirected)return;
  const t=await r.clone().text();if(!t.includes(MARK))return;
  const c=await caches.open(C),o=await c.match('./index.html');if(o&&await o.text()===t)return;
  await c.put('./index.html',r);for(const w of await self.clients.matchAll())w.postMessage('nueva')}catch{}}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate'){e.respondWith(caches.match('./index.html').then(r=>r||fetch(q)));e.waitUntil(new Promise(s=>setTimeout(s,2500)).then(refresh));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
