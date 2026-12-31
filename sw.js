/* Adu Barisan: selalu coba versi terbaru dulu, kalau nggak ada sinyal pakai yang kesimpen */
const C='adu-barisan-2',HOME='./index.html';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll([HOME,'./manifest.webmanifest','./ikon-192.png','./ikon-512.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('adu-barisan-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||/aturan(-database\.json|\.html)$/.test(u.pathname)||/versi\.json$/.test(u.pathname)||q.mode!='navigate'&&/index\.html$/.test(u.pathname))return;
  if(q.mode=='navigate'&&u.href.startsWith(self.registration.scope)){
    const net=fetch(HOME,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;const c=await caches.open(C);await c.put(HOME,r.clone());return r});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>{const old=await caches.match(HOME);if(!old)return net;const slow=new Promise(r=>setTimeout(()=>r(old),9000));return Promise.race([net.catch(()=>old),slow])})());return}
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(font||u.href.startsWith(self.registration.scope))e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(q),net=fetch(q).then(r=>{if(r.ok||r.type=='opaque')c.put(q,r.clone());return r});if(old){net.catch(()=>{});return old}return net})())});
/* notifikasi ditap: buka lagi game yang udah jalan, atau mulai baru */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(HOME)}))});
