const CACHE='bridge-translator-pwa-v10';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))),self.clients.claim()])));

self.addEventListener('push',event=>{
 let data={};try{data=event.data?event.data.json():{}}catch{data={body:event.data?.text?.()||''}}
 const title=String(data.title||'BRIDGE TRANSLATOR').slice(0,100);
 const options={body:String(data.body||'Tienes un nuevo aviso.').slice(0,300),icon:'./icon.svg',badge:'./icon.svg',tag:String(data.tag||'bridge-translator'),data:{url:String(data.url||'./')}};
 event.waitUntil(self.registration.showNotification(title,options));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'./',self.location.origin);
 if(target.origin!==self.location.origin||!target.pathname.startsWith('/-BRIDGE-TRANSLATOR/'))return;
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const client of list){if(new URL(client.url).origin===target.origin&&new URL(client.url).pathname.startsWith('/-BRIDGE-TRANSLATOR/'))return client.navigate(target.href).then(c=>c?.focus());}
  return clients.openWindow(target.href);
 }));
});
\nself.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;const page=event.request.mode==='navigate'||new URL(event.request.url).pathname.endsWith('/index.html')||new URL(event.request.url).pathname.endsWith('/');if(page){event.respondWith(fetch(event.request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));return response}).catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./index.html'))));return}event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));return response}))) });