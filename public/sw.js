/* ============================================================
   Service worker — a peça que deixa o app instalável e funcionando
   offline. Estratégia: "network first" — sempre tenta buscar a
   versão mais nova primeiro; só usa a cópia salva se não tiver
   internet. Isso evita a reclamação mais comum de PWA (o app
   "grudado" numa versão antiga) — importante enquanto ainda
   estamos testando e mudando o app com frequência.
   ============================================================ */
const CACHE = "greenarbo-v1";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((chaves) =>
      Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((resposta) => {
        const copia = resposta.clone();
        caches.open(CACHE).then((cache) => cache.put(e.request, copia));
        return resposta;
      })
      .catch(() => caches.match(e.request))
  );
});
