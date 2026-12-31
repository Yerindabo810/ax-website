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
      <section className="overflow-hidden bg-ax-mist py-12 sm:py-16 lg:py-20">
        <div className="container grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-display text-base font-bold text-blue-700">
              Smart<span className="text-red-700">School</span>.ug
            </p>
            <h1 className="mt-3 text-balance text-[clamp(1.875rem,8.35vw,3.5rem)] font-bold leading-[1.08] text-slate-950 lg:text-[clamp(2.5rem,4.35vw,3.5rem)]">
              <span className="block">School management</span>{' '}
              <span className="block">made simpler</span>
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

          <div className="relative mx-auto w-full max-w-xl">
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
      </section>

      <PartnerMarquee light />

      <section className="bg-ax-canvas py-12 sm:py-16 lg:py-20">
        <div className="container">
          <FadeInUp yOffset={12} duration={0.4}>
            <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">What your school can do</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
              Get staff training and ongoing support from our team in Bushenyi.
            </p>
          </FadeInUp>
          <div className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {benefits.map(({ title, description, icon: Icon }, index) => (
              <FadeInUp key={title} yOffset={12} duration={0.4} delay={index * 0.05}>
                <article className="h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                  <Icon aria-hidden="true" className="h-5 w-5 text-blue-700" />
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{description}</p>
                </article>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-12 sm:py-16 lg:py-20">
        <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
          <FadeInUp yOffset={12} duration={0.4} className="focus-within:!opacity-100">
            <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">Websites and custom software</h2>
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

      <section className="bg-ax-mist py-12 sm:py-16">
        <FadeInUp yOffset={12} duration={0.4} className="container flex flex-col gap-6 focus-within:!opacity-100 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">See SmartSchool in action</h2>
            <p className="mt-3 leading-relaxed text-slate-700">Tell us about your school and what you’d like to see in a demo.</p>
          </div>
          <div className="flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <Link href={demoUrl} className={primaryButton}>Request a demo</Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
              Ask on WhatsApp <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </FadeInUp>
      </section>
    </MainLayout>
  );
}
