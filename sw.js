/* Con internet se usa siempre la última versión; sin internet, la copia guardada. */
const C='mesa-934cf6e504',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mesa-')&&n!==C&&n!=='mesa-letras').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'&&u.origin===location.origin){
  const copia=()=>caches.match('./',{ignoreSearch:true});
  const red=fetch(r,{cache:'no-cache'}).then(async x=>{if(x.ok)await(await caches.open(C)).put('./',x.clone());return x});
  const tope=new Promise(ok=>setTimeout(ok,4000)).then(copia);
  e.respondWith(Promise.race([red,tope]).then(x=>x||red).catch(async()=>(await copia())||Response.error()));e.waitUntil(red.catch(()=>{}));return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(x=>x||fetch(r)));return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('mesa-letras').then(async c=>(await c.match(r))||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})))});
