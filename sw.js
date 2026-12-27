// Service Worker 模板：让安装后的游戏能离线运行。
// __VERSION__ 和 __ASSETS__ 由 vite.config.js 在构建结束时替换成产物清单，
// 所以这个文件不会被直接使用；开发服务器下也不会注册 Service Worker（会干扰热更新）。
// 策略是「缓存优先」：所有构建产物在安装时一次性缓存好，之后一律从缓存取；
// 部署新版本时产物文件名或内容变了 → 版本号变 → 新 SW 安装后删掉旧缓存重新缓存。

const CACHE = 'ddp-' + "7286622adb";
const ASSETS = ["./","./assets/index-CP15FaJo.css","./assets/index-D6VbkRvB.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"];

// 只按 URL 匹配缓存。必须忽略 Vary：服务器常给资源带 Vary: Origin，而页面里的模块脚本
// （crossorigin）和安装时 addAll 发出的请求 Origin 头不同，按 Vary 匹配会判为未命中，
// 在线时看不出来（回退到网络），离线就全挂了。
const MATCH = { ignoreSearch: true, ignoreVary: true };

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 页面导航：不管访问的是 / 、/index.html 还是从主屏幕启动时带的查询参数，都回缓存里的首页
  if (req.mode === 'navigate') {
    e.respondWith(
      caches
        .match(req, MATCH)
        .then((hit) => hit || caches.match('./index.html', MATCH))
        .then((hit) => hit || fetch(req))
    );
    return;
  }
  e.respondWith(caches.match(req, MATCH).then((hit) => hit || fetch(req)));
});
