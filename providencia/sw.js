// Guarda la app en el equipo para que abra sin internet. Los datos los guarda Firestore aparte.
const V='providencia-aa9062f388',F=["./", "app.js", "config.js", "firebase.js", "fuentes/fredoka-500.woff2", "fuentes/fredoka-600.woff2", "fuentes/nunito.woff2", "icono-180.png", "icono-192.png", "icono-512.png", "leer-excel.js", "manifest.webmanifest", "nombre.png", "oveja.png", "xlsx.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('providencia-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='activar')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
