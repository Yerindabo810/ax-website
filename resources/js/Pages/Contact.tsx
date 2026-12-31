import { usePage } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { ContactForm } from '@/Components/ContactForm';
import { SITE_INFO } from '@/data/site';

export default function Contact() {
  const { url } = usePage();
  const demo = new URLSearchParams(url.split('?')[1]).get('demo') === 'smartschool';
  return (
    <MainLayout title={demo ? 'Request a SmartSchool demo | AX Technologies Uganda' : 'Contact AX Technologies Uganda | Bushenyi, Uganda'}>
      <section className="border-b border-slate-200 bg-white py-9 sm:py-12">
        <div className="container">
          <h1 className="text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            {demo ? 'Request a SmartSchool demo' : 'Contact AX Technologies'}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            {demo ? 'Tell us about your school and what you’d like to see.' : 'Talk to our team about school software, a custom project or a partnership.'}
          </p>
        </div>
      </section>

      <section className="overflow-x-clip py-8 sm:py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 text-slate-950 sm:p-8 lg:col-span-7">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">{demo ? 'Demo request' : 'Send an inquiry'}</h2>
              <p className="mt-1.5 text-sm text-slate-700 mb-5 sm:mb-6">
                Fill out the form below and our engineering team will reply promptly.
              </p>
              <ContactForm key={String(demo)} demo={demo} />
            </div>

            <div className="min-w-0 space-y-5 break-words rounded-xl border border-slate-200 bg-white p-5 sm:space-y-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">Reach Us Directly</h2>
                <p className="mt-1.5 text-sm text-slate-700">
                  We are based in Bushenyi, Western Uganda. Reach out regarding SmartSchool.ug, new software ideas, or partnerships:
                </p>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Email Addresses</h3>
                  <div className="mt-1.5 space-y-1.5 text-sm">
                    <div className="break-all sm:break-normal">
                      <a href={`mailto:${SITE_INFO.supportEmail}`} className="font-bold text-blue-700 hover:underline">
                        {SITE_INFO.supportEmail}
                      </a>{' '}
                      <span className="text-xs text-slate-700">(Support Desk)</span>
                    </div>
                    <div className="break-all sm:break-normal">
                      <a href={`mailto:${SITE_INFO.infoEmail}`} className="font-semibold text-slate-700 hover:underline">
                        {SITE_INFO.infoEmail}
                      </a>{' '}
                      <span className="text-xs text-slate-700">(Inquiries &amp; Partnerships)</span>
                    </div>
                    <div className="break-all sm:break-normal">
                      <a href={`mailto:${SITE_INFO.gmailEmail}`} className="text-xs text-slate-700 hover:underline">
                        {SITE_INFO.gmailEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Primary Phone / WhatsApp</h3>
                  <a href={SITE_INFO.primaryTel} className="mt-1 block text-base font-extrabold text-slate-950 hover:text-blue-700 transition-colors">
                    {SITE_INFO.primaryPhoneDisplay}
                  </a>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Secondary Phone</h3>
                  <a href={SITE_INFO.secondaryTel} className="mt-1 block text-base font-extrabold text-slate-950 hover:text-blue-700 transition-colors">
                    {SITE_INFO.secondaryPhoneDisplay}
                  </a>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Headquarters</h3>
                  <span className="mt-1 block text-sm font-bold text-slate-700">{SITE_INFO.location}</span>
                </div>
              </div>

              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20AX%20Technologies%20Uganda`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 py-3 text-sm font-bold text-orange-800 hover:bg-orange-500/25 transition-colors"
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
