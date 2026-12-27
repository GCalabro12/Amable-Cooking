// Service worker de Amable Cooking: primero la red y, sin conexión o con mala cobertura, la copia guardada.
// CACHE se sube con cada versión, igual que VERSION y version.txt.
const CACHE = 'amablecooking-v1.03';
const RUTA = new URL('./', self.location).pathname;
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
const ESPERA = 3000; // en el súper la señal es débil: a los 3 s se usa la copia

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Solo se borran las cachés de ESTA app (todas las apps de gcalabro12.github.io comparten origen)
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('amablecooking-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(RUTA) || u.pathname.endsWith('version.txt')) return;
  const red = fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
    if (res.ok && !u.search) { const copia = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r.url, copia))); }
    return res;
  });
  const copia = () => caches.open(CACHE).then(c => c.match(r.url, { ignoreSearch: true }).then(x => x || (r.mode === 'navigate' ? c.match('./index.html') : undefined)));
  e.respondWith(new Promise((ok, mal) => {
    const reloj = setTimeout(() => copia().then(x => x && ok(x)), ESPERA);
    red.then(res => { clearTimeout(reloj); ok(res); }, err => { clearTimeout(reloj); copia().then(x => x ? ok(x) : mal(err)); });
  }));
});
