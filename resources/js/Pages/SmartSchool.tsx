import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export default function SmartSchool() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="SmartSchool.ug | Primary & Secondary School Management System Uganda">
      <section className="relative overflow-hidden ax-dark-banner py-16 sm:py-24">
        <div className="container text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            EdTech ERP &bull; Primary &amp; Secondary Schools
          </span>
          <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold">
            <span className="text-blue-300">Smart</span><span className="text-orange-400">School</span><span className="text-white">.ug</span>
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg max-w-xl mx-auto">
            UNEB CBC grading, QR report cards, fees tracking, and parent SMS in one school portal.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href="https://school.axtechnologies.net/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B4FB8] px-6 py-3.5 text-sm font-bold text-white shadow-lg ring-1 ring-white/20 hover:bg-blue-700 transition-colors"
            >
              Open SmartSchool.ug Portal
            </a>
            <a
              href="https://school.axtechnologies.net/download-app"
              download="SmartSchool.apk"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-teal-500 transition-colors"
            >
              Download Android App (APK)
            </a>
            <a
              href="https://school.axtechnologies.net/register-school"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F2043] border border-white/25 px-6 py-3.5 text-sm font-bold text-orange-200 shadow-lg hover:bg-slate-900 transition-colors"
            >
              Register Your School
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="container">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 gap-4">
            <div className="inline-flex items-center gap-4 flex-wrap justify-center">
              <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-16 w-16 object-contain rounded-2xl border border-slate-200 p-1.5 bg-slate-50" />
              <div className="text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  <span className="text-[#003399]">Smart</span><span className="text-[#c2182b]">School</span><span className="text-[#003399]">.ug</span> &mdash; Complete School Management
                </h2>
                <p className="text-sm font-semibold text-[#0B4FB8]">Tailored for Ugandan Primary &amp; Secondary Curricula</p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live in Production
              </span>
              <a href="https://school.axtechnologies.net/" className="rounded-xl bg-[#0B4FB8] px-4 py-2 text-xs font-bold text-white hover:bg-blue-800 transition-colors">
                Launch SmartSchool Landing Page &rarr;
              </a>
            </div>
          </div>

          <div className="space-y-8">
            {/* Showcase 1: Dashboard Overview */}
            <FadeInUp>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <img
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard"
                    className="w-full h-[260px] sm:h-[340px] lg:h-[400px] object-cover object-top"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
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
                </div>
              </div>
            </FadeInUp>

            {/* Showcase 2: CBC & UNEB Report Cards */}
            <FadeInUp delay={0.06}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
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
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-slate-100 flex items-center justify-center p-4 shadow-xs">
                  <img
                    src={assetUrl('images/smartschool-report-card-student.jpg')}
                    alt="Student holding SmartSchool.ug official CBC report card"
                    className="h-[280px] sm:h-[360px] lg:h-[420px] w-auto rounded-xl object-contain shadow-md"
                  />
                </div>
              </div>
            </FadeInUp>

            {/* Showcase 3: SmartSchool Android App */}
            <FadeInUp delay={0.12}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 via-blue-50/60 to-indigo-100/60 flex items-center justify-center py-8 px-4 shadow-xs">
                  {/* Realistic Android Phone Frame */}
                  <div className="relative mx-auto w-[235px] sm:w-[260px]">
                    {/* Side hardware buttons */}
                    <span className="pointer-events-none absolute -right-[4px] top-24 h-12 w-[4px] rounded-r-sm bg-slate-800" />
                    <span className="pointer-events-none absolute -right-[4px] top-40 h-8 w-[4px] rounded-r-sm bg-slate-800" />
                    <span className="pointer-events-none absolute -left-[4px] top-28 h-10 w-[4px] rounded-l-sm bg-slate-800" />

                    {/* Outer chassis */}
                    <div className="relative rounded-[2.6rem] border-[7px] border-slate-900 bg-slate-950 p-1.5 shadow-[0_24px_55px_-15px_rgba(15,23,42,0.45)] ring-1 ring-slate-700/80">
                      {/* Top speaker & front camera punch-hole */}
                      <div className="pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2 flex items-center gap-2 rounded-full bg-slate-950/90 px-3 py-1">
                        <span className="h-1 w-8 rounded-full bg-slate-700" />
                        <span className="h-2 w-2 rounded-full bg-slate-800 ring-1 ring-blue-400/40" />
                      </div>

                      {/* Inner rounded phone screen */}
                      <div className="overflow-hidden rounded-[2.05rem] bg-white">
                        <img
                          src={assetUrl('images/smartschool-mobile-preview.png?v=2')}
                          alt="SmartSchool Android App interface"
                          className="w-full h-[410px] sm:h-[450px] object-cover object-top block"
                        />
                      </div>

                      {/* Bottom Android gesture pill */}
                      <div className="pointer-events-none mx-auto mt-1.5 mb-0.5 h-1 w-20 rounded-full bg-slate-700/80" />
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-4">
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
                </div>
              </div>
            </FadeInUp>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StaggerItem>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">Academics</div>
                <h3 className="text-base font-extrabold text-slate-900">CBC &amp; UNEB Grading</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Automatic AoI and summative scoring with CBC grade descriptors.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-blue-100 px-3 py-1 text-xs font-bold text-[#0B4FB8]">Reporting</div>
                <h3 className="text-base font-extrabold text-slate-900">Instant Report Cards</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Print clean PDF termly report cards with QR codes in seconds.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 inline-flex rounded-xl bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Finance</div>
                <h3 className="text-base font-extrabold text-slate-900">Fees &amp; Receipts</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Track fees paid, student balances, receipts, and daily inflow.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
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
          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Get Your School Onboarded Today</h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">
              Our team will set up your dedicated school portal, import your existing student lists, and train your staff.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <a href="https://school.axtechnologies.net/" className="rounded-xl bg-[#0B4FB8] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-800">
                Go to SmartSchool.ug Landing Page
              </a>
              <Link href={routeUrl('/contact')} className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                Request School Onboarding
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20want%20to%20onboard%20our%20school%20onto%20SmartSchool.ug.`}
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
