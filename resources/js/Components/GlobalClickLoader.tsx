import * as React from 'react';
import { router } from '@inertiajs/react';

export function GlobalClickLoader() {
  const [routeLoading, setRouteLoading] = React.useState(false);

  React.useEffect(() => {
    let activeEl: HTMLElement | null = null;
    let resetTimer: number | null = null;

    const clearActive = () => {
      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
        resetTimer = null;
      }
      if (activeEl) {
        activeEl.classList.remove('ax-btn-loading');
        activeEl.removeAttribute('aria-busy');
        activeEl = null;
      }
    };

    const setLoadingElement = (el: HTMLElement, autoClearMs: number) => {
      clearActive();
      activeEl = el;
      el.classList.add('ax-btn-loading');
      el.setAttribute('aria-busy', 'true');
      resetTimer = window.setTimeout(clearActive, autoClearMs);
    };

    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const clickable = target.closest('a[href], button') as HTMLElement | null;
      if (!clickable) return;

      // Skip disabled controls, form submit buttons (they render their own spinner), and menu/dropdown toggles
      if (
        clickable.hasAttribute('disabled') ||
        clickable.hasAttribute('aria-expanded') ||
        clickable.dataset.noLoading === 'true'
      ) {
        return;
      }

      if (clickable.tagName === 'BUTTON') {
        const btnType = (clickable as HTMLButtonElement).type;
        if (btnType === 'submit') return;
        const label = (clickable.getAttribute('aria-label') || '').toLowerCase();
        if (label.includes('menu') || label.includes('close')) return;
        return;
      }

      // Anchor links
      const anchor = clickable as HTMLAnchorElement;
      const rawHref = (anchor.getAttribute('href') || '').trim();
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      // Skip brand logo or image-only wrapper links without button styling
      const isButtonLike =
        anchor.classList.contains('rounded-full') ||
        anchor.classList.contains('rounded-xl') ||
        anchor.classList.contains('ax-btn-sheen') ||
        anchor.hasAttribute('download') ||
        anchor.className.includes('px-');

      if (!isButtonLike) return;

      const isDownload = anchor.hasAttribute('download');
      const isNewTab = anchor.target === '_blank';

      // Brief tactile spinner for file downloads & new tabs; full navigation spinner for same-tab navigations
      if (isDownload || isNewTab) {
        setLoadingElement(anchor, 1500);
      } else {
        setLoadingElement(anchor, 5500);
      }
    };

    const offStart = router.on('start', () => {
      setRouteLoading(true);
    });

    const offFinish = router.on('finish', () => {
      setRouteLoading(false);
      clearActive();
    });

    const offError = router.on('error', () => {
      setRouteLoading(false);
      clearActive();
    });

    const handlePageShow = () => {
      setRouteLoading(false);
      clearActive();
    };

    document.addEventListener('click', handleClick, true);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      clearActive();
      offStart();
      offFinish();
      offError();
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  if (!routeLoading) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Loading page"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[120] h-[3px] overflow-hidden bg-sky-500/15"
    >
      <div className="ax-top-loader-bar h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#38BDF8] to-[#F97316] shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
    </div>
  );
}
