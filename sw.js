/* keeps the 4K photos in the browser after the first visit */
const C='pk-photos-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=e.request.url;if(!/^https:\/\/(thumb|upload)\.wikimedia\.org\//.test(u))return;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(u);if(h)return h;try{const r=await fetch(u,{mode:'cors',credentials:'omit'});if(r.ok)c.put(u,r.clone()).catch(()=>{});return r}catch(x){return fetch(e.request)}}))});
