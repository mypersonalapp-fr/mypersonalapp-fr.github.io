/* Service worker "réseau d'abord" : tant que tu as du réseau, l'appli va
   toujours chercher la dernière version des fichiers (donc plus jamais
   coincée sur une ancienne version). Le cache ne sert que de secours si
   jamais tu es hors-ligne. */
const CACHE_NAME = "bible-tracker-shell-v141";
const READING_CACHE = "bible-tracker-reading-v1";
const readingData = url => /^bible\/(lsg|etudes)\/\d+\.json$/.test(
  url.pathname.slice(new URL(self.registration.scope).pathname.length)
);
const jsonOk = response => response?.ok && /\bapplication\/json\b/i.test(response.headers.get("content-type") || "");
const SHELL_FILES = [
  "./",
  "./index.html",
  "./style.css?v=89",
  "./script.js?v=141",
  "./firebase-config.js",
  "./video-config.js",
  "./music-config.js",
  "./livres-config.js",
  "./objectif-data.js?v=79",
  "./themes-etude.js?v=78",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", event=>{
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL_FILES)).then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate", event=>{
  event.waitUntil((async ()=>{
    const data = await caches.open(READING_CACHE);
    for(const name of await caches.keys()){
      if(!name.startsWith("bible-tracker-shell-") || name === CACHE_NAME) continue;
      const previous = await caches.open(name);
      for(const request of await previous.keys()){
        if(!readingData(new URL(request.url))) continue;
        const response = await previous.match(request);
        if(jsonOk(response) && !await data.match(request)) await data.put(request, response).catch(()=>{});
      }
      await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event=>{
  const url = new URL(event.request.url);
  if(event.request.method !== "GET" || url.origin !== self.location.origin) return;
  const isReading = readingData(url);
  const target = isReading ? READING_CACHE : CACHE_NAME;
  const network = fetch(event.request, { cache: 'no-store' }).then(response=>({
    response, copy: (isReading ? jsonOk(response) : response.ok) ? response.clone() : null
  }));
  event.waitUntil(network.then(async ({copy})=>{
    if(copy) await (await caches.open(target)).put(event.request, copy);
  }).catch(()=>{}));
  event.respondWith((async ()=>{
    let received;
    try {
      received = (await network).response;
      if(!isReading || jsonOk(received)) return received;
    } catch {}
    const cached = await (await caches.open(target)).match(event.request);
    if(cached && (isReading ? jsonOk(cached) : cached.ok)) return cached;
    return received || new Response("Ressource indisponible", {status:503});
  })());
});
