import { usePage } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { ContactForm } from '@/Components/ContactForm';
import { SITE_INFO } from '@/data/site';

export default function Contact() {
  const { url } = usePage();
  const demo = new URLSearchParams(url.split('?')[1]).get('demo') === 'smartschool';
  return (
    <MainLayout title={demo ? 'Request a SmartSchool demo | AX Technologies Uganda' : 'Contact AX Technologies Uganda | Bushenyi, Uganda'} showBackgroundMotion={false}>
      <section className="border-b border-white/10 bg-[#080e1c] py-9 sm:py-12">
        <div className="container">
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl">
            {demo ? 'Request a SmartSchool demo' : 'Contact AX Technologies'}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {demo ? 'Tell us about your school and what you’d like to see.' : 'Talk to our team about school software, a custom project or a partnership.'}
          </p>
        </div>
      </section>

      <section className="overflow-x-clip py-8 sm:py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="min-w-0 rounded-xl border border-white/10 bg-[#0d1525] p-5 text-white sm:p-8 lg:col-span-7">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{demo ? 'Demo request' : 'Send an inquiry'}</h2>
              <p className="mt-1.5 text-sm text-slate-400 mb-5 sm:mb-6">
                Fill out the form below and our engineering team will reply promptly.
              </p>
              <ContactForm key={String(demo)} demo={demo} />
            </div>

            <div className="min-w-0 space-y-5 break-words rounded-xl border border-white/10 bg-[#0d1525] p-5 sm:space-y-6 sm:p-8 lg:col-span-5">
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
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
