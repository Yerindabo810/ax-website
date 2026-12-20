import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { HeroShowcase } from '@/Components/HeroShowcase';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
import { GALLERY_SCREENS, SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export default function Home() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="AX Technologies Uganda | Web Application Development & Software Systems">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-slate" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <FadeInUp>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#0B4FB8] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                Web Application Development &bull; Bushenyi, Uganda
              </span>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08]">
                Custom Web Applications &amp;{' '}
                <span className="bg-gradient-to-r from-[#0B4FB8] via-blue-600 to-[#F97316] bg-clip-text text-transparent">
                  Enterprise Software Systems
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
                Ugandan school management platforms, websites, and mobile apps engineered in Bushenyi.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href={routeUrl('/systems/smartschool')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B4FB8] to-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Explore SmartSchool.ug
                </Link>
                <Link
                  href={routeUrl('/systems/campusdesk')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition-all hover:bg-slate-50 hover:-translate-y-0.5"
                >
                  Explore CampusDesk
                </Link>
                <Link
                  href={routeUrl('/contact')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-slate-800 hover:-translate-y-0.5"
                >
                  Contact Developer
                </Link>
              </div>
            </FadeInUp>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#F97316]">2 ERPs</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-500">SmartSchool &amp; CampusDesk</div>
              </div>
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B4FB8]">15+</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-500">Partner Schools in Uganda</div>
              </div>
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-600">CBC</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-500">UNEB &amp; A-Level Grading</div>
              </div>
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Bushenyi</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-500">Uganda HQ &amp; Support</div>
              </div>
            </div>
          </div>

          <HeroShowcase />
        </div>
      </section>

      <PartnerMarquee />

      {/* FEATURED ENTERPRISE SYSTEMS */}
      <section className="py-20 bg-slate-50">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
              Software Portfolio
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Featured Enterprise Systems
            </h2>
            <p className="mt-2 text-slate-600">
              Proven platforms running live in schools across Uganda.
            </p>
          </div>

          <div className="space-y-8">
            <FadeInUp>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow">
                <div className="lg:col-span-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live in Production
                    </span>
                    <span className="text-xs font-semibold text-slate-400">EdTech Cloud</span>
                  </div>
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
                    <span className="absolute bottom-3 left-3 rounded-lg bg-slate-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                      Portal Dashboard
                    </span>
                  </button>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={assetUrl('logo.png?v=c0dde1dc')}
                      alt="SmartSchool.ug Logo"
                      className="h-14 w-14 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 object-contain shrink-0"
                    />
                    <div>
                      <h3 className="text-2xl font-extrabold">
                        <span className="text-[#003399]">Smart</span><span className="text-[#c2182b]">School</span><span className="text-[#003399]">.ug</span>
                      </h3>
                      <div className="text-sm font-semibold text-[#0B4FB8]">Primary &amp; Secondary School ERP</div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600">
                    Complete ERP for Ugandan primary &amp; secondary schools: UNEB CBC grading, instant report cards, fees ledgers, and parent SMS.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Primary &amp; Secondary curricula</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Instant CBC report cards with QR codes</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Fees tracking &amp; collection receipts</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Parent SMS alerts integration</li>
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="https://school.axtechnologies.net/"
                      className="inline-flex flex-1 min-w-[210px] items-center justify-center gap-2 rounded-xl bg-[#0B4FB8] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-800 transition-colors"
                    >
                      Launch SmartSchool Portal &rarr;
                    </a>
                    <Link
                      href={routeUrl('/systems/smartschool')}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      Details &amp; Pricing
                    </Link>
                  </div>
                </div>
              </article>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow">
                <div className="lg:col-span-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live in Production
                    </span>
                    <span className="text-xs font-semibold text-slate-400">Online &amp; Offline Ready</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openAxLightbox('campusdesk%20dashboard.png', 'CampusDesk — Multi-Campus Admin Desk & Student Quota')}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
                  >
                    <img
                      src={assetUrl('campusdesk%20dashboard.png')}
                      alt="CampusDesk Dashboard Preview"
                      className="h-60 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-lg bg-[#0f2043]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                      Admin Command Center
                    </span>
                  </button>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={assetUrl('CampusDesk%20Education%20Logo.png?v=6f482ecc')}
                      alt="CampusDesk Logo"
                      className="h-14 w-14 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 object-contain shrink-0"
                    />
                    <div>
                      <h3 className="text-2xl font-extrabold">
                        <span className="text-[#0f2043]">Campus</span><span className="text-[#f59e0b]">Desk</span>
                      </h3>
                      <div className="text-sm font-semibold text-[#0B4FB8]">Secondary &amp; Vocational School ERP &amp; Portal</div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600">
                    All-in-one ERP for secondary schools and vocational institutes: SchoolPay sync, CBC &amp; A-Level grading, trades, sickbay, and parent portals.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> SchoolPay sync &amp; WhatsApp receipts</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> CBC (AOI 20% + 80%), A-Level &amp; Trades</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Digital schemes &amp; Headteacher approvals</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-600 font-bold">&#10003;</span> Sickbay, Dean passouts &amp; Uniforms</li>
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="https://campusdesk.axtechnologies.net/"
                      className="inline-flex flex-1 min-w-[210px] items-center justify-center gap-2 rounded-xl bg-[#0F2043] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-slate-800 transition-colors"
                    >
                      Launch CampusDesk &rarr;
                    </a>
                    <Link
                      href={routeUrl('/systems/campusdesk')}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      Details &amp; Modules
                    </Link>
                  </div>
                </div>
              </article>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* PRODUCTION INTERFACES GALLERY */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
              Software In Action
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Production Interfaces &amp; Workflows
            </h2>
            <p className="mt-2 text-slate-600">
              Live screens and deployment photos from Ugandan partner schools. Click any image to enlarge.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_SCREENS.map((screen) => (
              <StaggerItem key={screen.src}>
                <button
                  type="button"
                  onClick={() => openAxLightbox(screen.src, screen.title)}
                  className="group w-full text-left rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-display text-sm font-bold text-slate-900 truncate">{screen.label}</span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 shrink-0">
                      {screen.badge}
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <img
                      src={assetUrl(screen.src)}
                      alt={screen.title}
                      className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* IDEA LAB & PARTNERSHIPS */}
      <section className="py-20 bg-slate-50">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Technology With Purpose
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              We Solve Real-World Problems With Technology
            </h2>
            <p className="mt-2 text-slate-600">
              Custom software ideas turned into reliable products in Bushenyi and across East Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeInUp>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => openAxLightbox('images/custom-software-devices.jpg', 'Custom Software Engineering — Web & Android Apps')}
                  className="group overflow-hidden bg-slate-100"
                >
                  <img
                    src={assetUrl('images/custom-software-devices.jpg')}
                    alt="Custom web and mobile software devices"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0F172A]">
                      Have an Idea? Let&rsquo;s Build It
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      Turn your workflow or software idea into a fast web portal or Android app.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link href={routeUrl('/contact')} className="inline-flex items-center gap-2 rounded-xl bg-[#0B4FB8] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800 transition-colors">
                      Share Your Idea
                    </Link>
                    <Link href={routeUrl('/services')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                      Services
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => openAxLightbox('images/tech-partnership-meeting.jpg', 'AX Technologies Institutional Partnerships')}
                  className="group overflow-hidden bg-slate-100"
                >
                  <img
                    src={assetUrl('images/tech-partnership-meeting.jpg')}
                    alt="School directors meeting with AX Technologies engineer"
                    className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0F172A]">
                      Institutional Partnerships
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      We partner with schools, vocational colleges, and organizations across Uganda.
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link href={routeUrl('/contact')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors">
                      Partner With Us
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* FOUNDER SPOTLIGHT */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 shadow-sm">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[300px]">
                <img
                  src={assetUrl('developer.jpg')}
                  alt="Mr. Anthony Yerindabo - Founder & Lead Software Developer at AX Technologies Uganda"
                  className="w-full aspect-[4/4.4] object-cover object-top rounded-2xl border-4 border-white shadow-xl"
                />
                <div className="mt-3 rounded-xl bg-[#0F172A] px-4 py-3 text-white shadow-lg">
                  <div className="font-display text-sm font-bold">{SITE_INFO.founderName}</div>
                  <div className="text-xs text-slate-300">{SITE_INFO.founderRole}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
                Founder &amp; Lead Engineer
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Engineered by an Educator &amp; Full-Stack Builder
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Holding a <strong>B.Sc. with Education (Physics &amp; Mathematics) from Muni University</strong> with <strong>3+ years</strong> architecting production systems in Bushenyi, {SITE_INFO.founderName} brings firsthand Ugandan classroom understanding directly into modern web, mobile, and desktop software.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href={routeUrl('/portfolio')} className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-colors">
                  View Developer Profile
                </Link>
                <Link href={routeUrl('/about')} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors">
                  About AX Technologies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 ax-dark-banner text-white">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Direct Developer Support
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Deploy Our Systems?
          </h2>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Connect directly with AX Technologies Uganda in Bushenyi for custom web development, SmartSchool.ug onboarding, or CampusDesk deployment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href={routeUrl('/contact')} className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-orange-600 transition-colors">
              Send an Inquiry
            </Link>
            <a
              href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20I%20would%20like%20to%20inquire%20about%20your%20systems.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-500/30 transition-colors"
            >
              Chat on WhatsApp ({SITE_INFO.primaryPhoneDisplay})
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
