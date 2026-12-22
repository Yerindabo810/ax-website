import { usePage } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { ContactForm } from '@/Components/ContactForm';
import { FadeInUp } from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';

export default function Contact() {
  const { url } = usePage();
  const demo = new URLSearchParams(url.split('?')[1]).get('demo') === 'smartschool';
  return (
    <MainLayout title="Contact AX Technologies Uganda | Bushenyi, Uganda">
      <section className="relative -mt-[78px] pt-[108px] pb-12 sm:pt-[150px] sm:pb-22 overflow-x-clip ax-dark-banner border-b border-white/10">
        <div className="container text-center max-w-3xl mx-auto">
          <FadeInUp immediate yOffset={16}>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-300">
              Bushenyi, Uganda
            </span>
          </FadeInUp>
          <FadeInUp immediate delay={0.08} blur>
            <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-white leading-tight">
              {demo ? 'Request a SmartSchool demo' : 'Contact AX Technologies'}
            </h1>
          </FadeInUp>
          <FadeInUp immediate delay={0.14}>
            <p className="mt-3 sm:mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              {demo ? 'Tell us about your school and which features you would like to see.' : 'Talk to our team about school software, a custom project or a partnership.'}
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-12 sm:py-22 bg-transparent overflow-x-clip">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <FadeInUp direction="left" delay={0.1} className="min-w-0 lg:col-span-7 ax-glass-card rounded-2xl sm:rounded-3xl py-5 pl-5 pr-10 sm:py-8 sm:pl-8 lg:pr-8 shadow-2xl text-white">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{demo ? 'Demo request' : 'Send an inquiry'}</h2>
              <p className="mt-1.5 text-sm text-slate-400 mb-5 sm:mb-6">
                Fill out the form below and our engineering team will reply promptly.
              </p>
              <ContactForm key={String(demo)} demo={demo} />
            </FadeInUp>

            <FadeInUp direction="right" className="min-w-0 break-words lg:col-span-5 ax-glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">Reach Us Directly</h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  We are based in Bushenyi, Western Uganda. Reach out regarding SmartSchool.ug, new software ideas, or partnerships:
                </p>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Addresses</h3>
                  <div className="mt-1.5 space-y-1.5 text-sm">
                    <div className="break-all sm:break-normal">
                      <a href={`mailto:${SITE_INFO.supportEmail}`} className="font-bold text-sky-400 hover:underline">
                        {SITE_INFO.supportEmail}
                      </a>{' '}
                      <span className="text-xs text-slate-400">(Support Desk)</span>
                    </div>
                    <div className="break-all sm:break-normal">
                      <a href={`mailto:${SITE_INFO.infoEmail}`} className="font-semibold text-slate-200 hover:underline">
                        {SITE_INFO.infoEmail}
                      </a>{' '}
                      <span className="text-xs text-slate-400">(Inquiries &amp; Partnerships)</span>
                    </div>
                    <div className="break-all sm:break-normal">
                      <a href={`mailto:${SITE_INFO.gmailEmail}`} className="text-xs text-slate-400 hover:underline">
                        {SITE_INFO.gmailEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Primary Phone / WhatsApp</h3>
                  <a href={SITE_INFO.primaryTel} className="mt-1 block text-base font-extrabold text-white hover:text-sky-400 transition-colors">
                    {SITE_INFO.primaryPhoneDisplay}
                  </a>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Secondary Phone</h3>
                  <a href={SITE_INFO.secondaryTel} className="mt-1 block text-base font-extrabold text-white hover:text-sky-400 transition-colors">
                    {SITE_INFO.secondaryPhoneDisplay}
                  </a>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Headquarters</h3>
                  <span className="mt-1 block text-sm font-bold text-slate-200">{SITE_INFO.location}</span>
                </div>
              </div>

              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 py-3 text-sm font-bold text-orange-300 hover:bg-orange-500/25 transition-colors"
              >
                Chat with Us on WhatsApp
              </a>
            </FadeInUp>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
