/* Update the asset list with node scripts/update-offline.cjs after a source edit. */
importScripts('./sw-assets.js');

const scope = new URL(self.registration.scope);
const prefix = 'cixu-assets:' + encodeURIComponent(scope.pathname) + ':';
const cacheName = prefix + BUILD_ID;
// Preserve opt-in animation downloads when only the interface changes.
const sceneCacheName = prefix + 'scenes:' + SCENE_ID;
const urlFor = path => new URL(path, scope).href;
const shellUrls = new Set(OFFLINE_FILES.map(urlFor));
const sceneUrls = SCENE_FILES.map(urlFor);
const cacheable = new Set([...shellUrls, ...sceneUrls]);
const entry = urlFor('index.html');

// Only package static assets. A hosting login page or error document must
// never masquerade as a vocabulary script or replace the app's cache.
async function fetchAsset(url, cacheMode = 'default') {
  const response = await fetch(new Request(url, { cache: cacheMode, credentials: 'same-origin' }));
  if (!response.ok || response.redirected || new URL(response.url).origin !== scope.origin) {
    throw new Error('Asset unavailable');
  }
  const type = response.headers.get('content-type') || '';
  if (url !== entry && type.includes('text/html')) throw new Error('Unexpected document');
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const isUpdate = !!self.registration.active;
    const cache = await caches.open(cacheName);
    try {
      await Promise.all(OFFLINE_FILES.map(async file => {
        const url = urlFor(file);
        await cache.put(url, await fetchAsset(url, isUpdate ? 'no-cache' : 'default'));
      }));
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName && name !== sceneCacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const isHome = request.mode === 'navigate' &&
    (url.pathname === scope.pathname || url.pathname === new URL(entry).pathname);
  if (!isHome && !cacheable.has(url.href)) return;
  const key = isHome ? entry : url.href;
  event.respondWith((async () => {
    const cache = await caches.open(shellUrls.has(key) ? cacheName : sceneCacheName);
    const hit = await cache.match(key);
    if (hit) return hit;
    // The original response still reaches the page if the device is out of storage.
    const response = await fetchAsset(key);
    try { await cache.put(key, response.clone()); } catch {}
    return response;
  })());
});

async function countScenes(cache) {
  const hits = await Promise.all(sceneUrls.map(url => cache.match(url)));
  return hits.filter(Boolean).length;
}

let downloading = null;
const progressPorts = new Set();
function downloadScenes(cache) {
  if (!downloading) {
    downloading = (async () => {
      let saved = 0;
      for (const url of sceneUrls) {
        if (!await cache.match(url)) await cache.put(url, await fetchAsset(url));
        saved++;
        for (const port of progressPorts) port.postMessage({ state: 'downloading', saved, total: sceneUrls.length });
      }
    })().finally(() => { downloading = null; });
  }
  return downloading;
}

self.addEventListener('message', event => {
  const port = event.ports[0];
  const command = event.data?.command;
  if (!port || (command !== 'count-scenes' && command !== 'download-scenes')) return;
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(sceneCacheName);
      if (command === 'download-scenes') {
        progressPorts.add(port);
        await downloadScenes(cache);
      }
      port.postMessage({ state: 'ready', saved: await countScenes(cache), total: sceneUrls.length });
    } catch {
      port.postMessage({ state: 'failed' });
    } finally {
      progressPorts.delete(port);
      port.close();
    }
  })());
});
