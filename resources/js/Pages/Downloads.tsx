import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

export default function Downloads() {
  const { routeUrl } = useRoutes();

  return (
    <MainLayout title="Downloads, Android APK & Brochures | AX Technologies Uganda">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0F2043] to-[#0B4FB8] py-16 sm:py-20 text-white bg-grid-dark">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Resources &amp; Official Installers
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            Downloads &amp; <span className="text-[#F97316]">Brochures</span>
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed">
            Verified Android installers, printable company flyers, and direct access links to live AX Technologies cloud portals.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FadeInUp>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div>
                  <span className="inline-flex rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-teal-700">
                    Android App (.APK)
                  </span>
                  <h2 className="mt-4 text-xl font-extrabold text-slate-900">SmartSchool Mobile App</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Official Android mobile companion for teachers, administrators, and parents with offline attendance &amp; marks support.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href="https://school.axtechnologies.net/download-app"
                    download="SmartSchool.apk"
                    className="flex w-full items-center justify-center rounded-xl bg-teal-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                  >
                    Download Latest SmartSchool.apk
                  </a>
                  <Link href={routeUrl('/systems/smartschool')} className="text-center text-xs font-bold text-[#0B4FB8] hover:underline">
                    View SmartSchool.ug Details &rarr;
                  </Link>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div>
                  <span className="inline-flex rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-bold text-orange-700">
                    Printable Brochure
                  </span>
                  <h2 className="mt-4 text-xl font-extrabold text-slate-900">AX Software Suite Poster</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Ready-to-print or export-to-PDF summary poster showcasing AX Technologies Uganda systems for school boards and WhatsApp sharing.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={routeUrl('/poster')}
                    className="flex w-full items-center justify-center rounded-xl bg-[#0F172A] py-3 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    Open Printable Poster / PDF
                  </a>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.16}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div>
                  <span className="inline-flex rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#0B4FB8]">
                    Live Web Portals
                  </span>
                  <h2 className="mt-4 text-xl font-extrabold text-slate-900">Quick Portal Access</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Sign directly into your school, institutional, or cloud bookkeeping workspace hosted on axtechnologies.net.
                  </p>
                </div>
                <div className="mt-6 space-y-2">
                  <a href="https://school.axtechnologies.net/" className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100">
                    school.axtechnologies.net (SmartSchool.ug) &rarr;
                  </a>
                  <a href="https://campusdesk.axtechnologies.net/" className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100">
                    campusdesk.axtechnologies.net (CampusDesk) &rarr;
                  </a>
                  <a href="https://books.axtechnologies.net/" className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100">
                    books.axtechnologies.net (BizBooks.ug) &rarr;
                  </a>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
