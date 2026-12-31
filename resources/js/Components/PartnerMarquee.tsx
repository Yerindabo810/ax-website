import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PARTNER_LOGOS } from '@/data/site';
import { cn, useRoutes } from '@/lib/utils';

export function PartnerMarquee({ light = false }: { light?: boolean }) {
  const { assetUrl } = useRoutes();
  const [paused, setPaused] = useState(false);

  return (
    <section className={cn(
      'overflow-hidden border-y py-7 sm:py-8',
      light ? 'border-slate-200 bg-slate-50/50 text-slate-700' : 'border-white/10 bg-[#070C1B]/30 text-slate-100',
    )}>
      <div className="container mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <h2 className="text-center font-display text-base font-semibold">
          {light ? 'Used by schools across Uganda' : (
            <>Schools powered by <span className="text-blue-400">Smart<span className="text-red-400">School</span>.ug</span> across Uganda</>
          )}
        </h2>
        <button
          type="button"
          aria-label={paused ? 'Resume school logo animation' : 'Pause school logo animation'}
          onClick={() => setPaused(!paused)}
          className={cn(
            'inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors motion-reduce:hidden',
            light ? 'border-slate-300 text-slate-700 hover:bg-slate-100' : 'border-white/20 text-slate-200 hover:bg-white/10',
          )}
        >
          {paused ? <Play aria-hidden="true" className="h-3.5 w-3.5" /> : <Pause aria-hidden="true" className="h-3.5 w-3.5" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div className="marquee-container mx-auto max-w-6xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:[mask-image:none]">
        <div
          className="marquee-track flex w-max animate-marquee motion-reduce:w-full motion-reduce:justify-center"
          style={paused ? { animationPlayState: 'paused' } : undefined}
        >
          {[false, true].map((duplicate) => (
            <ul
              key={duplicate ? 'repeat' : 'logos'}
              aria-hidden={duplicate || undefined}
              className={cn(
                'flex shrink-0 items-center gap-3 pr-3 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-5',
                duplicate && 'motion-reduce:hidden',
              )}
            >
              {PARTNER_LOGOS.map((logo) => (
                <li key={logo.src} className={cn(
                  'flex h-14 w-28 shrink-0 items-center justify-center rounded-lg border bg-white p-2 sm:h-16 sm:w-32',
                  light ? 'border-slate-200' : 'border-white/15',
                )}>
                  <img
                    src={assetUrl(logo.src)}
                    alt={logo.alt}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
