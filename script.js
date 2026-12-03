/**
 * AX TECHNOLOGIES UGANDA - INTERACTIONS SCRIPT
 * Handles mobile navigation, screenshot lightbox modal, policy popups, and contact submission.
 */

// Register inspect/view-source shortcut protection immediately in capture phase
(function attachImmediateInspectGuard() {
  window.addEventListener('contextmenu', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
    e.preventDefault();
    return false;
  }, true);

  window.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const code = (e.code || '').toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;
    if (
      e.key === 'F12' || e.keyCode === 123 || code === 'f12' ||
      (ctrlOrCmd && (key === 'u' || code === 'keyu')) ||
      (ctrlOrCmd && (key === 's' || code === 'keys')) ||
      (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || code === 'keyi' || code === 'keyj' || code === 'keyc')) ||
      (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u'))
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return false;
    }
  }, true);
})();

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initImageLightbox();
  initLegalPopups();
  initSimpleContactForm();
  initScrollReveal();
  initScrollParallax();
  initCardTiltSheen();
  initAxCustomCursor();
  initMediaProtection();
});

/* 1. Mobile Navigation Menu (Slide from Left & Collapse on Click Outside) */
function initMobileNav() {
  const toggleBtn = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!toggleBtn || !navMenu) return;

  // 1. Inject dark backdrop overlay if not present
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  // 2. Break navMenu out of header stacking context on mobile so it sits strictly above backdrop
  const navContainer = navMenu.parentElement;
  function syncNavPlacement() {
    if (window.innerWidth <= 768) {
      if (navMenu.parentElement !== document.body) {
        document.body.appendChild(navMenu);
      }
    } else {
      if (navMenu.parentElement !== navContainer && navContainer) {
        navContainer.appendChild(navMenu);
      }
      closeMenu();
    }
  }
  syncNavPlacement();
  window.addEventListener('resize', syncNavPlacement);

  // 3. Add branded drawer header with logo and close button inside the sliding drawer
  if (!navMenu.querySelector('.nav-drawer-header')) {
    const drawerHeader = document.createElement('div');
    drawerHeader.className = 'nav-drawer-header';
    drawerHeader.innerHTML = `
      <a href="index.html" class="nav-drawer-brand">
        <img src="ax-logo.png" alt="AX Technologies Logo">
        <span>AX <span style="color: var(--primary-orange);">TECH</span></span>
      </a>
      <button class="nav-drawer-close" id="nav-drawer-close-btn" aria-label="Close Navigation">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;
    navMenu.insertBefore(drawerHeader, navMenu.firstChild);

    const closeBtn = drawerHeader.querySelector('.nav-drawer-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }
  }

  function openMenu() {
    navMenu.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = 'fa-solid fa-xmark';
    }
  }

  function closeMenu() {
    navMenu.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = 'fa-solid fa-bars';
    }
  }

  // Toggle button click
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navMenu.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Clicking on backdrop collapses menu
  backdrop.addEventListener('click', closeMenu);

  // Clicking ANYWHERE outside the menu collapses it
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active')) {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        closeMenu();
      }
    }
  });

  // Clicking any menu link collapses it
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Pressing Escape key collapses menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMenu();
    }
  });
}

/* 2. Image Lightbox Modal */
function initImageLightbox() {
  const modal = document.getElementById('image-modal');
  const imgElem = document.getElementById('image-element');
  const titleElem = document.getElementById('image-title');
  const closeBtn = document.getElementById('close-image-btn');
  const triggers = document.querySelectorAll('.open-img-modal');

  if (!modal || !imgElem) return;

  function openImage(src, title) {
    imgElem.src = src;
    if (titleElem) titleElem.textContent = title || 'System Screenshot';
    modal.classList.add('active');
  }

  function closeImage() {
    imgElem.src = '';
    modal.classList.remove('active');
  }

  triggers.forEach(card => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-src');
      const title = card.getAttribute('data-title');
      if (src) openImage(src, title);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeImage);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeImage();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeImage();
    }
  });
}

/* 3. Legal Modals (Privacy & Terms) */
function initLegalPopups() {
  const privacyModal = document.getElementById('privacy-modal');
  const termsModal = document.getElementById('terms-modal');

  const openPrivacy = document.querySelectorAll('.modal-trigger-privacy');
  const openTerms = document.querySelectorAll('.modal-trigger-terms');

  const closePrivacy = document.getElementById('close-privacy-btn');
  const closeTerms = document.getElementById('close-terms-btn');

  function open(m) { if (m) m.classList.add('active'); }
  function close(m) { if (m) m.classList.remove('active'); }

  openPrivacy.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    open(privacyModal);
  }));

  openTerms.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    open(termsModal);
  }));

  if (closePrivacy) closePrivacy.addEventListener('click', () => close(privacyModal));
  if (closeTerms) closeTerms.addEventListener('click', () => close(termsModal));

  [privacyModal, termsModal].forEach(m => {
    if (!m) return;
    m.addEventListener('click', (e) => {
      if (e.target === m) close(m);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close(privacyModal);
      close(termsModal);
    }
  });
}

/* 4. Contact Form Submission */
function initSimpleContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-alert');

  if (!form || !alertBox) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const oldText = btn.innerHTML;

    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    const data = new FormData(form);

    try {
      const res = await fetch('contact.php', {
        method: 'POST',
        body: data
      });

      const json = await res.json();

      if (json && json.status === 'success') {
        alertBox.className = 'form-alert success';
        alertBox.innerHTML = `<strong>Thank you, ${json.name || ''}!</strong> ${json.message}`;
        form.reset();
      } else {
        alertBox.className = 'form-alert error';
        alertBox.innerHTML = `<strong>Error:</strong> ${json.message || 'Could not send message. Please try again.'}`;
      }
    } catch (err) {
      alertBox.className = 'form-alert error';
      if (window.location.protocol === 'file:') {
        alertBox.innerHTML = `<strong>Notice:</strong> You are viewing the site via local <code>file://</code> protocol. PHP mail scripts require Apache at <a href="http://localhost/ax-website/contact.html" style="text-decoration: underline; font-weight: bold;">http://localhost/ax-website/contact.html</a>. Alternatively, chat directly on WhatsApp at <strong>0772 651 444</strong> or email <strong>axtechnologiesug@gmail.com</strong>.`;
      } else {
        alertBox.innerHTML = `<strong>Notice:</strong> Unable to connect to the mail server. Please reach our team directly on WhatsApp at <strong>0772 651 444</strong> or email <strong>axtechnologiesug@gmail.com</strong>.`;
      }
    } finally {
      btn.innerHTML = oldText;
      btn.disabled = false;
    }
  });
}

