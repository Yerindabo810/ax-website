import { MainLayout } from '@/Layouts/MainLayout';
import { PageHero } from '@/Components/PageHero';
import { PricingInteractive } from '@/Components/PricingInteractive';

export default function Pricing() {
  return (
    <MainLayout title="SmartSchool.ug Pricing | AX Technologies Uganda">
      <PageHero>
        <div className="text-center max-w-3xl mx-auto">
          <span className="ax-hero-kicker">
            Transparent School Subscriptions
          </span>
          <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-white">
            <span className="inline-flex rounded-lg bg-white px-2.5 py-1.5 text-blue-700">Smart<span className="text-red-700">School</span>.ug</span> <span className="text-white">Pricing</span>
          </h1>
          <p className="mt-3 text-blue-50 text-base sm:text-lg">
            Affordable annual school management plans built for schools across Uganda.
          </p>
        </div>
      </PageHero>

      <section className="py-12 sm:py-18 bg-slate-50 overflow-x-clip">
        <div className="container">
          <PricingInteractive />
        </div>
      </section>
    </MainLayout>
  );
}
