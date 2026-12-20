import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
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
    image: 'images/android-mobile-apps.jpg',
    desc: 'Android companion apps for teachers and staff.',
  },
  {
    badge: 'Workstations',
    title: 'Desktop Software',
    image: 'campusdesk%20dashboard.png',
    desc: 'Offline school LAN systems and administration desks.',
  },
];

export default function Portfolio() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Mr. Anthony Yerindabo | Founder & Software Developer — AX Technologies Uganda">
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-slate" />
        <div className="relative container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#0B4FB8]">
                Founder &amp; Lead Software Developer &bull; AX Technologies Uganda
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.1]">
                Mr. Anthony <span className="text-[#0B4FB8]">Yerindabo</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Educator turned Software Developer with <strong>3+ years of hands-on experience</strong> designing and building reliable <strong>websites, web applications, mobile apps, and desktop applications</strong> for schools, colleges, and enterprises across Uganda.
              </p>

              <div className="flex flex-wrap gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
                  <strong className="block font-display text-sm font-extrabold text-slate-900">3+ Years</strong>
                  <span className="text-xs text-slate-500">Software Development</span>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
                  <strong className="block font-display text-sm font-extrabold text-slate-900">B.Sc. with Education</strong>
                  <span className="text-xs text-slate-500">Physics &amp; Math &bull; Muni University</span>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
                  <strong className="block font-display text-sm font-extrabold text-slate-900">Full Stack</strong>
                  <span className="text-xs text-slate-500">Web, Mobile &amp; Desktop</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link href={routeUrl('/contact')} className="rounded-xl bg-[#0B4FB8] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-800 transition-colors">
                  Discuss Your Project
                </Link>
                <a
                  href={`${SITE_INFO.whatsappBase}?text=Hello%20Mr.%20Anthony%20Yerindabo,%20I%20would%20like%20to%20discuss%20a%20software%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-emerald-600/30 bg-emerald-50 px-6 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  WhatsApp Direct
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[360px] rounded-3xl border border-slate-200 bg-white p-3 shadow-xl">
                <img
                  src={assetUrl('developer.jpg')}
                  alt="Mr. Anthony Yerindabo - Software Developer & Founder of AX Technologies Uganda"
                  className="w-full aspect-[4/4.4] rounded-2xl object-cover object-top"
                />
                <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Bushenyi, Uganda &bull; Available for Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Featured Systems &amp; Work</h2>
            <p className="mt-2 text-slate-600">Real-world platforms designed, built, and actively maintained under AX Technologies Uganda.</p>
          </div>

          <div className="space-y-6">
            <FadeInUp>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool executive dashboard showing attendance and school fee totals"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">Web Application &amp; Mobile App</span>
                  <h3 className="text-2xl font-extrabold text-slate-900">SmartSchool.ug</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Complete multi-school cloud management platform for Primary &amp; Secondary schools featuring automated UNEB/CBC report cards, continuous assessment, fees &amp; Mobile Money tracking, SMS alerts, and an offline-capable staff mobile app.
                  </p>
                  <Link href={routeUrl('/systems/smartschool')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100">
                    Explore SmartSchool.ug &rarr;
                  </Link>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img
                    src={assetUrl('campusdesk%20dashboard.png')}
                    alt="CampusDesk Institutional ERP"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">Web Application &amp; Offline LAN</span>
                  <h3 className="text-2xl font-extrabold text-slate-900">CampusDesk</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Institutional management suite for secondary schools and vocational colleges covering SchoolPay sync, CBC &amp; A-Level grading, digital schemes of work, sickbay, dean passouts, and student/parent portals.
                  </p>
                  <Link href={routeUrl('/systems/campusdesk')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100">
                    Explore CampusDesk &rarr;
                  </Link>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="container">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">What I Build</h2>
            <p className="mt-2 text-slate-600">Websites, school systems, mobile apps, and offline desktop tools.</p>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((cap) => (
              <StaggerItem key={cap.title}>
                <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:shadow-md transition-all">
                  <img
                    src={assetUrl(cap.image)}
                    alt={cap.title}
                    className="aspect-video w-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <span className="inline-block rounded-lg bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0B4FB8] mb-2">
                      {cap.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">{cap.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">{cap.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Background &amp; Credentials</h2>
            <p className="mt-2 text-slate-600">Combining strong analytical training in Physics &amp; Mathematics with practical software engineering.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B4FB8]">
                Experience &bull; 3+ Years
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Founder &amp; Lead Software Developer</h3>
              <div className="mt-1 text-sm font-bold text-orange-600">AX Technologies Uganda &bull; Bushenyi, Uganda</div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Over the past 3 years, I have architected, deployed, and supported full production systems serving schools, colleges, and enterprises&mdash;handling system design, database architecture, mobile/desktop builds, and on-site staff training.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B4FB8]">
                University Degree
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Bachelor of Science with Education</h3>
              <div className="mt-1 text-sm font-bold text-orange-600">Physics &amp; Mathematics &bull; Muni University</div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Trained as a Science and Mathematics educator at Muni University. My analytical foundation in Physics and Mathematics directly powers my problem-solving approach&mdash;and gives me firsthand understanding of Ugandan school grading and administration.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] p-8 sm:p-12 text-center text-white shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Have a Website, App, or Custom System in Mind?</h2>
            <p className="mt-3 text-slate-200 max-w-2xl mx-auto">
              Whether you need a professional website, a tailored web application, a mobile app, or desktop software for your institution or business, let&rsquo;s build it right.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link href={routeUrl('/contact')} className="rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">
                Send an Inquiry
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20Mr.%20Anthony%20Yerindabo,%20I%20would%20like%20to%20inquire%20about%20software%20development.`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
