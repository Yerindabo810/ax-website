import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { openAxLightbox } from '@/Components/LightboxModal';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

export default function Downloads() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Downloads, Android APK & Brochures | AX Technologies Uganda">
      <section className="relative overflow-hidden ax-dark-banner py-14 sm:py-18">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Official Resources
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            Downloads &amp; <span className="text-[#F97316]">Brochures</span>
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Android installers, printable company posters, and live web portal links.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FadeInUp>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => openAxLightbox('images/android-mobile-apps.jpg', 'SmartSchool Mobile Android App')}
                  className="group overflow-hidden bg-slate-100"
                >
                  <img
                    src={assetUrl('images/android-mobile-apps.jpg')}
                    alt="SmartSchool Android App"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-teal-700">
                      Android App (.APK)
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-slate-900">SmartSchool Mobile App</h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Official Android app for teachers, admins, and parents.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href="https://school.axtechnologies.net/download-app"
                      download="SmartSchool.apk"
                      className="flex w-full items-center justify-center rounded-xl bg-teal-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                    >
                      Download SmartSchool.apk
                    </a>
                    <Link href={routeUrl('/systems/smartschool')} className="text-center text-xs font-bold text-[#0B4FB8] hover:underline">
                      View Details &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => openAxLightbox('images/brochure-flyer-mockup.jpg', 'AX Technologies Printable Flyer & Brochure')}
                  className="group overflow-hidden bg-slate-100"
                >
                  <img
                    src={assetUrl('images/brochure-flyer-mockup.jpg')}
                    alt="AX Technologies Company Flyer"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-bold text-orange-700">
                      Printable Brochure
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-slate-900">AX Software Poster</h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      One-page printable overview for school boards and WhatsApp sharing.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={routeUrl('/poster')}
                      className="flex w-full items-center justify-center rounded-xl bg-[#0F172A] py-3 text-sm font-bold text-white hover:bg-slate-800"
                    >
                      Open Printable Poster / PDF
                    </a>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.16}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => openAxLightbox('images/smartschool-executive-dashboard.png', 'AX Live Cloud Portals')}
                  className="group overflow-hidden bg-slate-100"
                >
                  <img
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="Quick Portal Access"
                    className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#0B4FB8]">
                      Live Portals
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-slate-900">Quick Portal Access</h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Log straight into your hosted school management portal.
                    </p>
                  </div>
                  <div className="mt-5 space-y-2">
                    <a href="https://school.axtechnologies.net/" className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100">
                      school.axtechnologies.net (SmartSchool.ug) &rarr;
                    </a>
                    <a href="https://campusdesk.axtechnologies.net/" className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100">
                      campusdesk.axtechnologies.net (CampusDesk) &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
