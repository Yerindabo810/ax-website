import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { HeroShowcase } from '@/Components/HeroShowcase';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import {
  AnimatedCounter,
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { GALLERY_SCREENS, SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export default function Home() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="AX Technologies Uganda | Web Application Development & Software Systems">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-slate" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-500/12 blur-3xl ax-float-slow" />
        <div className="pointer-events-none absolute top-40 -left-20 h-80 w-80 rounded-full bg-orange-500/12 blur-3xl ax-float-reverse" />

        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <FadeInUp yOffset={16} duration={0.55}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#0B4FB8] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
                Web Application Development &bull; Bushenyi, Uganda
              </span>
            </FadeInUp>

            <FadeInUp delay={0.08} yOffset={24} blur>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08]">
                Custom Web Applications &amp;{' '}
                <span className="bg-gradient-to-r from-[#0B4FB8] via-blue-600 to-[#F97316] bg-clip-text text-transparent ax-gradient-text">
                  Enterprise Software Systems
                </span>
              </h1>
            </FadeInUp>

            <FadeInUp delay={0.16} yOffset={18}>
              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
                Ugandan school management platforms, websites, and mobile apps engineered in Bushenyi.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.22} yOffset={18}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href={routeUrl('/systems/smartschool')}
                  className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B4FB8] to-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Explore SmartSchool.ug
                </Link>
                <a
                  href="https://school.axtechnologies.net/"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition-all hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-md"
                >
                  SmartSchool Portal
                </a>
                <Link
                  href={routeUrl('/contact')}
                  className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Contact Developer
                </Link>
              </div>
            </FadeInUp>

            <StaggerGrid className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left" stagger={0.07}>
              <StaggerItem>
                <div className="ax-card-hover h-full rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#F97316]">SmartSchool</div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-500">Flagship School ERP</div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="ax-card-hover h-full rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B4FB8]">
                    <AnimatedCounter to={15} suffix="+" />
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-500">Partner Schools in Uganda</div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="ax-card-hover h-full rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-600">CBC</div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-500">UNEB &amp; A-Level Grading</div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="ax-card-hover h-full rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Bushenyi</div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-500">Uganda HQ &amp; Support</div>
                </div>
              </StaggerItem>
            </StaggerGrid>
          </div>

          <HeroShowcase />
        </div>
      </section>

      <PartnerMarquee />

      {/* FEATURED SCHOOL SYSTEM */}
      <section className="py-20 bg-slate-50">
        <div className="container">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-14">
            <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
              Flagship Software System
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              SmartSchool.ug School ERP
            </h2>
            <p className="mt-2 text-slate-600">
              Built for primary and secondary schools across Uganda.
            </p>
          </FadeInUp>

          <div className="space-y-8">
            <FadeInUp yOffset={30}>
              <article className="ax-card-hover grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
                <div className="lg:col-span-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live in Production
                    </span>
                    <span className="text-xs font-semibold text-slate-400">EdTech Cloud</span>
                  </div>
                  <div className="relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                    <RevealImage
                      src={assetUrl('images/smartschool-executive-dashboard.png')}
                      alt="SmartSchool.ug Dashboard Preview"
                      className="h-60 w-full object-cover object-top"
                    />
                    <span className="absolute bottom-3 left-3 z-20 rounded-lg bg-slate-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                      Portal Dashboard
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={assetUrl('logo.png?v=c0dde1dc')}
                      alt="SmartSchool.ug Logo"
                      className="h-14 w-14 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 object-contain shrink-0 transition-transform duration-300 hover:scale-105"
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
                      className="ax-btn-sheen inline-flex flex-1 min-w-[210px] items-center justify-center gap-2 rounded-xl bg-[#0B4FB8] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-800 transition-all hover:-translate-y-0.5"
                    >
                      Launch SmartSchool Portal &rarr;
                    </a>
                    <Link
                      href={routeUrl('/systems/smartschool')}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      Explore SmartSchool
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
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
              Software In Action
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Production Interfaces &amp; Workflows
            </h2>
            <p className="mt-2 text-slate-600">
              Live screens and solutions built for Ugandan schools.
            </p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {GALLERY_SCREENS.map((screen, idx) => (
              <StaggerItem key={screen.src}>
                <div className="ax-card-hover h-full w-full text-left rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="font-display text-base font-extrabold text-slate-900 truncate">{screen.label}</span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold text-emerald-700 shrink-0">
                      {screen.badge}
                    </span>
                  </div>
                  <div
                    className={
                      screen.contain
                        ? 'overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-slate-100 h-64 sm:h-72 flex items-center justify-center p-3'
                        : 'overflow-hidden rounded-2xl border border-slate-200 bg-white'
                    }
                  >
                    <RevealImage
                      src={assetUrl(screen.src)}
                      alt={screen.title}
                      delay={idx * 0.06}
                      transparentBg={!!screen.contain}
                      containerClassName={screen.contain ? 'h-full flex items-center justify-center' : 'w-full'}
                      className={
                        screen.contain
                          ? 'h-full w-auto rounded-xl object-contain shadow-sm'
                          : 'h-64 sm:h-72 w-full object-cover object-top'
                      }
                    />
                  </div>
                  <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">
                    {screen.note}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* IDEA LAB & PARTNERSHIPS */}
      <section className="py-20 bg-slate-50">
        <div className="container">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Technology With Purpose
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              We Solve Real-World Problems With Technology
            </h2>
            <p className="mt-2 text-slate-600">
              Custom software ideas turned into reliable products in Bushenyi and across East Africa.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeInUp direction="right">
              <div className="ax-card-hover flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <RevealImage
                  src={assetUrl('images/custom-software-devices.jpg')}
                  alt="Custom web and mobile software devices"
                  className="aspect-video w-full object-cover"
                />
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
                    <Link href={routeUrl('/contact')} className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#0B4FB8] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800 transition-all hover:-translate-y-0.5">
                      Share Your Idea
                    </Link>
                    <Link href={routeUrl('/services')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                      Services
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.1}>
              <div className="ax-card-hover flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <RevealImage
                  src={assetUrl('images/tech-partnership-meeting.jpg')}
                  alt="School directors meeting with AX Technologies engineer"
                  className="aspect-video w-full object-cover object-top"
                />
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
            <FadeInUp direction="right" className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[300px]">
                <RevealImage
                  src={assetUrl('developer.jpg')}
                  alt="Mr. Anthony Yerindabo - Founder & Lead Software Developer at AX Technologies Uganda"
                  containerClassName="rounded-2xl border-4 border-white shadow-xl"
                  className="w-full aspect-[4/4.4] object-cover object-top"
                />
                <div className="mt-3 rounded-xl bg-[#0F172A] px-4 py-3 text-white shadow-lg">
                  <div className="font-display text-sm font-bold">{SITE_INFO.founderName}</div>
                  <div className="text-xs text-slate-300">{SITE_INFO.founderRole}</div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.1} className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
                Founder &amp; Lead Engineer
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Engineered by an Educator &amp; Full-Stack Builder
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Holding a <strong>B.Sc. with Education (Physics &amp; Mathematics) from Muni University</strong> with <strong><AnimatedCounter to={3} suffix="+" /> years</strong> architecting production systems in Bushenyi, {SITE_INFO.founderName} brings firsthand Ugandan classroom understanding directly into modern web, mobile, and desktop software.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href={routeUrl('/portfolio')} className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-all hover:-translate-y-0.5">
                  View Developer Profile
                </Link>
                <Link href={routeUrl('/about')} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors">
                  About AX Technologies
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 ax-dark-banner text-white overflow-hidden">
        <FadeInUp direction="scale" className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Direct Developer Support
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Deploy Our Systems?
          </h2>
          <p className="mt-3 text-slate-200 text-base sm:text-lg max-w-xl mx-auto">
            Let&rsquo;s onboard your school onto SmartSchool.ug or build a tailored software platform for your institution.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={routeUrl('/contact')}
              className="ax-btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/30 hover:bg-orange-600 transition-all hover:-translate-y-0.5"
            >
              Get Started Today &rarr;
            </Link>
            <a
              href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20are%20interested%20in%20your%20software%20systems.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/20 transition-all hover:-translate-y-0.5"
            >
              WhatsApp ({SITE_INFO.primaryPhoneDisplay})
            </a>
          </div>
        </FadeInUp>
      </section>
    </MainLayout>
  );
}