/* 5. Smooth Scroll Progress Bar & Dynamic Reveal Engine */
function initScrollProgressBar() {
  let bar = document.querySelector('.scroll-progress-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    document.body.appendChild(bar);
  }

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

function initScrollReveal() {
  initScrollProgressBar();

  // 1. Zoom Pop for Mockups & Media Elements
  const zoomSelectors = [
    '.browser-mockup-frame',
    '.floating-mobile-preview',
    '.whole-image-wrapper',
    '.video-large-container',
    '.hero-mockup-container'
  ];
  document.querySelectorAll(zoomSelectors.join(', ')).forEach(el => {
    el.classList.add('reveal-zoom');
  });

  // 2. Directional Slide-In for 2-Column Sections
  const leftSelectors = ['.contact-info-card', '.about-col-left'];
  const rightSelectors = ['.contact-form-card', '.about-col-right'];
  document.querySelectorAll(leftSelectors.join(', ')).forEach(el => el.classList.add('reveal-slide-left'));
  document.querySelectorAll(rightSelectors.join(', ')).forEach(el => el.classList.add('reveal-slide-right'));

  // 3. Staggered Ripple Animations for Cards in Grids
  const gridContainers = [
    '.systems-directory-grid',
    '.pricing-table-grid',
    '.showcase-grid',
    '.full-screenshots-grid',
    '.stats-bar',
    '.partners-section .container',
    '.stack-cards-grid'
  ];

  gridContainers.forEach(containerSelector => {
    const containers = document.querySelectorAll(containerSelector);
    containers.forEach(container => {
      const items = Array.from(container.children);
      items.forEach((item, index) => {
        if (!item.classList.contains('reveal-on-scroll') && 
            !item.classList.contains('reveal-zoom') &&
            !item.classList.contains('reveal-slide-left') &&
            !item.classList.contains('reveal-slide-right')) {
          item.classList.add('reveal-on-scroll');
        }
        // Stagger progressive delay by index (0ms, 120ms, 240ms, 360ms...)
        item.style.transitionDelay = `${(index % 4) * 120}ms`;
      });
    });
  });

  // 4. Section Headings & Titles
  document.querySelectorAll('.section-title-wrap, .banner-title, .banner-desc').forEach(el => {
    if (!el.classList.contains('reveal-clip-up') && !el.classList.contains('reveal-zoom')) {
      el.classList.add('reveal-clip-up');
    }
  });
  document.querySelectorAll('.section-heading, .legal-container, .pricing-note-card').forEach(el => {
    if (!el.classList.contains('reveal-on-scroll') && !el.classList.contains('reveal-zoom') && !el.classList.contains('reveal-clip-up')) {
      el.classList.add('reveal-on-scroll');
    }
  });

  // 5. Gather All Reveal Targets
  const allRevealElements = document.querySelectorAll(
    '.reveal-on-scroll, .reveal-slide-left, .reveal-slide-right, .reveal-zoom, .reveal-clip-up'
  );

  if (!allRevealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    allRevealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  // 6. IntersectionObserver with tuned rootMargin
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -45px 0px'
  });

  allRevealElements.forEach(el => {
    // If element is already high up in the viewport on initial page load, reveal quickly
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
      setTimeout(() => el.classList.add('revealed'), 80);
    } else {
      observer.observe(el);
    }
  });
}

