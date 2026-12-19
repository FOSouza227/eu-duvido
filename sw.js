/* Eu Duvido! funciona offline depois da primeira visita */
const V='euduvido-v2';
const FILES=['./','index.html','temas.js','temas.html','manifest.webmanifest','favicon.svg','favicon-32.png','icon-192.png','icon-512.png','apple-touch-icon.png','anton.woff2','archivo-400.woff2','archivo-600.woff2','archivo-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const html=e.request.mode==='navigate';
  e.respondWith(html
    ? fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html')))
    : caches.match(e.request).then(r=>r||fetch(e.request)));
});
