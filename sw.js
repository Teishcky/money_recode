/* Money记录 · Service Worker
   策略：
   - 页面导航请求（HTML）走 network-first，保证改版后能拿到新版本，断网时回落到缓存
   - 图标、manifest 等静态资源走 cache-first
   - 每次发版只需修改 VERSION，激活时会清掉旧缓存
*/
var VERSION = 'money-v4';
var PAGE = './index.html';
var ASSETS = [
  './',
  PAGE,
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './seed.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== VERSION) return caches.delete(key);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // 页面导航：先网络，失败回落到缓存的页面外壳
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (cache) { cache.put(PAGE, copy); });
        return res;
      }).catch(function () {
        return caches.match(PAGE).then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  // 其余静态资源：先缓存
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
