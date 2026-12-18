// Service worker: guarda o app (e as fotos que forem sendo vistas) para abrir também sem internet.
// Ao publicar uma nova versão, troque o número em V para os usuários receberem a atualização.
const V = 'bonsai-life-v8';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).pathname.includes('/img/')) { const c = res.clone(); caches.open(V).then(ch => ch.put(e.request, c)); }
    return res;
  })));
});

// Ao tocar na notificação, abre (ou volta para) o app na aba de lembretes
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : clients.openWindow('./#lembretes')));
});
