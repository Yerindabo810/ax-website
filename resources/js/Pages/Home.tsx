import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, Check, Cpu, Headphones, ShieldCheck } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import { HeroShowcase } from '@/Components/HeroShowcase';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import {
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export default function Home() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="AX Technologies Uganda | Web Application Development & Software Systems">
      <section className="relative -mt-[78px] overflow-hidden pt-28 pb-9 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-24">
        <div className="container relative grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-300">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              Built in Uganda
            </p>
            <h1 className="mt-4 text-[clamp(2rem,8.7vw,3.5rem)] font-bold leading-[1.06] text-white lg:text-[clamp(2.75rem,4.5vw,3.625rem)]">
              School management<br />
              <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-orange-400 bg-clip-text text-transparent">made simpler.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              With <strong className="text-white">SmartSchool.ug</strong>, your team can track attendance, manage fees and prepare report cards in one place, on the web or Android.
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link href={routeUrl('/systems/smartschool')} className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700">
                Explore SmartSchool.ug <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={routeUrl('/contact?demo=smartschool')} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">
                Request a demo <ArrowUpRight className="h-4 w-4 text-sky-300" />
              </Link>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-5 text-sm font-semibold text-sky-300">
              <Link href={routeUrl('/services')} className="inline-flex min-h-11 items-center hover:underline">Custom software</Link>
              <a href="https://school.axtechnologies.net/" className="inline-flex min-h-11 items-center gap-1 hover:underline">Client portal <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>

          <Link href={routeUrl('/systems/smartschool')} aria-label="Explore SmartSchool for web and Android" className="relative isolate mx-auto block w-full max-w-xl rounded-xl">
            <div className="absolute -inset-10 -z-10 bg-[radial-gradient(ellipse,#2563eb55,transparent_70%)]" />
            <img src={assetUrl('images/smartschool-executive-dashboard.png')} alt="SmartSchool dashboard on a laptop" width={1024} height={701} fetchPriority="high" className="w-[93%]" />
            <img src={assetUrl('images/smartschool-mobile-framed.png')} alt="SmartSchool on Android" width={581} height={1160} className="absolute bottom-0 right-0 w-[22%] drop-shadow-2xl" />
          </Link>
        </div>
      </section>

      <PartnerMarquee />

      {/* INTERACTIVE LIVE PLATFORM SHOWCASE SECTION */}
      <section className="relative py-14 sm:py-24 bg-transparent border-t border-white/10 overflow-x-clip">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
        <div className="container relative">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
              SmartSchool.ug
            </span>
            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-5xl font-extrabold text-white tracking-tight">
              One platform.{' '}
              <span className="text-slate-400">Web and mobile.</span>
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-400">
              See how school leaders, teachers and bursars use SmartSchool throughout the term.
            </p>
          </FadeInUp>

          <HeroShowcase />
        </div>
      </section>

      {/* ENGINEERING STANDARDS & SMARTSCHOOL SUMMARY */}
      <section className="relative py-14 sm:py-24 bg-transparent overflow-x-clip">
        <div className="container relative">
          <FadeInUp blur className="max-w-2xl mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full border border-orange-400/30 bg-orange-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-300">
              Why AX Technologies
            </span>
            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-5xl font-extrabold text-white tracking-tight">
              Built for Ugandan schools
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-400">
              From the first staff training to end-of-term reports, our team supports your school.
            </p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12" stagger={0.08}>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6 sm:p-7 space-y-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/25 text-sky-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">Ugandan curricula</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  Purpose-built grading engines for Ugandan Primary, O-Level CBC, and A-Level (both New and Old systems) with automated divisions, aggregates, and QR-verified report cards.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6 sm:p-7 space-y-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/25 text-amber-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">School data protection</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  Each school operates in an isolated database environment with granular role-based access control, encrypted cloud document storage, and automated daily backups.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6 sm:p-7 space-y-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 border border-orange-400/25 text-orange-400">
                  <Headphones className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">Local training and support</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  Direct training and continuous technical support from our engineering team in Bushenyi, ensuring smooth staff adoption from day one through every examination cycle.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <FadeInUp yOffset={24}>
            <article className="ax-glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <img
                    src={assetUrl('logo.png?v=c0dde1dc')}
                    alt="SmartSchool.ug Logo"
                    className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl border border-white/15 bg-white p-1.5 object-contain shrink-0"
                  />
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                      Core EdTech Platform
                    </div>
                    <h3 className="text-xl sm:text-3xl font-extrabold">
                      <span className="text-[#3B82F6]">Smart</span><span className="text-[#EF4444]">School</span><span className="text-[#3B82F6]">.ug</span>
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  A unified institutional ERP connecting Headteachers, Directors of Studies, Heads of Department, Class Teachers, Bursars, Librarians, Nurses, and Parents across web and Android.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-200 pt-1">
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/20 text-[#F97316] shrink-0"><Check className="h-3.5 w-3.5" /></span> Primary, O-Level CBC &amp; A-Level</li>
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/20 text-[#F97316] shrink-0"><Check className="h-3.5 w-3.5" /></span> Vector PDF report cards with QR</li>
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/20 text-[#F97316] shrink-0"><Check className="h-3.5 w-3.5" /></span> Fees ledgers, payroll &amp; Mobile Money</li>
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/20 text-[#F97316] shrink-0"><Check className="h-3.5 w-3.5" /></span> Native Android app &amp; SMS alerts</li>
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href="https://school.axtechnologies.net/"
                  className="ax-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:bg-sky-50 transition-all hover:-translate-y-0.5"
                >
                  <span>Launch SmartSchool Portal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href={routeUrl('/systems/smartschool')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  <span>View Platform Details</span>
                  <ArrowRight className="h-4 w-4 text-sky-400" />
                </Link>
              </div>
            </article>
          </FadeInUp>
        </div>
      </section>

      {/* SCHOOL WEBSITES & CUSTOM PLATFORMS */}
      <section className="py-14 sm:py-24 bg-[#070C1B]/30 border-y border-white/10 overflow-x-clip">
        <div className="container">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
              Digital Presence &amp; Bespoke Systems
            </span>
            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-5xl font-extrabold text-white tracking-tight">
              Websites &amp; Custom Software Solutions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-400">
              High-performance institutional websites, admissions portals, and tailored enterprise applications engineered in Uganda.
            </p>
          </FadeInUp>

          <div className="ax-glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#050814]">
              <RevealImage
                src={assetUrl('images/school-websites-showcase.jpg')}
                alt="Modern School and Institutional Websites"
                className="w-full aspect-[16/10] sm:aspect-auto sm:h-80 object-cover object-top"
              />
            </div>
            <FadeInUp direction="left" delay={0.08} className="lg:col-span-5 space-y-4">
              <span className="inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">
                Institutional Web Design
              </span>
              <h3 className="text-xl sm:text-3xl font-extrabold text-white">
                Modern School &amp; Institutional Websites
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Responsive, search-optimized websites designed for Ugandan schools, colleges, and growing organizations, complete with online admissions and direct SmartSchool portal integration.
              </p>
              <div className="pt-1">
                <Link href={routeUrl('/services')} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                  Explore Web Services <ArrowRight className="h-4 w-4 text-sky-400" />
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CUSTOM SYSTEMS & PARTNERSHIPS */}
      <section className="py-14 sm:py-24 bg-transparent relative overflow-x-clip">
        <div className="container relative">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <span className="inline-flex items-center rounded-full border border-orange-400/30 bg-orange-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-300">
              Engineering Partnerships
            </span>
            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-5xl font-extrabold text-white tracking-tight">
              Software Built for Long-Term Impact
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-400">
              From bespoke institutional workflows to multi-branch operational platforms, we build systems that last.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            <FadeInUp direction="right">
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl">
                <RevealImage
                  src={assetUrl('images/custom-software-devices.jpg')}
                  alt="Custom web and mobile software devices"
                  className="aspect-[16/10] sm:aspect-video w-full object-cover"
                />
                <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-white">
                      Custom Web &amp; Android Platforms
                    </h3>
                    <p className="mt-2 text-base text-slate-300 leading-relaxed">
                      Transform your institutional operations or software concept into a secure, production-ready web portal or mobile application.
                    </p>
                  </div>
                  <div className="mt-5 sm:mt-6 flex flex-wrap gap-3">
                    <Link href={routeUrl('/contact')} className="ax-btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5">
                      Discuss Your Project <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link href={routeUrl('/services')} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10 transition-colors">
                      View Services
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.1}>
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl">
                <RevealImage
                  src={assetUrl('images/tech-partnership-meeting.jpg')}
                  alt="School directors meeting with AX Technologies engineer"
                  className="aspect-[16/10] sm:aspect-video w-full object-cover object-top"
                />
                <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-white">
                      Institutional Partnerships
                    </h3>
                    <p className="mt-2 text-base text-slate-300 leading-relaxed">
                      We work directly with school directors, vocational institutes, and enterprise teams across Uganda on structured digital transformation.
                    </p>
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <Link href={routeUrl('/contact')} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                      Partner With Us <ArrowRight className="h-4 w-4 text-sky-400" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* FINAL GLOWING ENTERPRISE CTA */}
      <section className="py-16 sm:py-24 ax-dark-banner text-white overflow-x-clip border-t border-white/10">
        <FadeInUp direction="scale" className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-300">
            Direct Engineering Support
          </span>
          <h2 className="mt-4 sm:mt-5 text-2xl sm:text-5xl font-extrabold text-white tracking-tight">
            Partner With AX Technologies Uganda
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
            Onboard your school onto SmartSchool.ug or commission a custom cloud platform engineered for your institution.
          </p>
          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link
              href={routeUrl('/contact')}
              className="ax-btn-sheen inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_35px_rgba(249,115,22,0.4)] hover:scale-[1.03] transition-all"
            >
              <span>Request a Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20are%20interested%20in%20your%20software%20systems.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-all"
            >
              WhatsApp ({SITE_INFO.primaryPhoneDisplay})
            </a>
          </div>
        </FadeInUp>
      </section>
    </MainLayout>
  );
}
