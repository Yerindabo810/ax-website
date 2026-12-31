import * as React from 'react';
import { Head, usePage } from '@inertiajs/react';
import { MotionConfig } from 'framer-motion';
import { SiteHeader } from '@/Components/SiteHeader';
import { SiteFooter } from '@/Components/SiteFooter';
import { DottedWaveBackground } from '@/Components/DottedWaveBackground';
import { GlobalClickLoader } from '@/Components/GlobalClickLoader';
import { PageTransition, ScrollProgressBar } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import type { SharedPageProps } from '@/lib/utils';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  whatsappMessage?: string;
  showBackgroundMotion?: boolean;
  lightNavigation?: boolean;
}

export function MainLayout({
  children,
  title,
  whatsappMessage = 'Hello AX Technologies Uganda, I would like to inquire about your software services.',
  showBackgroundMotion = true,
  lightNavigation = false,
}: MainLayoutProps) {
  const page = usePage<SharedPageProps>();
  const resolvedTitle = title || page.props.seo?.title || 'AX Technologies Uganda';
  const whatsappHref = `${SITE_INFO.whatsappBase}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#050814] text-slate-100 relative">
        <Head title={resolvedTitle} />
        {showBackgroundMotion && <DottedWaveBackground />}
        <GlobalClickLoader />
        {showBackgroundMotion && <ScrollProgressBar />}
        <SiteHeader light={lightNavigation} />

        <main className="flex-1 relative z-10">
          <PageTransition pageKey={page.url || resolvedTitle}>
            {children}
          </PageTransition>
        </main>

        <div className="relative z-10">
          <SiteFooter />
        </div>

        {/* Floating WhatsApp Quick Connect */}
        <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-2.5 lg:bottom-5 lg:right-5 z-40 group pointer-events-none flex items-center gap-2.5">
          <span className="hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white shadow-lg pointer-events-none">
            Chat on WhatsApp ({SITE_INFO.primaryPhoneDisplay})
          </span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            data-no-loading="true"
            className="pointer-events-auto relative flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-xl shadow-orange-950/40 ring-1 ring-amber-300/35 transition-all duration-300 hover:scale-110 hover:shadow-2xl"
          >
            <svg className="h-6 w-6 sm:h-7 sm:w-7 fill-current relative z-10" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.422 1.344-1.953 1.422-.5.078-1.156.109-1.875-.125-.453-.141-1.016-.344-1.734-.656-3.031-1.313-5.016-4.375-5.172-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375s.406 0 .578.016c.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.359 2.438 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
            </svg>
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
