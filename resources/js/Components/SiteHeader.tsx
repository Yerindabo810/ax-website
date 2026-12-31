import * as React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@inertiajs/react';
import {
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Handshake,
  Layers,
  Menu,
  MessageCircle,
  Phone,
  School,
  Smartphone,
  User,
  X,
} from 'lucide-react';
import {
  CLIENT_PORTALS,
  NAV_ABOUT,
  NAV_PRODUCTS,
  NAV_SERVICES,
  SITE_INFO,
  type NavSubItem,
} from '@/data/site';
import { cn, useRoutes } from '@/lib/utils';

type DropdownKey = 'products' | 'services' | 'about' | 'portals' | null;

function NavIcon({ name, className }: { name: NavSubItem['iconName']; className?: string }) {
  const icons = {
    graduation: GraduationCap,
    school: School,
    layers: Layers,
    code: Code2,
    smartphone: Smartphone,
    globe: Globe,
    handshake: Handshake,
    user: User,
    download: Download,
    building: Building2,
    book: BookOpen,
    external: ExternalLink,
  };
  const Icon = icons[name] || Layers;
  return <Icon className={cn('h-4 w-4', className)} />;
}

export function SiteHeader({ light = false }: { light?: boolean }) {
  const { currentPath, routeUrl, assetUrl } = useRoutes();
  const [openDropdown, setOpenDropdown] = React.useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileAccordion, setMobileAccordion] = React.useState<DropdownKey>(null);
  const [portalTarget, setPortalTarget] = React.useState<HTMLElement | null>(null);
  const headerRef = React.useRef<HTMLElement | null>(null);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const closeMenuButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentPath]);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  React.useEffect(() => {
    if (!mobileOpen || !portalTarget) return;

    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    const desktopViewport = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    closeMenuButtonRef.current?.focus();
    desktopViewport.addEventListener('change', closeOnDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktopViewport.removeEventListener('change', closeOnDesktop);
      if (!desktopViewport.matches) menuButton?.focus();
    };
  }, [mobileOpen, portalTarget]);

  const isProductsActive = currentPath === '/systems' || currentPath.startsWith('/systems/');
  const isServicesActive = currentPath === '/services';
  const isAboutActive = ['/about', '/portfolio', '/downloads'].includes(currentPath);

  const toggleMenu = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        ref={headerRef}
        data-theme={light ? 'light' : 'dark'}
        className="site-chrome sticky top-0 z-50 border-b border-[color:var(--site-border)] bg-[var(--site-header)] pt-2 pb-[7px] backdrop-blur-md"
      >
        <div className="container flex h-[58px] items-center justify-between gap-2 sm:h-[62px] sm:gap-4">
          {/* Brand */}
          <Link href={routeUrl('/')} className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink group">
            <img
              src={assetUrl('images/ax-logo-christmas.jpg')}
              alt="AX Technologies Uganda Logo"
              className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full object-cover ring-1 ring-[color:var(--site-border)] transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-none min-w-0">
              <div className="font-display text-[13px] sm:text-base font-extrabold tracking-tight text-[color:var(--site-text)] truncate">
                AX <span className="text-[color:var(--site-brand)]">TECHNOLOGIES</span>
              </div>
              <div className="mt-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--site-muted)]">
                Uganda
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
            <Link
              href={routeUrl('/')}
              className={cn(
                'px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                currentPath === '/'
                  ? 'bg-[var(--site-selected)] text-[color:var(--site-text)]'
                  : 'text-[color:var(--site-muted)] hover:text-[color:var(--site-text)] hover:bg-[var(--site-hover)]'
              )}
            >
              Home
            </Link>

            {/* Products */}
            <div
              className="relative"
            >
              <button
                type="button"
                onClick={() => toggleMenu('products')}
                aria-expanded={openDropdown === 'products'}
                className={cn(
                  'inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  isProductsActive || openDropdown === 'products'
                    ? 'bg-[var(--site-selected)] text-[color:var(--site-text)]'
                    : 'text-[color:var(--site-muted)] hover:text-[color:var(--site-text)] hover:bg-[var(--site-hover)]'
                )}
              >
                Products
                <ChevronDown className={cn('h-3.5 w-3.5 text-[color:var(--site-muted)] transition-transform duration-200', openDropdown === 'products' && 'rotate-180 text-[color:var(--site-accent)]')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'products'}
                items={NAV_PRODUCTS}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                widthClass="w-[260px]"
              />
            </div>

            {/* Services */}
            <div
              className="relative"
            >
              <button
                type="button"
                onClick={() => toggleMenu('services')}
                aria-expanded={openDropdown === 'services'}
                className={cn(
                  'inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  isServicesActive || openDropdown === 'services'
                    ? 'bg-[var(--site-selected)] text-[color:var(--site-text)]'
                    : 'text-[color:var(--site-muted)] hover:text-[color:var(--site-text)] hover:bg-[var(--site-hover)]'
                )}
              >
                Services
                <ChevronDown className={cn('h-3.5 w-3.5 text-[color:var(--site-muted)] transition-transform duration-200', openDropdown === 'services' && 'rotate-180 text-[color:var(--site-accent)]')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'services'}
                items={NAV_SERVICES}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                widthClass="w-[270px]"
              />
            </div>

            {/* About */}
            <div
              className="relative"
            >
              <button
                type="button"
                onClick={() => toggleMenu('about')}
                aria-expanded={openDropdown === 'about'}
                className={cn(
                  'inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  isAboutActive || openDropdown === 'about'
                    ? 'bg-[var(--site-selected)] text-[color:var(--site-text)]'
                    : 'text-[color:var(--site-muted)] hover:text-[color:var(--site-text)] hover:bg-[var(--site-hover)]'
                )}
              >
                About
                <ChevronDown className={cn('h-3.5 w-3.5 text-[color:var(--site-muted)] transition-transform duration-200', openDropdown === 'about' && 'rotate-180 text-[color:var(--site-accent)]')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'about'}
                items={NAV_ABOUT}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                widthClass="w-[260px]"
              />
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <div
              className="relative hidden md:block"
            >
              <button
                type="button"
                onClick={() => toggleMenu('portals')}
                aria-expanded={openDropdown === 'portals'}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[color:var(--site-muted)] transition-colors hover:bg-[var(--site-hover)] hover:text-[color:var(--site-text)]"
              >
                Client Portals
                <ChevronDown className={cn('h-3.5 w-3.5 text-[color:var(--site-muted)] transition-transform duration-200', openDropdown === 'portals' && 'rotate-180')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'portals'}
                items={CLIENT_PORTALS}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                alignRight
                widthClass="w-[250px]"
              />
            </div>

            <Link
              href={routeUrl('/contact')}
              className="hidden min-h-10 items-center rounded-lg border border-[color:var(--site-border)] px-4 text-sm font-semibold text-[color:var(--site-text)] transition-colors hover:bg-[var(--site-hover)] sm:inline-flex"
            >
              Contact
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--site-selected)] px-4 text-[color:var(--site-accent)] transition-colors hover:bg-[var(--site-hover)] lg:hidden"
            >
              <Menu className="h-4 w-4 shrink-0" />
              <span className="text-xs font-bold">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Render above the sticky header and floating site actions. */}
      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 z-[100] bg-slate-950/35 lg:hidden"
                />
                <motion.aside
                  role="dialog"
                  aria-modal="true"
                  aria-label="Navigation menu"
                  data-theme={light ? 'light' : 'dark'}
                  onKeyDown={(event) => {
                    if (event.key !== 'Tab') return;

                    const controls = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
                    const first = controls[0];
                    const last = controls[controls.length - 1];
                    if (event.shiftKey && document.activeElement === first) {
                      event.preventDefault();
                      last?.focus();
                    } else if (!event.shiftKey && document.activeElement === last) {
                      event.preventDefault();
                      first?.focus();
                    }
                  }}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="site-chrome fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-[110] mx-auto flex max-h-[calc(100dvh-1.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] max-w-lg flex-col overflow-hidden rounded-2xl border border-[color:var(--site-border)] bg-[var(--site-panel)] shadow-xl lg:hidden"
                >
                  <div className="flex shrink-0 items-center justify-between border-b border-[color:var(--site-border)] bg-[var(--site-inset)] px-5 py-3">
                    <h2 className="font-display text-lg font-bold text-[color:var(--site-text)]">Menu</h2>
                    <button
                      ref={closeMenuButtonRef}
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close Menu"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--site-panel)] text-[color:var(--site-text)] transition-colors hover:bg-[var(--site-hover)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <nav aria-label="Mobile navigation" className="min-h-0 flex-1 divide-y divide-[color:var(--site-border)] overflow-y-auto overscroll-contain px-5 py-1">
                    <Link
                      href={routeUrl('/')}
                      aria-current={currentPath === '/' ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex min-h-12 items-center py-2 text-base font-semibold',
                        currentPath === '/' ? 'text-[color:var(--site-accent)]' : 'text-[color:var(--site-text)] hover:text-[color:var(--site-accent)]'
                      )}
                    >
                      Home
                    </Link>

                    <MobileGroup
                      title="Products"
                      active={mobileAccordion === 'products'}
                      onToggle={() => setMobileAccordion(mobileAccordion === 'products' ? null : 'products')}
                      items={NAV_PRODUCTS}
                      routeUrl={routeUrl}
                      onNavigate={() => setMobileOpen(false)}
                    />
                    <MobileGroup
                      title="Services"
                      active={mobileAccordion === 'services'}
                      onToggle={() => setMobileAccordion(mobileAccordion === 'services' ? null : 'services')}
                      items={NAV_SERVICES}
                      routeUrl={routeUrl}
                      onNavigate={() => setMobileOpen(false)}
                    />
                    <MobileGroup
                      title="About"
                      active={mobileAccordion === 'about'}
                      onToggle={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
                      items={NAV_ABOUT}
                      routeUrl={routeUrl}
                      onNavigate={() => setMobileOpen(false)}
                    />
                    <MobileGroup
                      title="Client Portals"
                      active={mobileAccordion === 'portals'}
                      onToggle={() => setMobileAccordion(mobileAccordion === 'portals' ? null : 'portals')}
                      items={CLIENT_PORTALS}
                      routeUrl={routeUrl}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </nav>

                  <div className="shrink-0 space-y-2.5 border-t border-[color:var(--site-border)] bg-[var(--site-inset)] px-5 py-4">
                    <Link
                      href={routeUrl('/contact')}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      Contact
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={SITE_INFO.primaryTel}
                        className="flex items-center justify-center gap-1.5 rounded-full border border-[color:var(--site-border)] bg-[var(--site-panel)] py-2 text-xs font-bold text-[color:var(--site-muted)]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[color:var(--site-accent)]" /> {SITE_INFO.primaryPhoneDisplay}
                      </a>
                      <a
                        href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-full border border-[color:var(--site-border)] bg-[var(--site-warm-bg)] py-2 text-xs font-bold text-[color:var(--site-warm)]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          portalTarget
        )}
    </>
  );
}

