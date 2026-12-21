import * as React from 'react';
import { router } from '@inertiajs/react';

export function GlobalClickLoader() {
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

      // Never show button loader inside the top header bar, nav menus, or mobile drawer
      if (clickable.closest('header, nav, aside')) {
        return;
      }

      // Skip disabled controls, form submit buttons (they render their own spinner), and toggles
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

      const isButtonLike =
        anchor.classList.contains('rounded-full') ||
        anchor.classList.contains('rounded-xl') ||
        anchor.classList.contains('ax-btn-sheen') ||
        anchor.hasAttribute('download') ||
        anchor.className.includes('px-');

      if (!isButtonLike) return;

      const isDownload = anchor.hasAttribute('download');
      const isNewTab = anchor.target === '_blank';

      if (isDownload || isNewTab) {
        setLoadingElement(anchor, 1500);
      } else {
        setLoadingElement(anchor, 5500);
      }
    };

    const offFinish = router.on('finish', clearActive);
    const offError = router.on('error', clearActive);

    document.addEventListener('click', handleClick, true);
    window.addEventListener('pageshow', clearActive);

    return () => {
      clearActive();
      offFinish();
      offError();
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('pageshow', clearActive);
    };
  }, []);

  return null;
}
