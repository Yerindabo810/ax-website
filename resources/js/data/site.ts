export const SITE_INFO = {
  company: 'AX Technologies Uganda',
  tagline: 'Web Application Development & Enterprise Software Systems',
  location: 'Bushenyi, Western Uganda',
  supportEmail: 'support@axtechnologies.net',
  infoEmail: 'info@axtechnologies.net',
  gmailEmail: 'axtechnologiesug@gmail.com',
  primaryPhone: '+256 772 651 444',
  primaryPhoneDisplay: '0772 651 444',
  primaryTel: 'tel:+256772651444',
  secondaryPhone: '+256 740 233 225',
  secondaryPhoneDisplay: '0740 233 225',
  secondaryTel: 'tel:+256740233225',
  whatsappBase: 'https://wa.me/256772651444',
  founderName: 'Mr. Anthony Yerindabo',
  founderRole: 'Founder & Lead Software Developer',
  socials: {
    tiktok: {
      label: 'TikTok',
      handle: '@axtechnologiesuganda',
      href: 'https://www.tiktok.com/@axtechnologiesuganda',
    },
    twitter: {
      label: 'X (Twitter)',
      handle: '@axtechug',
      href: 'https://x.com/axtechug',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'Anthony Yerindabo',
      href: 'https://www.linkedin.com/in/anthony-yerindabo-5b7832302',
    },
    whatsapp: {
      label: 'WhatsApp Channel',
      handle: 'WhatsApp Channel',
      href: 'https://whatsapp.com/channel/0029VbDAIUF05MUccQkYZ93t',
    },
  },
};

export interface NavSubItem {
  label: string;
  description: string;
  href: string;
  badge?: string;
  external?: boolean;
  iconName:
    | 'graduation'
    | 'school'
    | 'layers'
    | 'code'
    | 'smartphone'
    | 'globe'
    | 'handshake'
    | 'user'
    | 'download'
    | 'building'
    | 'book'
    | 'external';
}

export const NAV_PRODUCTS: NavSubItem[] = [
  {
    label: 'SmartSchool.ug',
    description: 'Primary & Secondary ERP, UNEB CBC grading & report cards',
    href: '/systems/smartschool',
    badge: 'Flagship',
    iconName: 'graduation',
  },
  {
    label: 'Open Books Uganda',
    description: 'Free online digital library & Ugandan curriculum textbooks',
    href: 'https://ebooks.axtechnologies.net',
    badge: 'Free Library',
    external: true,
    iconName: 'book',
  },
  {
    label: 'All Systems & Solutions',
    description: 'SmartSchool.ug, Open Books Uganda & custom software engineering',
    href: '/systems',
    iconName: 'layers',
  },
];

export const NAV_SERVICES: NavSubItem[] = [
  {
    label: 'Custom Web Applications',
    description: 'Tailored multi-tenant cloud systems, portals & automation APIs',
    href: '/services#web-apps',
    iconName: 'code',
  },
  {
    label: 'Android & Mobile Apps',
    description: 'Field & staff mobile companions with offline synchronization',
    href: '/services#mobile-apps',
    iconName: 'smartphone',
  },
  {
    label: 'Institutional Websites',
    description: 'High-speed, SEO-ready websites built for schools & enterprises',
    href: '/services#websites',
    iconName: 'globe',
  },
  {
    label: 'Partnerships & Idea Lab',
    description: 'Got an idea? Bring it to life or partner across Uganda',
    href: '/services#partnerships',
    iconName: 'handshake',
  },
];

export const NAV_ABOUT: NavSubItem[] = [
  {
    label: 'About AX Technologies',
    description: 'Our story, engineering principles & partner network in Uganda',
    href: '/about',
    iconName: 'building',
  },
  {
    label: 'Founder & Developer',
    description: 'Mr. Anthony Yerindabo — Credentials & featured projects',
    href: '/portfolio',
    iconName: 'user',
  },
  {
    label: 'Downloads & Brochures',
    description: 'Official SmartSchool Android APK & printable company flyer',
    href: '/downloads',
    iconName: 'download',
  },
];

export const CLIENT_PORTALS: NavSubItem[] = [
  {
    label: 'SmartSchool.ug Portal',
    description: 'school.axtechnologies.net',
    href: 'https://school.axtechnologies.net/',
    external: true,
    iconName: 'graduation',
  },
  {
    label: 'Open Books Uganda',
    description: 'ebooks.axtechnologies.net',
    href: 'https://ebooks.axtechnologies.net',
    external: true,
    iconName: 'book',
  },
];

export const PARTNER_LOGOS = [
  { src: 'school-logos/ebenezer.png', alt: 'Ebenezer School Partner' },
  { src: 'school-logos/home_logo.png', alt: 'Partner School Logo' },
  { src: 'school-logos/idiwa.png', alt: 'Idiwa School Partner' },
  { src: 'school-logos/kigarama.png', alt: 'Kigarama School Partner' },
  { src: 'school-logos/logo-removebg-preview.png', alt: 'Partner Institution' },
  { src: 'school-logos/logo1.png', alt: 'Partner School' },
  { src: 'school-logos/paluda%20(1).png', alt: 'Paluda School Partner' },
  { src: 'school-logos/school_772651001_1774821719.png', alt: 'Ugandan Partner School' },
  { src: 'school-logos/soma%20Secondary%20School.png', alt: 'Soma Secondary School' },
];

export interface SmartSchoolTier {
  id: string;
  tag: string;
  name: string;
  capacity: string;
  minStudents: number;
  maxStudents: number;
  price: string;
  period: string;
  summary: string;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
}

