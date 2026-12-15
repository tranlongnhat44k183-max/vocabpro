// Service worker: chạy offline sau lần mở đầu tiên.
// File của app: ưu tiên mạng (để nhận bản cập nhật), mất mạng thì dùng bản đã lưu.
// Thư viện CDN (icon, font, confetti): dùng bản đã lưu, cập nhật ngầm.
const VERSION = "vp-2026-12-15c";
const APP = ["./", "./index.html", "./app.css", "./words.js", "./words2.js", "./words3.js", "./grammar.js", "./audio.js", "./ipa.js", "./syn.js", "./readings.js", "./ielts.js", "./topics.js", "./account.js", "./firebase-config.js", "./garden.js",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png"];
const CDN = ["https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js",
  "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"];
const CDN_HOSTS = ["cdn.tailwindcss.com", "unpkg.com", "cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com", "www.gstatic.com"];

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
    e.respondWith((async () => {
      try{
        const r = await fetch(req.mode === "navigate" ? req.url : req, {cache: "no-cache"});
        if (r.ok){ const c = await caches.open(VERSION); c.put(req, r.clone()); }
        return r;
      }catch(err){
        return (await caches.match(req, {ignoreSearch: true})) || (req.mode === "navigate" ? caches.match("./index.html") : Response.error());
      }
    })());
  } else if (CDN_HOSTS.includes(url.hostname)){
    e.respondWith((async () => {
      const c = await caches.open(VERSION), hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => null);
      return hit || (await net) || Response.error();
    })());
  }
  // Còn lại (từ điển, dịch, audio Wikimedia, YouGlish) đi thẳng ra mạng.
});
