import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const GUARANTEES = [
  {
    title: 'Multi-Tenant Database Isolation',
    desc: 'Every school and enterprise operates inside a logically isolated schema so institutional records never mix across tenants.',
  },
  {
    title: 'Uganda DPPA 2019 Compliance',
    desc: 'We act strictly as a SaaS technology processor. Institutional and minor student data is never sold, rented, or shared with third-party advertisers.',
  },
  {
    title: 'Daily Off-Site Encrypted Backups',
    desc: 'Automated snapshots execute every 24 hours with 99.5% target uptime backed by TLS 1.3 transport security and hashed Argon2/Bcrypt credentials.',
  },
  {
    title: 'Local On-Site Onboarding & Training',
    desc: 'Based in Bushenyi, Western Uganda, we work hands-on with school headteachers, bursars, and teachers across Uganda—from data migration to live training.',
  },
];

export default function About() {
  const { routeUrl } = useRoutes();

  return (
    <MainLayout title="About AX Technologies Uganda | Software Engineering in Bushenyi">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0F2043] to-[#0B4FB8] py-16 sm:py-20 text-white bg-grid-dark">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Bushenyi, Western Uganda &bull; Est. 3+ Years
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            About <span className="text-[#F97316]">AX Technologies</span> Uganda
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed">
            We are a Ugandan full-stack software engineering firm building dependable cloud platforms, school ERPs, and custom mobile applications designed specifically for African institutions.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
                Our Engineering Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Software Engineered Around Authentic Local Workflows
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Generic foreign software rarely understands UNEB Lower Secondary CBC grading (Activities of Integration + Summative 80%), SchoolPay bank synchronization, boarding school matron &amp; warden passouts, or Ugandan bursar vote books.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Founded by {SITE_INFO.founderName}, AX Technologies Uganda builds software from the ground up in Bushenyi so schools, vocational institutes, and enterprises gain real clarity, accountability, and speed from day one.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link href={routeUrl('/portfolio')} className="rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">
                  Meet the Founder &amp; Lead Developer
                </Link>
                <Link href={routeUrl('/systems')} className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                  Explore Our Systems
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="font-display text-3xl font-extrabold text-[#0B4FB8]">15+</div>
                <div className="mt-1 text-xs font-bold text-slate-600">Schools Served Across Uganda</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="font-display text-3xl font-extrabold text-[#F97316]">90 Days</div>
                <div className="mt-1 text-xs font-bold text-slate-600">Post-Activation Grace Window</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="font-display text-3xl font-extrabold text-emerald-600">99.5%</div>
                <div className="mt-1 text-xs font-bold text-slate-600">Cloud SLA Availability</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="font-display text-3xl font-extrabold text-[#0F172A]">24h</div>
                <div className="mt-1 text-xs font-bold text-slate-600">Automated Cloud Snapshots</div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUARANTEES.map((item) => (
              <FadeInUp key={item.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
                  <h3 className="text-lg font-extrabold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <PartnerMarquee />
    </MainLayout>
  );
}