export const SMARTSCHOOL_TIERS: SmartSchoolTier[] = [
  {
    id: 'starter',
    tag: 'Free Starter',
    name: 'Starter Tier',
    capacity: '0 – 50 Students',
    minStudents: 0,
    maxStudents: 50,
    price: 'Free',
    period: '(UGX 0)',
    summary: 'For small or newly registered schools.',
    features: [
      'Dedicated school portal',
      'Custom school web address',
      'Student attendance & records',
      'Basic marks & report cards',
    ],
    ctaLabel: 'Enroll Starter',
  },
  {
    id: 'basic',
    tag: 'Tier 2',
    name: 'Basic Tier',
    capacity: '51 – 100 Students',
    minStudents: 51,
    maxStudents: 100,
    price: 'UGX 200,000',
    period: '/ year',
    summary: 'For growing community and small private primary schools.',
    features: [
      'Everything in Starter Tier',
      'Full Academics & Report Cards suite',
      'Termly fees tracking & printable receipts',
      '90-day post-activation grace window',
    ],
    ctaLabel: 'Select Basic',
  },
  {
    id: 'standard',
    tag: 'Tier 3',
    name: 'Standard Tier',
    capacity: '101 – 250 Students',
    minStudents: 101,
    maxStudents: 250,
    price: 'UGX 350,000',
    period: '/ year',
    summary: 'Standard primary and secondary schools across Uganda.',
    features: [
      'Everything in Basic Tier',
      'New CBC Lower Secondary grading engine',
      'Formative & Summative Score Cards with QR',
      'Bursar analytics & daily collections inflow',
      'Bulk SMS communication wallet',
    ],
    ctaLabel: 'Select Standard',
  },
  {
    id: 'growth',
    tag: 'Tier 4',
    name: 'Growth Tier',
    capacity: '251 – 400 Students',
    minStudents: 251,
    maxStudents: 400,
    price: 'UGX 450,000',
    period: '/ year',
    summary: 'Mid-sized established educational institutions.',
    features: [
      'Everything in Standard Tier',
      'Multi-stream performance analysis',
      'Store inventory & uniforms distribution',
      'Digital Library book circulation',
    ],
    ctaLabel: 'Select Growth',
  },
  {
    id: 'advanced',
    tag: 'Tier 5 • Recommended',
    name: 'Advanced Tier',
    capacity: '401 – 700 Students',
    minStudents: 401,
    maxStudents: 700,
    price: 'UGX 600,000',
    period: '/ year',
    summary: 'Large secondary and comprehensive colleges.',
    features: [
      'Everything in Growth Tier',
      'A-Level Subject Combinations & Electives',
      'Sick bay & Health Center records',
      'Bank reconciliation & Vote book budget',
    ],
    featured: true,
    ctaLabel: 'Select Advanced',
  },
  {
    id: 'premium',
    tag: 'Tier 6',
    name: 'Premium Tier',
    capacity: '701 – 1,000 Students',
    minStudents: 701,
    maxStudents: 1000,
    price: 'UGX 800,000',
    period: '/ year',
    summary: 'High-capacity institutions & top boarding schools.',
    features: [
      'Everything in Advanced Tier',
      'School Shuttle & Fleet route manifests',
      'Priority phone technical support',
      'Automated daily off-site cloud backups',
    ],
    ctaLabel: 'Select Premium',
  },
  {
    id: 'enterprise',
    tag: 'Tier 7 • Enterprise',
    name: 'Enterprise Tier',
    capacity: '1,000+ Students',
    minStudents: 1001,
    maxStudents: 5000,
    price: 'UGX 1,200,000',
    period: '/ year',
    summary: 'Major institutional campuses with over 1,000 learners.',
    features: [
      'Unlimited student enrollment capacity',
      'Dedicated server allocation & backups',
      'Dedicated Account Manager in Bushenyi',
      'Free on-site staff and bursar onboarding',
    ],
    ctaLabel: 'Select Enterprise',
  },
];

export const GALLERY_SCREENS: Array<{
  src: string;
  title: string;
  label: string;
  badge: string;
  note: string;
  contain?: boolean;
}> = [
  {
    src: 'images/smartschool-executive-dashboard.png',
    title: 'SmartSchool.ug — Academic & Fees Dashboard',
    label: 'SmartSchool Dashboard',
    badge: 'Live in Schools',
    note: 'Real-time overview of enrollment, attendance, and school fee collections.',
  },
  {
    src: 'images/smartschool-report-card-student.jpg',
    title: 'SmartSchool.ug — Student Holding Official CBC Report Card',
    label: 'Official Report Cards',
    badge: 'UNEB Ready',
    note: 'Instant Primary, O-Level CBC, and A-Level PDF report cards with verification QR codes.',
    contain: true,
  },
  {
    src: 'images/smartschool-fees-finance.png',
    title: 'SmartSchool.ug — Fees Recording & Billing Ledger',
    label: 'Fees & Billing Screen',
    badge: 'Bursar Ledger',
    note: 'Track student payments, print receipts, and monitor termly balances effortlessly.',
  },
  {
    src: 'images/smartschool-mobile-framed.png',
    title: 'SmartSchool Android App — Full Framed Mobile Interface',
    label: 'SmartSchool Android App',
    badge: 'Android APK',
    note: 'Fast Android app for parents, teachers, and school leaders with live results, marks, and instant notices.',
    contain: true,
  },
  {
    src: 'images/school-websites-showcase.jpg',
    title: 'Modern School & Institutional Websites',
    label: 'School Websites',
    badge: 'Custom Design',
    note: 'Professional websites tailored for Ugandan schools and growing organizations.',
  },
  {
    src: 'images/custom-software-devices.jpg',
    title: 'Custom Web Portals & Software Systems',
    label: 'Custom Web & Portal Systems',
    badge: 'Custom Built',
    note: 'Bespoke web applications and management portals built around your workflow.',
  },
];
