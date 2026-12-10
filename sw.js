// غلاف برنامج «متابعة المشروعات»: تخزين الواجهة الخارجية فقط + إشعارات بلا محتوى (لا تمر أي بيانات من هنا)
const C = 'mp-shell-v1';
const F = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.webp', 'icons/apple-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
self.addEventListener('push', e => {
  e.waitUntil(self.registration.showNotification('متابعة المشروعات – إدارة المتابعة والتقييم', {
    body: 'يوجد تحديث جديد في بيانات المشروعات', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
    dir: 'rtl', lang: 'ar', tag: 'mp-update', renotify: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) return w.focus();
    return clients.openWindow('./');
  }));
});
