// الشبكة أولًا، والنسخة المحفوظة عند انقطاع الاتصال. صفحة المدير لا تُحفظ.
const CACHE='wz-v10';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','product.html','about.html','request.html','js/request.js','css/style.css','js/config.js','js/catalog.js','js/common.js','js/app.js','js/product.js','js/about.js','assets/logo.webp','assets/icons/about.webp','assets/icons/location.webp','assets/icons/heart-empty.webp','assets/icons/menu.webp'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||/admin/.test(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
