import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, ClipboardCheck, GraduationCap, Wallet } from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { PartnerMarquee } from '@/Components/PartnerMarquee';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const benefits = [
  {
    title: 'Track attendance',
    description: 'Record daily attendance and see who is absent across classes.',
    icon: ClipboardCheck,
  },
  {
    title: 'Manage school fees',
    description: 'Record payments, issue receipts and see outstanding balances.',
    icon: Wallet,
  },
  {
    title: 'Prepare report cards',
    description: 'Generate print-ready reports for Primary, O-Level CBC and A-Level.',
    icon: GraduationCap,
  },
];

const primaryButton = 'ax-button-primary inline-flex min-h-12 items-center justify-center gap-2';
const secondaryButton = 'ax-button-outline inline-flex min-h-12 items-center justify-center gap-2';

export default function Home() {
  const { routeUrl, assetUrl } = useRoutes();
  const demoUrl = routeUrl('/contact?demo=smartschool');
  const servicesUrl = routeUrl('/services');
  const whatsappUrl = SITE_INFO.whatsappBase + '?text=' + encodeURIComponent('Hello AX Technologies Uganda, I would like a SmartSchool demo for my school.');

  return (
    <MainLayout title="AX Technologies Uganda | Web Application Development & Software Systems">
      <section className="overflow-hidden bg-white py-12 sm:py-16 lg:py-24">
        <div className="container grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <p className="font-display text-base font-bold text-blue-700">
              Smart<span className="text-red-700">School</span>.ug
            </p>
            <h1 className="mt-4 text-balance text-[clamp(2.125rem,9.25vw,4.125rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-slate-950 lg:text-[clamp(2.875rem,4.55vw,4.125rem)]">
              <span className="block">School management</span>{' '}
              <span className="block text-blue-700">made simpler</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-700 sm:text-lg">
              Manage attendance, fees and report cards in one place. Built for Ugandan schools, available on web and Android.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link href={demoUrl} className={primaryButton}>
                Request a demo <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href={routeUrl('/systems/smartschool')} className={secondaryButton}>
                Explore SmartSchool
              </Link>
            </div>
            <a href="https://school.axtechnologies.net/" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-blue-800 hover:underline">
              SmartSchool sign-in <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <div className="mx-auto w-full max-w-2xl rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-4 sm:rounded-3xl sm:p-7">
            <div className="relative">
              <img
                src={assetUrl('images/smartschool-executive-dashboard.png')}
                alt="SmartSchool dashboard on a laptop"
                width={1024}
                height={701}
                fetchPriority="high"
                className="w-[92%]"
              />
              <img
                src={assetUrl('images/smartschool-mobile-framed.png')}
                alt="SmartSchool on Android"
                width={581}
                height={1160}
                className="absolute bottom-0 right-0 w-[22%]"
              />
            </div>
          </div>
        </div>
      </section>

      <PartnerMarquee light />

      <section className="bg-ax-canvas py-12 sm:py-16 lg:py-20">
        <div className="container">
          <FadeInUp yOffset={12} duration={0.4}>
            <h2 className="text-4xl font-semibold text-slate-950 sm:text-5xl">What your school can do</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
              Get staff training and ongoing support from our team in Bushenyi.
            </p>
          </FadeInUp>
          <div className="mt-9 grid gap-6 sm:grid-cols-3 lg:gap-10">
            {benefits.map(({ title, description, icon: Icon }, index) => (
              <FadeInUp key={title} yOffset={12} duration={0.4} delay={index * 0.05}>
                <article className="h-full border-t border-slate-200 pt-5 sm:pt-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-slate-700">{description}</p>
                </article>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-12 sm:py-16 lg:py-20">
        <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
          <FadeInUp yOffset={12} duration={0.4} className="focus-within:!opacity-100">
            <h2 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Websites and custom software</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-slate-700">
              AX Technologies builds school websites, online admissions portals, and custom web and Android apps for organisations across Uganda.
            </p>
            <Link href={servicesUrl} className={'mt-6 ' + secondaryButton}>
              View development services <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </FadeInUp>
          <FadeInUp yOffset={12} duration={0.4} delay={0.08}>
            <img
              src={assetUrl('images/school-websites-showcase.jpg')}
              alt="Example school websites"
              loading="lazy"
              className="aspect-[16/9] w-full rounded-xl border border-slate-200 object-cover object-top"
            />
          </FadeInUp>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-16">
        <div className="container">
          <FadeInUp yOffset={12} duration={0.4} className="flex flex-col gap-6 rounded-2xl border border-blue-100 bg-ax-mist p-6 focus-within:!opacity-100 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-4xl font-semibold text-slate-950 sm:text-5xl">See SmartSchool in action</h2>
              <p className="mt-3 leading-relaxed text-slate-700">Tell us about your school and what you’d like to see in a demo.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link href={demoUrl} className={primaryButton}>Request a demo</Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                Ask on WhatsApp <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
