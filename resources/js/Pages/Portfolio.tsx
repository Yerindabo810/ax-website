import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import {
  AnimatedCounter,
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const CAPABILITIES = [
  {
    badge: 'Web Presence',
    title: 'Websites',
    image: 'images/school-websites-showcase.jpg',
    desc: 'Fast websites for schools and organizations.',
  },
  {
    badge: 'Cloud Systems',
    title: 'Web Applications',
    image: 'images/custom-software-devices.jpg',
    desc: 'School ERPs, portals, report cards, and fee tracking.',
  },
  {
    badge: 'Android',
    title: 'Mobile Apps',
    image: 'images/smartschool-mobile-framed.png',
    contain: true,
    desc: 'Android companion apps for teachers and staff.',
  },
  {
    badge: 'Workstations',
    title: 'Desktop Software',
    image: 'images/smartschool-fees-finance.png',
    uiScreen: true,
    desc: 'Offline school LAN systems and administration desks.',
  },
];

export default function Portfolio() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Mr. Anthony Yerindabo | Founder & Software Developer — AX Technologies Uganda">
      <section className="relative -mt-[78px] pt-[108px] pb-12 sm:pt-[150px] sm:pb-22 overflow-x-clip bg-transparent border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, rgba(37,99,235,0) 70%)' }}
        />
        <div className="relative container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <FadeInUp immediate direction="right" className="lg:col-span-7 space-y-5 sm:space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-bold text-sky-300">
                Founder &amp; Lead Software Developer &bull; AX Technologies Uganda
              </span>

              <h1 className="text-[32px] sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08]">
                Mr. Anthony <span className="text-sky-400">Yerindabo</span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Educator turned Software Developer with <strong className="text-white"><AnimatedCounter to={3} suffix="+" /> years of hands-on experience</strong> designing and building reliable <strong className="text-white">websites, web applications, mobile apps, and desktop applications</strong> for schools, colleges, and enterprises across Uganda.
              </p>

              <StaggerGrid className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3" stagger={0.07}>
                <StaggerItem>
                  <div className="ax-glass-card rounded-2xl px-4 py-3">
                    <strong className="block font-display text-sm font-extrabold text-sky-400">
                      <AnimatedCounter to={3} suffix="+ Years" />
                    </strong>
                    <span className="text-xs text-slate-400">Software Development</span>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="ax-glass-card rounded-2xl px-4 py-3">
                    <strong className="block font-display text-sm font-extrabold text-white">B.Sc. with Education</strong>
                    <span className="text-xs text-slate-400">Physics &amp; Math &bull; Muni University</span>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="ax-glass-card rounded-2xl px-4 py-3">
                    <strong className="block font-display text-sm font-extrabold text-emerald-400">Full Stack</strong>
                    <span className="text-xs text-slate-400">Web, Mobile &amp; Desktop</span>
                  </div>
                </StaggerItem>
              </StaggerGrid>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                <Link href={routeUrl('/contact')} className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03]">
                  Discuss Your Project <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`${SITE_INFO.whatsappBase}?text=Hello%20Mr.%20Anthony%20Yerindabo,%20I%20would%20like%20to%20discuss%20a%20software%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-6 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                >
                  WhatsApp Direct
                </a>
              </div>
            </FadeInUp>

            <FadeInUp immediate direction="left" delay={0.12} className="lg:col-span-5 flex flex-col items-center">
              <div className="ax-glass-card w-full max-w-[270px] sm:max-w-[360px] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3">
                <RevealImage
                  src={assetUrl('developer.jpg')}
                  alt="Mr. Anthony Yerindabo - Software Developer & Founder of AX Technologies Uganda"
                  containerClassName="rounded-xl sm:rounded-2xl border border-white/10"
                  className="w-full aspect-[4/4.4] object-cover object-top"
                />
                <div className="mt-2.5 sm:mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#050814] border border-white/10 px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold text-white text-center">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Bushenyi, Uganda &bull; Available for Projects</span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-[#070C1B]/30 overflow-x-clip">
        <div className="container">
          <FadeInUp blur className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Featured Systems &amp; Work</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">Real-world platforms designed, built, and actively maintained under AX Technologies Uganda.</p>
          </FadeInUp>

          <FadeInUp yOffset={28}>
            <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#050814]">
                <RevealImage
                  src={assetUrl('images/smartschool-executive-dashboard.png')}
                  alt="SmartSchool executive dashboard showing attendance and school fee totals"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Web Application &amp; Mobile App</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">SmartSchool.ug</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Complete multi-school cloud management platform for Primary &amp; Secondary schools featuring automated UNEB/CBC report cards, continuous assessment, fees &amp; Mobile Money tracking, SMS alerts, and an offline-capable staff mobile app.
                </p>
                <Link href={routeUrl('/systems/smartschool')} className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                  Explore SmartSchool.ug &rarr;
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent border-y border-white/10 overflow-x-clip">
        <div className="container">
          <FadeInUp blur className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">What I Build</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">Websites, school systems, mobile apps, and offline desktop tools.</p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CAPABILITIES.map((cap, idx) => (
              <StaggerItem key={cap.title}>
                <div className="ax-glass-card h-full overflow-hidden rounded-2xl">
                  <div className={cap.contain ? 'bg-gradient-to-br from-[#0F172A] to-[#050814] h-[230px] sm:h-auto sm:aspect-video flex items-center justify-center p-3' : 'bg-[#070B18]'}>
                    <RevealImage
                      src={assetUrl(cap.image)}
                      alt={cap.title}
                      delay={idx * 0.06}
                      transparentBg={!!cap.contain}
                      containerClassName={cap.contain ? 'h-full flex items-center justify-center' : 'w-full'}
                      className={
                        cap.contain
                          ? 'h-full max-w-full w-auto object-contain'
                          : cap.uiScreen
                            ? 'w-full h-auto sm:aspect-video object-contain sm:object-cover sm:object-top'
                            : 'aspect-[16/10] sm:aspect-video w-full object-cover object-top'
                      }
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="inline-block rounded-full bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 text-[11px] font-bold text-sky-300 mb-2">
                      {cap.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-white">{cap.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">{cap.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-[#070C1B]/30 overflow-x-clip">
        <div className="container space-y-8 sm:space-y-12">
          <FadeInUp blur className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Background &amp; Credentials</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">Combining strong analytical training in Physics &amp; Mathematics with practical software engineering.</p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <FadeInUp direction="right">
              <div className="ax-glass-card h-full rounded-2xl p-5 sm:p-7">
                <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">
                  Experience &bull; 3+ Years
                </span>
                <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-white">Founder &amp; Lead Software Developer</h3>
                <div className="mt-1 text-sm font-bold text-[#F97316]">AX Technologies Uganda &bull; Bushenyi, Uganda</div>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Over the past 3 years, I have architected, deployed, and supported full production systems serving schools, colleges, and enterprises&mdash;handling system design, database architecture, mobile/desktop builds, and on-site staff training.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.08}>
              <div className="ax-glass-card h-full rounded-2xl p-5 sm:p-7">
                <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">
                  University Degree
                </span>
                <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-white">Bachelor of Science with Education</h3>
                <div className="mt-1 text-sm font-bold text-[#F97316]">Physics &amp; Mathematics &bull; Muni University</div>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Trained as a Science and Mathematics educator at Muni University. My analytical foundation in Physics and Mathematics directly powers my problem-solving approach&mdash;and gives me firsthand understanding of Ugandan school grading and administration.
                </p>
              </div>
            </FadeInUp>
          </div>

          <FadeInUp direction="scale" className="rounded-2xl sm:rounded-3xl ax-dark-banner border border-white/10 p-6 sm:p-12 text-center text-white shadow-xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold">Have a Website, App, or Custom System in Mind?</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Whether you need a professional website, a tailored web application, a mobile app, or desktop software for your institution or business, let&rsquo;s build it right.
            </p>
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3">
              <Link href={routeUrl('/contact')} className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03]">
                Send an Inquiry
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20Mr.%20Anthony%20Yerindabo,%20I%20would%20like%20to%20inquire%20about%20software%20development.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
