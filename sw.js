// 修武之路 service worker：接收真推送（Web Push），閂晒 app 都收到
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {
    data = { body: event.data ? event.data.text() : '' };
  }
  var title = data.title || '小奶奶提你練功夫 🐹';
  var options = {
    body: data.body || 'Papa，今日到期嘅套路等緊你，成套打一次啦。',
    icon: 'icon-180.png',
    badge: 'icon-180.png',
    tag: 'jeff-martial-reminder',
    renotify: true,
    data: { url: data.url || './' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) return list[i].focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});
