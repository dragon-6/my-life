const APP = 'my-life-v5'
const COVERS = 'my-life-covers'
const FILES = [
  './',
  './manifest.webmanifest',
  './fonts/PretendardVariable.woff2',
  './fonts/gowun-batang-korean-400.woff2',
  './fonts/gowun-batang-korean-700.woff2',
  './fonts/gowun-batang-latin-400.woff2',
  './fonts/gowun-batang-latin-700.woff2',
  './fonts/black-han-sans-korean.woff2',
  './fonts/black-han-sans-latin.woff2',
  './fonts/do-hyeon-korean.woff2',
  './fonts/do-hyeon-latin.woff2',
  './fonts/hahmlet-korean.woff2',
  './fonts/hahmlet-latin.woff2',
  './fonts/song-myung-korean.woff2',
  './fonts/song-myung-latin.woff2',
  './icons/icon-192.png',
  './icons/birthday.png',
  './icons/apple-touch-icon.png'
]

let off = false

self.addEventListener('message', e => {
  if (e.data == 'erase') off = true
})

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith('my-life-') && k != APP && k != COVERS) await caches.delete(k)
    }
    await self.clients.claim()
  })())
})

async function page(req) {
  const box = await caches.open(APP)
  const old = await box.match('./')
  const net = fetch(req.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) box.put('./', r.clone())
    return r.ok || !old ? r : old
  })
  if (!old) return net
  const wait = new Promise(ok => setTimeout(() => ok(old), 2500))
  return Promise.race([net.catch(() => old), wait])
}

async function file(req) {
  const box = await caches.open(APP)
  const old = await box.match(req)
  if (old) return old
  const r = await fetch(req)
  if (r.ok) box.put(req, r.clone())
  return r
}

async function cover(req) {
  const box = await caches.open(COVERS)
  const old = await box.match(req)
  if (old) return old
  const r = await fetch(req)
  if (r.ok || r.type == 'opaque') {
    try {
      await box.put(req, r.clone())
      const all = await box.keys()
      if (all.length > 600) await box.delete(all[0])
    } catch (e) {}
  }
  return r
}

self.addEventListener('fetch', e => {
  const req = e.request
  if (off || req.method != 'GET') return
  const url = new URL(req.url)
  if (req.mode == 'navigate') return e.respondWith(page(req))
  if (url.origin == location.origin) return e.respondWith(file(req))
  if (req.destination == 'image') e.respondWith(cover(req))
})
