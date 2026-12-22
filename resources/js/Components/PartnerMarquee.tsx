import { PARTNER_LOGOS } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export function PartnerMarquee() {
  const { assetUrl } = useRoutes();

  return (
    <section className="relative border-y border-white/10 bg-slate-900/60 py-8 sm:py-10">
      <div className="container">
        <h2 className="mb-5 text-center text-lg font-bold text-white sm:text-2xl">
          Schools using <span className="text-sky-300">SmartSchool.ug</span> across Uganda
        </h2>
        <ul className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 sm:grid-cols-9 sm:gap-4 sm:p-5">
          {PARTNER_LOGOS.map(logo => (
            <li key={logo.src} className="flex items-center justify-center">
              <img src={assetUrl(logo.src)} alt={logo.alt} loading="lazy" className="h-12 w-full object-contain lg:h-16" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
