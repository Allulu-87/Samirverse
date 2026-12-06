// Samirverse moved to a new address. This replaces the old offline helper on phones and computers:
// it deletes the old offline copy and removes itself, so the next page opened shows the moving page.
// It also tries to reload any open page right away.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  const open=await self.clients.matchAll({type:'window'});
  await self.registration.unregister();
  for(const c of open)c.navigate(c.url).catch(()=>{});
})()));
