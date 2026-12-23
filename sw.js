// 글자 따라쓰기 - 서비스워커 (HTML은 네트워크 우선 → 올리면 바로 반영)
// 그림과 음성까지 미리 받아 두어 인터넷 없이도 전부 동작
const CACHE = 'trace-82c03cc7';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './voice-ko.js',
  './voice-en.js',
  './img/1f308.webp',
  './img/1f30a.webp',
  './img/1f319.webp',
  './img/1f327.webp',
  './img/1f329.webp',
  './img/1f32b.webp',
  './img/1f333.webp',
  './img/1f338.webp',
  './img/1f343.webp',
  './img/1f349.webp',
  './img/1f34c.webp',
  './img/1f34e.webp',
  './img/1f353.webp',
  './img/1f355.webp',
  './img/1f357.webp',
  './img/1f359.webp',
  './img/1f35a.webp',
  './img/1f35e.webp',
  './img/1f392.webp',
  './img/1f3cd.webp',
  './img/1f3de.webp',
  './img/1f3e8.webp',
  './img/1f418.webp',
  './img/1f420.webp',
  './img/1f424.webp',
  './img/1f42f.webp',
  './img/1f430.webp',
  './img/1f431.webp',
  './img/1f435.webp',
  './img/1f436.webp',
  './img/1f437.webp',
  './img/1f43b.webp',
  './img/1f440.webp',
  './img/1f442.webp',
  './img/1f443.webp',
  './img/1f444.webp',
  './img/1f4a7.webp',
  './img/1f4d6.webp',
  './img/1f5fa.webp',
  './img/1f600.webp',
  './img/1f60a.webp',
  './img/1f60d.webp',
  './img/1f61b.webp',
  './img/1f620.webp',
  './img/1f622.webp',
  './img/1f628.webp',
  './img/1f632.webp',
  './img/1f634.webp',
  './img/1f680.webp',
  './img/1f681.webp',
  './img/1f686.webp',
  './img/1f68c.webp',
  './img/1f695.webp',
  './img/1f697.webp',
  './img/1f69a.webp',
  './img/1f6a2.webp',
  './img/1f6aa.webp',
  './img/1f6b2.webp',
  './img/1f915.webp',
  './img/1f929.webp',
  './img/1f95a.webp',
  './img/1f95b.webp',
  './img/1f975.webp',
  './img/1f976.webp',
  './img/1f981.webp',
  './img/1f995.webp',
  './img/1f9b5.webp',
  './img/1f9b6.webp',
  './img/1f9b7.webp',
  './img/1faa8.webp',
  './img/2600.webp',
  './img/2601.webp',
  './img/26f0.webp',
  './img/26f5.webp',
  './img/2708.webp',
  './img/270b.webp',
  './img/270f.webp',
  './img/2744.webp',
  './img/2b50.webp',
  './img/color-2A2D34.svg',
  './img/color-2F7BF6.svg',
  './img/color-2FB457.svg',
  './img/color-8A5A3B.svg',
  './img/color-8B5CF6.svg',
  './img/color-E5383B.svg',
  './img/color-FF7EB6.svg',
  './img/color-FF8A1F.svg',
  './img/color-FFC91F.svg',
  './img/color-FFFFFF.svg',
  './img/f-aunt.svg',
  './img/f-baby.svg',
  './img/f-brother.svg',
  './img/f-dad.svg',
  './img/f-dongsaeng.svg',
  './img/f-eonni.svg',
  './img/f-family.svg',
  './img/f-grandma.svg',
  './img/f-grandpa.svg',
  './img/f-hero-boy-face.svg',
  './img/f-hero-boy-hi.svg',
  './img/f-hero-boy-yay.svg',
  './img/f-hero-girl-face.svg',
  './img/f-hero-girl-hi.svg',
  './img/f-hero-girl-yay.svg',
  './img/f-hyeong.svg',
  './img/f-mom.svg',
  './img/f-nuna.svg',
  './img/f-oppa.svg',
  './img/f-sister.svg',
  './img/f-uncle.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const isHTML = e.request.mode === 'navigate'
    || url.pathname.endsWith('/')
    || url.pathname.endsWith('index.html');

  if (isHTML) {
    // 네트워크 우선: 온라인이면 항상 최신 화면, 실패하면 캐시
    e.respondWith(
      fetch(e.request.url, { cache: 'no-cache' }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
        return res;
      }).catch(() => caches.match('./index.html').then(h => h || caches.match('./')))
    );
  } else {
    // 정적 자원(아이콘 등): 캐시 우선
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      }))
    );
  }
});
