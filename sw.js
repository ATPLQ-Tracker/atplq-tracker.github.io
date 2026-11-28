/* ATPLQ Tracker – Service Worker: App offline verfügbar machen.
   Eigene Dateien: erst Netz (damit Updates sofort ankommen), sonst Cache.
   Firebase-SDK und Schriften: Cache zuerst. Firestore-Anfragen werden nicht angefasst. */
const C="atplq-cache-v1";
const CORE=["./","./index.html","./manifest.webmanifest","./favicon.svg","./icon-180.png","./icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET") return;
  const u=new URL(r.url);
  if(u.origin===self.location.origin){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./index.html"))));
    return;
  }
  if(u.hostname==="www.gstatic.com"||u.hostname==="fonts.gstatic.com"||u.hostname==="fonts.googleapis.com"){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})));
  }
});
