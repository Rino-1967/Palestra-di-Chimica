// Network first, cache as fallback: updates reach students when online, the page still opens offline.
const CACHE = "chimica-v23";
const FILES = ["./", "index.html", "atomo.html", "lewis.html", "nomenclatura.html", "nomenclatura-organica.html", "stereochimica.html", "reazioni-organiche.html", "reazioni.html", "meccanismi.html", "metaboliti.html", "stechiometria.html", "gas.html", "soluzioni.html", "termodinamica.html", "cinetica.html", "equilibrio.html", "ph.html", "solubilita.html", "elettrochimica.html", "tamponi.html", "titolazioni.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(url.href, { cache: "no-cache" })
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
