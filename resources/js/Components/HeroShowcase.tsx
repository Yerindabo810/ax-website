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
  const frameY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const mobileY = useTransform(scrollYProgress, [0, 1], [42, -42]);

  React.useEffect(() => {
    HERO_TABS.forEach((tab) => {
      const img = new Image();
      img.onload = () => setLoadedMap((prev) => ({ ...prev, [tab.id]: true }));
      img.src = assetUrl(tab.image);
    });
  }, [assetUrl]);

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
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto max-w-5xl"
    >
      {/* Ambient Neon Backglow */}
      <div className="pointer-events-none absolute -inset-6 rounded-[36px] bg-gradient-to-r from-blue-600/20 via-sky-400/15 to-orange-500/20 blur-3xl opacity-75" />

      {/* Interactive Sliding Pill Tabs */}
      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-center gap-2">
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
                'relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors',
                active
                  ? 'text-slate-950'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
              )}
            >
              {active && (
                <motion.span
                  layoutId="heroShowcaseActiveTab"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-300 via-white to-sky-200 shadow-[0_0_24px_rgba(56,189,248,0.45)]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {active && <Sparkles className="h-3 w-3 text-[#0B4FB8]" />}
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dark Glass Browser Frame */}
      <motion.div
        style={{ y: frameY }}
        className="relative z-10 rounded-2xl border border-white/15 bg-[#0B1224]/90 p-2 shadow-[0_32px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl ring-1 ring-sky-400/15"
      >
        <div className="flex flex-wrap items-center gap-3 rounded-t-xl border-b border-white/10 bg-[#0F172A]/95 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          </div>
          <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium text-slate-300 truncate">
            <Lock className="h-3 w-3 text-emerald-400 shrink-0" />
            <span className="truncate">{current.url}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {current.badge}
          </span>
        </div>

        <div className="relative block w-full overflow-hidden rounded-b-xl bg-[#050814] text-left min-h-[260px] sm:min-h-[420px]">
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
                  ? 'h-[400px] sm:h-[480px] object-contain bg-gradient-to-br from-[#0F172A] via-[#0B1224] to-[#050814] p-3'
                  : 'h-auto max-h-[520px] object-cover object-top'
              )}
            />
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Floating Framed Mobile App Mockup (Full Phone with Bottom Navigation Bar) */}
      <motion.div
        style={{ y: mobileY }}
        initial={{ opacity: 0, x: 30, scale: 0.92 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block absolute -right-6 -bottom-10 z-20 w-44 lg:w-52 ax-float-slow pointer-events-none"
      >
        <img
          src={assetUrl('images/smartschool-mobile-framed.png')}
          alt="SmartSchool Android App framed mobile dashboard"
          className="w-full h-auto object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.85)]"
        />
      </motion.div>
    </motion.div>
  );
}
