/* eslint-disable no-restricted-globals */

import { precacheAndRoute } from 'workbox-precaching';

// precacheAndRoute를 호출하여 앱의 주요 리소스를 미리 캐시합니다.
precacheAndRoute(self.__WB_MANIFEST || []); // __WB_MANIFEST가 없으면 빈 배열 사용

// 캐시와 관련된 코드
const CACHE_NAME = 'my-pwa-cache-v1';
const urlsToCache = ['/', '/index.html', '/manifest.json'];

// 설치 단계
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Opened cache');
      return cache.addAll(urlsToCache);
    })
  );
});

// 요청을 캐시에서 검색
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request); // 캐시가 없으면 네트워크에서 가져옴
    })
  );
});

// 업데이트 단계
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName); // 필요 없는 캐시 삭제
          }
        })
      )
    )
  );
});

// 서비스 워커 등록 함수
export function register() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    });
  }
}
