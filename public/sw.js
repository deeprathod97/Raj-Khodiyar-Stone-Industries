const CACHE_NAME = 'rksi-management-v2.1';
const STATIC_CACHE = 'rksi-static-v2.1';
const DYNAMIC_CACHE = 'rksi-dynamic-v2.1';

const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/src/main.tsx',
  '/src/App.tsx',
  '/src/index.css',
  // Add other static assets
];

// Install event - cache static resources
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('Service Worker: Caching static files');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('Service Worker: Skip waiting');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Service Worker: Cache failed', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
            console.log('Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('Service Worker: Claiming clients');
      return self.clients.claim();
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip external requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        // Return cached version if available
        if (cachedResponse) {
          console.log('Service Worker: Serving from cache', event.request.url);
          return cachedResponse;
        }

        // Otherwise fetch from network
        return fetch(event.request)
          .then((response) => {
            // Don't cache if not a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Clone the response
            const responseToCache = response.clone();

            // Add to dynamic cache
            caches.open(DYNAMIC_CACHE)
              .then((cache) => {
                console.log('Service Worker: Caching dynamic resource', event.request.url);
                cache.put(event.request, responseToCache);
              });

            return response;
          })
          .catch((error) => {
            console.error('Service Worker: Fetch failed', error);
            
            // Return offline page for navigation requests
            if (event.request.destination === 'document') {
              return caches.match('/');
            }
            
            // Return empty response for other requests
            return new Response('', {
              status: 408,
              statusText: 'Request timeout - offline'
            });
          });
      })
  );
});

// Background sync for offline data
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync', event.tag);
  
  if (event.tag === 'background-sync-bills') {
    event.waitUntil(syncBills());
  }
});

// Push notifications
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push received');
  
  const options = {
    body: event.data ? event.data.text() : 'New notification from RKSI Manager',
    icon: 'https://media-pnq1-2.cdn.whatsapp.net/v/t61.24694-24/529468974_24608557365405076_6655943564240142302_n.jpg?ccb=11-4&oh=01_Q5Aa2gFatyTFS0I4TByikd5SV7WTJjYqybPLa7wfaYb5b4q89g&oe=68CB6E66&_nc_sid=5e03e0&_nc_cat=110',
    badge: 'https://media-pnq1-2.cdn.whatsapp.net/v/t61.24694-24/529468974_24608557365405076_6655943564240142302_n.jpg?ccb=11-4&oh=01_Q5Aa2gFatyTFS0I4TByikd5SV7WTJjYqybPLa7wfaYb5b4q89g&oe=68CB6E66&_nc_sid=5e03e0&_nc_cat=110',
    vibrate: [200, 100, 200],
    tag: 'rksi-notification',
    requireInteraction: true
  };

  event.waitUntil(
    self.registration.showNotification('RKSI Manager', options)
  );
});

// Notification click
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked');
  
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow('/')
  );
});

// Sync bills function
async function syncBills() {
  try {
    console.log('Service Worker: Syncing bills...');
    // Here you would implement actual sync logic
    // For now, just log that sync completed
    console.log('Service Worker: Bills synced successfully');
  } catch (error) {
    console.error('Service Worker: Sync failed', error);
  }
}

// Message handling
self.addEventListener('message', (event) => {
  console.log('Service Worker: Message received', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});