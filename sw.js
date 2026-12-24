const key='r-study-shell-1', files=['index.html','editor.css','editor.js','app.webmanifest','icon-192.png','icon-512.png']
const root=self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(root+f,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(k.startsWith('r-study-shell-')&&k!==key)await caches.delete(k)
})())
self.onmessage=e=>{if(e.data==='apply')e.waitUntil(self.skipWaiting())}
self.onfetch=e=>{
 const u=e.request.url.split('?')[0]
 if(!u.startsWith(root)||e.request.method!=='GET')return
 const f=u.slice(root.length)||'index.html'
 if(files.includes(f))e.respondWith(caches.open(key).then(async c=>await c.match(root+f)||fetch(e.request)))
}
