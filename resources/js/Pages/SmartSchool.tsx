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
  const demoUrl = routeUrl('/contact?demo=smartschool');

  return (
    <MainLayout title="SmartSchool.ug | Primary & Secondary School Management System Uganda" showBackgroundMotion={false}>
      <section className="border-b border-white/10 bg-[#080e1c] py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold text-sky-300">For Ugandan primary and secondary schools</p>
          <h1 className="mt-3 text-4xl font-bold text-blue-400 sm:text-6xl">
            Smart<span className="text-red-400">School</span>.ug
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Track attendance and fees, prepare report cards and send parent SMS from one school portal.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={demoUrl} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
              Request a demo
            </Link>
            <a href="https://school.axtechnologies.net/register-school" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              Register your school
            </a>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-x-5 text-sm font-medium text-slate-300">
            <a href="https://school.axtechnologies.net/" className="inline-flex min-h-11 items-center gap-1 hover:text-white hover:underline">
              SmartSchool sign-in <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href="https://school.axtechnologies.net/download-app" download="SmartSchool.apk" className="inline-flex min-h-11 items-center hover:text-white hover:underline">
              Download Android app (APK)
            </a>
          </div>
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3.5 py-1 text-xs font-bold text-orange-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" /> Live in Production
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
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Live enrollment, staff, and daily attendance counts</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Termly fees collections and balance summaries</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Quick access to every school module from one menu</li>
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
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Automatic grading, divisions, and teacher comments</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Built-in QR code for instant report verification</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Bulk printing for whole classes and streams</li>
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
                  <span className="inline-flex rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-1 text-xs font-bold text-blue-300">
                    Mobile Companion
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    SmartSchool Android App
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Keep parents, teachers, and school leaders connected right from their phones—fast, lightweight, and built for Uganda.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Parents view results, fees balances, and notices instantly</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Teachers enter marks, take attendance, and view marksheets</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Instant push notifications for school updates</li>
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
                <div className="mb-3 inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">Finance</div>
                <h3 className="text-base font-extrabold text-white">Fees &amp; Receipts</h3>
                <p className="mt-1.5 text-sm text-slate-400">Track fees paid, student balances, receipts, and daily inflow.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-1 text-xs font-bold text-blue-300">Messaging</div>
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
                <Link href={demoUrl} className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                  Request a demo
                </Link>
                <a
                  href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20want%20to%20onboard%20our%20school%20onto%20SmartSchool.ug.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-orange-400/35 bg-orange-500/15 px-6 py-3 text-sm font-bold text-orange-300 hover:bg-orange-500/25 transition-colors"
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
