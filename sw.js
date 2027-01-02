const version="c4fc7b7790a1c70a"
const assets=["./","manifest.webmanifest","app-180.png","app-192.png","app-512.png","mark.svg","night.png","sunset.png","app.css","mobile.css","travel.css","guide.css","guide-data.js","guide-items.js","guide.js","app.js","battle.js","saves.js","controls.js","menus.js","travel.js","engine.js","icons.js","inflate.js","reader.js","sprites.js","trainers.js","inter.woff2"]
const home=self.registration.scope
const prefix='rad-red-plus:'+new URL(home).pathname+':'
const cacheName=prefix+version
const urls=assets.map(path=>new URL(path,home).href)
async function load(cache,url){
  const response=await fetch(url,{cache:'no-store',credentials:'omit',redirect:'error'})
  const html=response.headers.get('Content-Type')?.includes('text/html')
  if(!response.ok||response.url!==url||(url===home?!html:html))throw Error('Unexpected app asset')
  if(url===home&&!(await response.clone().text()).includes('id="travel"'))throw Error('Missing calculator')
  await cache.put(url,response)
}
async function verify(){
  const cache=await caches.open(cacheName)
  const present=new Set((await cache.keys()).map(req=>req.url))
  await Promise.all(urls.filter(u=>!present.has(u)).map(u=>load(cache,u)))
  return true
}
self.addEventListener('install',event=>event.waitUntil(verify().then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('message',event=>{
  if(event.data==='verify'&&event.ports[0])event.waitUntil(verify().catch(()=>false).then(ok=>event.ports[0].postMessage(ok)))
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET')return
  const url=new URL(req.url)
  if(req.mode==='navigate')url.search=''
  const key=url.href===home+'index.html'||url.href===home.slice(0,-1)?home:url.href
  if(!urls.includes(key))return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    let asset=await cache.match(key,{ignoreVary:true})
    if(!asset){await load(cache,key);asset=await cache.match(key,{ignoreVary:true})}
    return asset
  })())
})
