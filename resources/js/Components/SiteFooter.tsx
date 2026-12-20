import { Link } from '@inertiajs/react';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export function SiteFooter() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 mt-auto">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href={routeUrl('/')} className="inline-flex items-center gap-3 group">
              <img
                src={assetUrl('ax-logo.png')}
                alt="AX Technologies Uganda Logo"
                className="h-11 w-11 rounded-xl bg-white/5 p-1 object-contain"
              />
              <div className="font-display text-base font-extrabold tracking-tight text-white">
                AX <span className="text-[#F97316]">TECHNOLOGIES</span> UGANDA
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Professional web application development and enterprise software systems engineered in Bushenyi, Western Uganda.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/70 px-3 py-1.5 text-xs font-semibold text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              {SITE_INFO.location}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Products &amp; Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={routeUrl('/systems/smartschool')} className="hover:text-white transition-colors">SmartSchool.ug</Link></li>
              <li><Link href={routeUrl('/systems/campusdesk')} className="hover:text-white transition-colors">CampusDesk</Link></li>
              <li><a href="https://books.axtechnologies.net/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">BizBooks.ug Portal</a></li>
              <li><Link href={routeUrl('/systems')} className="hover:text-white transition-colors">All Systems Directory</Link></li>
              <li><Link href={routeUrl('/pricing')} className="hover:text-white transition-colors">Pricing &amp; Plans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company &amp; Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={routeUrl('/')} className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href={routeUrl('/services')} className="hover:text-white transition-colors">Custom Services</Link></li>
              <li><Link href={routeUrl('/about')} className="hover:text-white transition-colors">About AX Technologies</Link></li>
              <li><Link href={routeUrl('/portfolio')} className="hover:text-white transition-colors">Founder &amp; Developer</Link></li>
              <li><Link href={routeUrl('/downloads')} className="hover:text-white transition-colors">Downloads &amp; Flyer</Link></li>
              <li><Link href={routeUrl('/contact')} className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href={`mailto:${SITE_INFO.supportEmail}`} className="text-slate-200 hover:text-white transition-colors">
                  {SITE_INFO.supportEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_INFO.infoEmail}`} className="hover:text-white transition-colors">
                  {SITE_INFO.infoEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_INFO.gmailEmail}`} className="hover:text-white transition-colors">
                  {SITE_INFO.gmailEmail}
                </a>
              </li>
              <li>
                <a href={SITE_INFO.primaryTel} className="text-white font-semibold hover:text-orange-400 transition-colors">
                  {SITE_INFO.primaryPhoneDisplay} (Calls / WhatsApp)
                </a>
              </li>
              <li>
                <a href={SITE_INFO.secondaryTel} className="hover:text-white transition-colors">
                  {SITE_INFO.secondaryPhoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>&copy; 2026 {SITE_INFO.company}. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link href={routeUrl('/privacy-policy')} className="hover:text-white underline underline-offset-4 transition-colors">
              Privacy Policy
            </Link>
            <Link href={routeUrl('/terms-of-service')} className="hover:text-white underline underline-offset-4 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
