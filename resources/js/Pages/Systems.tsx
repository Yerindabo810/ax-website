import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

export default function Systems() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Enterprise Systems & Software Products | AX Technologies Uganda">
      <section className="relative overflow-hidden ax-dark-banner py-16 sm:py-20">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Production &amp; Enterprise Platforms
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            Our Software <span className="text-[#F97316]">Systems</span>
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed">
            High-performance digital platforms engineered from scratch in Bushenyi, Uganda to automate school academics, bursar accounting, and campus administration.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container space-y-8">
          <FadeInUp>
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live in Production
                </span>
                <button
                  type="button"
                  onClick={() => openAxLightbox('images/smartschool-executive-dashboard.png', 'SmartSchool.ug — Academic & Fees Dashboard')}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
                >
                  <img
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard Preview"
                    className="h-60 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-slate-900/85 px-3 py-1 text-xs font-bold text-white">
                    Portal Dashboard
                  </span>
                </button>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-14 w-14 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 object-contain" />
                  <div>
                    <h2 className="text-2xl font-extrabold">
                      <span className="text-[#003399]">Smart</span><span className="text-[#c2182b]">School</span><span className="text-[#003399]">.ug</span>
                    </h2>
                    <div className="text-sm font-semibold text-[#0B4FB8]">Primary &amp; Secondary School ERP</div>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Uganda&rsquo;s comprehensive academic management system supporting the New Lower Secondary CBC grading engine, automated printable report cards with QR codes, bursar fee collection ledgers, and parent SMS broadcasts.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Primary &amp; Secondary curricula support</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Automated report cards with verification QR</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Bursar fee ledgers &amp; collection receipts</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Parent SMS notification gateway</li>
                </ul>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a href="https://school.axtechnologies.net/" className="inline-flex flex-1 min-w-[200px] items-center justify-center rounded-xl bg-[#0B4FB8] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-800 transition-colors">
                    Open SmartSchool Portal &rarr;
                  </a>
                  <Link href={routeUrl('/systems/smartschool')} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                    Details
                  </Link>
                  <Link href={routeUrl('/pricing')} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                    Pricing
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <FadeInUp delay={0.08}>
            <article id="campusdesk" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm scroll-mt-24">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live in Production
                </span>
                <button
                  type="button"
                  onClick={() => openAxLightbox('campusdesk%20dashboard.png', 'CampusDesk — Multi-Campus Admin Desk & Student Quota')}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
                >
                  <img
                    src={assetUrl('campusdesk%20dashboard.png')}
                    alt="CampusDesk Admin Dashboard Preview"
                    className="h-60 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-[#0f2043]/90 px-3 py-1 text-xs font-bold text-white">
                    Admin Desk
                  </span>
                </button>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <img src={assetUrl('CampusDesk%20Education%20Logo.png?v=6f482ecc')} alt="CampusDesk Logo" className="h-14 w-14 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 object-contain" />
                  <div>
                    <h2 className="text-2xl font-extrabold">
                      <span className="text-[#0f2043]">Campus</span><span className="text-[#f59e0b]">Desk</span>
                    </h2>
                    <div className="text-sm font-semibold text-[#0B4FB8]">Secondary &amp; Vocational School ERP &amp; Portal</div>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Comprehensive modern ERP engineered exclusively for Ugandan secondary schools and vocational training institutes. Features SchoolPay sync, CBC &amp; A-Level grading, vocational trade courses, digital schemes of work, dean passouts, sickbay, and student &amp; parent portals.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> SchoolPay fees sync &amp; WhatsApp receipts</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Lower Secondary CBC, A-Level &amp; Vocational trades</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Digital schemes of work &amp; exam permits</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Sickbay clinic, Dean passouts &amp; Uniforms</li>
                </ul>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a href="https://campusdesk.axtechnologies.net/" className="inline-flex flex-1 min-w-[200px] items-center justify-center rounded-xl bg-[#0F2043] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-slate-800 transition-colors">
                    Open CampusDesk Portal &rarr;
                  </a>
                  <Link href={routeUrl('/systems/campusdesk')} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                    Details
                  </Link>
                  <Link href={routeUrl('/pricing#campusdesk-pricing')} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                    Pricing
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                  Custom Engineering
                </span>
                <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-slate-900">
                  Need a Custom Web Platform or Mobile App?
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                  Beyond SmartSchool.ug and CampusDesk, we design and build tailored web portals, Android companion apps, and institutional websites for organizations across Uganda.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href={routeUrl('/services')}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50"
                >
                  Explore Services
                </Link>
                <Link
                  href={routeUrl('/contact')}
                  className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                >
                  Request Custom System
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
