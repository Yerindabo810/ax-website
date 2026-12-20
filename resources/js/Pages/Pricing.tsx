import { MainLayout } from '@/Layouts/MainLayout';
import { PricingInteractive } from '@/Components/PricingInteractive';

export default function Pricing() {
  return (
    <MainLayout title="SmartSchool.ug & CampusDesk Pricing | AX Technologies Uganda">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0F2043] to-[#0B4FB8] py-16 sm:py-20 text-white bg-grid-dark">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            Transparent Institutional Subscriptions
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white">
            School Management <span className="text-[#F97316]">Pricing</span>
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed">
            Compare SmartSchool.ug annual plans and CampusDesk offline/online deployment packages for schools across Uganda.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container">
          <PricingInteractive />
        </div>
      </section>
    </MainLayout>
  );
}
