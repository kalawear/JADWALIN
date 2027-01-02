var CACHE="jadwalin-v1", FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); })); });
self.addEventListener("activate",function(e){ e.waitUntil(clients.claim()); });
/* Ambil dari internet dulu agar update langsung terpakai, cache dipakai saat offline */
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET" || new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok){ var copy=r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request,copy); }); }
    return r;
  }).catch(function(){ return caches.match(e.request,{ignoreSearch:true}); }));
});
