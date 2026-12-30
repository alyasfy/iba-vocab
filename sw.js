// the empty door opens without internet; a newer one is fetched behind it for next time
const F=['./','manifest.json','icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open('door').then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/gh/'))return;
  e.respondWith(caches.open('door').then(async c=>{const old=await c.match(e.request,{ignoreSearch:true}),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
