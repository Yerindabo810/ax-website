import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  const current = HERO_TABS.find((t) => t.id === activeId) || HERO_TABS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-12 max-w-5xl"
    >
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {HERO_TABS.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all',
                active
                  ? 'bg-[#0F172A] text-white shadow-md shadow-slate-900/15'
                  : 'bg-white/90 text-slate-600 border border-slate-200 hover:bg-white hover:text-slate-950'
              )}
            >
              {active && <Sparkles className="h-3 w-3 text-[#F97316]" />}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xl shadow-slate-900/10">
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

        <div className="relative block w-full overflow-hidden rounded-b-xl bg-slate-100 text-left">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={assetUrl(current.image)}
              alt={current.title}
              initial={{ opacity: 0.4, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.28 }}
              className={cn(
                'w-full',
                current.contain
                  ? 'h-[400px] sm:h-[480px] object-contain bg-gradient-to-br from-blue-50/70 via-white to-slate-50 p-2'
                  : 'h-auto max-h-[520px] object-cover object-top'
              )}
            />
          </AnimatePresence>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 24, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="hidden md:block absolute -right-4 -bottom-6 w-48 lg:w-56 overflow-hidden rounded-2xl border-4 border-white bg-slate-900 shadow-2xl"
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
