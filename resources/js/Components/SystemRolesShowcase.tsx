import React from 'react';
import {
  Shield,
  Crown,
  Award,
  ClipboardList,
  GraduationCap,
  Layers,
  UserCheck,
  BookOpen,
  Wallet,
  Settings,
  Package,
  Building2,
  Scale,
  BedDouble,
  HeartHandshake,
  Stethoscope,
  Library,
  FlaskConical,
  Utensils,
  ScanLine,
  Users,
  Backpack,
  CheckCircle2,
} from 'lucide-react';
import { ROLE_CATEGORIES, SYSTEM_ROLES, RoleCategoryId, SystemRole } from '@/data/roles';
import { cn } from '@/lib/utils';

const ROLE_ICONS: Record<SystemRole['iconKey'], React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  crown: Crown,
  award: Award,
  clipboard: ClipboardList,
  graduation: GraduationCap,
  layers: Layers,
  'user-check': UserCheck,
  'book-open': BookOpen,
  wallet: Wallet,
  settings: Settings,
  package: Package,
  building: Building2,
  scale: Scale,
  bed: BedDouble,
  'heart-handshake': HeartHandshake,
  stethoscope: Stethoscope,
  library: Library,
  flask: FlaskConical,
  utensils: Utensils,
  'scan-line': ScanLine,
  users: Users,
  backpack: Backpack,
};

interface SystemRolesShowcaseProps {
  id?: string;
  compactHeader?: boolean;
}

export function SystemRolesShowcase({ id = 'system-roles', compactHeader = false }: SystemRolesShowcaseProps) {
  const [activeCategory, setActiveCategory] = React.useState<RoleCategoryId>('all');

  const filteredRoles = React.useMemo(() => {
    if (activeCategory === 'all') return SYSTEM_ROLES;
    return SYSTEM_ROLES.filter((role) => role.category === activeCategory);
  }, [activeCategory]);

  const countFor = (cat: RoleCategoryId) =>
    cat === 'all' ? SYSTEM_ROLES.length : SYSTEM_ROLES.filter((r) => r.category === cat).length;

  return (
    <section id={id} className={cn('scroll-mt-24 bg-slate-50 border-y border-slate-200/80', compactHeader ? 'py-16 sm:py-20' : 'py-16 sm:py-24')}>
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            Role-Based Access &amp; Capabilities
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Every School Role, <span className="text-[#0B4FB8]">Purpose-Built</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            SmartSchool.ug equips all <strong>{SYSTEM_ROLES.length} school roles</strong> with dedicated dashboards, strict permissions, and tailored tools across web and mobile.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {ROLE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all',
                  active
                    ? 'bg-[#0B4FB8] text-white shadow-md shadow-blue-900/15'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                )}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-extrabold',
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  )}
                >
                  {countFor(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Roles Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRoles.map((role) => {
            const IconComp = ROLE_ICONS[role.iconKey];
            return (
              <article
                key={role.id}
                className={cn(
                  'flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md',
                  role.accent
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', role.badgeBg, role.badgeText)}>
                        <IconComp className="h-5 w-5" />
                      </div>
                      <div>
                        <span className={cn('inline-block text-[10.5px] font-extrabold uppercase tracking-wider', role.badgeText)}>
                          {role.categoryLabel}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                          {role.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {role.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {role.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-snug">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
