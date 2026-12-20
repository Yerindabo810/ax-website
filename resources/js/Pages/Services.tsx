import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp, StaggerGrid, StaggerItem } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const SERVICES = [
  {
    id: 'web-apps',
    badge: 'Full-Stack Engineering',
    title: 'Custom Web Applications & Cloud Portals',
    desc: 'Multi-user cloud portals, school & college ERPs, automated PDF engines, payment gateway webhooks (MTN MoMo, Airtel Money, SchoolPay), and SMS gateways built around your exact operations.',
    points: ['Multi-tenant database isolation', 'Role-based staff & management portals', 'Automated PDF reports & QR verification'],
  },
  {
    id: 'mobile-apps',
    badge: 'Android & Mobile',
    title: 'Android & Offline-First Mobile Apps',
    desc: 'Practical Android applications built for teachers, field teams, and business owners—supporting smooth local storage and low-connectivity sync across Uganda.',
    points: ['Signed Android APK releases', 'Offline data capture & sync', 'Direct push & WhatsApp integration'],
  },
  {
    id: 'websites',
    badge: 'Corporate & Institutional',
    title: 'High-Speed Institutional & School Websites',
    desc: 'Modern, responsive, search-engine-optimized websites crafted to elevate trust for schools, colleges, NGOs, and commercial enterprises.',
    points: ['Laravel + React dynamic routing architecture', 'Mobile-first responsive layouts', 'Direct WhatsApp & mail inquiry routing'],
  },
  {
    id: 'partnerships',
    badge: 'Idea Lab & Co-Development',
    title: 'Strategic Partnerships & Idea Execution',
    desc: 'Contact us with any idea and we put it into play. We partner with visionary founders, schools, distributors, and organizations to build and scale new digital software together.',
    points: ['From concept sketch to live product', 'Long-term maintenance & SLA hosting', 'Bushenyi & nationwide on-site deployment'],
  },
];

const PROCESS = [
  { step: '01', title: 'Discovery & Workflow Mapping', text: 'We study how your institution actually operates on paper and Excel to eliminate friction rather than forcing awkward templates.' },
  { step: '02', title: 'Architecture & Rapid Build', text: 'Isolated database design, clean modern interfaces, and real payment/SMS integrations engineered with full accountability.' },
  { step: '03', title: 'Data Migration & On-Site Training', text: 'We import your existing student, fee, or operational spreadsheets and conduct hands-on training with your team.' },
  { step: '04', title: 'Continuous Support & Backups', text: '99.5% uptime infrastructure, daily encrypted cloud backups, and responsive direct support on 0772 651 444.' },
];

export default function Services() {
  const { routeUrl } = useRoutes();

  return (
    <MainLayout title="Software Engineering Services & Partnerships | AX Technologies Uganda">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0F2043] to-[#0B4FB8] py-16 sm:py-20 text-white bg-grid-dark">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Custom Engineering &amp; Partnerships
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            Services &amp; <span className="text-[#F97316]">Solutions</span>
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed">
            Contact us with any software idea and we put it into play. From bespoke school portals and Android apps to full institutional digitization across Uganda.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((srv) => (
              <StaggerItem key={srv.id}>
                <div id={srv.id} className="h-full scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B4FB8]">
                    {srv.badge}
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold text-[#0F172A]">{srv.title}</h2>
                  <p className="mt-3 text-slate-600 leading-relaxed">{srv.desc}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700 border-t border-slate-100 pt-4">
                    {srv.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="text-emerald-600 font-bold">&#10003;</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">How We Deliver</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                From Idea to Production in Four Clear Steps
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS.map((item) => (
                <FadeInUp key={item.step}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="font-display text-3xl font-extrabold text-[#0B4FB8]/25">{item.step}</div>
                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-3xl bg-[#0F172A] p-8 sm:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Have an Idea or Institution to Automate?</h2>
            <p className="mt-3 text-slate-300 max-w-xl mx-auto">
              Talk directly with {SITE_INFO.founderName} in Bushenyi to scope your website, mobile app, or custom web platform.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link href={routeUrl('/contact')} className="rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">
                Start a Project Inquiry
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies,%20I%20would%20like%20to%20discuss%20a%20custom%20software%20project.`}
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
