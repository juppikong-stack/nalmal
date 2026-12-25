/* 두뇌튼튼 낱말놀이 - 인터넷이 없어도 열리게 해 주는 파일 (고칠 필요 없음) */
var CACHE = 'nalmal-v11';
var FILES = ['./', './index.html', './art.js', './words.js', './tips.js', './brain.js', './music.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return c.add(new Request(f, { cache: 'reload' })).catch(function () {}); })); // 하나가 없어도 나머지는 담아요
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('nalmal-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  var key = r.mode === 'navigate' ? './index.html' : new URL(r.url).pathname; // 주소 뒤의 ?v= 는 빼고 담아요
  var saved = function () { return caches.open(CACHE).then(function (c) { return c.match(key, { ignoreSearch: true }); }); };
  e.respondWith(new Promise(function (ok, no) {
    var done = false;
    var t = setTimeout(function () { saved().then(function (s) { if (s && !done) { done = true; ok(s); } }); }, 4000);
    fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
      clearTimeout(t);
      if (res.ok) { var cp = res.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(key, cp); })); if (!done) { done = true; ok(res); } return; }
      return saved().then(function (s) { if (!done) { done = true; ok(s || res); } });
    }).catch(function (err) {
      clearTimeout(t);
      saved().then(function (s) { if (done) return; done = true; if (s) ok(s); else no(err); });
    });
  }));
});
