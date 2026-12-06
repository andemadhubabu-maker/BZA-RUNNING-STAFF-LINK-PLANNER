/* BZA Division Running Staff Link Planner - offline support (v2.0)
   Network first, so a new index.html is picked up when online; the saved copy is used when offline. */
const V='bza-link-planner-v2.0';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const copy=res.clone();caches.open(V).then(c=>c.put(r,copy));return res})
    .catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
