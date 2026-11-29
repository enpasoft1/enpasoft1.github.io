
const CACHE_NAME = 'epitechgh-pwa-v1';

self.addEventListener('install', function(event) {

  self.skipWaiting();

});

self.addEventListener('activate', function(event) {

  event.waitUntil(

    (async function() {

      const cacheNames = await caches.keys();

      await Promise.all(

        cacheNames
          .filter(function(name) {
            return name.startsWith('epitechgh-pwa-') &&
                   name !== CACHE_NAME;
          })
          .map(function(name) {
            return caches.delete(name);
          })

      );

      await self.clients.claim();

    })()

  );

});
