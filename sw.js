const V='clot01-v1';
const ARQ=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// responde do cache (funciona sem internet) e atualiza em segundo plano quando houver internet
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{const net=fetch(r).then(x=>{if(x&&x.ok){const cp=x.clone();caches.open(V).then(ch=>ch.put(r,cp))}return x}).catch(()=>null);
return c||net.then(x=>x||caches.match('index.html'))}))});
