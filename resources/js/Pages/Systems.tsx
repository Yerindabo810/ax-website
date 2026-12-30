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
      <section className="relative -mt-[78px] pt-[108px] pb-12 sm:pt-[150px] sm:pb-22 overflow-x-clip ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-300">
              Production &amp; Enterprise Platforms
            </span>
          </FadeInUp>
          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-white leading-tight">
              Our Software <span className="text-[#F97316]">Systems</span>
            </h1>
          </FadeInUp>
          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 text-slate-300 text-base sm:text-lg">
              SmartSchool.ug, Open Books Uganda, and custom software systems engineered in Bushenyi, Uganda.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent overflow-x-clip">
        <div className="container space-y-6 sm:space-y-8">
          <FadeInUp yOffset={30}>
            <article className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" /> Live in Production
                </span>
                <div className="relative block w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#070B18]">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool.ug Dashboard Preview"
                    className="w-full h-auto sm:aspect-video object-contain sm:object-cover sm:object-top"
                  />
                  <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 z-20 rounded-lg bg-[#050814]/85 border border-white/15 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold text-white backdrop-blur">
                    Portal Dashboard
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <img src={assetUrl('logo.png?v=c0dde1dc')} alt="SmartSchool.ug Logo" className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl border border-white/15 bg-white p-1.5 object-contain" />
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-extrabold">
                      <span className="text-[#3B82F6]">Smart</span><span className="text-[#EF4444]">School</span><span className="text-[#3B82F6]">.ug</span>
                    </h2>
                    <div className="text-xs sm:text-sm font-semibold text-slate-400">Primary &amp; Secondary School ERP</div>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-300">
                  Primary &amp; Secondary school system with UNEB CBC grading, QR report cards, fees ledgers, and parent SMS alerts.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Primary &amp; Secondary curricula support</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Automated report cards with verification QR</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Bursar fee ledgers &amp; collection receipts</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Parent SMS notification gateway</li>
                </ul>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a href="https://school.axtechnologies.net/" className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-md hover:bg-sky-50 transition-all hover:-translate-y-0.5">
                    Open SmartSchool Portal <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link href={routeUrl('/systems/smartschool')} className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                    Details
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <FadeInUp delay={0.05} yOffset={30}>
            <article className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" /> Free Digital Library
                </span>
                <div className="relative block w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#070B18] p-2">
                  <img
                    src={assetUrl(activeOpenBooksView.src)}
                    alt={activeOpenBooksView.alt}
                    className="w-full h-[230px] sm:h-[260px] object-contain mx-auto transition-all duration-300"
                  />
                  <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 z-20 rounded-lg bg-[#050814]/85 border border-white/15 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold text-white backdrop-blur">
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
                            ? 'border-[#F97316] bg-orange-500/15 text-white'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <img
                          src={assetUrl(view.src)}
                          alt={view.label}
                          className="h-11 w-full object-contain rounded-md bg-[#070B18]"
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
                    className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl border border-white/15 bg-white p-1.5 object-contain"
                  />
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                      Open Books <span className="text-[#F97316]">Uganda</span>
                    </h2>
                    <div className="text-xs sm:text-sm font-semibold text-slate-400">
                      Online Digital Library &amp; Curriculum Textbooks • ebooks.axtechnologies.net
                    </div>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-300">
                  A free online digital library managed by AX Technologies, giving Ugandan O-Level and A-Level students and teachers instant access to 400+ curriculum textbooks and educational resources across 19 categories.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> 400+ O-Level &amp; A-Level textbooks &amp; guides</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Free online reading &amp; daily PDF downloads</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> 19 organized subject &amp; level categories</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Mobile-friendly reader &amp; developer API</li>
                </ul>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href="https://ebooks.axtechnologies.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-md hover:bg-sky-50 transition-all hover:-translate-y-0.5"
                  >
                    Open Digital Library <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href={routeUrl('/systems/open-books')}
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          </FadeInUp>

          <FadeInUp delay={0.08} yOffset={28}>
            <div className="ax-glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5 sm:gap-6">
                <div className="md:col-span-4 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#070B18]">
                  <RevealImage
                    src={assetUrl('images/custom-software-devices.jpg')}
                    alt="Custom web and mobile software preview"
                    className="aspect-[16/10] sm:aspect-video w-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-300 bg-sky-500/15 border border-sky-400/30 px-3 py-1 rounded-full">
                    Custom Software
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    Need a Custom Web Portal or Android App?
                  </h2>
                  <p className="text-sm text-slate-400">
                    We build tailored websites, Android apps, and office portals for schools and businesses across Uganda.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                    <Link
                      href={routeUrl('/services')}
                      className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                    >
                      Explore Services
                    </Link>
                    <Link
                      href={routeUrl('/contact')}
                      className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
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
