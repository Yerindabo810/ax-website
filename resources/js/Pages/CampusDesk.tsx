import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const MODULES = [
  { badge: 'Vocational', title: 'Vocational Trades', desc: 'Courses, instructor workloads, student trade enrollment, and workshop tracking.' },
  { badge: 'Finance', title: 'SchoolPay & Fees', desc: 'Live SchoolPay sync, Day/Boarding fees, bursaries, and WhatsApp reminders.' },
  { badge: 'Academics', title: 'CBC & A-Level Grading', desc: 'Formative AOI (20%) & Summative (80%), A-Level points, and UNEB LINs.' },
  { badge: 'Curriculum', title: 'Digital Schemes', desc: 'Submit, review, approve, and print weekly schemes of work online.' },
  { badge: 'Welfare', title: 'Dean & Passouts', desc: 'QR gate passouts, suspension logs, counseling files, and prefects.' },
  { badge: 'Health', title: 'School Sickbay', desc: 'Patient visits, vitals, admissions, and automated drug dispensing stock-out.' },
  { badge: 'Stores', title: 'Uniforms & Requirements', desc: 'Issue uniforms and track termly supplies brought by students.' },
  { badge: 'Portals', title: 'Student & Parent Portals', desc: 'View results, fee statements, attendance, and exam cards anytime.' },
];

const ROLES = [
  {
    color: 'border-l-[#0f2043]',
    title: 'Headteacher & Administration',
    items: [
      'Executive dashboard: expected vs. collected fees, outstanding arrears',
      'Financial document approvals: school budgets and requisitions',
      'Digital scheme of work authorization and review',
      'Real-time read-only oversight of Dean discipline and nurse sickbay logs',
    ],
  },
  {
    color: 'border-l-[#003399]',
    title: 'Director of Studies (DOS)',
    items: [
      'Configurable grade scales (O-Level CBC & A-Level Principal/Sub)',
      'Exam permit generation with automated clearance serial numbers',
      'Freeze and lock exam marks entry post-deadline',
      'Digital signature management for automated report card printing',
      'Class marksheets, UNEB LINs tracking, and performance analytics',
    ],
  },
  {
    color: 'border-l-sky-600',
    title: 'Teachers & Technical Instructors',
    items: [
      'Formative AOIs (a1–a4) entry scaled out of 20% for Lower Secondary',
      'Summative BOT & EOT marks entry scaled out of 80%',
      'Cumulative bi-weekly test scores and CAI competency logs',
      'CBC student project assessment and score exports',
      'Daily lesson attendance registers and virtual E-lesson links',
    ],
  },
  {
    color: 'border-l-emerald-600',
    title: 'Bursar & School Finance',
    items: [
      'SchoolPay automated bank payment sync and verification',
      'Instant fee receipts with verification QR codes and WhatsApp receipts',
      'Bulk WhatsApp fee reminders sent directly to parents with balance',
      'Staff monthly payroll: PAYE tax brackets, NSSF, allowances & bank slips',
      'Meal card generation and printing for cafeteria control',
    ],
  },
  {
    color: 'border-l-rose-600',
    title: 'Dean, Matron & Boarding Wardens',
    items: [
      'Electronic permission slips and student passouts (gate passes)',
      'Student personal property registry recorded by Matron & Warden',
      'Suspensions, student conduct points, and counseling interview logs',
      'Hostel and dormitory bed assignments & School Families system',
    ],
  },
  {
    color: 'border-l-violet-600',
    title: 'Sickbay Clinic & Library',
    items: [
      'Clinic visits, student allergies, vitals, and bed admissions',
      'Drug dispensing with automated clinic inventory stock-out',
      'Library book cataloging, barcode scanning, and borrowing logs',
      'Overdue return tracking and member circulation records',
    ],
  },
];

