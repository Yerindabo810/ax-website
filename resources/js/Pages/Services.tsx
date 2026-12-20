import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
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
    image: 'images/android-mobile-apps.jpg',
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
      <section className="relative overflow-hidden ax-dark-banner py-14 sm:py-18">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            What We Build
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            Services &amp; <span className="text-[#F97316]">Solutions</span>
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Custom web systems, Android apps, school websites, and software partnerships across Uganda.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="container">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((srv) => (
              <StaggerItem key={srv.id}>
                <div
                  id={srv.id}
                  className="h-full scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => openAxLightbox(srv.image, srv.title)}
                    className="group relative block w-full overflow-hidden bg-slate-100 text-left"
                  >
                    <img
                      src={assetUrl(srv.image)}
                      alt={srv.title}
                      className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                      {srv.badge}
                    </span>
                  </button>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">{srv.title}</h2>
                      <p className="mt-2 text-sm text-slate-600">{srv.desc}</p>
                    </div>
                    <ul className="mt-4 space-y-1.5 text-sm text-slate-700 border-t border-slate-100 pt-4">
                      {srv.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <span className="text-emerald-600 font-bold">&#10003;</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-16">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">How We Work</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Four Clear Steps</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS.map((item) => (
                <FadeInUp key={item.step}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="font-display text-3xl font-extrabold text-[#0B4FB8]/25">{item.step}</div>
                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{item.text}</p>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          <div className="mt-14 rounded-3xl bg-[#0F172A] p-8 sm:p-10 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to Build Your System?</h2>
            <p className="mt-2 text-slate-300 max-w-lg mx-auto text-sm sm:text-base">
              Speak directly with {SITE_INFO.founderName} in Bushenyi.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <Link href={routeUrl('/contact')} className="rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">
                Start Inquiry
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-500/30"
              >
                WhatsApp ({SITE_INFO.primaryPhoneDisplay})
              </a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
