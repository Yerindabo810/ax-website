import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import {
  AnimatedCounter,
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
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
      <section className="relative -mt-[78px] pt-[108px] pb-12 sm:pt-[150px] sm:pb-22 overflow-x-clip ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
              Bushenyi, Western Uganda
            </span>
          </FadeInUp>
          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-white leading-tight">
              About <span className="text-[#F97316]">AX Technologies</span> Uganda
            </h1>
          </FadeInUp>
          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 text-slate-300 text-sm sm:text-lg">
              Software engineered in Uganda for schools, colleges, and growing institutions.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent overflow-x-clip">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <FadeInUp direction="right" className="lg:col-span-6 space-y-5">
              <span className="inline-flex rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                Built for Uganda
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Real Workflows, Zero Guesswork
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Founded by {SITE_INFO.founderName} in Bushenyi, AX Technologies builds systems around UNEB CBC grading, SchoolPay fee sync, boarding operations, and daily school routines.
              </p>

              <StaggerGrid className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1" stagger={0.07}>
                <StaggerItem>
                  <div className="ax-glass-card rounded-xl p-3 sm:p-3.5 text-center">
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-sky-400">
                      <AnimatedCounter to={15} suffix="+" />
                    </div>
                    <div className="text-[11px] font-bold text-slate-400">Schools</div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="ax-glass-card rounded-xl p-3 sm:p-3.5 text-center">
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-[#F97316]">
                      <AnimatedCounter to={90} suffix=" Days" />
                    </div>
                    <div className="text-[11px] font-bold text-slate-400">Grace Window</div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="ax-glass-card rounded-xl p-3 sm:p-3.5 text-center">
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-emerald-400">Daily</div>
                    <div className="text-[11px] font-bold text-slate-400">Backups</div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="ax-glass-card rounded-xl p-3 sm:p-3.5 text-center">
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-white">Bushenyi</div>
                    <div className="text-[11px] font-bold text-slate-400">Uganda HQ</div>
                  </div>
                </StaggerItem>
              </StaggerGrid>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link href={routeUrl('/portfolio')} className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sky-50 transition-all hover:-translate-y-0.5">
                  Meet the Founder
                </Link>
                <Link href={routeUrl('/systems')} className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                  Explore Systems
                </Link>
              </div>
            </FadeInUp>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1224] shadow-2xl sm:col-span-2">
                <RevealImage
                  src={assetUrl('images/custom-software-devices.jpg')}
                  alt="AX Technologies custom software platforms"
                  className="aspect-[16/10] sm:aspect-video w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1224] shadow-2xl">
                <RevealImage
                  src={assetUrl('images/tech-partnership-meeting.jpg')}
                  alt="Partnership briefing with school directors"
                  delay={0.08}
                  className="aspect-[16/10] sm:aspect-video w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1224] shadow-2xl">
                <RevealImage
                  src={assetUrl('images/vocational-computer-lab.jpg')}
                  alt="Students learning in computer lab"
                  delay={0.14}
                  className="aspect-[16/10] sm:aspect-video w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <StaggerGrid className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GUARANTEES.map((item) => (
              <StaggerItem key={item.title}>
                <div className="ax-glass-card h-full rounded-2xl p-5 sm:p-6">
                  <h3 className="text-base font-extrabold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <PartnerMarquee />
    </MainLayout>
  );
}
