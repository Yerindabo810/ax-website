/**
 * AX TECHNOLOGIES UGANDA - SYNCHRONOUS PRELOADER
 * Loaded in <head> so the kinetic Navy/Orange prism loader appears immediately on:
 * - Browser refresh (F5 / Ctrl+R)
 * - Direct page load / first visit
 * - Clicking between internal pages
 */
(function initAxPreloader() {
  if (document.getElementById('ax-page-loader')) return;

  const startMs = Date.now();
  const MIN_SHOW_MS = 3800;
  const MAX_SHOW_MS = 4500;

  const loader = document.createElement('div');
  loader.id = 'ax-page-loader';
  loader.className = 'is-active';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="ax-loader-stage">
      <div class="ax-prism-grid">
        <div class="ax-prism-tile ax-tile-1"></div>
        <div class="ax-prism-tile ax-tile-2"></div>
        <div class="ax-prism-tile ax-tile-3"></div>
        <div class="ax-prism-tile ax-tile-4"></div>
      </div>
      <div class="ax-loader-wordmark">AX <span>TECHNOLOGIES</span></div>
      <div class="ax-loader-beam-track">
        <div class="ax-loader-beam-fill"></div>
      </div>
    </div>
  `;

  // Mount synchronously onto <html> before <body> paints so refresh never flashes content first
  document.documentElement.appendChild(loader);

  let dismissed = false;
  const hideLoader = () => {
    if (dismissed) return;
    dismissed = true;
    loader.classList.remove('is-active');
  };

  const scheduleHide = () => {
    const elapsed = Date.now() - startMs;
    const wait = Math.max(0, MIN_SHOW_MS - elapsed);
    setTimeout(hideLoader, wait);
  };

  if (document.readyState === 'complete') {
    scheduleHide();
  } else {
    window.addEventListener('load', scheduleHide, { once: true });
  }
  setTimeout(hideLoader, MAX_SHOW_MS);

  // Restore cleanly if user presses Browser Back/Forward (bfcache)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      dismissed = false;
      hideLoader();
    }
  });

  // Intercept internal link clicks so the kinetic loader transitions smoothly to the next page
  let navTimer = null;
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;

    const rawHref = (link.getAttribute('href') || '').trim();
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:') ||
      link.hasAttribute('download')
    ) {
      return;
    }

    const targetAttr = (link.getAttribute('target') || '').toLowerCase();
    if (targetAttr === '_blank') return;

    if (/\.(apk|pdf|zip|docx?|xlsx?|png|jpe?g|mp4|webm)(\?.*)?$/i.test(rawHref)) {
      return;
    }

    let destUrl;
    try {
      destUrl = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (destUrl.origin !== window.location.origin) return;
    if (destUrl.pathname === window.location.pathname && destUrl.search === window.location.search) {
      return;
    }

    e.preventDefault();
    dismissed = false;
    loader.classList.add('is-active');

    clearTimeout(navTimer);
    navTimer = setTimeout(() => {
      window.location.href = destUrl.href;
    }, 220);
  });
})();
