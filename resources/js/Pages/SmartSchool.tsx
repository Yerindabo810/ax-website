import { Link } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import {
  FadeInUp,
  ParallaxFloat,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export default function SmartSchool() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="SmartSchool.ug | Primary & Secondary School Management System Uganda">
      <section className="relative -mt-[78px] pt-[108px] pb-14 sm:pt-[150px] sm:pb-24 overflow-x-clip ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-4xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-orange-300">
              EdTech Cloud ERP &bull; Primary &amp; Secondary Schools
            </span>
          </FadeInUp>

          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 sm:mt-5 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
              <span className="text-[#3B82F6]">Smart</span><span className="text-[#EF4444]">School</span><span className="text-[#3B82F6]">.ug</span>
            </h1>
          </FadeInUp>

          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 sm:mt-4 text-slate-300 text-sm sm:text-lg max-w-xl mx-auto">
              UNEB CBC grading, QR report cards, fees tracking, and parent SMS in one unified cloud school portal.
            </p>
          </FadeInUp>

          <FadeInUp immediate delay={0.2}>
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
              <a
                href="https://school.axtechnologies.net/"
                className="ax-btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/35 hover:scale-[1.03] transition-all"
              >
                Open SmartSchool.ug Portal <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://school.axtechnologies.net/download-app"
                download="SmartSchool.apk"
                className="ax-btn-sheen inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:bg-emerald-400 transition-all hover:-translate-y-0.5"
              >
                Download Android App (APK)
              </a>
              <a
                href="https://school.axtechnologies.net/register-school"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/10 transition-all"
              >
                Register Your School
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-transparent border-b border-white/10 overflow-x-clip">
        <div className="container">
          <FadeInUp blur className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14 gap-4">
            <div className="inline-flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
              <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-2xl border border-white/15 p-1.5 bg-white" />
              <div className="text-center sm:text-left">
                <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                  <span className="text-[#3B82F6]">Smart</span><span className="text-[#EF4444]">School</span><span className="text-[#3B82F6]">.ug</span> &mdash; Complete School Management
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-400">Tailored for Ugandan Primary &amp; Secondary Curricula</p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-1 text-xs font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live in Production
              </span>
              <a href="https://school.axtechnologies.net/" className="rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 hover:bg-sky-500/25 transition-colors">
                Launch SmartSchool Landing Page &rarr;
              </a>
            </div>
          </FadeInUp>

          <div className="space-y-8">
            {/* Showcase 1: Dashboard Overview */}
            <FadeInUp yOffset={30}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#070B18]">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard"
                    className="w-full h-auto sm:h-[340px] lg:h-[400px] object-contain sm:object-cover sm:object-top"
                  />
                </div>
                <FadeInUp direction="left" delay={0.1} className="lg:col-span-5 space-y-4">
                  <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">
                    Executive Portal
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Dashboard Overview
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    See your whole school at a glance—learner enrollment, attendance, fees collected, and pending balances in real time.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Live enrollment, staff, and daily attendance counts</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Termly fees collections and balance summaries</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Quick access to every school module from one menu</li>
                  </ul>
                </FadeInUp>
              </div>
            </FadeInUp>

            {/* Showcase 2: CBC & UNEB Report Cards */}
            <FadeInUp yOffset={30}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <FadeInUp direction="right" delay={0.1} className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                  <span className="inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">
                    UNEB &amp; CBC Ready
                  </span>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-white">
                    Official Report Cards
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Generate clean, print-ready A4 PDF report cards for Primary, O-Level CBC, and A-Level in one click—no manual calculations.
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Automatic grading, divisions, and teacher comments</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Built-in QR code for instant report verification</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Bulk printing for whole classes and streams</li>
                  </ul>
                </FadeInUp>
                <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F172A] via-[#0B1224] to-[#050814] flex items-center justify-center p-3 sm:p-5">
                  <RevealImage
                    src={assetUrl('images/smartschool-report-card-student.jpg')}
                    alt="Student holding SmartSchool.ug official CBC report card"
                    transparentBg
                    containerClassName="flex items-center justify-center w-full"
                    className="max-h-[300px] sm:max-h-none sm:h-[360px] lg:h-[420px] max-w-full w-auto rounded-xl object-contain shadow-2xl"
                  />
                </div>
              </div>
            </FadeInUp>

            {/* Showcase 3: SmartSchool Android App */}
            <FadeInUp yOffset={30}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B1224] via-[#0F1C3A] to-[#050814] flex items-center justify-center py-5 sm:py-8 px-3 sm:px-4">
                  <ParallaxFloat offset={14}>
                    <RevealImage
                      src={assetUrl('images/smartschool-mobile-framed.png')}
                      alt="SmartSchool Android App framed mobile preview"
                      transparentBg
                      hoverZoom={false}
                      containerClassName="flex items-center justify-center overflow-visible"
                      className="h-[340px] sm:h-[500px] lg:h-[560px] max-w-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
                    />
                  </ParallaxFloat>
                </div>
                <FadeInUp direction="left" delay={0.1} className="lg:col-span-5 space-y-4">
                  <span className="inline-flex rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300">
                    Mobile Companion
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    SmartSchool Android App
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Keep parents, teachers, and school leaders connected right from their phones—fast, lightweight, and built for Uganda.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Parents view results, fees balances, and notices instantly</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Teachers enter marks, take attendance, and view marksheets</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Instant push notifications for school updates</li>
                  </ul>
                </FadeInUp>
              </div>
            </FadeInUp>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">Academics</div>
                <h3 className="text-base font-extrabold text-white">CBC &amp; UNEB Grading</h3>
                <p className="mt-1.5 text-sm text-slate-400">Automatic AoI and summative scoring with CBC grade descriptors.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">Reporting</div>
                <h3 className="text-base font-extrabold text-white">Instant Report Cards</h3>
                <p className="mt-1.5 text-sm text-slate-400">Print clean PDF termly report cards with QR codes in seconds.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300">Finance</div>
                <h3 className="text-base font-extrabold text-white">Fees &amp; Receipts</h3>
                <p className="mt-1.5 text-sm text-slate-400">Track fees paid, student balances, receipts, and daily inflow.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-indigo-500/15 border border-indigo-400/30 px-3 py-1 text-xs font-bold text-indigo-300">Messaging</div>
                <h3 className="text-base font-extrabold text-white">Parent SMS Alerts</h3>
                <p className="mt-1.5 text-sm text-slate-400">Notify parents instantly on fee payments and released results.</p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="py-20 bg-[#070C1B]/30">
        <div className="container">
          <FadeInUp direction="scale">
            <div className="ax-glass-card rounded-3xl p-8 sm:p-12 text-center">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Get Your School Onboarded Today</h2>
              <p className="mt-3 text-slate-400 max-w-xl mx-auto">
                Our team will set up your dedicated school portal, import your existing student lists, and train your staff.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                <a href="https://school.axtechnologies.net/" className="ax-btn-sheen rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg hover:scale-[1.03] transition-all">
                  Go to SmartSchool.ug Landing Page
                </a>
                <Link href={routeUrl('/contact')} className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                  Request School Onboarding
                </Link>
                <a
                  href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20want%20to%20onboard%20our%20school%20onto%20SmartSchool.ug.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-6 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                >
                  Chat on WhatsApp ({SITE_INFO.primaryPhoneDisplay})
                </a>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