export default function CampusDesk() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout
      title="CampusDesk | Secondary & Vocational School Management ERP Uganda"
      whatsappMessage="Hello AX Technologies, we want to inquire about CampusDesk for our secondary or vocational school."
    >
      <section className="relative overflow-hidden ax-dark-banner py-16 sm:py-24">
        <div className="container text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            Secondary &amp; Vocational School ERP Suite
          </span>
          <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold">
            <span className="text-white">Campus</span><span className="text-[#F59E0B]">Desk</span>
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg max-w-2xl mx-auto">
            Secondary &amp; vocational school ERP for SchoolPay, CBC &amp; A-Level grading, trades, sickbay, passouts, and parent portals.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href="https://campusdesk.axtechnologies.net/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-lg hover:bg-amber-400 transition-colors"
            >
              Open CampusDesk Portal &rarr;
            </a>
            <Link
              href={routeUrl('/pricing#campusdesk-pricing')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/20 transition-colors"
            >
              View Offline &amp; Online Pricing
            </Link>
            <Link
              href={routeUrl('/contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0F2043] shadow-lg hover:bg-slate-100 transition-colors"
            >
              Book School Demonstration
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="container">
          <div className="flex flex-col items-center text-center mb-10 gap-4">
            <div className="inline-flex items-center gap-4 flex-wrap justify-center">
              <img src={assetUrl('CampusDesk%20Education%20Logo.png?v=6f482ecc')} alt="CampusDesk Education Logo" className="h-16 w-16 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 object-contain" />
              <div className="text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  <span className="text-[#0f2043]">Campus</span><span className="text-[#f59e0b]">Desk</span> &mdash; Secondary &amp; Vocational ERP
                </h2>
                <div className="text-sm font-semibold text-[#0B4FB8]">Engineered Specifically for Ugandan Secondary &amp; Vocational Institutions</div>
              </div>
            </div>
          </div>

          <FadeInUp>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#0F2043] shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 text-white">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>CampusDesk &bull; School Administration Command Center &amp; Capacity Monitor</span>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
                  Secured School Instance
                </span>
              </div>
              <button
                type="button"
                onClick={() => openAxLightbox('campusdesk%20dashboard.png', 'CampusDesk — Secondary & Vocational School Dashboard')}
                className="block w-full"
              >
                <img
                  src={assetUrl('campusdesk%20dashboard.png')}
                  alt="CampusDesk Secondary School Dashboard Preview"
                  className="w-full h-auto cursor-pointer"
                />
              </button>
            </div>
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            <button
              type="button"
              onClick={() => openAxLightbox('images/uganda-school-leadership.jpg', 'CampusDesk — Bursar & School Leadership')}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left shadow-sm hover:shadow-md transition-all"
            >
              <img src={assetUrl('images/uganda-school-leadership.jpg')} alt="School Bursar and Headteacher" className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
              <div className="px-4 py-3 text-xs font-bold text-slate-800">Bursar &amp; Headteacher Oversight</div>
            </button>
            <button
              type="button"
              onClick={() => openAxLightbox('images/vocational-computer-lab.jpg', 'CampusDesk — Vocational & Practical Training')}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left shadow-sm hover:shadow-md transition-all"
            >
              <img src={assetUrl('images/vocational-computer-lab.jpg')} alt="Vocational Computer Training Lab" className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
              <div className="px-4 py-3 text-xs font-bold text-slate-800">Secondary &amp; Vocational Labs</div>
            </button>
            <button
              type="button"
              onClick={() => openAxLightbox('images/school-websites-showcase.jpg', 'CampusDesk — Dual Student & Parent Web Portals')}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left shadow-sm hover:shadow-md transition-all"
            >
              <img src={assetUrl('images/school-websites-showcase.jpg')} alt="Student & Parent Web Portals" className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="px-4 py-3 text-xs font-bold text-slate-800">Student &amp; Parent Portals</div>
            </button>
          </div>

          <div className="mt-16">
            <div className="max-w-2xl mb-8">
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
                Core Modules
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Built for Ugandan Secondary &amp; Vocational Schools
              </h2>
            </div>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MODULES.map((mod) => (
                <StaggerItem key={mod.title}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:bg-white hover:shadow-md transition-all">
                    <span className="inline-block rounded-lg bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 mb-3">
                      {mod.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">{mod.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
              Role-Based Architecture
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0F172A]">Complete Workflows by Department</h2>
            <p className="mt-2 text-slate-600">
              Every school role operates inside a specialized, security-scoped workspace tailored to their daily duties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROLES.map((role) => (
              <div key={role.title} className={`rounded-2xl border border-slate-200 border-l-4 ${role.color} bg-white p-6 shadow-sm`}>
                <h3 className="text-lg font-extrabold text-[#0f2043] mb-4">{role.title}</h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {role.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold shrink-0">&#10003;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
              Academic Verification &amp; Automation
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Verifiable Report Cards &amp; WhatsApp Integration
            </h2>
            <p className="mt-2 text-slate-600">
              CampusDesk report cards embed cryptographic QR codes linked to <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-[#0B4FB8]">/verify/report-card</code>, preventing grade alteration or forgery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-extrabold text-slate-900">Automated WhatsApp Delivery</h3>
              <p className="mt-2 text-sm text-slate-600">Parents receive termly report cards and instant fee payment receipts directly on WhatsApp.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-extrabold text-slate-900">Instant QR Authenticity Scan</h3>
              <p className="mt-2 text-sm text-slate-600">Employers and sponsors scan printed QR codes to verify grades and enrollment live.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-extrabold text-slate-900">Certificate Generator</h3>
              <p className="mt-2 text-sm text-slate-600">Custom certificate generator for school completion, vocational trades, leadership, and sports.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-extrabold text-slate-900">Built-In AI Assistant</h3>
              <p className="mt-2 text-sm text-slate-600">Helps teachers formulate comments and analyze class performance trends directly inside the portal.</p>
            </div>
          </div>

          <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Deploy CampusDesk in Your School Today</h2>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              Contact our engineering team in Bushenyi for on-site deployment, Excel student biodata migration, and complete staff onboarding.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <a href="https://campusdesk.axtechnologies.net/" className="rounded-xl bg-[#0F2043] px-6 py-3 text-sm font-bold text-white shadow hover:bg-slate-800">
                Open CampusDesk Portal
              </a>
              <Link href={routeUrl('/contact')} className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                Request School Consultation
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies,%20we%20want%20to%20schedule%20a%20CampusDesk%20demo.`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-emerald-600/30 bg-emerald-50 px-6 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-100"
              >
                Chat on WhatsApp ({SITE_INFO.primaryPhoneDisplay})
              </a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
