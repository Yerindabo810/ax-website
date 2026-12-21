import { Link } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import {
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const SERVICES = [
  {
    id: 'web-apps',
    badge: 'Web Systems',
    title: 'Custom Web Portals & School ERPs',
    desc: 'Cloud systems tailored for your daily workflow—academics, fees, reports, and staff records.',
    image: 'images/custom-software-devices.jpg',
    points: ['Custom staff & admin portals', 'Printable PDF reports & QR verification', 'Parent SMS & WhatsApp alerts'],
  },
  {
    id: 'mobile-apps',
    badge: 'Android Apps',
    title: 'Android & Offline Mobile Apps',
    desc: 'Practical Android apps built for teachers and field staff—ready for low-connectivity areas.',
    image: 'images/smartschool-mobile-framed.png',
    contain: true,
    points: ['Official Android APK apps', 'Works smoothly on low mobile data', 'Automatic cloud sync'],
  },
  {
    id: 'websites',
    badge: 'Websites',
    title: 'School & Institutional Websites',
    desc: 'Clean, trustworthy websites designed for Ugandan schools, colleges, and organizations.',
    image: 'images/school-websites-showcase.jpg',
    points: ['Custom brand & domain setup', 'Easy admissions & inquiry pages', 'Fast loading on all phones'],
  },
  {
    id: 'partnerships',
    badge: 'Idea Lab',
    title: 'Strategic Partnerships & Custom Ideas',
    desc: 'Bring any practical idea and let us build and launch it with your team in Uganda.',
    image: 'images/tech-partnership-meeting.jpg',
    points: ['From concept to live launch', 'On-site staff training', 'Direct Ugandan technical support'],
  },
];

const PROCESS = [
  { step: '01', title: 'Discovery', text: 'We map your real school or office workflow.' },
  { step: '02', title: 'Build', text: 'Clean design, reliable system, and fast rollout.' },
  { step: '03', title: 'Training', text: 'We import records and train staff hands-on.' },
  { step: '04', title: 'Support', text: 'Daily backups and direct local help on call.' },
];

export default function Services() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Software Services & Partnerships | AX Technologies Uganda">
      <section className="relative -mt-[78px] pt-[108px] pb-12 sm:pt-[150px] sm:pb-22 overflow-x-clip ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
              What We Build
            </span>
          </FadeInUp>
          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-white leading-tight">
              Services &amp; <span className="text-[#F97316]">Solutions</span>
            </h1>
          </FadeInUp>
          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 text-slate-300 text-sm sm:text-lg">
              Custom web systems, Android apps, school websites, and software partnerships across Uganda.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent overflow-x-clip">
        <div className="container">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {SERVICES.map((srv, idx) => (
              <StaggerItem key={srv.id}>
                <div
                  id={srv.id}
                  className="ax-glass-card h-full scroll-mt-28 overflow-hidden rounded-2xl sm:rounded-3xl flex flex-col"
                >
                  <div className={srv.contain ? 'relative block w-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B1224] to-[#050814] h-[270px] sm:h-64 flex items-center justify-center p-4' : 'relative block w-full overflow-hidden bg-[#070B18]'}>
                    <RevealImage
                      src={assetUrl(srv.image)}
                      alt={srv.title}
                      delay={idx * 0.06}
                      transparentBg={!!srv.contain}
                      containerClassName={srv.contain ? 'h-full flex items-center justify-center' : 'w-full'}
                      className={srv.contain ? 'h-full max-w-full w-auto object-contain drop-shadow-2xl' : 'aspect-[16/10] sm:aspect-video w-full object-cover object-top'}
                    />
                    <span className="absolute top-3 left-3 z-20 rounded-full bg-[#050814]/85 border border-white/15 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur">
                      {srv.badge}
                    </span>
                  </div>
                  <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg sm:text-2xl font-extrabold text-white">{srv.title}</h2>
                      <p className="mt-2 text-sm text-slate-400">{srv.desc}</p>
                    </div>
                    <ul className="mt-4 sm:mt-5 space-y-2 text-sm text-slate-200 border-t border-white/10 pt-4">
                      {srv.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-14 sm:mt-20">
            <FadeInUp blur className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">How We Work</span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-white">Four Clear Steps</h2>
            </FadeInUp>

            <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {PROCESS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="ax-glass-card h-full rounded-2xl p-4 sm:p-6">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-sky-400/50">{item.step}</div>
                    <h3 className="mt-2 text-base sm:text-lg font-extrabold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-400">{item.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <FadeInUp direction="scale" className="mt-12 sm:mt-16 rounded-2xl sm:rounded-3xl ax-dark-banner border border-white/10 p-6 sm:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-4xl font-extrabold">Ready to Build Your System?</h2>
            <p className="mt-2.5 text-slate-300 max-w-lg mx-auto text-sm sm:text-base">
              Speak directly with {SITE_INFO.founderName} in Bushenyi.
            </p>
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3">
              <Link href={routeUrl('/contact')} className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03]">
                Start Inquiry
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 px-6 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                WhatsApp ({SITE_INFO.primaryPhoneDisplay})
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
