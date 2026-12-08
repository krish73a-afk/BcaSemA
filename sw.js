const CACHE_NAME = 'bcasema-pwa-v1';
const PRECACHE_ASSETS = [
  "./",
  "./assets/css/components.css",
  "./assets/css/dark-theme.css",
  "./assets/css/master-bank.css",
  "./assets/css/unit-pages.css",
  "./assets/css/webapp-overhaul.css",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon.svg",
  "./assets/js/concept-bank.js",
  "./assets/js/data.js",
  "./assets/js/guide-text.js",
  "./assets/js/pwa.js",
  "./assets/js/pyq-data.js",
  "./assets/js/site.js",
  "./assets/js/unit-advanced-subtopics.js",
  "./assets/js/unit-concept-notes.js",
  "./assets/js/unit-enrichment.js",
  "./assets/js/unit-example-visuals.js",
  "./assets/js/unit-lessons.js",
  "./assets/js/unit-master-topics-extra.js",
  "./assets/js/unit-master-topics-stem.js",
  "./assets/js/unit-master-topics.js",
  "./assets/js/unit-quiz-page.js",
  "./assets/js/unit-quizzes.js",
  "./assets/js/unit-subtopics.js",
  "./computer-architecture.html",
  "./concept-bank.html",
  "./environmental-science.html",
  "./general-english.html",
  "./index.html",
  "./indian-knowledge-system.html",
  "./library/BCA_Sem1_Computer_Architecture.pdf",
  "./library/BCA_Sem1_Environmental_Science_Sustainability.pdf",
  "./library/BCA_Sem1_General_English_I.pdf",
  "./library/BCA_Sem1_Indian_Knowledge_System.pdf",
  "./library/BCA_Sem1_Mathematical_Foundation_CS_I.pdf",
  "./library/BCA_Sem1_Problem_Solving_Techniques.pdf",
  "./manifest.webmanifest",
  "./mathematical-foundations.html",
  "./problem-solving.html",
  "./quizzes/environment-science-400q.html",
  "./study-library.html",
  "./study-path.html",
  "./units/computer-architecture-unit-1.html",
  "./units/computer-architecture-unit-2.html",
  "./units/computer-architecture-unit-3.html",
  "./units/computer-architecture-unit-4.html",
  "./units/environmental-science-unit-1.html",
  "./units/environmental-science-unit-2.html",
  "./units/environmental-science-unit-3.html",
  "./units/environmental-science-unit-4.html",
  "./units/general-english-unit-1.html",
  "./units/general-english-unit-2.html",
  "./units/general-english-unit-3.html",
  "./units/general-english-unit-4.html",
  "./units/general-english-unit-5.html",
  "./units/general-english-unit-6.html",
  "./units/indian-knowledge-system-unit-1.html",
  "./units/indian-knowledge-system-unit-2.html",
  "./units/indian-knowledge-system-unit-3.html",
  "./units/indian-knowledge-system-unit-4.html",
  "./units/indian-knowledge-system-unit-5.html",
  "./units/mathematical-foundations-unit-1.html",
  "./units/mathematical-foundations-unit-2.html",
  "./units/mathematical-foundations-unit-3.html",
  "./units/mathematical-foundations-unit-4.html",
  "./units/problem-solving-unit-1.html",
  "./units/problem-solving-unit-2.html",
  "./units/problem-solving-unit-3.html",
  "./units/problem-solving-unit-4.html"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/JS/CSS so updates arrive quickly, falling back to cache offline
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
