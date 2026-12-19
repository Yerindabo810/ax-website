import * as React from 'react';
import { motion } from 'framer-motion';
import { Check, HelpCircle, Layers, School, Sparkles } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CAMPUSDESK_PLANS, SMARTSCHOOL_TIERS } from '@/data/site';
import { cn } from '@/lib/utils';

const ENROLLMENT_PRESETS = [
  { label: '0–50', students: 40, tierId: 'starter' },
  { label: '51–100', students: 80, tierId: 'basic' },
  { label: '101–250', students: 180, tierId: 'standard' },
  { label: '251–400', students: 320, tierId: 'growth' },
  { label: '401–700', students: 550, tierId: 'advanced' },
  { label: '701–1,000', students: 850, tierId: 'premium' },
  { label: '1,000+', students: 1200, tierId: 'enterprise' },
];

export function PricingInteractive() {
  const [selectedTierId, setSelectedTierId] = React.useState<string>('advanced');
  const [campusMode, setCampusMode] = React.useState<'online' | 'offline'>('online');
  const [activeProduct, setActiveProduct] = React.useState<'smartschool' | 'campusdesk'>('smartschool');

  React.useEffect(() => {
    if (window.location.hash === '#campusdesk-pricing') {
      setActiveProduct('campusdesk');
    }
  }, []);

  return (
    <div className="space-y-16">
      <Tabs
        value={activeProduct}
        onValueChange={(val) => setActiveProduct(val as 'smartschool' | 'campusdesk')}
        className="w-full"
      >
        <div className="flex flex-col items-center gap-4">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="smartschool">SmartSchool.ug Plans</TabsTrigger>
            <TabsTrigger value="campusdesk">CampusDesk Packages</TabsTrigger>
          </TabsList>
        </div>

        {/* SMARTSCHOOL TAB */}
        <TabsContent value="smartschool" className="mt-10 space-y-10">
          <div id="smartschool-pricing" className="scroll-mt-24 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              SmartSchool.ug Annual Plans
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Pick your student capacity bracket below to highlight the matching annual package. Every plan includes a 90-day post-activation grace window.
            </p>

            {/* Quick enrollment selector */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <span className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Enrollment:
              </span>
              {ENROLLMENT_PRESETS.map((preset) => {
                const active = selectedTierId === preset.tierId;
                return (
                  <button
                    key={preset.tierId}
                    type="button"
                    onClick={() => setSelectedTierId(preset.tierId)}
                    className={cn(
                      'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                      active
                        ? 'bg-[#0B4FB8] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href="https://school.axtechnologies.net/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4FB8] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-800 transition-colors"
              >
                Open SmartSchool.ug
              </a>
              <a
                href="https://school.axtechnologies.net/register-school"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                Register your school on SmartSchool.ug
              </a>
            </div>
          </div>

          {/* Tiers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SMARTSCHOOL_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <motion.div
                  key={tier.id}
                  layout
                  whileHover={{ y: -4 }}
                  className={cn(
                    'relative flex flex-col justify-between rounded-2xl border p-6 transition-all',
                    isSelected || tier.featured
                      ? 'border-orange-400 bg-white shadow-xl shadow-orange-950/10 ring-2 ring-orange-500/20'
                      : 'border-slate-200 bg-white shadow-sm hover:shadow-md'
                  )}
                >
                  {tier.featured && (
                    <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-3 py-0.5 text-[11px] font-extrabold text-white shadow-md">
                      <Sparkles className="h-3 w-3" /> MOST POPULAR
                    </span>
                  )}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'text-xs font-bold uppercase tracking-wider',
                          tier.featured ? 'text-orange-600' : 'text-[#0B4FB8]'
                        )}
                      >
                        {tier.tag}
                      </span>
                      {isSelected && (
                        <Badge variant="orange" className="text-[10px] py-0.5">
                          Selected Fit
                        </Badge>
                      )}
                    </div>
                    <h3 className="mt-2 text-xl font-extrabold text-slate-900">{tier.name}</h3>
                    <div className="mt-1 text-xs font-semibold text-slate-500">{tier.capacity}</div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          'font-display text-3xl font-extrabold',
                          tier.featured ? 'text-orange-600' : 'text-[#0F172A]'
                        )}
                      >
                        {tier.price}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{tier.period}</span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 border-b border-slate-100 pb-4">
                      {tier.summary}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="contact.html"
                    className={cn(
                      'mt-6 flex w-full items-center justify-center rounded-xl py-2.5 text-xs font-bold transition-all',
                      tier.featured || isSelected
                        ? 'bg-[#0B4FB8] text-white shadow-md hover:bg-blue-800'
                        : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    )}
                  >
                    {tier.ctaLabel}
                  </a>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* CAMPUSDESK TAB */}
        <TabsContent value="campusdesk" className="mt-10 space-y-10">
          <div id="campusdesk-pricing" className="scroll-mt-24 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              CampusDesk Pricing
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Compare the initial deployment payment and annual renewal across Offline Local Network and Online Cloud modes.
            </p>

            {/* Offline vs Online Toggle */}
            <div className="mt-6 inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setCampusMode('online')}
                className={cn(
                  'rounded-xl px-5 py-2 text-xs font-bold transition-all',
                  campusMode === 'online'
                    ? 'bg-[#0F2043] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                )}
              >
                Online Cloud System
              </button>
              <button
                type="button"
                onClick={() => setCampusMode('offline')}
                className={cn(
                  'rounded-xl px-5 py-2 text-xs font-bold transition-all',
                  campusMode === 'offline'
                    ? 'bg-[#0F2043] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                )}
              >
                Offline System
              </button>
            </div>
          </div>

          {/* 3 Cards for selected mode */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CAMPUSDESK_PLANS[campusMode].map((plan) => (
              <motion.div
                key={`${campusMode}-${plan.name}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  'relative flex flex-col justify-between rounded-2xl border p-7 text-center bg-white',
                  plan.featured
                    ? 'border-amber-400 shadow-xl shadow-amber-950/10 ring-2 ring-amber-400/25'
                    : 'border-slate-200 shadow-sm'
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#0F2043] px-3.5 py-0.5 text-[11px] font-bold text-amber-400 shadow">
                    MOST SCHOOLS CHOOSE
                  </span>
                )}
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-3">
                    <School className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">{plan.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{plan.capacity}</p>
                  <div className="mt-5 font-display text-3xl font-extrabold text-[#0F2043]">
                    {plan.initial}
                  </div>
                  <div className="text-xs font-medium text-slate-500 mt-1">Initial payment</div>
                  <div className="mt-5 border-t border-slate-100 pt-4 text-sm font-bold text-slate-700">
                    {plan.renewal}
                  </div>
                </div>

                <a
                  href="https://campusdesk.axtechnologies.net/register"
                  className={cn(
                    'mt-6 inline-flex w-full items-center justify-center rounded-xl py-2.5 text-xs font-bold transition-all',
                    plan.featured
                      ? 'bg-[#0F2043] text-white hover:bg-slate-800 shadow-md'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  )}
                >
                  Register on CampusDesk
                </a>
              </motion.div>
            ))}
          </div>

          {/* Included Features Box */}
          <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0B4FB8]">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Included CampusDesk Features (Every Package)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CAMPUSDESK_PLANS.includedFeatures.map((feat) => (
                <div key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Interactive FAQ Accordion */}
      <div className="max-w-4xl mx-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <div className="flex items-center gap-2.5 mb-6">
          <HelpCircle className="h-5 w-5 text-[#0B4FB8]" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible defaultValue="q1">
          <AccordionItem value="q1">
            <AccordionTrigger>
              Does SmartSchool.ug support both Primary and Secondary schools?
            </AccordionTrigger>
            <AccordionContent>
              Yes. SmartSchool.ug is built specifically for Ugandan schools, supporting Nursery/Primary grading schemes, the New Lower Secondary CBC Competency-Based Curriculum, and A-Level subject combinations.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q2">
            <AccordionTrigger>What is included in the SmartSchool annual fee?</AccordionTrigger>
            <AccordionContent>
              Every tier includes dedicated isolated database hosting, a unique school subdomain portal, automated CBC/UNEB grading engines, printable termly report cards with verification QR codes, and bursar receipts.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q3">
            <AccordionTrigger>
              What is the difference between CampusDesk Offline and Online plans?
            </AccordionTrigger>
            <AccordionContent>
              The Offline System runs locally inside your school LAN/intranet with minimal bandwidth requirements, while the Online System runs on cloud servers with instant internet access for parents, remote administrators, WhatsApp webhooks, and multi-device login anywhere.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q4">
            <AccordionTrigger>How do we get started and migrate existing student lists?</AccordionTrigger>
            <AccordionContent>
              Simply contact us through our website form, WhatsApp (+256 772 651 444), or direct phone. We provision your isolated school portal, import your existing student biodata from Excel spreadsheets, and train your bursar, DOS, and teaching staff.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
