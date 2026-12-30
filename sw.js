// 글자 따라쓰기 - 서비스워커 (HTML은 네트워크 우선 → 올리면 바로 반영)
// 그림과 음성까지 미리 받아 두어 인터넷 없이도 전부 동작
const CACHE = 'trace-6e0008b6';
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
  './img/color-2A2D34.webp',
  './img/color-2F7BF6.webp',
  './img/color-2FB457.webp',
  './img/color-8A5A3B.webp',
  './img/color-8B5CF6.webp',
  './img/color-E5383B.webp',
  './img/color-FF7EB6.webp',
  './img/color-FF8A1F.webp',
  './img/color-FFC91F.webp',
  './img/color-FFFFFF.webp',
  './img/f-aunt.webp',
  './img/f-baby.webp',
  './img/f-brother.webp',
  './img/f-dad.webp',
  './img/f-dongsaeng.webp',
  './img/f-eonni.webp',
  './img/f-family.webp',
  './img/f-grandma.webp',
  './img/f-grandpa.webp',
  './img/f-hero-boy-face.webp',
  './img/f-hero-boy-hi.webp',
  './img/f-hero-boy-yay.webp',
  './img/f-hero-girl-face.webp',
  './img/f-hero-girl-hi.webp',
  './img/f-hero-girl-yay.webp',
  './img/f-hyeong.webp',
  './img/f-mom.webp',
  './img/f-nuna.webp',
  './img/f-oppa.webp',
  './img/f-sister.webp',
  './img/f-uncle.webp'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('trace-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // 같은 주소 아래의 다른 앱(3d, math, gugu …)은 따로 움직이므로 손대지 않음.
  // 주소 끝에 / 가 없어도(…/edu/math) 통과시켜야 함: 여기서 대신 받아 주면 주소가 바뀐 응답이라 크롬이 열지 않음
  const rest = url.href.startsWith(self.registration.scope) ? url.pathname.slice(new URL(self.registration.scope).pathname.length) : null;
  if (e.request.mode === 'navigate' && rest !== '' && rest !== 'index.html') return;
  if (rest !== null && /^(3d|math|gugu)(\/|$)/.test(rest)) return;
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
