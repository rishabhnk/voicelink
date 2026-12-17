// VoiceLink needs the internet to connect, so this only lets the browser treat it as an installable app.
// Pages always come fresh from the network, so updates show up right away.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  // no-store: skip the browser's saved copy too, so an update shows up on the next open.
  e.respondWith(fetch(e.request.url, { cache: 'no-store', credentials: 'same-origin' }).catch(() => new Response(
    '<!doctype html><meta name="viewport" content="width=device-width"><body style="font:18px system-ui;padding:40px;text-align:center">VoiceLink needs an internet connection.<br><br><a href="./#phone">Try again</a>',
    { headers: { 'Content-Type': 'text/html' } })));
});
