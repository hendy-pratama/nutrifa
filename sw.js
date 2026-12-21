// Ganti angka versi setiap kali file aplikasi diperbarui
const V='nutrifa-v1';
const INTI=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const LUAR=['https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{
 await c.addAll(INTI);
 await Promise.allSettled(LUAR.map(u=>fetch(u).then(r=>r.ok&&c.put(u,r))));
}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nutrifa-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const simpan=(req,res)=>{if(res.ok||res.type==='opaque'){const s=res.clone();caches.open(V).then(c=>c.put(req,s))}return res};
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>x.ok?simpan('index.html',x):x).catch(()=>caches.match('index.html')));return}
 const statis=u.origin===location.origin||['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'].includes(u.hostname);
 // data akun dan barcode selalu langsung dari internet
 if(!statis)return;
 e.respondWith(caches.match(r).then(c=>{const net=fetch(r).then(x=>simpan(r,x));if(c){net.catch(()=>{});return c}return net}));
});
