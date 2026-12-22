import { Link } from '@inertiajs/react';
import {
  ArrowUpRight,
  Atom,
  Award,
  Briefcase,
  Calculator,
  ClipboardCheck,
  Cloud,
  Code2,
  Database,
  Download,
  FileText,
  Globe,
  GraduationCap,
  IdCard,
  Languages,
  Laptop,
  Mail,
  MapPin,
  MessageSquare,
  MonitorSmartphone,
  Phone,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Webhook,
} from 'lucide-react';
import { MainLayout } from '@/Layouts/MainLayout';
import {
  AnimatedCounter,
  FadeInUp,
  RevealImage,
  StaggerGrid,
  StaggerItem,
} from '@/Components/MotionPrimitives';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const CAPABILITIES = [
  {
    badge: 'Web Presence',
    title: 'Institutional Websites',
    image: 'images/school-websites-showcase.jpg',
    desc: 'Fast, SEO-ready websites and admissions portals for schools and organizations.',
  },
  {
    badge: 'Cloud Systems',
    title: 'Multi-Tenant Web ERPs',
    image: 'images/custom-software-devices.jpg',
    desc: 'Full-stack Laravel & React cloud platforms with automated grading and billing.',
  },
  {
    badge: 'Android APK',
    title: 'Offline-Ready Mobile Apps',
    image: 'images/smartschool-mobile-framed.png',
    contain: true,
    desc: 'React Native Android apps for teachers, school leaders, and parents.',
  },
  {
    badge: 'Workstations',
    title: 'Desktop & LAN Systems',
    image: 'images/smartschool-fees-finance.png',
    uiScreen: true,
    desc: 'Reliable administration desks, bursar ledgers, and printable PDF engines.',
  },
];

function SkillIcon({ id }: { id: string }) {
  switch (id) {
    case 'laravel':
      return (
        <svg className="h-4 w-4 shrink-0 text-[#FF4D4F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 7.5 8 5l5 2.5v6L8 16l-5-2.5v-6Z" />
          <path d="M13 10.5 17.5 8 21 9.8v5.2L16.5 17.5 13 15.7" />
          <path d="M8 16v3.5l5 2.5 5-2.5V16" />
        </svg>
      );
    case 'mysql':
      return <Database className="h-4 w-4 shrink-0 text-sky-400" />;
    case 'api':
      return <Webhook className="h-4 w-4 shrink-0 text-indigo-400" />;
    case 'payments':
      return <MessageSquare className="h-4 w-4 shrink-0 text-emerald-400" />;
    case 'security':
      return <ShieldCheck className="h-4 w-4 shrink-0 text-amber-400" />;
    case 'cloud':
      return <Cloud className="h-4 w-4 shrink-0 text-sky-300" />;
    case 'react':
      return (
        <svg className="h-4 w-4 shrink-0 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'js':
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#FACC15" />
          <text x="12" y="16.5" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#0F172A" fontFamily="system-ui, sans-serif">JS</text>
        </svg>
      );
    case 'html':
      return (
        <svg className="h-4 w-4 shrink-0 text-[#F97316]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m4 3 1.5 16.5L12 21l6.5-1.5L20 3H4Z" />
          <path d="M16 8H8l.4 4H15.5l-.5 4.2-3 .8-3-.8-.2-2" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg className="h-4 w-4 shrink-0 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12Z" />
        </svg>
      );
    case 'android':
      return (
        <svg className="h-4 w-4 shrink-0 text-[#34D399]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.523 15.341a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm-11.046 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.122 8.95C15.59 8.244 13.85 7.84 12 7.84c-1.85 0-3.59.404-5.122 1.11L4.84 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.76h24c-.344-4.102-2.688-7.574-6.118-9.439Z" />
        </svg>
      );
    case 'responsive':
      return <MonitorSmartphone className="h-4 w-4 shrink-0 text-sky-300" />;
    case 'math':
      return <Calculator className="h-4 w-4 shrink-0 text-orange-400" />;
    case 'physics':
      return <Atom className="h-4 w-4 shrink-0 text-sky-400" />;
    case 'latex':
      return (
        <svg className="h-4 w-4 shrink-0 text-emerald-300" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <text x="12" y="15" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="currentColor" fontFamily="Georgia, serif">TeX</text>
        </svg>
      );
    case 'office':
      return (
        <svg className="h-4 w-4 shrink-0 text-[#FB923C]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" opacity="0.8" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" opacity="0.8" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" opacity="0.6" />
        </svg>
      );
    case 'curriculum':
      return <ClipboardCheck className="h-4 w-4 shrink-0 text-amber-300" />;
    default:
      return <Laptop className="h-4 w-4 shrink-0 text-sky-300" />;
  }
}

