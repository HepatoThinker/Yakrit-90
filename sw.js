const CACHE='yakrit90-v13';
const FILES=['./','./index.html','./care.html','./mo-yakrit.html','./care.webmanifest','./mo.webmanifest','./icon-care-192.png','./icon-care-512.png','./icon-mo-192.png','./icon-mo-512.png','./mission_yakrit_seal.png','./manual.html','./guide/01.jpg','./guide/03.jpg','./guide/06.jpg','./guide/09.jpg','./guide/11.jpg','./guide/12.jpg','./guide/13.jpg','./guide/14.jpg','./guide/15.jpg','./guide/16.jpg','./guide/17.jpg','./guide/18.jpg','./guide/19.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(fetch(r).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{});return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});
