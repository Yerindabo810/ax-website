import { Link } from '@inertiajs/react';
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
      <section className="relative overflow-hidden ax-dark-banner py-16 sm:py-24">
        <div className="container text-center max-w-4xl mx-auto">
          <FadeInUp yOffset={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              EdTech ERP &bull; Primary &amp; Secondary Schools
            </span>
          </FadeInUp>

          <FadeInUp delay={0.08} blur>
            <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold">
              <span className="text-blue-300">Smart</span><span className="text-orange-400">School</span><span className="text-white">.ug</span>
            </h1>
          </FadeInUp>

          <FadeInUp delay={0.14}>
            <p className="mt-3 text-slate-200 text-base sm:text-lg max-w-xl mx-auto">
              UNEB CBC grading, QR report cards, fees tracking, and parent SMS in one school portal.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://school.axtechnologies.net/"
                className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#0B4FB8] px-6 py-3.5 text-sm font-bold text-white shadow-lg ring-1 ring-white/20 hover:bg-blue-700 transition-all hover:-translate-y-0.5"
              >
                Open SmartSchool.ug Portal
              </a>
              <a
                href="https://school.axtechnologies.net/download-app"
                download="SmartSchool.apk"
                className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-teal-500 transition-all hover:-translate-y-0.5"
              >
                Download Android App (APK)
              </a>
              <a
                href="https://school.axtechnologies.net/register-school"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2043] border border-white/25 px-6 py-3.5 text-sm font-bold text-orange-200 shadow-lg hover:bg-slate-900 transition-all hover:-translate-y-0.5"
              >
                Register Your School
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="container">
          <FadeInUp blur className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 gap-4">
            <div className="inline-flex items-center gap-4 flex-wrap justify-center">
              <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-16 w-16 object-contain rounded-2xl border border-slate-200 p-1.5 bg-slate-50 transition-transform duration-300 hover:scale-105" />
              <div className="text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  <span className="text-[#003399]">Smart</span><span className="text-[#c2182b]">School</span><span className="text-[#003399]">.ug</span> &mdash; Complete School Management
                </h2>
                <p className="text-sm font-semibold text-[#0B4FB8]">Tailored for Ugandan Primary &amp; Secondary Curricula</p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live in Production
              </span>
              <a href="https://school.axtechnologies.net/" className="ax-btn-sheen rounded-xl bg-[#0B4FB8] px-4 py-2 text-xs font-bold text-white hover:bg-blue-800 transition-all hover:-translate-y-0.5">
                Launch SmartSchool Landing Page &rarr;
              </a>
            </div>
          </FadeInUp>

          <div className="space-y-8">
            {/* Showcase 1: Dashboard Overview */}
            <FadeInUp yOffset={30}>
              <div className="ax-card-hover grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard"
                    className="w-full h-[260px] sm:h-[340px] lg:h-[400px] object-cover object-top"
                  />
                </div>
                <FadeInUp direction="left" delay={0.1} className="lg:col-span-5 space-y-4">
                  <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-[#0B4FB8]">
                    Executive Portal
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Dashboard Overview
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    See your whole school at a glance—learner enrollment, attendance, fees collected, and pending balances in real time.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Live enrollment, staff, and daily attendance counts</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Termly fees collections and balance summaries</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Quick access to every school module from one menu</li>
                  </ul>
                </FadeInUp>
              </div>
            </FadeInUp>

            {/* Showcase 2: CBC & UNEB Report Cards */}
            <FadeInUp yOffset={30}>
              <div className="ax-card-hover grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-sm">
                <FadeInUp direction="right" delay={0.1} className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                  <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                    UNEB &amp; CBC Ready
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Official Report Cards
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Generate clean, print-ready A4 PDF report cards for Primary, O-Level CBC, and A-Level in one click—no manual calculations.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Automatic grading, divisions, and teacher comments</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Built-in QR code for instant report verification</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Bulk printing for whole classes and streams</li>
                  </ul>
                </FadeInUp>
                <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-slate-100 flex items-center justify-center p-4 shadow-xs">
                  <RevealImage
                    src={assetUrl('images/smartschool-report-card-student.jpg')}
                    alt="Student holding SmartSchool.ug official CBC report card"
                    transparentBg
                    containerClassName="flex items-center justify-center"
                    className="h-[280px] sm:h-[360px] lg:h-[420px] w-auto rounded-xl object-contain shadow-md"
                  />
                </div>
              </div>
            </FadeInUp>

            {/* Showcase 3: SmartSchool Android App */}
            <FadeInUp yOffset={30}>
              <div className="ax-card-hover grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 via-blue-50/60 to-indigo-100/60 flex items-center justify-center py-6 px-4 shadow-xs">
                  <ParallaxFloat offset={18}>
                    <RevealImage
                      src={assetUrl('images/smartschool-mobile-framed.png')}
                      alt="SmartSchool Android App framed mobile preview"
                      transparentBg
                      hoverZoom={false}
                      containerClassName="flex items-center justify-center overflow-visible"
                      className="h-[460px] sm:h-[520px] lg:h-[560px] w-auto object-contain drop-shadow-[0_22px_35px_rgba(15,23,42,0.28)] ax-float-slow"
                    />
                  </ParallaxFloat>
                </div>
                <FadeInUp direction="left" delay={0.1} className="lg:col-span-5 space-y-4">
                  <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Mobile Companion
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    SmartSchool Android App
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Keep parents, teachers, and school leaders connected right from their phones—fast, lightweight, and built for Uganda.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Parents view results, fees balances, and notices instantly</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Teachers enter marks, take attendance, and view marksheets</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Instant push notifications for school updates</li>
                  </ul>
                </FadeInUp>
              </div>
            </FadeInUp>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StaggerItem>
              <div className="ax-card-hover h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">Academics</div>
                <h3 className="text-base font-extrabold text-slate-900">CBC &amp; UNEB Grading</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Automatic AoI and summative scoring with CBC grade descriptors.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-card-hover h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-blue-100 px-3 py-1 text-xs font-bold text-[#0B4FB8]">Reporting</div>
                <h3 className="text-base font-extrabold text-slate-900">Instant Report Cards</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Print clean PDF termly report cards with QR codes in seconds.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-card-hover h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Finance</div>
                <h3 className="text-base font-extrabold text-slate-900">Fees &amp; Receipts</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Track fees paid, student balances, receipts, and daily inflow.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-card-hover h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">Messaging</div>
                <h3 className="text-base font-extrabold text-slate-900">Parent SMS Alerts</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Notify parents instantly on fee payments and released results.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container">
          <FadeInUp direction="scale">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Get Your School Onboarded Today</h2>
              <p className="mt-3 text-slate-600 max-w-xl mx-auto">
                Our team will set up your dedicated school portal, import your existing student lists, and train your staff.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3.5">
                <a href="https://school.axtechnologies.net/" className="ax-btn-sheen rounded-xl bg-[#0B4FB8] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-800 transition-all hover:-translate-y-0.5">
                  Go to SmartSchool.ug Landing Page
                </a>
                <Link href={routeUrl('/contact')} className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors">
                  Request School Onboarding
                </Link>
                <a
                  href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20want%20to%20onboard%20our%20school%20onto%20SmartSchool.ug.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-emerald-600/30 bg-emerald-50 px-6 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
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
