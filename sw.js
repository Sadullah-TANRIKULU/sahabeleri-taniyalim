const CACHE_NAME = 'sahabeler-player-v2';
const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

// Audio files to cache
const AUDIO_ASSETS = [
  './assets/Ebu-Huzeyfe.mp3',
  './assets/Hz-Aise-Siddika.mp3',
  './assets/Hz-Ali-Haydar-i-Kerrar.mp3',
  './assets/Hz-Bilal-Habesii.mp3',
  './assets/Hz-Cafer-i-Tayyar.mp3',
  './assets/Hz-Fatima-Ez-Zehra.mp3',
  './assets/Hz-Hatice-Seyyide.mp3',
  './assets/Hz-Mus-ab-b-Umeyr-ilk-muallim.mp3',
  './assets/Hz-Omer-ul-Faruk.mp3',
  './assets/Hz-Osman-zinnureyn.mp3',
  './assets/Sad-bin-Ebu-Vakkas.mp3',
  './assets/Ummu-Seleme-validemiz.mp3'
];

// Install Event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Caching static shell');
      // Cache shell assets first
      cache.addAll(STATIC_ASSETS);
      
      // Cache audio assets in the background, don't block install if one fails
      AUDIO_ASSETS.forEach(audio => {
        cache.add(audio).catch(err => {
          console.warn('[Service Worker] Failed to cache audio asset during install:', audio, err);
        });
      });
    })
  );
  self.skipWaiting();
});

// Activate Event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Removing old cache', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const isAudio = url.pathname.endsWith('.mp3');

  if (isAudio) {
    event.respondWith(handleAudioFetch(event.request));
  } else {
    // Standard static asset caching (Network First / Cache Fallback)
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          // Fetch in background to update cache (stale-while-revalidate style)
          fetch(event.request).then(networkResponse => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, networkResponse);
              });
            }
          }).catch(() => {/* Ignore network failures */});
          return cachedResponse;
        }
        return fetch(event.request);
      })
    );
  }
});

// Range-request helper for handling HTML5 audio offline playback
async function handleAudioFetch(request) {
  const cache = await caches.open(CACHE_NAME);
  let cachedResponse = await cache.match(request);

  if (!cachedResponse) {
    try {
      console.log('[Service Worker] Fetching audio from network:', request.url);
      const networkResponse = await fetch(request);
      if (networkResponse.status === 200) {
        // Cache the full response
        await cache.put(request, networkResponse.clone());
        cachedResponse = networkResponse;
      } else {
        return networkResponse;
      }
    } catch (err) {
      return new Response('Offline audio not available', { status: 503 });
    }
  }

  // Check if range request is present
  const rangeHeader = request.headers.get('Range');
  if (!rangeHeader) {
    return cachedResponse;
  }

  // Handle range request
  const arrayBuffer = await cachedResponse.arrayBuffer();
  const bytes = rangeHeader.match(/^bytes=(\d+)-(\d+)?$/);
  
  if (bytes) {
    const start = parseInt(bytes[1], 10);
    const end = bytes[2] ? parseInt(bytes[2], 10) : arrayBuffer.byteLength - 1;
    const chunk = arrayBuffer.slice(start, end + 1);

    return new Response(chunk, {
      status: 206,
      statusText: 'Partial Content',
      headers: new Headers({
        'Content-Type': 'audio/mpeg',
        'Content-Range': `bytes ${start}-${end}/${arrayBuffer.byteLength}`,
        'Content-Length': chunk.byteLength,
        'Accept-Ranges': 'bytes'
      })
    });
  }

  return cachedResponse;
}
