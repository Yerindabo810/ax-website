import { Link } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import {
  FadeInUp,
  ParallaxFloat,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export default function OpenBooks() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Open Books Uganda | Free Online Digital Library by AX Technologies">
      <section className="relative -mt-[78px] pt-[108px] pb-14 sm:pt-[150px] sm:pb-24 overflow-x-clip ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-4xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-orange-300">
              Free Digital Library &bull; Managed by AX Technologies
            </span>
          </FadeInUp>

          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 sm:mt-5 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
              Open Books <span className="text-[#F97316]">Uganda</span>
            </h1>
          </FadeInUp>

          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 sm:mt-4 text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
              Knowledge opens a world of possibilities — explore 400+ O-Level &amp; A-Level textbooks, read online freely, and download PDFs daily at ebooks.axtechnologies.net.
            </p>
          </FadeInUp>

          <FadeInUp immediate delay={0.2}>
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
              <a
                href="https://ebooks.axtechnologies.net"
                target="_blank"
                rel="noopener noreferrer"
                className="ax-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/35 hover:scale-[1.03] transition-all"
              >
                Open Digital Library <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href={routeUrl('/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/10 transition-all"
              >
                Partner or Contribute Books
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-transparent border-b border-white/10 overflow-x-clip">
        <div className="container">
          <FadeInUp blur className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14 gap-4">
            <div className="inline-flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
              <img
                src={assetUrl('images/open-books-logo.png')}
                alt="Open Books Uganda Logo"
                className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-2xl border border-white/15 p-1.5 bg-white"
              />
              <div className="text-center sm:text-left">
                <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                  Open Books <span className="text-[#F97316]">Uganda</span> &mdash; Learn Without Limits
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-400">
                  Free Ugandan Curriculum Textbooks &amp; Educational Resources
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3.5 py-1 text-xs font-bold text-orange-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" /> Live at ebooks.axtechnologies.net
              </span>
              <a
                href="https://ebooks.axtechnologies.net"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 hover:bg-sky-500/25 transition-colors"
              >
                Visit ebooks.axtechnologies.net &rarr;
              </a>
            </div>
          </FadeInUp>

          <div className="space-y-8">
            {/* Showcase 1: Desktop Home Portal */}
            <FadeInUp yOffset={30}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#070B18] p-3 sm:p-5 flex items-center justify-center">
                  <RevealImage
                    src={assetUrl('images/open-books-desktop-hero.png')}
                    alt="Open Books Uganda Desktop Home Portal"
                    transparentBg
                    containerClassName="flex items-center justify-center w-full"
                    className="w-full h-auto max-h-[380px] object-contain"
                  />
                </div>
                <FadeInUp direction="left" delay={0.1} className="lg:col-span-5 space-y-4">
                  <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">
                    Open Access Portal
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Instant Search &amp; Discovery
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Find any textbook in seconds by title, author, or subject. Built for fast loading across school computer labs and home connections.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> 400+ available textbooks &amp; curriculum guides</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> 19 clearly organized subject &amp; level categories</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Free online reading plus daily free PDF download</li>
                  </ul>
                </FadeInUp>
              </div>
            </FadeInUp>

            {/* Showcase 2: All Books Catalog */}
            <FadeInUp yOffset={30}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <FadeInUp direction="right" delay={0.1} className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                  <span className="inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">
                    O-Level &amp; A-Level Collection
                  </span>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-white">
                    Complete Subject Catalog
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Browse multi-volume textbooks across O-Level Geography, A-Level Agriculture, Sciences, and Humanities with clear page counts, file sizes, and publication details.
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> One-click &ldquo;Read online&rdquo; viewer directly in the browser</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Bookmark favorites and share book links with classmates</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Public API documentation for school portal integrations</li>
                  </ul>
                </FadeInUp>
                <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#070B18] flex items-center justify-center p-3 sm:p-5">
                  <RevealImage
                    src={assetUrl('images/open-books-desktop-catalog.png')}
                    alt="Open Books Uganda All Books Catalog Grid"
                    transparentBg
                    containerClassName="flex items-center justify-center w-full"
                    className="w-full h-auto max-h-[380px] object-contain"
                  />
                </div>
              </div>
            </FadeInUp>

            {/* Showcase 3: Mobile Reading Experience */}
            <FadeInUp yOffset={30}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B1224] via-[#0F1C3A] to-[#050814] flex items-center justify-center py-5 sm:py-8 px-3 sm:px-4">
                  <ParallaxFloat offset={14}>
                    <RevealImage
                      src={assetUrl('images/open-books-mobile.png')}
                      alt="Open Books Uganda mobile phone interface preview"
                      transparentBg
                      hoverZoom={false}
                      containerClassName="flex items-center justify-center overflow-visible"
                      className="h-[340px] sm:h-[480px] lg:h-[540px] max-w-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
                    />
                  </ParallaxFloat>
                </div>
                <FadeInUp direction="left" delay={0.1} className="lg:col-span-5 space-y-4">
                  <span className="inline-flex rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-1 text-xs font-bold text-blue-300">
                    Mobile-First Experience
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Study Anywhere on Any Phone
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Designed from the ground up for smartphones with bottom tab navigation, quick category browsing, and lightweight PDF delivery.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> App-like mobile layout with Home, Books, Categories &amp; Search</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Direct PDF downloads for offline revision at home</li>
                    <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-[#F97316] shrink-0" /> Built-in WhatsApp support for quick student assistance</li>
                  </ul>
                </FadeInUp>
              </div>
            </FadeInUp>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">Collection</div>
                <h3 className="text-base font-extrabold text-white">400+ Free Books</h3>
                <p className="mt-1.5 text-sm text-slate-400">Growing collection of O-Level and A-Level textbooks and study guides.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">Categories</div>
                <h3 className="text-base font-extrabold text-white">19 Subject Areas</h3>
                <p className="mt-1.5 text-sm text-slate-400">Organized by level and subject so learners find materials fast.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300">Access</div>
                <h3 className="text-base font-extrabold text-white">Free Online &amp; PDF</h3>
                <p className="mt-1.5 text-sm text-slate-400">Read freely in-browser or sign in for free daily PDF downloads.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card h-full rounded-2xl p-6">
                <div className="mb-3 inline-flex rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-1 text-xs font-bold text-blue-300">Integrations</div>
                <h3 className="text-base font-extrabold text-white">Open Library API</h3>
                <p className="mt-1.5 text-sm text-slate-400">Documented API for connecting school portals and learning apps.</p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="py-20 bg-[#070C1B]/30">
        <div className="container">
          <FadeInUp direction="scale">
            <div className="ax-glass-card rounded-3xl p-8 sm:p-12 text-center">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Start Reading on Open Books Uganda</h2>
              <p className="mt-3 text-slate-400 max-w-xl mx-auto">
                Explore hundreds of free curriculum textbooks today, or reach out to partner with AX Technologies to expand digital learning across Uganda.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                <a
                  href="https://ebooks.axtechnologies.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ax-btn-sheen rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg hover:scale-[1.03] transition-all"
                >
                  Launch ebooks.axtechnologies.net
                </a>
                <Link
                  href={routeUrl('/contact')}
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Partner With Us
                </Link>
                <a
                  href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda,%20I%20would%20like%20to%20inquire%20about%20Open%20Books%20Uganda%20(ebooks.axtechnologies.net).`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-orange-400/35 bg-orange-500/15 px-6 py-3 text-sm font-bold text-orange-300 hover:bg-orange-500/25 transition-colors"
                >
                  Chat on WhatsApp ({SITE_INFO.primaryPhoneDisplay})
                </a>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
