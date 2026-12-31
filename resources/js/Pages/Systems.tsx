import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp, RevealImage } from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

const OPEN_BOOKS_VIEWS = [
  {
    key: 'hero',
    label: 'Home Portal',
    src: 'images/open-books-desktop-hero.png',
    alt: 'Open Books Uganda Free Digital Library desktop homepage',
  },
  {
    key: 'catalog',
    label: 'All Books',
    src: 'images/open-books-desktop-catalog.png',
    alt: 'Open Books Uganda All Books catalog grid',
  },
  {
    key: 'mobile',
    label: 'Mobile View',
    src: 'images/open-books-mobile.png',
    alt: 'Open Books Uganda mobile library view',
  },
] as const;

export default function Systems() {
  const { routeUrl, assetUrl } = useRoutes();
  const [openBooksTab, setOpenBooksTab] = useState<(typeof OPEN_BOOKS_VIEWS)[number]['key']>('hero');
  const activeOpenBooksView = OPEN_BOOKS_VIEWS.find((v) => v.key === openBooksTab) || OPEN_BOOKS_VIEWS[0];

  return (
    <MainLayout title="Enterprise Systems & Software Products | AX Technologies Uganda">
      <section className="ax-page-hero overflow-x-clip">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 sm:px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-800">
              Production &amp; Enterprise Platforms
            </span>
          </FadeInUp>
          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-slate-950 leading-tight">
              Our Software <span className="text-orange-800">Systems</span>
            </h1>
          </FadeInUp>
          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 text-slate-700 text-base sm:text-lg">
              SmartSchool.ug, Open Books Uganda, and custom software systems engineered in Bushenyi, Uganda.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent overflow-x-clip">
        <div className="container space-y-6 sm:space-y-8">
          <FadeInUp yOffset={30}>
            <article className="ax-panel grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-800 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" /> Live in Production
                </span>
                <div className="relative block w-full overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-ax-mist">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard Preview"
                    className="w-full h-auto sm:aspect-video object-contain sm:object-cover sm:object-top"
                  />
                  <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 z-20 rounded-lg bg-ax-mist border border-slate-200 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold text-slate-950 backdrop-blur">
                    Portal Dashboard
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl border border-slate-200 bg-white p-1.5 object-contain" />
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-extrabold">
                      <span className="text-blue-700">Smart</span><span className="text-red-700">School</span><span className="text-blue-700">.ug</span>
                    </h2>
                    <div className="text-xs sm:text-sm font-semibold text-slate-700">Primary &amp; Secondary School ERP</div>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-700">
                  Primary &amp; Secondary school system with UNEB CBC grading, QR report cards, fees ledgers, and parent SMS alerts.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> Primary &amp; Secondary curricula support</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> Automated report cards with verification QR</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> Bursar fee ledgers &amp; collection receipts</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> Parent SMS notification gateway</li>
                </ul>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a href="https://school.axtechnologies.net/" className="ax-button-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 text-sm font-bold">
                    Open SmartSchool Portal <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link href={routeUrl('/systems/smartschool')} className="ax-button-outline inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 text-sm font-bold">
                    Details
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <FadeInUp delay={0.05} yOffset={30}>
            <article className="ax-panel grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" /> Free Digital Library
                </span>
                <div className="relative block w-full overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-ax-mist p-2">
                  <img
                    src={assetUrl(activeOpenBooksView.src)}
                    alt={activeOpenBooksView.alt}
                    className="w-full h-[230px] sm:h-[260px] object-contain mx-auto transition-all duration-300"
                  />
                  <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 z-20 rounded-lg bg-ax-mist border border-slate-200 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold text-slate-950 backdrop-blur">
                    {activeOpenBooksView.label}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {OPEN_BOOKS_VIEWS.map((view) => {
                    const active = view.key === openBooksTab;
                    return (
                      <button
                        key={view.key}
                        type="button"
                        onClick={() => setOpenBooksTab(view.key)}
                        className={`rounded-xl border p-1.5 text-center transition-all ${
                          active
                            ? 'border-[#F97316] bg-orange-500/15 text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50'
                        }`}
                      >
                        <img
                          src={assetUrl(view.src)}
                          alt={view.label}
                          className="h-11 w-full object-contain rounded-md bg-ax-mist"
                        />
                        <span className="mt-1 block text-[11px] font-bold truncate">{view.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <img
                    src={assetUrl('images/open-books-logo.png')}
                    alt="Open Books Uganda Logo"
                    className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl border border-slate-200 bg-white p-1.5 object-contain"
                  />
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                      Open Books <span className="text-orange-800">Uganda</span>
                    </h2>
                    <div className="text-xs sm:text-sm font-semibold text-slate-700">
                      Online Digital Library &amp; Curriculum Textbooks • ebooks.axtechnologies.net
                    </div>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-700">
                  A free online digital library managed by AX Technologies, giving Ugandan O-Level and A-Level students and teachers instant access to 400+ curriculum textbooks and educational resources across 19 categories.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> 400+ O-Level &amp; A-Level textbooks &amp; guides</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> Free online reading &amp; daily PDF downloads</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> 19 organized subject &amp; level categories</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-orange-800 shrink-0" /> Mobile-friendly reader &amp; developer API</li>
                </ul>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href="https://ebooks.axtechnologies.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ax-button-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 text-sm font-bold"
                  >
                    Open Digital Library <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href={routeUrl('/systems/open-books')}
                    className="ax-button-outline inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 text-sm font-bold"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <FadeInUp delay={0.08} yOffset={28}>
            <div className="ax-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5 sm:gap-6">
                <div className="md:col-span-4 overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-ax-mist">
                  <RevealImage
                    src={assetUrl('images/custom-software-devices.jpg')}
                    alt="Custom web and mobile software preview"
                    className="aspect-[16/10] sm:aspect-video w-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 bg-sky-500/15 border border-sky-400/30 px-3 py-1 rounded-full">
                    Custom Software
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                    Need a Custom Web Portal or Android App?
                  </h2>
                  <p className="text-sm text-slate-700">
                    We build tailored websites, Android apps, and office portals for schools and businesses across Uganda.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                    <Link
                      href={routeUrl('/services')}
                      className="ax-button-outline inline-flex w-full sm:w-auto items-center justify-center px-5 py-2.5 text-sm font-bold"
                    >
                      Explore Services
                    </Link>
                    <Link
                      href={routeUrl('/contact')}
                      className="ax-button-primary inline-flex w-full sm:w-auto items-center justify-center px-5 py-2.5 text-sm font-bold"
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
