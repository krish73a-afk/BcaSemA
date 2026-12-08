(() => {
  'use strict';

  const isSubdir = /\/(units|quizzes)\//.test(location.pathname);
  const swPath = isSubdir ? '../sw.js' : './sw.js';
  const scopePath = isSubdir ? '../' : './';

  // Register Service Worker for 100% offline PWA support (no 24/7 server needed)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(swPath, { scope: scopePath }).catch(() => {});
    });
  }

  // Inject PWA install button & offline status pill into topbar
  let deferredPrompt = null;

  function ensureControls() {
    const actions = document.querySelector('.topbar-actions') || document.querySelector('.unit-top-actions') || document.querySelector('.appbar');
    if (!actions) return;

    if (!document.getElementById('pwa-status-pill')) {
      const pill = document.createElement('span');
      pill.id = 'pwa-status-pill';
      pill.className = 'pwa-status-pill';
      pill.title = 'Works offline after first load';
      const updateStatus = () => {
        const online = navigator.onLine;
        pill.classList.toggle('is-offline', !online);
        pill.innerHTML = online
          ? '<span class="pwa-dot"></span> Offline Ready'
          : '<span class="pwa-dot"></span> Offline Mode';
      };
      updateStatus();
      window.addEventListener('online', updateStatus);
      window.addEventListener('offline', updateStatus);
      actions.prepend(pill);
    }

    if (!document.getElementById('pwa-install-btn')) {
      const btn = document.createElement('button');
      btn.id = 'pwa-install-btn';
      btn.type = 'button';
      btn.className = 'pwa-install-btn';
      btn.hidden = true;
      btn.innerHTML = '<span>⬇</span> Install App';
      btn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        try { await deferredPrompt.userChoice; } catch {}
        deferredPrompt = null;
        btn.hidden = true;
      });
      actions.prepend(btn);
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    ensureControls();
    const btn = document.getElementById('pwa-install-btn');
    if (btn) btn.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    const btn = document.getElementById('pwa-install-btn');
    if (btn) btn.hidden = true;
  });

  document.addEventListener('DOMContentLoaded', ensureControls);
})();