/* 6. Media & Source Inspection Protection */
function initMediaProtection() {
  // Prevent right-click context menu across the page (still allow inside form inputs)
  document.addEventListener('contextmenu', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      return true;
    }
    e.preventDefault();
    return false;
  });

  // Prevent dragging on images and videos (drag-to-save)
  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') {
      e.preventDefault();
      return false;
    }
  });

  // Enforce nodownload and disable Picture-in-Picture on all video tags
  document.querySelectorAll('video').forEach((v) => {
    v.setAttribute('controlsList', 'nodownload noplaybackrate');
    v.setAttribute('disablePictureInPicture', 'true');
    v.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  // Block F12, Ctrl+U (View Source), Ctrl+Shift+I/J/C (DevTools), and Ctrl+S (Save)
  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (
      e.key === 'F12' || e.keyCode === 123 ||
      (ctrlOrCmd && key === 'u') ||
      (ctrlOrCmd && key === 's') ||
      (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u'))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);
}

/* 7. Scroll-Linked Parallax Depth */
function initScrollParallax() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroMockup = document.querySelector('.hero-mockup-container');
  const floatingPreview = document.querySelector('.floating-mobile-preview');
  const statsBar = document.querySelector('.stats-bar');
  if (!heroMockup && !floatingPreview && !statsBar) return;

  let ticking = false;
  const applyParallax = () => {
    ticking = false;
    if (window.innerWidth < 768) {
      if (floatingPreview) floatingPreview.style.transform = '';
      if (heroMockup) heroMockup.style.transform = '';
      return;
    }
    const y = window.scrollY || window.pageYOffset || 0;
    const capped = Math.min(y, 900);

    if (floatingPreview) {
      const floatShift = Math.round(capped * -0.055 * 10) / 10;
      floatingPreview.style.transform = `translate3d(0, ${floatShift}px, 0)`;
    }
    if (heroMockup && heroMockup.classList.contains('revealed')) {
      const tilt = Math.max(0, 1.5 - capped * 0.004);
      heroMockup.style.transform = `perspective(1200px) rotateX(${tilt.toFixed(2)}deg)`;
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyParallax);
    }
  }, { passive: true });
}

/* 8. Interactive Brand Sheen Following Pointer on Cards */
function initCardTiltSheen() {
  if (!window.matchMedia || !window.matchMedia('(pointer: fine) and (hover: hover)').matches) return;

  const cards = document.querySelectorAll('.system-directory-card, .pricing-card, .whole-image-wrapper');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    }, { passive: true });
  });
}

/* 9. Custom Magnetic AX Brand Pointer (Desktop Mouse Only) */
function initAxCustomCursor() {
  if (
    !window.matchMedia ||
    !window.matchMedia('(pointer: fine) and (hover: hover)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const dot = document.createElement('div');
  dot.className = 'ax-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  const ring = document.createElement('div');
  ring.className = 'ax-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');

  document.body.appendChild(ring);
  document.body.appendChild(dot);
  document.documentElement.classList.add('ax-custom-cursor-active');

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;

  const updateCursorContext = (target) => {
    if (!target || !target.closest) return;

    const inDarkZone = !!target.closest('.page-banner, .partners-section, .site-footer');
    ring.classList.toggle('is-dark-zone', inDarkZone);

    const mediaTarget = target.closest('.open-img-modal');
    const interactiveTarget = target.closest('a, button, [role="button"], .btn, .pricing-card, .system-directory-card');

    if (mediaTarget) {
      ring.classList.remove('is-hover');
      ring.classList.add('is-media');
      ring.textContent = 'VIEW';
    } else if (interactiveTarget) {
      ring.classList.remove('is-media');
      ring.classList.add('is-hover');
      ring.textContent = '';
    } else {
      ring.classList.remove('is-hover', 'is-media');
      ring.textContent = '';
    }
  };

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

    if (!visible) {
      visible = true;
      ringX = targetX;
      ringY = targetY;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    }

    updateCursorContext(e.target);
  }, { passive: true });

  window.addEventListener('mousedown', () => {
    ring.classList.add('is-down');
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) scale(1.4)`;
  });

  window.addEventListener('mouseup', () => {
    ring.classList.remove('is-down');
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) scale(1)`;
  });

  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
  });

  const loop = () => {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

