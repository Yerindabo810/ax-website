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
      <section className="ax-page-hero overflow-x-clip">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 sm:px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-800">
              Official Resources
            </span>
          </FadeInUp>
          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-slate-950 leading-tight">
              Downloads &amp; <span className="text-orange-800">Brochures</span>
            </h1>
          </FadeInUp>
          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 text-slate-700 text-base sm:text-lg">
              Android installers, printable company posters, and live web portal links.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent overflow-x-clip">
        <div className="container">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <StaggerItem>
              <div className="ax-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl">
                <div className="bg-ax-mist h-[250px] sm:h-auto sm:aspect-video flex items-center justify-center p-3">
                  <RevealImage
                    src={assetUrl('images/smartschool-mobile-framed.png')}
                    alt="SmartSchool Android App"
                    transparentBg
                    containerClassName="h-full flex items-center justify-center"
                    className="h-full max-w-full w-auto object-contain drop-shadow-2xl"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-1 text-xs font-bold text-blue-700">
                      Android App (.APK)
                    </span>
                    <h2 className="mt-3 text-lg sm:text-xl font-extrabold text-slate-950">SmartSchool Mobile App</h2>
                    <p className="mt-1.5 text-sm text-slate-700">
                      Official Android app for teachers, admins, and parents.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href="https://school.axtechnologies.net/download-app"
                      download="SmartSchool.apk"
                      className="ax-button-primary flex w-full items-center justify-center py-3 text-sm font-bold"
                    >
                      Download SmartSchool.apk
                    </a>
                    <Link href={routeUrl('/systems/smartschool')} className="text-center text-xs font-bold text-blue-700 hover:underline">
                      View Details &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="ax-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl">
                <RevealImage
                  src={assetUrl('images/brochure-flyer-mockup.jpg')}
                  alt="AX Technologies Company Flyer"
                  delay={0.08}
                  className="aspect-[16/10] sm:aspect-video w-full object-cover"
                />
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-800">
                      Official PDF Brochure
                    </span>
                    <h2 className="mt-3 text-lg sm:text-xl font-extrabold text-slate-950">Company &amp; SmartSchool Brochure</h2>
                    <p className="mt-1.5 text-sm text-slate-700">
                      Printable 1-page A4 landscape tri-fold brochure for school directors, boards, and WhatsApp sharing.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={routeUrl('/brochure/download')}
                      download="AX_Technologies_Uganda_Brochure.pdf"
                      className="ax-button-primary flex w-full items-center justify-center py-3 text-sm font-bold"
                    >
                      Download Brochure (PDF)
                    </a>
                    <a
                      href={routeUrl('/brochure')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center text-xs font-bold text-blue-700 hover:underline"
                    >
                      Preview Full Brochure &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="ax-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl">
                <div className="bg-ax-mist">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="Quick Portal Access"
                    delay={0.14}
                    className="w-full h-auto sm:aspect-video object-contain sm:object-cover sm:object-top"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-blue-700">
                      Live Portals
                    </span>
                    <h2 className="mt-3 text-lg sm:text-xl font-extrabold text-slate-950">Quick Portal Access</h2>
                    <p className="mt-1.5 text-sm text-slate-700">
                      Log straight into your hosted school management portal.
                    </p>
                  </div>
                  <div className="mt-5 space-y-2">
                    <a href="https://school.axtechnologies.net/" className="block w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-blue-50 transition-colors break-words">
                      school.axtechnologies.net (SmartSchool.ug) &rarr;
                    </a>
                    <a href="https://school.axtechnologies.net/register-school" className="block w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-blue-50 transition-colors break-words">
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
