// Service worker do Coroa Partida: deixa o jogo abrir sem internet depois da primeira vez.
// Estratégia: rede primeiro (pega a versão nova quando há internet) e cópia guardada se a rede falhar.
// Para forçar todo mundo a pegar uma versão nova, mude CACHE.
const CACHE = 'brasa-v30';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  // só guarda arquivos do próprio site; o resto segue direto
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // filmes dos poderes: o navegador pede em pedaços e o cache não guarda pedaço; sem internet, a carta mostra a foto
  if (u.pathname.endsWith('.webm')) return;
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache' }) // sempre confere com o servidor, para não misturar versões
      .then((r) => {
        if (r.ok) {
          const copia = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
        }
        return r;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});
