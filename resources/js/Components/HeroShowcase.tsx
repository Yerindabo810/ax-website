import { Check } from 'lucide-react';
import { FadeInUp, ParallaxFloat, RevealImage } from '@/Components/MotionPrimitives';
import { useRoutes } from '@/lib/utils';

const SHOWCASE_ROWS = [
  {
    id: 'smartschool-dashboard',
    tag: 'Production Live',
    tagColor: 'bg-sky-500/15 border-sky-400/30 text-sky-300',
    title: 'SmartSchool Executive Dashboard',
    image: 'images/smartschool-executive-dashboard.png',
    alt: 'SmartSchool.ug Academic and Fees Executive Dashboard',
    description:
      'Oversee your entire institution from one real-time executive workspace covering learner enrollment, daily attendance, termly fees collections, and departmental reporting.',
    points: [
      'Live learner enrollment and class stream summaries',
      'Real-time fees collections against outstanding balances',
      'Role-scoped navigation across every school department',
    ],
    isPhone: false,
    contain: false,
  },
  {
    id: 'cbc-report-cards',
    tag: 'UNEB & CBC Compliant',
    tagColor: 'bg-orange-500/15 border-orange-400/30 text-orange-300',
    title: 'Official UNEB & CBC Report Cards',
    image: 'images/smartschool-report-card-student.jpg',
    alt: 'Student holding official SmartSchool.ug CBC report card',
    description:
      'Generate print-ready A4 vector PDF report cards for Primary, O-Level CBC, and A-Level in one click, complete with automated grading, teacher remarks, and QR verification.',
    points: [
      'Primary, Lower Secondary CBC, and A-Level grading engines',
      'Built-in QR code for instant authenticity verification',
      'Bulk class and stream PDF generation in seconds',
    ],
    isPhone: false,
    contain: true,
  },
  {
    id: 'fees-billing',
    tag: 'Bursar Ledger',
    tagColor: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
    title: 'Fees Recording & Billing Ledger',
    image: 'images/smartschool-fees-finance.png',
    alt: 'SmartSchool.ug Fees Recording and Billing Ledger',
    description:
      'Replace paper fee registers with auditable student ledgers, instant receipts, termly balance tracking, and Mobile Money or SchoolPay reconciliation.',
    points: [
      'Instant printable fee receipts and live balance statements',
      'Daily collections inflow and bursar audit summaries',
      'Automated parent SMS confirmation on every payment',
    ],
    isPhone: false,
    contain: false,
  },
  {
    id: 'mobile-app',
    tag: 'Android Companion App',
    tagColor: 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300',
    title: 'SmartSchool Android Mobile App',
    image: 'images/smartschool-mobile-framed.png',
    alt: 'SmartSchool Android App framed mobile preview with full navigation',
    description:
      'Keep parents, teachers, Heads of Department, and school administrators connected on Android for attendance, marks entry, report cards, fees, and instant circulars.',
    points: [
      'Parent portal for results, fees, attendance, and notices',
      'Staff workspace for attendance, marks entry, and approvals',
      'Optimized Android app engineered for Ugandan networks',
    ],
    isPhone: true,
    contain: true,
  },
];

export function HeroShowcase() {
  const { assetUrl } = useRoutes();

  return (
    <div className="space-y-8 sm:space-y-14 lg:space-y-16">
      {SHOWCASE_ROWS.map((row, idx) => {
        const imageRight = idx % 2 === 1;

        return (
          <div
            key={row.id}
            className="ax-glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center overflow-hidden"
          >
            {/* Image Column */}
            <div className={imageRight ? 'lg:col-span-7 lg:order-2 min-w-0' : 'lg:col-span-7 lg:order-1 min-w-0'}>
              {row.isPhone ? (
                <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B1224]/35 via-[#0F1D3D]/30 to-[#050814]/35 flex items-center justify-center py-5 sm:py-8 px-3 sm:px-4">
                  <ParallaxFloat offset={14}>
                    <RevealImage
                      src={assetUrl(row.image)}
                      alt={row.alt}
                      transparentBg
                      hoverZoom={false}
                      containerClassName="flex items-center justify-center overflow-visible"
                      className="h-[340px] sm:h-[480px] lg:h-[540px] max-w-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
                    />
                  </ParallaxFloat>
                </div>
              ) : row.contain ? (
                <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F172A]/35 via-[#0B1224]/30 to-[#050814]/35 flex items-center justify-center p-3 sm:p-5">
                  <RevealImage
                    src={assetUrl(row.image)}
                    alt={row.alt}
                    transparentBg
                    containerClassName="flex items-center justify-center w-full"
                    className="max-h-[300px] sm:max-h-none sm:h-[360px] lg:h-[420px] max-w-full w-auto rounded-xl object-contain shadow-2xl"
                  />
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#050814] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  <RevealImage
                    src={assetUrl(row.image)}
                    alt={row.alt}
                    className="w-full h-auto sm:h-[350px] lg:h-[400px] object-contain sm:object-cover sm:object-top"
                  />
                </div>
              )}
            </div>

            {/* Copy Column */}
            <FadeInUp
              direction={imageRight ? 'right' : 'left'}
              delay={0.08}
              className={imageRight ? 'lg:col-span-5 lg:order-1 space-y-4 sm:space-y-5 min-w-0' : 'lg:col-span-5 lg:order-2 space-y-4 sm:space-y-5 min-w-0'}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                <span className="font-display text-xs font-extrabold tracking-[0.2em] text-slate-500">
                  0{idx + 1}
                </span>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] sm:text-xs font-bold ${row.tagColor}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                  {row.tag}
                </span>
              </div>

              <h3 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                {row.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {row.description}
              </p>

              <ul className="space-y-2 sm:space-y-2.5 pt-1 text-xs sm:text-sm text-slate-200">
                {row.points.map((pt) => (
                  <li key={pt} className="flex items-start sm:items-center gap-2.5">
                    <span className="mt-0.5 sm:mt-0 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>
          </div>
        );
      })}
    </div>
  );
}
