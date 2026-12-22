import { PARTNER_LOGOS } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export function PartnerMarquee() {
  const { assetUrl } = useRoutes();

  return (
    <section className="border-y border-white/10 bg-[#070C1B]/30 py-10 sm:py-14 overflow-hidden relative">
      <div className="container text-center mb-6 sm:mb-9">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
          Trusted Production Network
        </span>
        <h2 className="mt-2.5 sm:mt-3 text-lg sm:text-2xl font-extrabold text-white tracking-tight">
          Schools Powered by <span className="text-[#3B82F6]">Smart</span><span className="text-[#EF4444]">School</span><span className="text-[#3B82F6]">.ug</span> Across Uganda
        </h2>
      </div>

      <div className="marquee-container relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5 animate-marquee">
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
            <div
              aria-hidden={idx >= PARTNER_LOGOS.length}
              key={`${logo.src}-${idx}`}
              className="flex h-16 w-32 sm:h-20 sm:w-40 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.94] p-2.5 sm:p-3 shadow-lg shadow-black/30 transition-all duration-300 hover:scale-105 hover:border-sky-400/50"
            >
              <img
                src={assetUrl(logo.src)}
                alt={logo.alt}
                className="max-h-10 sm:max-h-12 w-auto object-contain transition-all"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
