import { PARTNER_LOGOS } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export function PartnerMarquee() {
  const { assetUrl } = useRoutes();

  return (
    <section className="border-y border-slate-200/80 bg-white py-12 overflow-hidden">
      <div className="container text-center mb-8">
        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4FB8]">
          Trusted Partners
        </span>
        <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#0F172A]">
          Schools Powered by SmartSchool.ug Across Uganda
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 max-w-2xl mx-auto">
          Institutions across Uganda rely on our software for academic records, UNEB CBC grading, and bursar fee management.
        </p>
      </div>

      <div className="marquee-container relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="marquee-track flex w-max items-center gap-6 animate-marquee">
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
            <div
              key={`${logo.src}-${idx}`}
              className="flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 shadow-xs transition-transform hover:scale-105"
            >
              <img
                src={assetUrl(logo.src)}
                alt={logo.alt}
                className="max-h-12 w-auto object-contain grayscale-[20%] hover:grayscale-0 transition-all"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
