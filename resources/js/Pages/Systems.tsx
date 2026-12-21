import { Link } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp, RevealImage } from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

export default function Systems() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Enterprise Systems & Software Products | AX Technologies Uganda">
      <section className="relative -mt-[78px] pt-[130px] pb-18 sm:pt-[150px] sm:pb-22 overflow-hidden ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp yOffset={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
              Production &amp; Enterprise Platforms
            </span>
          </FadeInUp>
          <FadeInUp delay={0.08} blur>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
              Our Software <span className="text-[#F97316]">Systems</span>
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.14}>
            <p className="mt-3 text-slate-300 text-base sm:text-lg">
              SmartSchool.ug and custom software systems engineered in Bushenyi, Uganda.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16 sm:py-22 bg-[#050814]">
        <div className="container space-y-8">
          <FadeInUp yOffset={30}>
            <article className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl p-6 sm:p-8">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live in Production
                </span>
                <div className="relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B18]">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard Preview"
                    className="aspect-video w-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 z-20 rounded-lg bg-[#050814]/85 border border-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    Portal Dashboard
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-14 w-14 rounded-2xl border border-white/15 bg-white p-1.5 object-contain" />
                  <div>
                    <h2 className="text-2xl font-extrabold text-white">
                      <span className="text-sky-400">Smart</span><span className="text-[#F97316]">School</span><span className="text-white">.ug</span>
                    </h2>
                    <div className="text-sm font-semibold text-slate-400">Primary &amp; Secondary School ERP</div>
                  </div>
                </div>
                <p className="text-slate-300">
                  Primary &amp; Secondary school system with UNEB CBC grading, QR report cards, fees ledgers, and parent SMS alerts.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Primary &amp; Secondary curricula support</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Automated report cards with verification QR</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Bursar fee ledgers &amp; collection receipts</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400 shrink-0" /> Parent SMS notification gateway</li>
                </ul>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a href="https://school.axtechnologies.net/" className="ax-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-md hover:bg-sky-50 transition-all hover:-translate-y-0.5">
                    Open SmartSchool Portal <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link href={routeUrl('/systems/smartschool')} className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                    Details
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <FadeInUp delay={0.08} yOffset={28}>
            <div className="ax-glass-card rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
                <div className="md:col-span-4 overflow-hidden rounded-2xl border border-white/10 bg-[#070B18]">
                  <RevealImage
                    src={assetUrl('images/custom-software-devices.jpg')}
                    alt="Custom web and mobile software preview"
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-300 bg-sky-500/15 border border-sky-400/30 px-3 py-1 rounded-full">
                    Custom Software
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    Need a Custom Web Portal or Android App?
                  </h2>
                  <p className="text-sm text-slate-400">
                    We build tailored websites, Android apps, and office portals for schools and businesses across Uganda.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={routeUrl('/services')}
                      className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                    >
                      Explore Services
                    </Link>
                    <Link
                      href={routeUrl('/contact')}
                      className="ax-btn-sheen rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
                    >
                      Request Custom System
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