const SKILL_GROUPS = [
  {
    title: 'Backend & Databases',
    icon: Server,
    accent: 'text-sky-400',
    iconBg: 'bg-sky-500/15 border-sky-400/30 text-sky-400',
    badgeClass: 'bg-sky-500/10 border-sky-400/25 text-slate-100 hover:border-sky-400/50 hover:bg-sky-500/15',
    skills: [
      { id: 'laravel', label: 'PHP & Laravel' },
      { id: 'mysql', label: 'MySQL & SQL' },
      { id: 'api', label: 'REST APIs' },
      { id: 'payments', label: 'Payment & SMS Integrations' },
      { id: 'security', label: 'System Security & Backups' },
      { id: 'cloud', label: 'Cloud Deployment' },
    ],
  },
  {
    title: 'Web & Mobile Development',
    icon: Smartphone,
    accent: 'text-cyan-400',
    iconBg: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-400',
    badgeClass: 'bg-cyan-500/10 border-cyan-400/25 text-slate-100 hover:border-cyan-400/50 hover:bg-cyan-500/15',
    skills: [
      { id: 'react', label: 'React & TypeScript' },
      { id: 'js', label: 'JavaScript (ES6+)' },
      { id: 'html', label: 'HTML5 & CSS3' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'android', label: 'React Native (Android)' },
      { id: 'responsive', label: 'Responsive Web Design' },
    ],
  },
  {
    title: 'Teaching, Science & Tools',
    icon: GraduationCap,
    accent: 'text-[#F97316]',
    iconBg: 'bg-orange-500/15 border-orange-400/30 text-[#F97316]',
    badgeClass: 'bg-orange-500/10 border-orange-400/25 text-slate-100 hover:border-orange-400/50 hover:bg-orange-500/15',
    skills: [
      { id: 'math', label: 'Mathematics (O & A-Level)' },
      { id: 'physics', label: 'Physics (O & A-Level)' },
      { id: 'latex', label: 'LaTeX Typesetting' },
      { id: 'office', label: 'Microsoft Office Suite' },
      { id: 'curriculum', label: 'Curriculum & Assessment' },
      { id: 'edtech', label: 'Educational Technology' },
    ],
  },
];

const LANGUAGES_LIST = [
  { name: 'English', level: 'Fluent', pct: 100 },
  { name: 'Runyankore / Rukiga', level: 'Fluent', pct: 100 },
  { name: 'Luganda', level: 'Good', pct: 78 },
];

