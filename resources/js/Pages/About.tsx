import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const GUARANTEES = [
  {
    title: 'Dedicated School Portals',
    desc: 'Each institution gets its own secure portal and address.',
  },
  {
    title: 'Private Records & Security',
    desc: 'Student and finance data remains strictly private to your school.',
  },
  {
    title: 'Daily Automatic Backups',
    desc: 'School records are backed up automatically every day.',
  },
  {
    title: 'On-Site Ugandan Support',
    desc: 'We visit schools for installation, data import, and staff training.',
  },
];

export default function About() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="About AX Technologies Uganda | Bushenyi">
      <section className="relative overflow-hidden ax-dark-banner py-14 sm:py-18">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Bushenyi, Western Uganda
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            About <span className="text-[#F97316]">AX Technologies</span> Uganda
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Software engineered in Uganda for schools, colleges, and growing institutions.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
                Built for Uganda
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Real Workflows, Zero Guesswork
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Founded by {SITE_INFO.founderName} in Bushenyi, AX Technologies builds systems around UNEB CBC grading, SchoolPay fee sync, boarding operations, and daily school routines.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
                  <div className="font-display text-2xl font-extrabold text-[#0B4FB8]">15+</div>
                  <div className="text-[11px] font-bold text-slate-600">Schools</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
                  <div className="font-display text-2xl font-extrabold text-[#F97316]">90 Days</div>
                  <div className="text-[11px] font-bold text-slate-600">Grace Window</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
                  <div className="font-display text-2xl font-extrabold text-emerald-600">Daily</div>
                  <div className="text-[11px] font-bold text-slate-600">Backups</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
                  <div className="font-display text-2xl font-extrabold text-[#0F172A]">Bushenyi</div>
                  <div className="text-[11px] font-bold text-slate-600">Uganda HQ</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link href={routeUrl('/portfolio')} className="rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">
                  Meet the Founder
                </Link>
                <Link href={routeUrl('/systems')} className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100">
                  Explore Systems
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => openAxLightbox('images/uganda-school-leadership.jpg', 'Ugandan School Administration & Bursar Office')}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:col-span-2"
              >
                <img
                  src={assetUrl('images/uganda-school-leadership.jpg')}
                  alt="Ugandan school leadership reviewing reports on laptop"
                  className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </button>
              <button
                type="button"
                onClick={() => openAxLightbox('images/tech-partnership-meeting.jpg', 'AX Technologies School Partnership Briefing')}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
              >
                <img
                  src={assetUrl('images/tech-partnership-meeting.jpg')}
                  alt="Partnership briefing with school directors"
                  className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </button>
              <button
                type="button"
                onClick={() => openAxLightbox('images/vocational-computer-lab.jpg', 'Secondary & Vocational Institute Lab')}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
              >
                <img
                  src={assetUrl('images/vocational-computer-lab.jpg')}
                  alt="Students learning in computer lab"
                  className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GUARANTEES.map((item) => (
              <FadeInUp key={item.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                  <h3 className="text-base font-extrabold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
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
