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

const secondaryButton = 'ax-button-outline inline-flex min-h-12 items-center justify-center gap-2';
const lightButton = 'ax-button-light min-h-12 gap-2';
const glassButton = 'ax-button-on-blue min-h-12 gap-2';

export default function Home() {
  const { routeUrl, assetUrl } = useRoutes();
  const demoUrl = routeUrl('/contact?demo=smartschool');
  const servicesUrl = routeUrl('/services');
  const whatsappUrl = SITE_INFO.whatsappBase + '?text=' + encodeURIComponent('Hello AX Technologies Uganda, I would like a SmartSchool demo for my school.');

  return (
    <MainLayout title="AX Technologies Uganda | Web Application Development & Software Systems">
      <section className="container py-4 sm:py-6">
        <div className="ax-blue-surface grid items-center gap-8 overflow-hidden rounded-2xl px-5 py-9 text-white sm:rounded-3xl sm:px-9 sm:py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:p-12 xl:p-14">
          <div>
            <p className="inline-flex rounded-md bg-white px-3 py-1.5 font-display text-sm font-bold text-blue-700">
              Smart<span className="text-red-700">School</span>.ug
            </p>
            <h1 className="mt-5 text-balance text-[clamp(1.875rem,8.6vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] lg:text-[clamp(2.625rem,4.2vw,3.75rem)]">
              <span className="block">School management</span>{' '}
              <span className="block text-sky-200">made simpler</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-blue-50 sm:text-lg">
              Manage attendance, fees and report cards in one place. Built for Ugandan schools, available on web and Android.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link href={demoUrl} className={lightButton}>
                Request a demo <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href={routeUrl('/systems/smartschool')} className={glassButton}>
                Explore SmartSchool
              </Link>
            </div>
            <a href="https://school.axtechnologies.net/" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-sky-100 hover:underline focus-visible:outline-white">
              SmartSchool sign-in <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <div className="mx-auto w-full max-w-2xl rounded-xl border border-white/25 bg-gradient-to-br from-sky-300/30 via-white/15 to-blue-950/15 p-3 shadow-lg shadow-blue-950/10 sm:rounded-2xl sm:p-6">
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

      <section className="bg-ax-mist py-12 sm:py-16 lg:py-20">
        <div className="container">
          <FadeInUp yOffset={12} duration={0.4}>
            <h2 className="text-4xl font-semibold text-slate-950 sm:text-5xl">What your school can do</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
              Get staff training and ongoing support from our team in Bushenyi.
            </p>
          </FadeInUp>
          <div className="mt-9 grid gap-4 sm:grid-cols-3 lg:gap-6">
            {benefits.map(({ title, description, icon: Icon }, index) => (
              <FadeInUp key={title} yOffset={12} duration={0.4} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-blue-100 bg-white p-5 sm:p-6">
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
          <FadeInUp yOffset={12} duration={0.4} className="flex flex-col gap-6 rounded-2xl bg-blue-900 p-6 text-white focus-within:!opacity-100 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-4xl font-semibold sm:text-5xl">See SmartSchool in action</h2>
              <p className="mt-3 leading-relaxed text-blue-50">Tell us about your school and what you’d like to see in a demo.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link href={demoUrl} className={lightButton}>Request a demo</Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={glassButton}>
                Ask on WhatsApp <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