function DropdownPanel({
  open,
  items,
  currentPath,
  routeUrl,
  onClose,
  alignRight = false,
  widthClass = 'w-[340px]',
}: {
  open: boolean;
  items: NavSubItem[];
  currentPath: string;
  routeUrl: (path: string) => string;
  onClose: () => void;
  alignRight?: boolean;
  widthClass?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className={cn('absolute top-full pt-3 z-50', alignRight ? 'right-0' : 'left-0', widthClass)}
        >
          <div className="rounded-2xl border border-[color:var(--site-border)] bg-[var(--site-panel)] p-1.5 shadow-xl backdrop-blur-2xl">
            {items.map((item) => {
              const isActive = !item.external && currentPath === item.href;
              const content = (
                <>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--site-selected)] text-[color:var(--site-accent)] border border-[color:var(--site-border)] transition-colors">
                    <NavIcon name={item.iconName} />
                  </div>
                  <div className="min-w-0 flex-1 flex items-center gap-2">
                    <span className="font-display text-sm font-semibold text-[color:var(--site-text)] group-hover:text-[color:var(--site-accent)] transition-colors truncate">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[var(--site-warm-bg)] border border-[color:var(--site-border)] px-2 py-0.5 text-[10px] font-bold text-[color:var(--site-warm)] shrink-0">
                        {item.badge}
                      </span>
                    )}
                    {item.external && <ExternalLink className="h-3.5 w-3.5 text-[color:var(--site-muted)] ml-auto shrink-0" />}
                  </div>
                </>
              );

              if (item.external) {
                return (
                  <a
                    key={item.href + item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors group hover:bg-[var(--site-hover)]"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link
                  key={item.href + item.label}
                  href={routeUrl(item.href)}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors group',
                    isActive ? 'bg-[var(--site-selected)]' : 'hover:bg-[var(--site-hover)]'
                  )}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MobileGroup({
  title,
  active,
  onToggle,
  items,
  routeUrl,
  onNavigate,
}: {
  title: string;
  active: boolean;
  onToggle: () => void;
  items: NavSubItem[];
  routeUrl: (path: string) => string;
  onNavigate: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={active}
        className="flex min-h-12 w-full items-center justify-between py-2 text-left text-base font-semibold text-[color:var(--site-text)] hover:text-[color:var(--site-accent)]"
      >
        <span>{title}</span>
        <ChevronDown className={cn('h-4 w-4 text-[color:var(--site-muted)] transition-transform', active && 'rotate-180 text-[color:var(--site-accent)]')} />
      </button>
      {active && (
        <div className="mb-2 space-y-1 rounded-lg bg-[var(--site-inset)] p-1.5">
          {items.map((item) =>
            item.external ? (
              <a
                key={item.href + item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[color:var(--site-muted)] hover:bg-[var(--site-hover)] hover:text-[color:var(--site-text)]"
              >
                <NavIcon name={item.iconName} className="text-[color:var(--site-accent)] shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                <ExternalLink className="h-3 w-3 text-[color:var(--site-muted)]" />
              </a>
            ) : (
              <Link
                key={item.href + item.label}
                href={routeUrl(item.href)}
                onClick={onNavigate}
                className="flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[color:var(--site-muted)] hover:bg-[var(--site-hover)] hover:text-[color:var(--site-text)]"
              >
                <NavIcon name={item.iconName} className="text-[color:var(--site-accent)] shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}
