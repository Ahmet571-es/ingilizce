const V = "b1-5d6cee18ed";
/* Sayfa önce cihazdaki kopyadan açılır. Yeni sürüm, bu dosya değişince arkada iner (install) ve bir sonraki açılışta geçerli olur.
   İnen sayfa bu sürümün sayfası değilse (yayın yarıda yakalandıysa) kurulum vazgeçer; tarayıcı sonraki açılışta yeniden dener.
   Sesler eskisi gibi önce ağdan istenir, ağ yoksa daha önce dinlenmiş kayıt önbellekten gelir. */
const hex = b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join("");
self.addEventListener("install", e => { e.waitUntil((async () => {
  const res = await fetch(new Request("./", {cache: "reload"}));
  if (!res.ok || res.redirected) throw new Error("sayfa alınamadı");
  const h = hex(await crypto.subtle.digest("SHA-256", await res.clone().arrayBuffer())).slice(0, 10);
  if ("b1-" + h !== V) throw new Error("sayfa bu sürümün değil");
  const c = await caches.open(V);
  await c.put("./", res);
  await c.addAll(["manifest.json", "icon-192.png"].map(u => new Request(u, {cache: "reload"}))).catch(() => {});
  await self.skipWaiting();
})()); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const BASE = new URL("./", location).pathname;
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  const net = () => fetch(r).then(res => { if (res.status === 200) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)).catch(() => {}); } return res; });
  const p = u.pathname.indexOf(BASE) === 0 ? u.pathname.slice(BASE.length) : null;
  const page = p === "" || p === "index.html";
  if (page || p === "manifest.json" || /^icon-\d+\.png$/.test(p || ""))
    e.respondWith(caches.open(V).then(c => c.match(page ? "./" : r)).then(m => m || net()).catch(() => net()));
  else e.respondWith(net().catch(() => caches.match(r).then(m => m || Response.error())));
});
