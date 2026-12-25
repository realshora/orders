const V='orders-v24',FILES=['./','index.html','data.js','manifest.json','anton.ttf','logo.png','report-logo.png','icon-192.png','icon-512.png','icon-maskable.png','zainlam-50.woff2','plex-ar-400.woff2','plex-ar-700.woff2','geliant.ttf','sheet-emblem-dark.png','sheet-emblem-light.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&/^orders-v\d+$/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
