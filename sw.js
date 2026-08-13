// 道具鍛冶シミュレーター Service Worker
const CACHE = 'tankan-sim-v2';

// 相対パス基準（サブディレクトリ配置でも動くように）
const SCOPE = new URL('./', self.location).pathname;
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './react.js',
  './react-dom.js',
  './icons.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './maskable-192.png',
  './maskable-512.png',
  './apple-touch-icon.png',
  './favicon-64.png',
  './README.md',
];

// インストール：全アセットをキャッシュ
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch((err) => console.warn('[SW] precache failed:', err))
  );
});

// 有効化：古いキャッシュを削除
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// フェッチ：Cache First（オフライン優先、なければネットワーク）
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // 同一オリジンのみ扱う
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req)
        .then((res) => {
          // 正常レスポンスは動的キャッシュ
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          // ナビゲーションリクエストの失敗時は index.html を返す
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('offline', { status: 503, statusText: 'offline' });
        });
    })
  );
});

// 更新通知用メッセージハンドラ
self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
