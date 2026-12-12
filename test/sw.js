const C='halaqati-test-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./tilawa.html','../icon-192.png','../icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='halaqati-meta').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))))});

self.addEventListener('push',e=>{e.waitUntil((async()=>{let role='s';try{const c=await caches.open('halaqati-meta'),r=await c.match('/role');if(r)role=await r.text()}catch(x){}
  const t=role==='t'?['حلقتي','وصلك اتصال أو طلب جديد من طالب']:['المعلم يتصل بك','افتح حلقتي للرد على المكالمة'];
  await self.registration.showNotification(t[0],{body:t[1],icon:'../icon-192.png',badge:'../icon-192.png',tag:'halaqati-call',renotify:true,requireInteraction:true,vibrate:[300,150,300,150,300,150,300,150,300],data:{url:'./'}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
