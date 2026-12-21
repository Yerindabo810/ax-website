import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import {
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

export default function Downloads() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Downloads, Android APK & Brochures | AX Technologies Uganda">
      <section className="relative -mt-[78px] pt-[130px] pb-18 sm:pt-[150px] sm:pb-22 overflow-hidden ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp yOffset={16}>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
              Official Resources
            </span>
          </FadeInUp>
          <FadeInUp delay={0.08} blur>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
              Downloads &amp; <span className="text-[#F97316]">Brochures</span>
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.14}>
            <p className="mt-3 text-slate-300 text-base sm:text-lg">
              Android installers, printable company posters, and live web portal links.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16 sm:py-22 bg-[#050814]">
        <div className="container">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StaggerItem>
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl">
                <div className="bg-gradient-to-br from-[#0F172A] via-[#0B1224] to-[#050814] aspect-video flex items-center justify-center p-3">
                  <RevealImage
                    src={assetUrl('images/smartschool-mobile-framed.png')}
                    alt="SmartSchool Android App"
                    transparentBg
                    containerClassName="h-full flex items-center justify-center"
                    className="h-full w-auto object-contain drop-shadow-2xl"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300">
                      Android App (.APK)
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-white">SmartSchool Mobile App</h2>
                    <p className="mt-1.5 text-sm text-slate-400">
                      Official Android app for teachers, admins, and parents.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href="https://school.axtechnologies.net/download-app"
                      download="SmartSchool.apk"
                      className="ax-btn-sheen flex w-full items-center justify-center rounded-full bg-emerald-500 py-3 text-sm font-bold text-slate-950 shadow-sm hover:bg-emerald-400 transition-all hover:-translate-y-0.5"
                    >
                      Download SmartSchool.apk
                    </a>
                    <Link href={routeUrl('/systems/smartschool')} className="text-center text-xs font-bold text-sky-400 hover:underline">
                      View Details &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl">
                <RevealImage
                  src={assetUrl('images/brochure-flyer-mockup.jpg')}
                  alt="AX Technologies Company Flyer"
                  delay={0.08}
                  className="aspect-video w-full object-cover"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">
                      Printable Brochure
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-white">AX Software Poster</h2>
                    <p className="mt-1.5 text-sm text-slate-400">
                      One-page printable overview for school boards and WhatsApp sharing.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={routeUrl('/poster')}
                      className="ax-btn-sheen flex w-full items-center justify-center rounded-full bg-white py-3 text-sm font-bold text-slate-950 hover:bg-sky-50 transition-all hover:-translate-y-0.5"
                    >
                      Open Printable Poster / PDF
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="ax-glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl">
                <RevealImage
                  src={assetUrl('images/smartschool-executive-dashboard.png')}
                  alt="Quick Portal Access"
                  delay={0.14}
                  className="aspect-video w-full object-cover object-top"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">
                      Live Portals
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-white">Quick Portal Access</h2>
                    <p className="mt-1.5 text-sm text-slate-400">
                      Log straight into your hosted school management portal.
                    </p>
                  </div>
                  <div className="mt-5 space-y-2">
                    <a href="https://school.axtechnologies.net/" className="block w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition-colors">
                      school.axtechnologies.net (SmartSchool.ug) &rarr;
                    </a>
                    <a href="https://school.axtechnologies.net/register-school" className="block w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition-colors">
                      Register Your School on SmartSchool.ug &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    </MainLayout>
  );
}
