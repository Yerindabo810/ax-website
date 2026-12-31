import { MainLayout } from '@/Layouts/MainLayout';
import { PricingInteractive } from '@/Components/PricingInteractive';

export default function Pricing() {
  return (
    <MainLayout title="SmartSchool.ug Pricing | AX Technologies Uganda">
      <section className="ax-page-hero overflow-x-clip">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 sm:px-4 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-800">
            Transparent School Subscriptions
          </span>
          <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-slate-950">
            <span className="text-blue-700">Smart</span><span className="text-red-700">School</span><span className="text-blue-700">.ug</span> <span className="text-slate-950">Pricing</span>
          </h1>
          <p className="mt-3 text-slate-700 text-base sm:text-lg">
            Affordable annual school management plans built for schools across Uganda.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-18 bg-slate-50 overflow-x-clip">
        <div className="container">
          <PricingInteractive />
        </div>
      </section>
    </MainLayout>
  );
}
