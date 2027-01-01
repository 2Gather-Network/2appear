self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = { title: '2Appear', body: 'You have a new message', url: '/messages/' };
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title, { body: d.body, icon: '/logo.png', data: { url: d.url } }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var to = String((e.notification.data && e.notification.data.url) || '/messages/');
  if (to.indexOf('/messages/') !== 0 && to.indexOf('/group/') !== 0) to = '/messages/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (open) {
    if (open[0] && open[0].navigate) return open[0].navigate(to).then(function (c) { return (c || open[0]).focus(); }).catch(function () { return self.clients.openWindow(to); });
    return self.clients.openWindow(to);
  }));
});
