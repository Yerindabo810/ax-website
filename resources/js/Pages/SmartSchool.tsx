import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
import { SMARTSCHOOL_TIERS, SITE_INFO } from '@/data/site';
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeInUp>
              <button
                type="button"
                onClick={() => openAxLightbox('images/smartschool-executive-dashboard.png', 'SmartSchool.ug — Academic & Fees Analytics Dashboard')}
                className="group w-full text-left rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="font-display text-sm font-bold text-slate-900">Executive &amp; Bursar Overview</span>
                  <span className="text-xs font-bold text-[#0B4FB8]">Enlarge</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <img
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard"
                    className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <button
                type="button"
                onClick={() => openAxLightbox('smartschoool.ug%20reports.png', 'SmartSchool.ug — New Lower Secondary CBC Termly Report Card Engine')}
                className="group w-full text-left rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="font-display text-sm font-bold text-slate-900">CBC Report Card Engine</span>
                  <span className="text-xs font-bold text-[#0B4FB8]">Enlarge</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <img
                    src={assetUrl('smartschoool.ug%20reports.png')}
                    alt="SmartSchool.ug CBC Report Card Engine"
                    className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </FadeInUp>

            <FadeInUp delay={0.16}>
              <button
                type="button"
                onClick={() => openAxLightbox('images/smartschool-mobile-preview.png?v=2', 'SmartSchool Mobile — Administrator & Teacher Android App')}
                className="group w-full text-left rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="font-display text-sm font-bold text-slate-900">SmartSchool Android App</span>
                  <span className="text-xs font-bold text-[#0B4FB8]">Enlarge</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-blue-50 aspect-video flex items-center justify-center p-2">
                  <img
                    src={assetUrl('images/smartschool-mobile-preview.png?v=2')}
                    alt="SmartSchool Android App interface"
                    className="h-full w-auto rounded-xl object-contain shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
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
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
              Affordable School Packages
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              <span className="text-[#003399]">Smart</span><span className="text-[#c2182b]">School</span><span className="text-[#003399]">.ug</span> Official Annual Pricing
            </h2>
            <p className="mt-2 text-slate-600">
              Every tier includes a dedicated isolated database, custom school subdomain, and automated CBC grading.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SMARTSCHOOL_TIERS.map((tier) => (
              <div key={tier.id} className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 ${tier.featured ? 'border-orange-400 shadow-xl ring-2 ring-orange-500/20' : 'border-slate-200 shadow-sm'}`}>
                {tier.featured && (
                  <span className="absolute -top-3 right-5 rounded-full bg-[#F97316] px-3 py-0.5 text-[11px] font-extrabold text-white shadow">
                    MOST POPULAR
                  </span>
                )}
                <div>
                  <div className={`text-xs font-bold uppercase tracking-wider ${tier.featured ? 'text-orange-600' : 'text-[#0B4FB8]'}`}>
                    {tier.tag}
                  </div>
                  <h3 className="mt-2 text-xl font-extrabold text-slate-900">{tier.name}</h3>
                  <div className="text-xs font-semibold text-slate-500 mt-1">{tier.capacity}</div>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className={`font-display text-3xl font-extrabold ${tier.featured ? 'text-orange-600' : 'text-[#0F172A]'}`}>
                      {tier.price}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{tier.period}</span>
                  </div>
                  <p className="mt-3 text-xs text-slate-600 border-b border-slate-100 pb-4">{tier.summary}</p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">&#10003;</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={routeUrl('/contact')}
                  className={`mt-6 flex w-full items-center justify-center rounded-xl py-2.5 text-xs font-bold transition-colors ${tier.featured ? 'bg-[#0B4FB8] text-white hover:bg-blue-800' : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'}`}
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-sm">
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
