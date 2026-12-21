import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import { HeroShowcase } from '@/Components/HeroShowcase';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import {
  AnimatedCounter,
  FadeInUp,
  ParallaxFloat,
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
      {/* FULL-BLEED CINEMATIC DARK TECH HERO (Modal + WPP Satalia + Qumulo inspired) */}
      <section className="relative -mt-[78px] pt-[124px] pb-16 sm:pt-[144px] sm:pb-24 overflow-hidden bg-[#050814]">
        {/* Architectural hairline grid */}
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        {/* Left & top ambient glow */}
        <div className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[130px] ax-float-slow" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-[340px] w-[340px] rounded-full bg-orange-500/15 blur-[120px] ax-float-reverse" />

        {/* Full-bleed 3D Dark Architectural Artwork on right side */}
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 flex justify-end overflow-hidden"
        >
          <div className="relative w-full lg:w-[78%] h-full">
            <img
              src={assetUrl('images/ax-hero-3d.jpg')}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-right opacity-55 lg:opacity-95 ax-float-slow"
            />
            {/* Seamless radial/linear blend into #050814 */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050814] via-[#050814]/75 lg:via-[#050814]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-[#050814]/65" />
          </div>
        </motion.div>

        {/* Architectural vertical & horizontal guide rules (Satalia-style) */}
        <div className="pointer-events-none hidden xl:block absolute inset-y-0 left-10 w-px bg-white/10" />
        <div className="pointer-events-none hidden xl:block absolute inset-y-0 right-10 w-px bg-white/10" />

        <div className="container relative z-10">
          <div className="max-w-2xl lg:max-w-[660px] py-4 sm:py-10">
            <FadeInUp yOffset={16} duration={0.55}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                Cloud Software Engineering &bull; Bushenyi, Uganda
              </span>
            </FadeInUp>

            <FadeInUp delay={0.08} yOffset={28} blur>
              <h1 className="mt-6 text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-white leading-[1.03]">
                Build{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#F97316] bg-clip-text text-transparent ax-gradient-text">
                  anything
                </span>
                <br />
                for modern institutions.
              </h1>
            </FadeInUp>

            <FadeInUp delay={0.16} yOffset={20}>
              <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                High-reliability school ERPs, custom web applications, and Android mobile platforms engineered in Uganda for schools, colleges, and ambitious organizations.
              </p>
            </FadeInUp>

            {/* Modal + Satalia Circular-Arrow CTA Buttons */}
            <FadeInUp delay={0.24} yOffset={20}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={routeUrl('/systems/smartschool')}
                  className="ax-btn-sheen group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] pl-6 pr-2.5 py-2.5 text-sm font-bold text-white shadow-[0_12px_35px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_16px_45px_rgba(56,189,248,0.45)]"
                >
                  <span>Explore SmartSchool.ug</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-950 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>

                <Link
                  href={routeUrl('/contact')}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-sky-400/50 hover:bg-white/10"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4 text-sky-400 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="https://school.axtechnologies.net/"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  <span>Live Portal</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
              </div>
            </FadeInUp>
          </div>

          {/* Architectural Hairline Metrics Strip */}
          <StaggerGrid
            className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 bg-white/[0.02] backdrop-blur-sm rounded-2xl overflow-hidden divide-y sm:divide-y-0 divide-x divide-white/10"
            stagger={0.08}
          >
            <StaggerItem>
              <div className="p-5 sm:p-6 hover:bg-white/[0.03] transition-colors">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#F97316]">SmartSchool</div>
                <div className="mt-1 text-xs font-medium text-slate-400 uppercase tracking-wider">Flagship Cloud School ERP</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="p-5 sm:p-6 hover:bg-white/[0.03] transition-colors">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-sky-400">
                  <AnimatedCounter to={15} suffix="+" />
                </div>
                <div className="mt-1 text-xs font-medium text-slate-400 uppercase tracking-wider">Partner Schools in Uganda</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="p-5 sm:p-6 hover:bg-white/[0.03] transition-colors">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-400">CBC &amp; UNEB</div>
                <div className="mt-1 text-xs font-medium text-slate-400 uppercase tracking-wider">Primary, O &amp; A-Level Engine</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="p-5 sm:p-6 hover:bg-white/[0.03] transition-colors">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">Bushenyi</div>
                <div className="mt-1 text-xs font-medium text-slate-400 uppercase tracking-wider">Uganda HQ &amp; Direct Support</div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* INTERACTIVE LIVE PLATFORM SHOWCASE SECTION */}
      <section className="relative py-20 sm:py-28 bg-[#050814] border-t border-white/10 overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
        <div className="container relative">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
              Live Production Preview
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              One Unified Platform.{' '}
              <span className="text-slate-400">Web &amp; Mobile.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400">
              Switch between real screens from SmartSchool.ug—running live across Ugandan primary and secondary schools.
            </p>
          </FadeInUp>

          <HeroShowcase />
        </div>
      </section>

      <PartnerMarquee />

      {/* FLAGSHIP SCHOOL SYSTEM SPOTLIGHT (Dark Bento Architecture) */}
      <section className="relative py-20 sm:py-28 bg-[#050814] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
        <div className="container relative">
          <FadeInUp blur className="max-w-2xl mb-12">
            <span className="inline-flex items-center rounded-full border border-orange-400/30 bg-orange-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
              Flagship Software System
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
              SmartSchool.ug Cloud ERP
            </h2>
            <p className="mt-3 text-slate-400 text-base">
              Built from the ground up for Primary, O-Level CBC, and A-Level schools across Uganda.
            </p>
          </FadeInUp>

          <FadeInUp yOffset={30}>
            <article className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl p-6 sm:p-10">
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live in Production
                  </span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">EdTech Cloud</span>
                </div>
                <div className="relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B18]">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard Preview"
                    className="h-64 w-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 z-20 rounded-lg bg-[#050814]/85 border border-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    Executive Dashboard
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="flex items-center gap-4">
                  <img
                    src={assetUrl('logo.png?v=c0dde1dc')}
                    alt="SmartSchool.ug Logo"
                    className="h-14 w-14 rounded-2xl border border-white/15 bg-white p-1.5 object-contain shrink-0"
                  />
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      <span className="text-sky-400">Smart</span><span className="text-[#F97316]">School</span><span className="text-white">.ug</span>
                    </h3>
                    <div className="text-sm font-semibold text-slate-400">Primary &amp; Secondary School Management Platform</div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Complete multi-role ERP uniting Headteacher, Director of Studies, Bursar, Teachers, and Parents—featuring automated UNEB CBC &amp; A-Level grading, instant QR report cards, fees ledgers, and parent SMS notifications.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"><Check className="h-3.5 w-3.5" /></span> Primary, O-Level CBC &amp; A-Level</li>
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"><Check className="h-3.5 w-3.5" /></span> Instant PDF report cards with QR</li>
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"><Check className="h-3.5 w-3.5" /></span> Fees tracking &amp; Mobile Money</li>
                  <li className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"><Check className="h-3.5 w-3.5" /></span> Dedicated Android app &amp; SMS alerts</li>
                </ul>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="https://school.axtechnologies.net/"
                    className="ax-btn-sheen inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-lg hover:bg-sky-50 transition-all hover:-translate-y-0.5"
                  >
                    <span>Launch SmartSchool Portal</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href={routeUrl('/systems/smartschool')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    <span>Explore Features</span>
                    <ArrowRight className="h-4 w-4 text-sky-400" />
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>
        </div>
      </section>

      {/* PRODUCTION INTERFACES GALLERY (Dark Enterprise Bento Cards) */}
      <section className="py-20 sm:py-28 bg-[#070C1B] border-y border-white/10">
        <div className="container">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-14">
            <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
              Software In Action
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
              Production Interfaces &amp; Workflows
            </h2>
            <p className="mt-3 text-slate-400">
              Real screens and mobile interfaces engineered for Ugandan institutions.
            </p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {GALLERY_SCREENS.map((screen, idx) => (
              <StaggerItem key={screen.src}>
                <div className="ax-glass-card h-full w-full text-left rounded-3xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-display text-base sm:text-lg font-extrabold text-white truncate">{screen.label}</span>
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-0.5 text-[11px] font-bold text-emerald-300 shrink-0">
                      {screen.badge}
                    </span>
                  </div>
                  <div
                    className={
                      screen.contain
                        ? 'overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F172A] via-[#0B1224] to-[#050814] h-72 sm:h-80 flex items-center justify-center p-4'
                        : 'overflow-hidden rounded-2xl border border-white/10 bg-[#050814]'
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
                          ? 'h-full w-auto rounded-xl object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]'
                          : 'h-72 sm:h-80 w-full object-cover object-top'
                      }
                    />
                  </div>
                  <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                    {screen.note}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* IDEA LAB & PARTNERSHIPS */}
      <section className="py-20 sm:py-28 bg-[#050814] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45" />
        <div className="container relative">
          <FadeInUp blur className="mx-auto max-w-2xl text-center mb-14">
            <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
              Technology With Purpose
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
              Turning Real-World Problems Into Software
            </h2>
            <p className="mt-3 text-slate-400">
              Custom software ideas turned into reliable products in Bushenyi and across East Africa.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <FadeInUp direction="right">
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl">
                <RevealImage
                  src={assetUrl('images/custom-software-devices.jpg')}
                  alt="Custom web and mobile software devices"
                  className="aspect-video w-full object-cover"
                />
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      Have an Idea? Let&rsquo;s Build It
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      Turn your institutional workflow or startup idea into a fast, secure web portal or Android app.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={routeUrl('/contact')} className="ax-btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5">
                      Share Your Idea <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link href={routeUrl('/services')} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10 transition-colors">
                      View Services
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.1}>
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl">
                <RevealImage
                  src={assetUrl('images/tech-partnership-meeting.jpg')}
                  alt="School directors meeting with AX Technologies engineer"
                  className="aspect-video w-full object-cover object-top"
                />
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      Institutional Partnerships
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      We partner closely with schools, vocational colleges, and organizations across Uganda for long-term digital transformation.
                    </p>
                  </div>
                  <div className="mt-6">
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

      {/* FOUNDER SPOTLIGHT (Cinematic Editorial Dark Frame) */}
      <section className="py-20 bg-[#070C1B] border-t border-white/10">
        <div className="container">
          <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl p-7 sm:p-12">
            <FadeInUp direction="right" className="lg:col-span-4 flex justify-center">
              <ParallaxFloat offset={14} className="w-full max-w-[300px]">
                <RevealImage
                  src={assetUrl('developer.jpg')}
                  alt="Mr. Anthony Yerindabo - Founder & Lead Software Developer at AX Technologies Uganda"
                  containerClassName="rounded-2xl border border-white/15 shadow-2xl"
                  className="w-full aspect-[4/4.4] object-cover object-top"
                />
                <div className="mt-3 rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-white shadow-lg">
                  <div className="font-display text-sm font-bold">{SITE_INFO.founderName}</div>
                  <div className="text-xs text-sky-300">{SITE_INFO.founderRole}</div>
                </div>
              </ParallaxFloat>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.1} className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                Founder &amp; Lead Engineer
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Engineered by an Educator &amp; Full-Stack Builder
              </h2>
              <p className="text-slate-300 leading-relaxed text-base">
                Holding a <strong className="text-white">B.Sc. with Education (Physics &amp; Mathematics) from Muni University</strong> with <strong className="text-sky-300"><AnimatedCounter to={3} suffix="+" /> years</strong> architecting production systems in Bushenyi, {SITE_INFO.founderName} brings firsthand Ugandan classroom understanding directly into modern web, mobile, and desktop software.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link href={routeUrl('/portfolio')} className="ax-btn-sheen inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sky-50 transition-all hover:-translate-y-0.5">
                  View Developer Profile <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href={routeUrl('/about')} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                  About AX Technologies
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* FINAL GLOWING ENTERPRISE CTA */}
      <section className="py-24 ax-dark-banner text-white overflow-hidden border-t border-white/10">
        <FadeInUp direction="scale" className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
            Direct Developer Support
          </span>
          <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Deploy Our Systems?
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
            Let&rsquo;s onboard your school onto SmartSchool.ug or engineer a tailored cloud platform for your institution.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={routeUrl('/contact')}
              className="ax-btn-sheen inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_35px_rgba(249,115,22,0.4)] hover:scale-[1.03] transition-all"
            >
              <span>Get Started Today</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20we%20are%20interested%20in%20your%20software%20systems.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/20 transition-all"
            >
              WhatsApp ({SITE_INFO.primaryPhoneDisplay})
            </a>
          </div>
        </FadeInUp>
      </section>
    </MainLayout>
  );
}
