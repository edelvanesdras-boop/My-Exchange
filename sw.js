/* Service worker do UK Planner: abre o site sem internet depois da primeira visita. */
const V = 'uk-planner-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const EXTERNAL = /(^|\.)(images\.unsplash\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate' || u.origin === self.location.origin) {
    /* Páginas e arquivos do próprio site: tenta a rede (para receber atualizações) e cai no cache se estiver offline. */
    e.respondWith(
      fetch(r).then(res => {
        if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r.mode === 'navigate' ? 'index.html' : r, cp)); }
        return res;
      }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html')))
    );
    return;
  }
  if (EXTERNAL.test(u.hostname)) {
    /* Fotos e fontes: usa o que já foi guardado; se não houver, baixa e guarda. */
    e.respondWith(
      caches.match(r).then(m => m || fetch(new Request(r.url, { mode: 'cors', credentials: 'omit' })).catch(() => fetch(r)).then(res => {
        if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
        return res;
      }))
    );
  }
});
