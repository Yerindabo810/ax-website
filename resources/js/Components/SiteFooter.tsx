import { Link } from '@inertiajs/react';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export function SiteFooter() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <footer className="bg-[#040711]/75 text-slate-400 border-t border-white/10 mt-auto relative overflow-hidden">
      <div className="container relative py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="space-y-4">
            <Link href={routeUrl('/')} className="inline-flex items-center gap-3 group">
              <img
                src={assetUrl('ax-logo.png')}
                alt="AX Technologies Uganda Logo"
                className="h-11 w-11 rounded-xl bg-white/10 p-1 object-contain border border-white/10"
              />
              <div className="font-display text-base font-extrabold tracking-tight text-white">
                AX <span className="text-[#F97316]">TECHNOLOGIES</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Enterprise web application development, cloud school ERPs, and custom software engineered in Bushenyi, Western Uganda.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
              {SITE_INFO.location}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-slate-200 mb-4">
              Products &amp; Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={routeUrl('/systems/smartschool')} className="hover:text-white transition-colors">SmartSchool.ug</Link></li>
              <li><a href="https://school.axtechnologies.net/" className="hover:text-white transition-colors">SmartSchool Portal Login</a></li>
              <li><Link href={routeUrl('/systems')} className="hover:text-white transition-colors">Systems Overview</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-slate-200 mb-4">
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
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-slate-200 mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400 break-all sm:break-normal">
              <li>
                <a href={`mailto:${SITE_INFO.supportEmail}`} className="text-slate-200 hover:text-sky-300 transition-colors">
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
              <li className="break-normal">
                <a href={SITE_INFO.primaryTel} className="text-white font-semibold hover:text-[#F97316] transition-colors">
                  {SITE_INFO.primaryPhoneDisplay} (Calls / WhatsApp)
                </a>
              </li>
              <li className="break-normal">
                <a href={SITE_INFO.secondaryTel} className="hover:text-white transition-colors">
                  {SITE_INFO.secondaryPhoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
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

      {/* Full-width orange dot-matrix brand wordmark */}
      <div
        className="relative w-full border-t border-white/5 pt-4 sm:pt-6 pb-3 sm:pb-5 px-3 sm:px-6 select-none overflow-hidden"
        aria-label="AX TECHNOLOGIES Inc."
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36 bg-gradient-to-t from-[#F97316]/15 via-[#F97316]/5 to-transparent blur-2xl"
        />
        <svg
          viewBox="0 0 1400 165"
          className="relative w-full h-auto max-w-[1440px] mx-auto block"
          role="img"
          aria-label="AX TECHNOLOGIES Inc."
        >
          <defs>
            <pattern
              id="ax-footer-orange-dots"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3.5" cy="3.5" r="2.35" fill="#F97316" />
            </pattern>
            <linearGradient id="ax-footer-fade-mask" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="70%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
            </linearGradient>
            <mask id="ax-footer-word-mask">
              <rect x="0" y="0" width="1400" height="165" fill="url(#ax-footer-fade-mask)" />
            </mask>
          </defs>

          <g mask="url(#ax-footer-word-mask)">
            {/* Subtle warm orange glow underlay */}
            <text
              x="700"
              y="92"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#F97316"
              fillOpacity="0.1"
              stroke="#FB923C"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontWeight: 900,
                fontSize: '102px',
                letterSpacing: '0.02em',
              }}
            >
              AX TECHNOLOGIES Inc.
            </text>

            {/* Primary crisp orange dot-matrix fill */}
            <text
              x="700"
              y="92"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="url(#ax-footer-orange-dots)"
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontWeight: 900,
                fontSize: '102px',
                letterSpacing: '0.02em',
              }}
            >
              AX TECHNOLOGIES Inc.
            </text>
          </g>
        </svg>
      </div>
    </footer>
  );
}
