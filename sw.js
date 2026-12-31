const C = "app-1", CORE = ["./", "auto.js", "app.js", "foods.js", "speech.js", "search.js", "export.js", "manifest.json", "icon-192.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET") return;
  const mine = u.origin === location.origin, font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.host); if (!mine && !font) return;
  e.respondWith(font || /\/db\/|\/label\/.*(onnx|wasm|mjs|json)$/.test(u.pathname) ? stored(r) : fresh(r));
});
async function fresh(r) {              // الجديد من النت، وبدون نت من المحفوظ
  const c = await caches.open(C), stop = new AbortController(), t = setTimeout(() => stop.abort(), 5000);
  try { const x = await fetch(r.url, { signal: stop.signal, cache: "no-store" }); if (x.ok) await c.put(r.url, x.clone()); return x; }
  catch { return (await c.match(r.url, { ignoreSearch: true })) || (r.mode === "navigate" && await c.match("./")) || Response.error(); }
  finally { clearTimeout(t); }
}
async function stored(r) { const c = await caches.open(C), m = await c.match(r.url); if (m) return m; const x = await fetch(r); if (x.ok || x.type === "opaque") await c.put(r.url, x.clone()); return x; }
