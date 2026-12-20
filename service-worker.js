const CACHE_NAME = "3-application-v10";

const FICHIERS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./donnees/langues/fr.json",
    "./donnees/langues/questions-intimite.uk.json",
    "./donnees/langues/questions.uk.json",
    "./donnees/langues/langue.js",
  "./manifest.json",
  "./logo.png",
  "./icon-192.png",
  "./icon-512.png",
  "./logo_android.png",
  "./images/ecran-accueil.jpg",
  "./images/chat.jpg",
  "./images/bandeau-match.jpg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(FICHIERS);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (noms) {
      return Promise.all(
        noms
          .filter(function (nom) {
            return nom !== CACHE_NAME;
          })
          .map(function (nom) {
            return caches.delete(nom);
          })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(function () {
      return caches.match(event.request);
    })
  );
});
