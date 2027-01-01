const CACHE = "estuda-plus-v8";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./favicon.svg", "./og-image.png", "./manifest.json",
  "./js/config.js", "./js/auth.js", "./js/progress-store.js", "./js/curriculum.js", "./js/subjects.js",
  "./js/tutor.js", "./js/feedback.js", "./js/cativo-ui.js",
  "./data/curriculum/manifest.json",
  "./data/content-exatas.js", "./data/content-humanas.js",
  "./data/content-exatas-a-plus.js", "./data/content-exatas-b-plus.js",
  "./data/content-humanas-a-plus.js", "./data/content-humanas-b-plus.js",
  "./data/content-geral-plus.js",
  "./data/content-extra-a.js", "./data/content-extra-b.js", "./data/content-extra-c.js",
  "./fonts/instrument-serif-normal-400-latin.woff2",
  "./fonts/instrument-serif-normal-400-latin-ext.woff2",
  "./fonts/instrument-serif-italic-400-latin.woff2",
  "./fonts/instrument-serif-italic-400-latin-ext.woff2",
  "./fonts/manrope-normal-400-800-latin.woff2",
  "./fonts/manrope-normal-400-800-latin-ext.woff2",
  "./fonts/ibm-plex-mono-normal-400-latin.woff2",
  "./fonts/ibm-plex-mono-normal-400-latin-ext.woff2",
  "./fonts/ibm-plex-mono-normal-500-latin.woff2",
  "./fonts/ibm-plex-mono-normal-500-latin-ext.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML: network-first para receber atualizações, com fallback offline.
  if (req.mode === "navigate") {
    // O waitUntil é registrado de forma síncrona no listener; o clone é feito uma única vez.
    const network = fetch(req).then((res) => ({ res, copy: res.ok ? res.clone() : null }));
    const refresh = network.then(({ copy }) => copy ? caches.open(CACHE).then((c) => c.put("./index.html", copy)) : undefined);
    e.waitUntil(refresh.catch(() => {}));
    e.respondWith(
      network.then(({ res }) => res)
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")))
    );
    return;
  }

  // Assets estáticos: cache-first com revalidação em segundo plano.
  const network = fetch(req).then((res) => ({ res, copy: res.ok ? res.clone() : null }));
  const refresh = network.then(({ copy }) => copy ? caches.open(CACHE).then((c) => c.put(req, copy)) : undefined);
  e.waitUntil(refresh.catch(() => {}));
  e.respondWith(
    caches.match(req).then((hit) => hit || network.then(({ res }) => res).catch(() => Response.error()))
  );
});
