// Service worker: chạy offline sau lần mở đầu tiên.
// File của app: ưu tiên mạng (để nhận bản cập nhật), nhưng mạng chậm quá 2,5 giây thì trả ngay bản đã lưu (vẫn cập nhật ngầm) – không bị treo khi sóng yếu.
// Thư viện CDN (confetti): dùng bản đã lưu, cập nhật ngầm.
const VERSION = "vp-2026-12-19b";
const APP = ["./", "./index.html", "./app.css", "./lucide-icons.js", "./words.js", "./words2.js", "./words3.js", "./grammar.js", "./audio.js", "./ipa.js", "./syn.js", "./readings.js", "./ielts.js", "./topics.js", "./account.js", "./firebase-config.js", "./garden.js",
  "./fonts/inter-latin-wght-normal.woff2", "./fonts/inter-vietnamese-wght-normal.woff2",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png"];
const CDN = ["https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"];
const CDN_HOSTS = ["unpkg.com", "cdn.jsdelivr.net", "www.gstatic.com"];
const NET_WAIT = 2500;

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(APP);
    await Promise.all(CDN.map(u => fetch(u, {mode: "no-cors"}).then(r => c.put(u, r)).catch(() => {})));
    self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin){
    const net = fetch(req.mode === "navigate" ? req.url : req, {cache: "no-cache"}).then(async r => {
      if (r.ok){ const c = await caches.open(VERSION); await c.put(req, r.clone()); }
      return r;
    });
    e.waitUntil(net.catch(() => {}));
    e.respondWith((async () => {
      const cached = () => caches.match(req, {ignoreSearch: true}).then(h => h || (req.mode === "navigate" ? caches.match("./index.html") : null));
      const slow = new Promise(res => setTimeout(res, NET_WAIT, "slow"));
      try{
        const r = await Promise.race([net, slow]);
        if (r !== "slow") return r;
        const h = await cached(); if (h) return h;   // mạng chậm: dùng bản đã lưu ngay
        return await net;                              // chưa có bản lưu: chờ mạng tiếp
      }catch(err){
        return (await cached()) || Response.error();
      }
    })());
  } else if (CDN_HOSTS.includes(url.hostname)){
    e.respondWith((async () => {
      const c = await caches.open(VERSION), hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => null);
      return hit || (await net) || Response.error();
    })());
  }
  // Còn lại (từ điển, dịch, audio Wikimedia, YouGlish, Firebase) đi thẳng ra mạng.
});
