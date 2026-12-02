// Cache only the public app shell. Financial data and API responses are never cached.
const CACHE='et-wallet-pwa-v3-7-banner-themes';
const SHELL=["./", "./index.html", "./manifest.webmanifest", "./favicon-512.png", "./apple-touch-icon.png", "./icon-192.png", "./icon-christmas-192.png", "./icon-christmas-512.png", "./icon-cloud-192.png", "./icon-cloud-512.png", "./icon-halloween-192.png", "./icon-halloween-512.png", "./icon-pastel-192.png", "./icon-pastel-512.png", "./icon-valentine-192.png", "./icon-valentine-512.png", "./install-christmas.html", "./install-cloud.html", "./install-halloween.html", "./install-original.html", "./install-pastel.html", "./install-valentine.html", "./manifest-christmas.webmanifest", "./manifest-cloud.webmanifest", "./manifest-halloween.webmanifest", "./manifest-pastel.webmanifest", "./manifest-valentine.webmanifest", "./banner-christmas.png", "./banner-cloud.png", "./banner-halloween.png", "./banner-original.png", "./banner-pastel.png", "./banner-valentine.png"];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("et-wallet-pwa-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
  // Prefer newest HTML to minimize stale builds; offline shell is view-only.
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(async()=>await caches.match(event.request,{ignoreSearch:true})||await caches.match('./index.html')));return;
  }
  if(SHELL.some(x=>new URL(x,self.registration.scope).pathname===url.pathname)){
    event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
  }
});
