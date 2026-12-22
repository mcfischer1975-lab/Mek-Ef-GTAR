// Minimale Service Worker zodat Chrome op Android 'Installeren' (WebAPK) toestaat
// Zonder agressieve cache, zodat nieuwe Netlify-uploads direct zichtbaar zijn
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request));
});