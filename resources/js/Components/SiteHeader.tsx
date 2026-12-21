import * as React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@inertiajs/react';
import {
  ArrowUpRight,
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

export function SiteHeader() {
  const { currentPath, routeUrl, assetUrl } = useRoutes();
  const [openDropdown, setOpenDropdown] = React.useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileAccordion, setMobileAccordion] = React.useState<DropdownKey>('products');
  const [portalTarget, setPortalTarget] = React.useState<HTMLElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const headerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    setPortalTarget(document.body);
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isProductsActive = ['/systems/smartschool', '/systems'].includes(currentPath);
  const isServicesActive = currentPath === '/services';
  const isAboutActive = ['/about', '/portfolio', '/downloads'].includes(currentPath);

  const toggleMenu = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 px-3 sm:px-5 pt-3 pb-1 pointer-events-none"
      >
        <div
          className={cn(
            'pointer-events-auto mx-auto max-w-7xl flex h-[58px] sm:h-[66px] items-center justify-between gap-2 sm:gap-4 rounded-full px-3 sm:px-5 border backdrop-blur-2xl transition-all duration-300',
            scrolled
              ? 'bg-[#090E1E]/90 border-white/15 shadow-[0_16px_45px_rgba(0,0,0,0.65)]'
              : 'bg-[#090E1E]/72 border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          )}
        >
          {/* Brand */}
          <Link href={routeUrl('/')} className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink group">
            <img
              src={assetUrl('images/ax-logo-christmas.jpg')}
              alt="AX Technologies Uganda Logo"
              className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full object-cover ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-none min-w-0">
              <div className="font-display text-[13px] sm:text-base font-extrabold tracking-tight text-white truncate">
                AX <span className="text-[#F97316]">TECHNOLOGIES</span>
              </div>
              <div className="mt-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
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
                  ? 'text-white bg-white/12'
                  : 'text-slate-300 hover:text-white hover:bg-white/8'
              )}
            >
              Home
            </Link>

            {/* Products */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('products')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => toggleMenu('products')}
                aria-expanded={openDropdown === 'products'}
                className={cn(
                  'inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  isProductsActive || openDropdown === 'products'
                    ? 'text-white bg-white/12'
                    : 'text-slate-300 hover:text-white hover:bg-white/8'
                )}
              >
                Products
                <ChevronDown className={cn('h-3.5 w-3.5 text-slate-400 transition-transform duration-200', openDropdown === 'products' && 'rotate-180 text-sky-400')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'products'}
                items={NAV_PRODUCTS}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                widthClass="w-[340px]"
              />
            </div>

            {/* Services */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => toggleMenu('services')}
                aria-expanded={openDropdown === 'services'}
                className={cn(
                  'inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  isServicesActive || openDropdown === 'services'
                    ? 'text-white bg-white/12'
                    : 'text-slate-300 hover:text-white hover:bg-white/8'
                )}
              >
                Services
                <ChevronDown className={cn('h-3.5 w-3.5 text-slate-400 transition-transform duration-200', openDropdown === 'services' && 'rotate-180 text-sky-400')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'services'}
                items={NAV_SERVICES}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                widthClass="w-[360px]"
              />
            </div>

            {/* About */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => toggleMenu('about')}
                aria-expanded={openDropdown === 'about'}
                className={cn(
                  'inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  isAboutActive || openDropdown === 'about'
                    ? 'text-white bg-white/12'
                    : 'text-slate-300 hover:text-white hover:bg-white/8'
                )}
              >
                About
                <ChevronDown className={cn('h-3.5 w-3.5 text-slate-400 transition-transform duration-200', openDropdown === 'about' && 'rotate-180 text-sky-400')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'about'}
                items={NAV_ABOUT}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                widthClass="w-[340px]"
              />
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <div
              className="relative hidden md:block"
              onMouseEnter={() => setOpenDropdown('portals')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => toggleMenu('portals')}
                aria-expanded={openDropdown === 'portals'}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-sky-400/40 hover:bg-white/10 hover:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Client Portals
                <ChevronDown className={cn('h-3.5 w-3.5 text-slate-400 transition-transform duration-200', openDropdown === 'portals' && 'rotate-180')} />
              </button>
              <DropdownPanel
                open={openDropdown === 'portals'}
                items={CLIENT_PORTALS}
                currentPath={currentPath}
                routeUrl={routeUrl}
                onClose={() => setOpenDropdown(null)}
                alignRight
                widthClass="w-[300px]"
              />
            </div>

            <Link
              href={routeUrl('/contact')}
              className="ax-btn-sheen hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#3B82F6] pl-4 pr-2 py-1.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.03] hover:shadow-blue-500/45"
            >
              <span>Get Started</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-950">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-white hover:bg-white/15"
            >
              <Menu className="h-4 w-4 shrink-0" />
              <span className="text-xs font-bold">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered via Portal outside backdrop-filter header */}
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
                  className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm lg:hidden"
                />
                <motion.aside
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="fixed inset-y-0 left-0 z-[110] flex h-[100dvh] w-[86vw] max-w-[340px] flex-col bg-[#080D1C] border-r border-white/10 shadow-2xl lg:hidden"
                >
                  <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                    <Link href={routeUrl('/')} className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
                      <img src={assetUrl('images/ax-logo-christmas.jpg')} alt="AX Technologies Logo" className="h-10 w-10 rounded-full object-cover ring-1 ring-white/20" />
                      <span className="font-display font-extrabold text-white">
                        AX <span className="text-[#F97316]">TECH</span>
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close Menu"
                      className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-2">
                    <Link
                      href={routeUrl('/')}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold',
                        currentPath === '/' ? 'bg-sky-500/15 text-sky-300' : 'text-slate-200 hover:bg-white/8'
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
                      title="Client Portals (Live Login)"
                      active={mobileAccordion === 'portals'}
                      onToggle={() => setMobileAccordion(mobileAccordion === 'portals' ? null : 'portals')}
                      items={CLIENT_PORTALS}
                      routeUrl={routeUrl}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </div>

                  <div className="shrink-0 border-t border-white/10 p-4 space-y-2.5 bg-[#050814]">
                    <Link
                      href={routeUrl('/contact')}
                      onClick={() => setMobileOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] py-3 text-sm font-bold text-white shadow-lg"
                    >
                      Get Started <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={SITE_INFO.primaryTel}
                        className="flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 py-2 text-xs font-bold text-slate-200"
                      >
                        <Phone className="h-3.5 w-3.5 text-sky-400" /> {SITE_INFO.primaryPhoneDisplay}
                      </a>
                      <a
                        href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 py-2 text-xs font-bold text-emerald-300"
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
          <div className="rounded-2xl border border-white/12 bg-[#0B1224]/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            {items.map((item) => {
              const isActive = !item.external && currentPath === item.href;
              const content = (
                <>
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 text-sky-400 border border-sky-400/20 group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors">
                    <NavIcon name={item.iconName} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                          {item.badge}
                        </span>
                      )}
                      {item.external && <ExternalLink className="h-3 w-3 text-slate-400 ml-auto shrink-0" />}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400 leading-snug line-clamp-2">{item.description}</p>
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
                    className="flex items-start gap-3 rounded-xl p-2.5 transition-colors group hover:bg-white/8"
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
                    'flex items-start gap-3 rounded-xl p-2.5 transition-colors group',
                    isActive ? 'bg-sky-500/15' : 'hover:bg-white/8'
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
    <div className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-bold text-slate-100"
      >
        <span>{title}</span>
        <ChevronDown className={cn('h-4 w-4 text-slate-400 transition-transform', active && 'rotate-180 text-sky-400')} />
      </button>
      {active && (
        <div className="border-t border-white/10 bg-[#050814]/80 px-2 py-2 space-y-1">
          {items.map((item) =>
            item.external ? (
              <a
                key={item.href + item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/8 hover:text-white"
              >
                <NavIcon name={item.iconName} className="text-sky-400 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                <ExternalLink className="h-3 w-3 text-slate-500" />
              </a>
            ) : (
              <Link
                key={item.href + item.label}
                href={routeUrl(item.href)}
                onClick={onNavigate}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/8 hover:text-white"
              >
                <NavIcon name={item.iconName} className="text-sky-400 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}
