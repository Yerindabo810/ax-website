import { Link } from '@inertiajs/react';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

export function SiteFooter({ light = false }: { light?: boolean }) {
  const { routeUrl, assetUrl } = useRoutes();
  const copyrightYear = new Intl.DateTimeFormat('en-UG', {
    year: 'numeric',
    timeZone: 'Africa/Kampala',
  }).format(new Date());

  return (
    <footer data-theme={light ? 'light' : 'dark'} className="site-chrome relative mt-auto overflow-hidden border-t border-[color:var(--site-border)] bg-[var(--site-footer)] text-[color:var(--site-muted)]">
      <div className="container relative py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="space-y-4">
            <Link href={routeUrl('/')} className="inline-flex items-center gap-3 group">
              <img
                src={assetUrl('ax-logo.png')}
                alt="AX Technologies Uganda Logo"
                className="h-11 w-11 rounded-xl border border-[color:var(--site-border)] bg-white p-1 object-contain"
              />
              <div className="font-display text-base font-extrabold tracking-tight text-[color:var(--site-text)]">
                AX <span className="text-[color:var(--site-brand)]">TECHNOLOGIES</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[color:var(--site-muted)]">
              Enterprise web application development, cloud school ERPs, and custom software engineered in Bushenyi, Western Uganda.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--site-border)] bg-[var(--site-panel)] px-3 py-1.5 text-xs font-semibold text-[color:var(--site-muted)]">
              <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
              {SITE_INFO.location}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_INFO.socials.tiktok.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${SITE_INFO.socials.tiktok.handle}`}
                title={`TikTok (${SITE_INFO.socials.tiktok.handle})`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--site-border)] bg-[var(--site-panel)] text-[color:var(--site-muted)] hover:border-[#F97316]/60 hover:bg-[var(--site-hover)] hover:text-[color:var(--site-text)] transition-all hover:-translate-y-0.5"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href={SITE_INFO.socials.twitter.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`X (Twitter) ${SITE_INFO.socials.twitter.handle}`}
                title={`X (${SITE_INFO.socials.twitter.handle})`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--site-border)] bg-[var(--site-panel)] text-[color:var(--site-muted)] hover:border-sky-400/60 hover:bg-[var(--site-hover)] hover:text-[color:var(--site-text)] transition-all hover:-translate-y-0.5"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href={SITE_INFO.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--site-border)] bg-[var(--site-panel)] text-[color:var(--site-muted)] hover:border-blue-400/70 hover:bg-[var(--site-selected)] hover:text-[color:var(--site-text)] transition-all hover:-translate-y-0.5"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              <a
                href={SITE_INFO.socials.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Channel"
                title="WhatsApp Channel"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--site-border)] bg-[var(--site-panel)] text-[color:var(--site-muted)] hover:border-[#F97316]/60 hover:bg-[var(--site-warm-bg)] hover:text-[color:var(--site-warm)] transition-all hover:-translate-y-0.5"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.23-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--site-text)] mb-4">
              Products &amp; Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={routeUrl('/systems/smartschool')} className="hover:text-[color:var(--site-text)] transition-colors">SmartSchool.ug</Link></li>
              <li><a href="https://school.axtechnologies.net/" className="hover:text-[color:var(--site-text)] transition-colors">SmartSchool Portal Login</a></li>
              <li><Link href={routeUrl('/systems')} className="hover:text-[color:var(--site-text)] transition-colors">Systems Overview</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--site-text)] mb-4">
              Company &amp; Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={routeUrl('/')} className="hover:text-[color:var(--site-text)] transition-colors">Home</Link></li>
              <li><Link href={routeUrl('/services')} className="hover:text-[color:var(--site-text)] transition-colors">Custom Services</Link></li>
              <li><Link href={routeUrl('/about')} className="hover:text-[color:var(--site-text)] transition-colors">About AX Technologies</Link></li>
              <li><Link href={routeUrl('/portfolio')} className="hover:text-[color:var(--site-text)] transition-colors">Founder &amp; Developer</Link></li>
              <li><Link href={routeUrl('/downloads')} className="hover:text-[color:var(--site-text)] transition-colors">Downloads &amp; Flyer</Link></li>
              <li><Link href={routeUrl('/contact')} className="hover:text-[color:var(--site-text)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--site-text)] mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[color:var(--site-muted)] break-all sm:break-normal">
              <li>
                <a href={`mailto:${SITE_INFO.supportEmail}`} className="text-[color:var(--site-text)] hover:text-[color:var(--site-accent)] transition-colors">
                  {SITE_INFO.supportEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_INFO.infoEmail}`} className="hover:text-[color:var(--site-text)] transition-colors">
                  {SITE_INFO.infoEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_INFO.gmailEmail}`} className="hover:text-[color:var(--site-text)] transition-colors">
                  {SITE_INFO.gmailEmail}
                </a>
              </li>
              <li className="break-normal">
                <a href={SITE_INFO.primaryTel} className="text-[color:var(--site-text)] font-semibold hover:text-[color:var(--site-brand)] transition-colors">
                  {SITE_INFO.primaryPhoneDisplay} (Calls / WhatsApp)
                </a>
              </li>
              <li className="break-normal">
                <a href={SITE_INFO.secondaryTel} className="hover:text-[color:var(--site-text)] transition-colors">
                  {SITE_INFO.secondaryPhoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 pt-6 border-t border-[color:var(--site-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[color:var(--site-muted)] text-center sm:text-left">
          <div>&copy; {copyrightYear} {SITE_INFO.company}. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link href={routeUrl('/privacy-policy')} className="hover:text-[color:var(--site-text)] underline underline-offset-4 transition-colors">
              Privacy Policy
            </Link>
            <Link href={routeUrl('/terms-of-service')} className="hover:text-[color:var(--site-text)] underline underline-offset-4 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {!light && (
        <div
          className="relative w-full border-t border-[color:var(--site-border)] pt-4 sm:pt-6 pb-3 sm:pb-5 px-3 sm:px-6 select-none overflow-hidden"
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
                <circle cx="3.5" cy="3.5" r="2.45" fill="#F97316" />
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
              {/* Pure orange dot-matrix fill (no letter outlines) */}
              <text
                x="700"
                y="92"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="url(#ax-footer-orange-dots)"
                style={{
                  fontFamily: "'Petrona', Georgia, serif",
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
      )}
    </footer>
  );
}
