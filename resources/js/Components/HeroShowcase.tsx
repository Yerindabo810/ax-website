import * as React from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';
import { cn, useRoutes } from '@/lib/utils';

const HERO_TABS = [
  {
    id: 'smartschool',
    label: 'SmartSchool Dashboard',
    url: 'https://school.axtechnologies.net/ax-secondary-school/',
    badge: 'Production Live',
    image: 'images/smartschool-executive-dashboard.png',
    title: 'SmartSchool.ug — Academic & Fees Dashboard (Live Interface)',
    contain: false,
  },
  {
    id: 'reports',
    label: 'CBC Report Cards',
    url: 'https://school.axtechnologies.net/',
    badge: 'UNEB Compliant',
    image: 'images/smartschool-report-card-student.jpg',
    title: 'SmartSchool.ug — Student Holding Official CBC Report Card',
    contain: true,
  },
  {
    id: 'fees',
    label: 'Fees & Billing',
    url: 'https://school.axtechnologies.net/',
    badge: 'Bursar Ledger',
    image: 'images/smartschool-fees-finance.png',
    title: 'SmartSchool.ug — Student Fees Recording & Billing',
    contain: false,
  },
];

export function HeroShowcase() {
  const { assetUrl } = useRoutes();
  const [activeId, setActiveId] = React.useState(HERO_TABS[0].id);
  const [isPaused, setIsPaused] = React.useState(false);
  const [loadedMap, setLoadedMap] = React.useState<Record<string, boolean>>({});
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const mobileY = useTransform(scrollYProgress, [0, 1], [34, -34]);

  // Preload all 3 showcase images for instant buttery switches
  React.useEffect(() => {
    HERO_TABS.forEach((tab) => {
      const img = new Image();
      img.onload = () => setLoadedMap((prev) => ({ ...prev, [tab.id]: true }));
      img.src = assetUrl(tab.image);
    });
  }, [assetUrl]);

  // Gentle auto-cycle every 5.5s when user isn't hovering
  React.useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = HERO_TABS.findIndex((t) => t.id === prev);
        return HERO_TABS[(idx + 1) % HERO_TABS.length].id;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = HERO_TABS.find((t) => t.id === activeId) || HERO_TABS[0];
  const isCurrentLoaded = !!loadedMap[current.id];

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto mt-12 max-w-5xl"
    >
      {/* Interactive Sliding Pill Tabs */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {HERO_TABS.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveId(tab.id);
                setIsPaused(true);
              }}
              className={cn(
                'relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors',
                active
                  ? 'text-white'
                  : 'bg-white/90 text-slate-600 border border-slate-200 hover:bg-white hover:text-slate-950'
              )}
            >
              {active && (
                <motion.span
                  layoutId="heroShowcaseActiveTab"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#0F172A] shadow-md shadow-slate-900/20"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {active && <Sparkles className="h-3 w-3 text-[#F97316]" />}
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Browser Frame with subtle scroll parallax */}
      <motion.div
        style={{ y: frameY }}
        className="relative rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xl shadow-slate-900/12"
      >
        <div className="flex flex-wrap items-center gap-3 rounded-t-xl border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-600 truncate">
            <Lock className="h-3 w-3 text-emerald-600 shrink-0" />
            <span className="truncate">{current.url}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {current.badge}
          </span>
        </div>

        <div className="relative block w-full overflow-hidden rounded-b-xl bg-slate-100 text-left min-h-[260px] sm:min-h-[420px]">
          {!isCurrentLoaded && (
            <div aria-hidden="true" className="absolute inset-0 ax-shimmer z-10 pointer-events-none" />
          )}
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={assetUrl(current.image)}
              alt={current.title}
              onLoad={() => setLoadedMap((prev) => ({ ...prev, [current.id]: true }))}
              initial={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.99, filter: 'blur(4px)' }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'w-full',
                current.contain
                  ? 'h-[400px] sm:h-[480px] object-contain bg-gradient-to-br from-blue-50/70 via-white to-slate-50 p-2'
                  : 'h-auto max-h-[520px] object-cover object-top'
              )}
            />
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Floating Mobile Preview with Scroll Parallax + Subtle Bob */}
      <motion.div
        style={{ y: mobileY }}
        initial={{ opacity: 0, x: 28, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block absolute -right-4 -bottom-6 w-48 lg:w-56 overflow-hidden rounded-2xl border-4 border-white bg-slate-900 shadow-2xl ax-float-slow"
      >
        <img
          src={assetUrl('images/smartschool-mobile-preview.png?v=2')}
          alt="SmartSchool Mobile administrator dashboard"
          className="w-full h-auto object-cover"
        />
      </motion.div>
    </motion.div>
  );
}
