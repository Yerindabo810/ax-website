import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Search,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Table2,
  Globe,
  Smartphone,
  Terminal,
  Lock,
} from 'lucide-react';
import {
  AccessLevel,
  MODULE_COLUMNS,
  ROLE_CATEGORIES,
  RoleCategoryId,
  SYSTEM_ROLES,
  SystemRole,
} from '@/data/roles';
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

const ACCESS_META: Record<
  AccessLevel,
  { label: string; dotClass: string; chipClass: string }
> = {
  full: {
    label: 'Full Control',
    dotClass: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]',
    chipClass: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
  },
  scoped: {
    label: 'Scoped Access',
    dotClass: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]',
    chipClass: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
  },
  view: {
    label: 'Read-Only',
    dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]',
    chipClass: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
  },
  none: {
    label: 'Restricted',
    dotClass: 'bg-slate-700',
    chipClass: 'border-slate-700/80 bg-slate-800/60 text-slate-500',
  },
};

interface SystemRolesShowcaseProps {
  id?: string;
  compactHeader?: boolean;
}

export function SystemRolesShowcase({
  id = 'system-roles',
  compactHeader = false,
}: SystemRolesShowcaseProps) {
  const [viewMode, setViewMode] = React.useState<'inspector' | 'matrix'>('inspector');
  const [activeCategory, setActiveCategory] = React.useState<RoleCategoryId>('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedRoleId, setSelectedRoleId] = React.useState<string>(SYSTEM_ROLES[0].id);

  const filteredRoles = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYSTEM_ROLES.filter((role) => {
      if (activeCategory !== 'all' && role.category !== activeCategory) return false;
      if (!q) return true;
      return (
        role.name.toLowerCase().includes(q) ||
        role.categoryLabel.toLowerCase().includes(q) ||
        role.summary.toLowerCase().includes(q) ||
        role.capabilities.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  // Keep selected role synced with active filter
  const activeRole = React.useMemo(() => {
    const found = filteredRoles.find((r) => r.id === selectedRoleId);
    return found || filteredRoles[0] || SYSTEM_ROLES[0];
  }, [filteredRoles, selectedRoleId]);

  const activeIndex = filteredRoles.findIndex((r) => r.id === activeRole.id);

  const stepRole = (dir: -1 | 1) => {
    if (filteredRoles.length <= 1) return;
    const nextIdx = (activeIndex + dir + filteredRoles.length) % filteredRoles.length;
    setSelectedRoleId(filteredRoles[nextIdx].id);
  };

  const countFor = (cat: RoleCategoryId) =>
    cat === 'all' ? SYSTEM_ROLES.length : SYSTEM_ROLES.filter((r) => r.category === cat).length;

  const ActiveIcon = ROLE_ICONS[activeRole.iconKey];

  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden scroll-mt-24 bg-[#070E1F] text-white border-y border-slate-800',
        compactHeader ? 'py-16 sm:py-20' : 'py-16 sm:py-24'
      )}
    >
      {/* Subtle tech grid & ambient glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #60a5fa 1px, transparent 1px), linear-gradient(to bottom, #60a5fa 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl" />

      <div className="container relative">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              RBAC Architecture &bull; {SYSTEM_ROLES.length} Roles &bull; 5 Departments
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              System Roles &amp;{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-orange-400 bg-clip-text text-transparent">
                Access Capabilities
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Inspect every role in SmartSchool.ug—each equipped with isolated permissions, dedicated tools, and real-time web &amp; mobile workflows.
            </p>
          </div>

          {/* Mode Switcher: Interactive Inspector vs Permission Matrix */}
          <div className="inline-flex self-start lg:self-auto rounded-xl border border-slate-700/80 bg-slate-900/90 p-1 shadow-lg">
            <button
              type="button"
              onClick={() => setViewMode('inspector')}
              className={cn(
                'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-all',
                viewMode === 'inspector'
                  ? 'bg-[#0B4FB8] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Role Inspector
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={cn(
                'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-all',
                viewMode === 'matrix'
                  ? 'bg-[#0B4FB8] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <Table2 className="h-3.5 w-3.5" />
              Access Matrix
            </button>
          </div>
        </div>

        {/* Main Console Frame */}
        <div className="rounded-3xl border border-slate-700/70 bg-slate-950/80 shadow-2xl backdrop-blur-md overflow-hidden">
          {/* Console Top Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-4 sm:px-6 py-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-blue-400" />
                <span>smartschool.ug / rbac / {activeCategory}</span>
              </div>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {ROLE_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all',
                      isSelected
                        ? 'bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/50'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    )}
                  >
                    <span>{cat.shortLabel}</span>
                    <span className="font-mono text-[10px] opacity-75">{countFor(cat.id)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {viewMode === 'inspector' ? (
            /* VIEW 1: SPLIT-PANE INTERACTIVE ROLE INSPECTOR */
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
              {/* Left Rail: Role Directory */}
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/50 flex flex-col">
                <div className="p-3 border-b border-slate-800/80">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search role or capability..."
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/90 pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/40"
                    />
                  </div>
                </div>

                <div className="flex-1 max-h-[300px] lg:max-h-[470px] overflow-y-auto p-2 space-y-1">
                  {filteredRoles.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500">
                      No matching roles found.
                    </div>
                  ) : (
                    filteredRoles.map((role) => {
                      const Icon = ROLE_ICONS[role.iconKey];
                      const isActive = role.id === activeRole.id;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setSelectedRoleId(role.id)}
                          className={cn(
                            'w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left transition-all',
                            isActive
                              ? 'bg-gradient-to-r from-[#0B4FB8]/35 to-blue-900/20 text-white ring-1 ring-blue-400/50 shadow-sm'
                              : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                          )}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={cn(
                                'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                                role.badgeBg,
                                role.badgeText
                              )}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="truncate text-xs sm:text-[13px] font-bold leading-tight">
                                {role.name}
                              </div>
                              <div className="truncate text-[10.5px] text-slate-400 mt-0.5">
                                {role.scope}
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] text-slate-500">
                            {role.code}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right Pane: Live Role Telemetry & Capabilities */}
              <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-slate-950 via-[#0A1328] to-slate-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRole.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    {/* Header Identity Row */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/90 pb-5">
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border',
                            activeRole.badgeBg,
                            activeRole.badgeText,
                            activeRole.accent
                          )}
                        >
                          <ActiveIcon className="h-7 w-7" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-slate-400">
                              {activeRole.code}
                            </span>
                            <span
                              className={cn(
                                'rounded-md px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider',
                                activeRole.badgeBg,
                                activeRole.badgeText
                              )}
                            >
                              {activeRole.categoryLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10.5px] font-semibold text-slate-300">
                              <Lock className="h-2.5 w-2.5 text-orange-400" />
                              Scope: {activeRole.scope}
                            </span>
                          </div>
                          <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-white">
                            {activeRole.name}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-xl">
                            {activeRole.summary}
                          </p>
                        </div>
                      </div>

                      {/* Platform Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeRole.platforms.map((plat) => (
                          <span
                            key={plat}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[11px] font-bold text-slate-200"
                          >
                            {plat === 'Android App' ? (
                              <Smartphone className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Globe className="h-3 w-3 text-blue-400" />
                            )}
                            {plat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Module Access Telemetry Strip */}
                    <div>
                      <div className="mb-2.5 flex items-center justify-between">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-400">
                          Module Access Clearance
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          Enforced Server-Side
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {MODULE_COLUMNS.map((mod) => {
                          const lvl = activeRole.moduleAccess[mod.key];
                          const meta = ACCESS_META[lvl];
                          return (
                            <div
                              key={mod.key}
                              className={cn(
                                'flex items-center justify-between rounded-xl border px-3 py-2 text-xs',
                                meta.chipClass
                              )}
                            >
                              <span className="font-semibold truncate pr-2">{mod.short}</span>
                              <span className="inline-flex items-center gap-1.5 shrink-0 text-[10px] font-mono uppercase">
                                <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} />
                                {lvl === 'none' ? '—' : lvl}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Numbered System Capabilities */}
                    <div>
                      <div className="mb-2.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-400">
                        Core System Capabilities
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeRole.capabilities.map((cap, idx) => (
                          <div
                            key={cap}
                            className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5 transition-colors hover:border-slate-700"
                          >
                            <span className="font-mono text-[11px] font-extrabold text-orange-400 bg-orange-500/10 border border-orange-400/20 rounded-lg px-2 py-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <div className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-snug">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                              <span>{cap}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Stepper Footer */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => stepRole(-1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800 transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Previous Role
                  </button>

                  <span className="font-mono text-[11px] text-slate-400">
                    Role <strong className="text-white">{Math.max(1, activeIndex + 1)}</strong> of{' '}
                    <strong className="text-white">{filteredRoles.length}</strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => stepRole(1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B4FB8] px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-colors"
                  >
                    Next Role
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* VIEW 2: ENTERPRISE PERMISSION MATRIX TABLE */
            <div className="p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
                <span>Click any role row to open its full capability profile in the Inspector.</span>
                <div className="flex flex-wrap items-center gap-3">
                  {(['full', 'scoped', 'view', 'none'] as AccessLevel[]).map((lvl) => (
                    <span key={lvl} className="inline-flex items-center gap-1.5">
                      <span className={cn('h-2 w-2 rounded-full', ACCESS_META[lvl].dotClass)} />
                      <span>{ACCESS_META[lvl].label}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-800">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-900/90 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      <th className="py-3 pl-4 pr-3">Role &amp; Scope</th>
                      {MODULE_COLUMNS.map((col) => (
                        <th key={col.key} className="py-3 px-2.5 text-center">
                          {col.short}
                        </th>
                      ))}
                      <th className="py-3 pl-2.5 pr-4 text-right">Platforms</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-xs">
                    {filteredRoles.map((role) => {
                      const Icon = ROLE_ICONS[role.iconKey];
                      return (
                        <tr
                          key={role.id}
                          onClick={() => {
                            setSelectedRoleId(role.id);
                            setViewMode('inspector');
                          }}
                          className="cursor-pointer bg-slate-950/60 hover:bg-blue-950/35 transition-colors"
                        >
                          <td className="py-3 pl-4 pr-3">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={cn(
                                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                                  role.badgeBg,
                                  role.badgeText
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="font-bold text-white leading-tight">{role.name}</div>
                                <div className="text-[10.5px] text-slate-400">
                                  {role.categoryLabel} &bull; {role.scope}
                                </div>
                              </div>
                            </div>
                          </td>
                          {MODULE_COLUMNS.map((col) => {
                            const lvl = role.moduleAccess[col.key];
                            const meta = ACCESS_META[lvl];
                            return (
                              <td key={col.key} className="py-3 px-2.5 text-center">
                                <span
                                  title={`${col.label}: ${meta.label}`}
                                  className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase text-slate-300"
                                >
                                  <span className={cn('h-2 w-2 rounded-full', meta.dotClass)} />
                                  <span className={lvl === 'none' ? 'text-slate-600' : ''}>
                                    {lvl === 'none' ? '—' : lvl}
                                  </span>
                                </span>
                              </td>
                            );
                          })}
                          <td className="py-3 pl-2.5 pr-4 text-right">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              {role.platforms.includes('Web Portal') && (
                                <span
                                  title="Web Portal"
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-blue-300"
                                >
                                  <Globe className="h-3 w-3" />
                                </span>
                              )}
                              {role.platforms.includes('Android App') && (
                                <span
                                  title="Android App"
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-emerald-300"
                                >
                                  <Smartphone className="h-3 w-3" />
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
