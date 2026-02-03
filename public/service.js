const CACHE_NAME = 'local-term-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/js/xterm.js',
    '/css/xterm.css',
    '/js/index.js',
    '/js/theme.js',
    '/js/InputToTerminal.js',
    '/css/index.css',
    '/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});