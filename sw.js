// Keep this app's cache separate from other projects on the same Pages origin.
const prefix='sessiya:'+self.registration.scope+':';
const current=prefix+'v4';
const local=path=>new URL(path,self.registration.scope).href;
const shell=['index.html','data/catalog.json','manifest.webmanifest','icons/icon-192.png','icons/favicon.svg'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(current).then(cache=>cache.addAll(shell.map(local))).then(()=>self.skipWaiting()))
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==current).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||req.headers.has('range'))return;
 const path=req.url.slice(self.registration.scope.length).split('?')[0];
 if(path&&!shell.includes(path)&&!/^data\/(practice|banks\/[\w-]+)\.json$/.test(path))return;
 const key=local(path||'index.html');
 const response=fetch(req).catch(()=>null);
 event.waitUntil(response.then(async res=>{
  if(!res?.ok||res.redirected)return;
  const copy=res.clone();
  const cache=await caches.open(current);
  await cache.put(key,copy)
 }).catch(()=>{}));
 event.respondWith(response.then(async res=>{
  if(res&&res.status<500)return res;
  const cache=await caches.open(current);
  return await cache.match(key)||res||Response.error()
 }))
});