const EXPERIENCE = [
  {
    org: 'AX Technologies Uganda',
    role: 'Founder & Lead Software Developer',
    period: '2023 – Present',
    location: 'Bushenyi, Uganda',
    highlight: true,
    bullets: [
      'Architected, launched, and scaled SmartSchool.ug, a production multi-tenant school ERP serving 15+ Primary and Secondary schools across Uganda.',
      'Engineered automated UNEB Primary, O-Level CBC, and A-Level (Old & New) grading calculators, instant QR-verified PDF report cards, bursar fee ledgers, Mobile Money tracking, and bulk SMS gateways.',
      'Built and shipped the official SmartSchool Android mobile app (React Native / Expo) with offline-capable marks entry, attendance, and in-app PDF exports.',
      'Delivered custom institutional websites, desktop/LAN administration systems, automated daily cloud backups, and on-site staff training across Western Uganda.',
    ],
  },
  {
    org: "King Solomon's College Kyatega",
    role: 'Teacher of Mathematics (O-Level & A-Level)',
    period: 'August 2025 – Present',
    location: 'Kyegegwa, Uganda',
    bullets: [
      'Deliver learner-centred O-Level and A-Level Mathematics lessons aligned with national curriculum and examination standards.',
      'Conduct continuous assessments, track learner performance analytics, and provide targeted academic support and exam preparation.',
      'Integrate digital learning resources into instruction and facilitate practical ICT and computer-based problem-solving activities.',
      'Provide learner mentorship and collaborate with departmental colleagues and school leadership on academic programmes.',
    ],
  },
  {
    org: 'Soma Secondary School',
    role: 'Assistant Teacher of Mathematics & Physics (O-Level & A-Level)',
    period: 'February 2025 – June 2025',
    location: 'Uganda',
    bullets: [
      'Planned and taught O-Level and A-Level Mathematics and Physics lessons using interactive, learner-centred teaching approaches.',
      'Assessed learner progress, supported practical Physics laboratory activities, and prepared candidates for national examinations.',
      'Integrated ICT and digital teaching aids to improve conceptual understanding and active classroom participation.',
    ],
  },
  {
    org: 'Nyakabanga Secondary School',
    role: 'Assistant Teacher of Mathematics & Physics (O-Level & A-Level)',
    period: 'February 2021 – August 2022',
    location: 'Uganda',
    bullets: [
      'Taught O-Level and A-Level Mathematics and Physics in alignment with the national secondary school curriculum.',
      'Facilitated practical Physics experiments, remedial coaching, and examination preparation for candidate classes.',
      'Collaborated with senior teachers and school administration to promote learner discipline and academic growth.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Science with Education (Physics & Mathematics)',
    school: 'Muni University, Uganda',
    period: '2022 – 2025',
    distinction: 'Second Class Honours (Upper Division)',
    note: 'Served as Class Coordinator (2022–2025) for the B.Sc. with Education cohort, representing students and assisting the Office of the Dean, Faculty of Education with academic coordination.',
  },
  {
    degree: 'Uganda Advanced Certificate of Education (UACE)',
    school: 'St. Kana Secondary School, Uganda',
    period: '2019 – 2020',
  },
  {
    degree: 'Uganda Certificate of Education (UCE)',
    school: 'Nyakabanga Secondary School, Uganda',
    period: '2015 – 2018',
  },
];

const REFEREES = [
  {
    name: 'Mr. Bonny Barinyenka G.K',
    role: 'Rtd. Headteacher, Nyakabanga Secondary School',
    phoneDisplay: '0772 467 775',
    tel: 'tel:+256772467775',
  },
  {
    name: 'Mrs. Bukirwa Joyce',
    role: 'Dean, Faculty of Education, Muni University',
    phoneDisplay: '0788 900 860',
    tel: 'tel:+256788900860',
  },
  {
    name: 'Mr. Taban Rashid',
    role: 'Headteacher, Soma Secondary School',
    phoneDisplay: '0774 815 179',
    tel: 'tel:+256774815179',
  },
  {
    name: 'Ms. Ninsiima Jolly',
    role: 'Headteacher, Nyakabanga Secondary School',
    phoneDisplay: '0772 906 716',
    tel: 'tel:+256772906716',
  },
];

export default function Portfolio() {
  const { routeUrl, assetUrl } = useRoutes();

  return (
    <MainLayout title="Mr. Anthony Yerindabo | Software Engineer & Educator Resume | AX Technologies Uganda">
      {/* HERO & EXECUTIVE HEADER */}
      <section className="relative -mt-[78px] pt-[108px] pb-12 sm:pt-[148px] sm:pb-20 overflow-x-clip bg-transparent border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, rgba(37,99,235,0) 70%)' }}
        />
        <div className="relative container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <FadeInUp immediate direction="right" className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-bold text-sky-300">
                <Sparkles className="h-3.5 w-3.5 text-[#F97316] shrink-0" />
                Full-Stack Software Engineer &bull; Mathematics &amp; Physics Educator
              </span>

              <h1 className="text-[32px] sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08]">
                Mr. Anthony <span className="text-sky-400">Yerindabo</span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Founder &amp; Lead Software Developer at <strong className="text-white">AX Technologies Uganda</strong> and Secondary School <strong className="text-white">Mathematics &amp; Physics Educator</strong> (B.Sc. with Education, Second Class Honours Upper Division, Muni University). Combining{' '}
                <strong className="text-white"><AnimatedCounter to={3} suffix="+" /> years of full-stack software engineering</strong> with real classroom &amp; UNEB curriculum expertise to build reliable cloud ERPs, Android apps, and institutional platforms.
              </p>

              {/* Quick Contact & Credential Chips */}
              <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400 shrink-0" /> Bushenyi / Kyegegwa, Uganda
                </span>
                <a href={SITE_INFO.primaryTel} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 hover:border-sky-400/40 hover:text-white transition-colors">
                  <Phone className="h-3.5 w-3.5 text-emerald-400 shrink-0" /> {SITE_INFO.primaryPhoneDisplay}
                </a>
                <a href="mailto:anthonyerindabo01@gmail.com" className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 hover:border-sky-400/40 hover:text-white transition-colors break-all sm:break-normal">
                  <Mail className="h-3.5 w-3.5 text-[#F97316] shrink-0" /> anthonyerindabo01@gmail.com
                </a>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5">
                  <IdCard className="h-3.5 w-3.5 text-sky-300 shrink-0" /> TMIS: 21021788440224
                </span>
              </div>

              {/* Primary Resume & Contact CTAs */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                <a
                  href={routeUrl('/resume/download')}
                  download="Anthony_Yerindabo_Resume.pdf"
                  className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(249,115,22,0.35)] transition-all hover:scale-[1.03]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
                <a
                  href={routeUrl('/resume')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-5 py-3 text-sm font-bold text-sky-200 hover:bg-sky-500/25 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  View A4 Resume
                </a>
                <Link
                  href={routeUrl('/contact')}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Discuss a Project <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeInUp>

            <FadeInUp immediate direction="left" delay={0.12} className="lg:col-span-5 flex flex-col items-center">
              <div className="ax-glass-card w-full max-w-[270px] sm:max-w-[350px] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3">
                <RevealImage
                  src={assetUrl('developer.jpg')}
                  alt="Mr. Anthony Yerindabo - Software Engineer & Educator"
                  containerClassName="rounded-xl sm:rounded-2xl border border-white/10"
                  className="w-full aspect-[4/4.4] object-cover object-top"
                />
                <div className="mt-2.5 sm:mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#050814]/90 border border-white/10 px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold text-white text-center">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open for Software &amp; International Education Roles</span>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* Executive Key Highlights Strip */}
          <StaggerGrid className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" stagger={0.07}>
            <StaggerItem>
              <div className="ax-glass-card rounded-2xl p-4 sm:p-5 h-full">
                <strong className="block font-display text-xl sm:text-2xl font-extrabold text-sky-400">
                  <AnimatedCounter to={3} suffix="+ Years" />
                </strong>
                <span className="mt-0.5 block text-xs text-slate-400">Production Software Engineering</span>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card rounded-2xl p-4 sm:p-5 h-full">
                <strong className="block font-display text-xl sm:text-2xl font-extrabold text-[#F97316]">
                  <AnimatedCounter to={15} suffix="+ Schools" />
                </strong>
                <span className="mt-0.5 block text-xs text-slate-400">Powered by SmartSchool.ug</span>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card rounded-2xl p-4 sm:p-5 h-full">
                <strong className="block font-display text-xl sm:text-2xl font-extrabold text-emerald-400">2nd Upper</strong>
                <span className="mt-0.5 block text-xs text-slate-400">B.Sc. Ed (Physics &amp; Math)</span>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="ax-glass-card rounded-2xl p-4 sm:p-5 h-full">
                <strong className="block font-display text-xl sm:text-2xl font-extrabold text-white">Full Stack</strong>
                <span className="mt-0.5 block text-xs text-slate-400">Web, Android &amp; Desktop Systems</span>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* TECHNICAL SKILLS, COMPETENCIES & LANGUAGES */}
      <section className="py-12 sm:py-20 bg-[#070C1B]/30 overflow-x-clip border-b border-white/10">
        <div className="container">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
              <Code2 className="h-3.5 w-3.5" /> Technical &amp; Professional Matrix
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white">Core Skills, Tech Stack &amp; Languages</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              End-to-end engineering capabilities paired with deep STEM education and scientific computing skills.
            </p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {SKILL_GROUPS.map((group) => {
              const GroupIcon = group.icon;
              return (
                <StaggerItem key={group.title}>
                  <div className="ax-glass-card h-full rounded-2xl p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${group.iconBg}`}>
                        <GroupIcon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className={`text-base sm:text-lg font-extrabold ${group.accent}`}>{group.title}</h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill.label}
                          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${group.badgeClass}`}
                        >
                          <SkillIcon id={skill.id} />
                          <span>{skill.label}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Languages & International Education Focus */}
          <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            <FadeInUp direction="right" className="lg:col-span-5">
              <div className="ax-glass-card h-full rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wider">
                  <Languages className="h-4 w-4" /> Spoken Languages
                </div>
                <div className="mt-4 space-y-3.5">
                  {LANGUAGES_LIST.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-white">{lang.name}</span>
                        <span className="text-slate-400 font-semibold">{lang.level}</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB]"
                          style={{ width: `${lang.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInUp>

            <FadeInUp direction="left" delay={0.08} className="lg:col-span-7">
              <div className="ax-glass-card h-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#F97316] text-xs font-bold uppercase tracking-wider">
                    <Globe className="h-4 w-4" /> Educational Technology &amp; Global Readiness
                  </div>
                  <h3 className="mt-2 text-lg sm:text-xl font-extrabold text-white">
                    Bridging Classroom Rigor &amp; Modern Software Engineering
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    Passionate about combining analytical Mathematics &amp; Physics instruction (ages 11–19, O-Level &amp; A-Level) with production educational technology to build data-driven assessment tools, inclusive digital learning workflows, and scalable institutional software systems.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Learner-Centred Pedagogy', 'Formative & Summative Analytics', 'ICT Problem Solving', 'Exam Preparation', 'Mentorship & Leadership'].map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE TIMELINE */}
      <section className="py-12 sm:py-20 bg-transparent overflow-x-clip border-b border-white/10">
        <div className="container">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
              <Briefcase className="h-3.5 w-3.5" /> Career Track Record
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white">Professional Experience</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Hands-on software engineering leadership alongside active secondary school Mathematics &amp; Physics teaching.
            </p>
          </FadeInUp>

          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5">
            {EXPERIENCE.map((item, idx) => (
              <FadeInUp key={`${item.org}-${item.period}`} delay={idx * 0.05} yOffset={24}>
                <article
                  className={`ax-glass-card rounded-2xl p-5 sm:p-7 border-l-4 ${
                    item.highlight ? 'border-l-[#F97316]' : 'border-l-sky-400'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">{item.org}</h3>
                      <div className="text-sm font-bold text-sky-400 mt-0.5">{item.role}</div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-200">
                        {item.period}
                      </span>
                      <span className="text-xs text-slate-400">{item.location}</span>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F97316] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SYSTEMS & WHAT I BUILD */}
      <section className="py-12 sm:py-20 bg-[#070C1B]/30 overflow-x-clip border-b border-white/10">
        <div className="container space-y-12">
          <div>
            <FadeInUp className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Featured Production Systems</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Real-world platforms architected, deployed, and maintained under AX Technologies Uganda.
              </p>
            </FadeInUp>

            <FadeInUp yOffset={24}>
              <div className="ax-glass-card grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center rounded-2xl sm:rounded-3xl p-4 sm:p-8">
                <div className="lg:col-span-7 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#050814]">
                  <RevealImage
                    src={assetUrl('images/smartschool-executive-dashboard.png')}
                    alt="SmartSchool executive dashboard showing attendance and school fee totals"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Flagship Multi-Tenant SaaS &amp; Android App</span>
                  <h3 className="text-xl sm:text-2xl font-extrabold">
                    <span className="text-[#3B82F6]">Smart</span><span className="text-[#EF4444]">School</span><span className="text-[#3B82F6]">.ug</span>
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Complete cloud school management ERP for Primary &amp; Secondary schools featuring automated UNEB/CBC &amp; A-Level report cards, continuous assessment, bursar fees &amp; Mobile Money tracking, SMS alerts, and an offline-capable Android app.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Laravel 12', 'MySQL Multi-Tenant', 'React Native', 'PDF + QR Engine', 'SMS & Mobile Money'].map((tech) => (
                      <span key={tech} className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link href={routeUrl('/systems/smartschool')} className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                    Explore SmartSchool.ug &rarr;
                  </Link>
                </div>
              </div>
            </FadeInUp>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CAPABILITIES.map((cap, idx) => (
              <StaggerItem key={cap.title}>
                <div className="ax-glass-card h-full overflow-hidden rounded-2xl">
                  <div className={cap.contain ? 'bg-gradient-to-br from-[#0F172A]/40 to-[#050814]/40 h-[230px] sm:h-auto sm:aspect-video flex items-center justify-center p-3' : 'bg-[#070B18]'}>
                    <RevealImage
                      src={assetUrl(cap.image)}
                      alt={cap.title}
                      delay={idx * 0.06}
                      transparentBg={!!cap.contain}
                      containerClassName={cap.contain ? 'h-full flex items-center justify-center' : 'w-full'}
                      className={
                        cap.contain
                          ? 'h-full max-w-full w-auto object-contain'
                          : cap.uiScreen
                            ? 'w-full h-auto sm:aspect-video object-contain sm:object-cover sm:object-top'
                            : 'aspect-[16/10] sm:aspect-video w-full object-cover object-top'
                      }
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="inline-block rounded-full bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 text-[11px] font-bold text-sky-300 mb-2">
                      {cap.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-white">{cap.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">{cap.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* EDUCATION, LEADERSHIP & REFEREES */}
      <section className="py-12 sm:py-20 bg-transparent overflow-x-clip">
        <div className="container space-y-12 sm:space-y-16">
          {/* Education & Leadership */}
          <div>
            <FadeInUp className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
                <GraduationCap className="h-3.5 w-3.5" /> Academic Foundation &amp; Leadership
              </span>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white">Education &amp; Credentials</h2>
            </FadeInUp>

            <div className="max-w-4xl mx-auto space-y-4">
              {EDUCATION.map((edu, idx) => (
                <FadeInUp key={edu.degree} delay={idx * 0.06} yOffset={20}>
                  <div className="ax-glass-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-white">{edu.degree}</h3>
                      <span className="inline-flex self-start sm:self-auto rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-200 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                      <span>{edu.school}</span>
                      {edu.distinction && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                          <Award className="h-3.5 w-3.5" /> {edu.distinction}
                        </span>
                      )}
                    </div>
                    {edu.note && (
                      <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <strong className="text-sky-300">Leadership:</strong> {edu.note}
                      </p>
                    )}
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          {/* Referees */}
          <div>
            <FadeInUp className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                <Users className="h-3.5 w-3.5" /> Professional References
              </span>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white">Verified Referees</h2>
            </FadeInUp>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {REFEREES.map((ref) => (
                <StaggerItem key={ref.name}>
                  <div className="ax-glass-card h-full rounded-2xl p-5 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-extrabold text-white">{ref.name}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-snug">{ref.role}</p>
                    </div>
                    <a
                      href={ref.tel}
                      className="inline-flex self-start items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-bold text-sky-300 hover:bg-sky-500/20 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" /> {ref.phoneDisplay}
                    </a>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Final Resume Download & Hire CTA */}
          <FadeInUp direction="scale" className="rounded-2xl sm:rounded-3xl ax-dark-banner border border-white/10 p-6 sm:p-12 text-center text-white shadow-xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold">Download My Resume or Start a Conversation</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Grab a clean, print-ready A4 PDF copy of my complete Curriculum Vitae, or get in touch directly to discuss a software system, website, Android app, or educational partnership.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3">
              <a
                href={routeUrl('/resume/download')}
                download="Anthony_Yerindabo_Resume.pdf"
                className="ax-btn-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03]"
              >
                <Download className="h-4 w-4" /> Download Resume (PDF)
              </a>
              <Link
                href={routeUrl('/contact')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sky-50 transition-all"
              >
                Send an Inquiry <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`${SITE_INFO.whatsappBase}?text=Hello%20Mr.%20Anthony%20Yerindabo,%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 px-6 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
}
