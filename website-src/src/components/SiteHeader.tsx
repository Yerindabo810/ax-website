import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import { cn } from '@/lib/utils';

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

interface SiteHeaderProps {
  currentPage?: string;
}

export function SiteHeader({ currentPage = 'index.html' }: SiteHeaderProps) {
  const [openDropdown, setOpenDropdown] = React.useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileAccordion, setMobileAccordion] = React.useState<DropdownKey>('products');
  const headerRef = React.useRef<HTMLElement | null>(null);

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
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isProductsActive = ['smartschool.html', 'campusdesk.html', 'systems.html'].includes(currentPage);
  const isServicesActive = currentPage === 'services.html';
  const isAboutActive = ['about.html', 'portfolio.html', 'downloads.html'].includes(currentPage);

  const toggleMenu = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(15,23,42,0.04)]"
    >
      <div className="container flex h-[74px] items-center justify-between gap-4">
        {/* Brand */}
        <a href="index.html" className="flex items-center gap-3 shrink-0 group">
          <img
            src="ax-logo.png"
            alt="AX Technologies Uganda Logo"
            className="h-10 w-10 rounded-xl object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-none">
            <div className="font-display text-base font-extrabold tracking-tight text-[#0F172A]">
              AX <span className="text-[#F97316]">TECHNOLOGIES</span>
            </div>
            <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Uganda
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          <a
            href="index.html"
            className={cn(
              'px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors',
              currentPage === 'index.html'
                ? 'text-[#0B4FB8] bg-blue-50/90'
                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
            )}
          >
            Home
          </a>

          {/* Products Dropdown */}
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
                'inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors',
                isProductsActive || openDropdown === 'products'
                  ? 'text-[#0B4FB8] bg-blue-50/90'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
              )}
            >
              Products
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  openDropdown === 'products' && 'rotate-180'
                )}
              />
            </button>
            <DropdownPanel
              open={openDropdown === 'products'}
              items={NAV_PRODUCTS}
              currentPage={currentPage}
              widthClass="w-[340px]"
            />
          </div>

          {/* Services Dropdown */}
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
                'inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors',
                isServicesActive || openDropdown === 'services'
                  ? 'text-[#0B4FB8] bg-blue-50/90'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  openDropdown === 'services' && 'rotate-180'
                )}
              />
            </button>
            <DropdownPanel
              open={openDropdown === 'services'}
              items={NAV_SERVICES}
              currentPage={currentPage}
              widthClass="w-[360px]"
            />
          </div>

          {/* Pricing */}
          <a
            href="pricing.html"
            className={cn(
              'px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors',
              currentPage === 'pricing.html'
                ? 'text-[#0B4FB8] bg-blue-50/90'
                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
            )}
          >
            Pricing
          </a>

          {/* About Dropdown */}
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
                'inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors',
                isAboutActive || openDropdown === 'about'
                  ? 'text-[#0B4FB8] bg-blue-50/90'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
              )}
            >
              About
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  openDropdown === 'about' && 'rotate-180'
                )}
              />
            </button>
            <DropdownPanel
              open={openDropdown === 'about'}
              items={NAV_ABOUT}
              currentPage={currentPage}
              widthClass="w-[340px]"
            />
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Client Portals Dropdown */}
          <div
            className="relative hidden md:block"
            onMouseEnter={() => setOpenDropdown('portals')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('portals')}
              aria-expanded={openDropdown === 'portals'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Client Portals
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 text-slate-500 transition-transform duration-200',
                  openDropdown === 'portals' && 'rotate-180'
                )}
              />
            </button>
            <DropdownPanel
              open={openDropdown === 'portals'}
              items={CLIENT_PORTALS}
              currentPage={currentPage}
              alignRight
              widthClass="w-[300px]"
            />
          </div>

          <a
            href="contact.html"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B4FB8] to-[#1D4ED8] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Get in Touch
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Navigation Menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 z-[80] w-[86vw] max-w-[340px] bg-white shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <a href="index.html" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
                  <img src="ax-logo.png" alt="AX Technologies Logo" className="h-9 w-9 object-contain" />
                  <span className="font-display font-extrabold text-slate-900">
                    AX <span className="text-[#F97316]">TECH</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Menu"
                  className="h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
                <a
                  href="index.html"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold',
                    currentPage === 'index.html' ? 'bg-blue-50 text-[#0B4FB8]' : 'text-slate-800 hover:bg-slate-100'
                  )}
                >
                  Home
                </a>

                <MobileGroup
                  title="Products"
                  active={mobileAccordion === 'products'}
                  onToggle={() => setMobileAccordion(mobileAccordion === 'products' ? null : 'products')}
                  items={NAV_PRODUCTS}
                  onNavigate={() => setMobileOpen(false)}
                />

                <MobileGroup
                  title="Services"
                  active={mobileAccordion === 'services'}
                  onToggle={() => setMobileAccordion(mobileAccordion === 'services' ? null : 'services')}
                  items={NAV_SERVICES}
                  onNavigate={() => setMobileOpen(false)}
                />

                <a
                  href="pricing.html"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold',
                    currentPage === 'pricing.html' ? 'bg-blue-50 text-[#0B4FB8]' : 'text-slate-800 hover:bg-slate-100'
                  )}
                >
                  Pricing
                </a>

                <MobileGroup
                  title="About"
                  active={mobileAccordion === 'about'}
                  onToggle={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
                  items={NAV_ABOUT}
                  onNavigate={() => setMobileOpen(false)}
                />

                <MobileGroup
                  title="Client Portals (Live Login)"
                  active={mobileAccordion === 'portals'}
                  onToggle={() => setMobileAccordion(mobileAccordion === 'portals' ? null : 'portals')}
                  items={CLIENT_PORTALS}
                  onNavigate={() => setMobileOpen(false)}
                />
              </div>

              <div className="border-t border-slate-200 p-4 space-y-2.5 bg-slate-50">
                <a
                  href="contact.html"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B4FB8] py-3 text-sm font-bold text-white shadow-md"
                >
                  Get in Touch
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={SITE_INFO.primaryTel}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-700"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0B4FB8]" /> {SITE_INFO.primaryPhoneDisplay}
                  </a>
                  <a
                    href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2 text-xs font-bold text-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function DropdownPanel({
  open,
  items,
  currentPage,
  alignRight = false,
  widthClass = 'w-[340px]',
}: {
  open: boolean;
  items: NavSubItem[];
  currentPage: string;
  alignRight?: boolean;
  widthClass?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className={cn(
            'absolute top-full pt-2 z-50',
            alignRight ? 'right-0' : 'left-0',
            widthClass
          )}
        >
          <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-xl shadow-slate-900/10 backdrop-blur-xl">
            {items.map((item) => {
              const isActive = !item.external && currentPage === item.href;
              return (
                <a
                  key={item.href + item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={cn(
                    'flex items-start gap-3 rounded-xl p-2.5 transition-colors group',
                    isActive ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                  )}
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0B4FB8] border border-blue-100 group-hover:bg-[#0B4FB8] group-hover:text-white transition-colors">
                    <NavIcon name={item.iconName} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-slate-900 group-hover:text-[#0B4FB8]">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                          {item.badge}
                        </span>
                      )}
                      {item.external && (
                        <ExternalLink className="h-3 w-3 text-slate-400 ml-auto shrink-0" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 leading-snug line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </a>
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
  onNavigate,
}: {
  title: string;
  active: boolean;
  onToggle: () => void;
  items: NavSubItem[];
  onNavigate: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-bold text-slate-800"
      >
        <span>{title}</span>
        <ChevronDown className={cn('h-4 w-4 text-slate-500 transition-transform', active && 'rotate-180')} />
      </button>
      {active && (
        <div className="border-t border-slate-200/70 bg-white px-2 py-2 space-y-1">
          {items.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={onNavigate}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <NavIcon name={item.iconName} className="text-[#0B4FB8] shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.external && <ExternalLink className="h-3 w-3 text-slate-400" />}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
