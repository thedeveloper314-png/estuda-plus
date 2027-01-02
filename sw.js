const CACHE = "estuda-plus-v12";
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
  // cache: "reload" ignora o cache HTTP do navegador e garante arquivos novos no precache.
  const fresh = ASSETS.map((a) => new Request(new URL(a, self.location).href, { cache: "reload" }));
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(fresh)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const oldKeys = keys.filter((k) => k !== CACHE);
    await Promise.all(oldKeys.map((k) => caches.delete(k)));
    await self.clients.claim();
    // Numa atualização, recarrega as abas abertas para largarem a versão antiga em cache.
    // O reload fica fora do waitUntil para não segurar a ativação do service worker.
    if (oldKeys.length) {
      setTimeout(() => {
        self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
          list.forEach((client) => { client.navigate(client.url).catch(() => {}); });
        }).catch(() => {});
      }, 200);
    }
  })());
});

self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML: network-first (revalidando) para receber atualizações, com fallback offline.
  if (req.mode === "navigate") {
    const network = fetch(req, { cache: "no-cache" }).then((res) => ({ res, copy: res.ok ? res.clone() : null }));
    const refresh = network.then(({ copy }) => copy ? caches.open(CACHE).then((c) => c.put("./index.html", copy)) : undefined);
    e.waitUntil(refresh.catch(() => {}));
    e.respondWith(
      network.then(({ res }) => res)
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")))
    );
    return;
  }

  // Assets estáticos: cache-first (ignorando ?v= nas URLs) com revalidação em segundo plano.
  const network = fetch(req, { cache: "no-cache" }).then((res) => ({ res, copy: res.ok ? res.clone() : null }));
  const refresh = network.then(({ copy }) => copy ? caches.open(CACHE).then((c) => c.put(req, copy)) : undefined);
  e.waitUntil(refresh.catch(() => {}));
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || network.then(({ res }) => res).catch(() => Response.error()))
  );
});
