// Version 2026-11-25: only images may be stored; application content always uses the network.
const CACHE_VERSION = '4.0.4-language-v2';
const CACHE_PREFIX = 'hack-fortune-v';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const PRECACHE_URLS = ["/image/2em.png", "/image/1er.png", "/image/1xbet_logo.png", "/image/melbet_logo.png"];

async function deleteOwnedCaches(keepCurrent) {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && (!keepCurrent || key !== CACHE_NAME))
        .map(key => caches.delete(key)));
}

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        for (const url of PRECACHE_URLS) {
            try {
                await cache.add(new Request(new URL(url, self.location.href), {
                    cache: 'reload'
                }));
            } catch (_) { /* Optional icon: installation must work without it. */ }
        }
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        await deleteOwnedCaches(true);
        await self.clients.claim();
        const clients = await self.clients.matchAll({
            type: 'window'
        });
        clients.forEach(client => client.postMessage({
            type: 'SW_ACTIVATED',
            version: CACHE_VERSION
        }));
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== self.location.origin) return;
    // Navigations (including directory URLs), PHP, JS, JSON, CSS and APIs never use old content.
    if (request.mode !== 'navigate' && /\.(png|jpe?g|gif|svg|webp|ico)$/i.test(url.pathname)) {
        event.respondWith(imageResponse(request));
    } else {
        event.respondWith(networkOnly(request));
    }
});

async function networkOnly(request) {
    try {
        return await fetch(request, {
            cache: 'no-store'
        });
    } catch (_) {
        return new Response('Connexion Internet requise. Reconnectez-vous puis rechargez la page.', {
            status: 503,
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'no-store'
            }
        });
    }
}

async function imageResponse(request) {
    const cache = await caches.open(CACHE_NAME);
    try {
        const response = await fetch(request, {
            cache: 'no-cache'
        });
        if (response.ok && !/no-store/i.test(response.headers.get('Cache-Control') || '')) {
            await cache.put(request, response.clone());
        }
        return response;
    } catch (_) {
        return (await cache.match(request)) || new Response('', {
            status: 503
        });
    }
}

self.addEventListener('message', event => {
    if (!event.data) return;
    const reply = data => {
        if (event.ports && event.ports[0]) event.ports[0].postMessage(data);
    };
    switch (event.data.type) {
        case 'SKIP_WAITING':
            event.waitUntil(self.skipWaiting());
            break;
        case 'CLAIM_CLIENTS':
            event.waitUntil(self.clients.claim());
            break;
        case 'CLEAR_CACHE':
            event.waitUntil(deleteOwnedCaches(false).then(() => reply({
                success: true
            })));
            break;
        case 'GET_VERSION':
            reply({
                version: CACHE_VERSION
            });
            break;
        case 'CHECK_UPDATE':
            reply({
                version: CACHE_VERSION,
                type: 'VERSION_RESPONSE'
            });
            break;
    }
});