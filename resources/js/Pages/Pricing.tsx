import { MainLayout } from '@/Layouts/MainLayout';
import { PricingInteractive } from '@/Components/PricingInteractive';

export default function Pricing() {
  return (
    <MainLayout title="SmartSchool.ug Pricing | AX Technologies Uganda">
      <section className="relative overflow-hidden ax-dark-banner py-14 sm:py-18">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Transparent School Subscriptions
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            SmartSchool.ug <span className="text-[#F97316]">Pricing</span>
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Affordable annual school management plans built for schools across Uganda.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="container">
          <PricingInteractive />
        </div>
      </section>
    </MainLayout>
  );
}
