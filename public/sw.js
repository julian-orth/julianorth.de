/*
 * Service worker: keeps the portfolio usable offline and fast on repeat visits.
 *
 * - Pages and RSC payloads: network first, cached copy when offline.
 * - Hashed build assets (/_next/static): cache first, they never change.
 * - Images, icons, fonts: served from cache, refreshed in the background.
 * - Never touched: non-GET requests, /api (contact form), analytics, other origins,
 *   videos (browsers fetch them in byte ranges, which the Cache API cannot store).
 *
 * Bump VERSION to drop every old cache on the next activation.
 */
const VERSION = "v2";
const PAGES = `pages-${VERSION}`;
const STATIC = `static-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const CACHES = [PAGES, STATIC, ASSETS];

/** The two home pages are cached up front so the app opens offline right after install. */
const PRECACHE = ["/", "/en"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !CACHES.includes(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isSkipped(url, request) {
  return (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_vercel/") ||
    url.pathname.startsWith("/_next/webpack-hmr") ||
    url.pathname === "/sw.js" ||
    /\.(?:mp4|webm)$/i.test(url.pathname)
  );
}

async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    // Next answers with Vary on its router headers; offline any stored copy will do.
    const cached = await cache.match(request, { ignoreVary: true });
    if (cached) return cached;

    // Offline on a page never visited: fall back to the home page in its language.
    if (request.mode === "navigate") {
      const path = new URL(request.url).pathname;
      const home = path === "/en" || path.startsWith("/en/") ? "/en" : "/";
      const fallback = await cache.match(home, { ignoreVary: true });
      if (fallback) return fallback;
    }
    throw error;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(ASSETS);
  const cached = await cache.match(request);
  const refresh = fetch(request).then((response) => {
    if (response.ok) cache.put(request, response.clone());
    return response;
  });

  if (cached) {
    event.waitUntil(refresh.catch(() => undefined));
    return cached;
  }
  return refresh;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (isSkipped(url, request)) return;

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (
    url.pathname.startsWith("/_next/image") ||
    /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?)$/i.test(url.pathname)
  ) {
    event.respondWith(staleWhileRevalidate(request, event));
    return;
  }

  event.respondWith(networkFirst(request));
});
