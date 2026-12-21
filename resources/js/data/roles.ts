export type RoleCategoryId =
  | 'all'
  | 'leadership'
  | 'teaching'
  | 'finance_ops'
  | 'welfare_campus'
  | 'portals';

export interface SystemRole {
  id: string;
  name: string;
  category: Exclude<RoleCategoryId, 'all'>;
  categoryLabel: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  iconKey:
    | 'shield'
    | 'crown'
    | 'award'
    | 'clipboard'
    | 'graduation'
    | 'layers'
    | 'user-check'
    | 'book-open'
    | 'wallet'
    | 'settings'
    | 'package'
    | 'building'
    | 'scale'
    | 'bed'
    | 'heart-handshake'
    | 'stethoscope'
    | 'library'
    | 'flask'
    | 'utensils'
    | 'scan-line'
    | 'users'
    | 'backpack';
  summary: string;
  capabilities: string[];
}

export const ROLE_CATEGORIES: { id: RoleCategoryId; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'leadership', label: 'Leadership & Admin' },
  { id: 'teaching', label: 'Teaching Staff' },
  { id: 'finance_ops', label: 'Finance & Operations' },
  { id: 'welfare_campus', label: 'Welfare & Campus' },
  { id: 'portals', label: 'Parents & Learners' },
];

export const SYSTEM_ROLES: SystemRole[] = [
  // 1. Leadership & Administration
  {
    id: 'administrator',
    name: 'School Administrator',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    accent: 'border-blue-200',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-[#0B4FB8]',
    iconKey: 'shield',
    summary: 'Complete school setup, user permissions, and system configuration.',
    capabilities: [
      'Configure academic terms, classes, streams, and school branding',
      'Create staff & parent accounts with role-based permissions',
      'Manage learner admissions, bulk imports, and class promotions',
      'Control SMS wallet, system logs, and official portal notices',
    ],
  },
  {
    id: 'director',
    name: 'School Director / Proprietor',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    accent: 'border-indigo-200',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-700',
    iconKey: 'crown',
    summary: 'Executive oversight across finances, staffing, and academic trends.',
    capabilities: [
      'Monitor real-time fees collections, balances, income, and expenses',
      'Review school-wide learner enrollment and staff performance',
      'Approve budgets, requisitions, and institutional reports',
      'Audit academic analytics while keeping score entry protected',
    ],
  },
  {
    id: 'headteacher',
    name: 'Headteacher / Principal',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    accent: 'border-sky-200',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-700',
    iconKey: 'award',
    summary: 'Full academic and administrative leadership across the school.',
    capabilities: [
      'Supervise academics, staff appraisals, and termly calendars',
      'Sign off official report cards with digital signature & school stamp',
      'Approve staff requisitions, leave requests, and disciplinary actions',
      'Send official school notices and parent summons',
    ],
  },
  {
    id: 'deputy_headteacher',
    name: 'Deputy Headteacher',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    accent: 'border-cyan-200',
    badgeBg: 'bg-cyan-50',
    badgeText: 'text-cyan-700',
    iconKey: 'clipboard',
    summary: 'Daily school operations, staff rosters, and student oversight.',
    capabilities: [
      'Coordinate staff duty rosters, attendance, and daily supervision',
      'Manage learner conduct reviews, discipline cases, and pass-outs',
      'Schedule termly school events and internal staff announcements',
      'Track academic progress and classroom compliance',
    ],
  },
  {
    id: 'director_of_studies',
    name: 'Director of Studies (DOS)',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    accent: 'border-orange-200',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-700',
    iconKey: 'graduation',
    summary: 'End-to-end curriculum, exams, grading, and report cards control.',
    capabilities: [
      'Configure exam sets, competencies, and UNEB/CBC/A-Level grading',
      'Manage automatic report comments and subject allocations',
      'Generate class marksheets, performance analytics, and bulk PDF reports',
      'Build timetables and track teacher marks entry (Web & Android App)',
    ],
  },

  // 2. Teaching Staff
  {
    id: 'head_of_department',
    name: 'Head of Department (HoD)',
    category: 'teaching',
    categoryLabel: 'Teaching Staff',
    accent: 'border-violet-200',
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-700',
    iconKey: 'layers',
    summary: 'Departmental subject coordination and instructional quality.',
    capabilities: [
      'Review and approve teacher schemes of work and lesson plans',
      'Monitor departmental subject marksheets and syllabus coverage',
      'Coordinate subject teachers, exams, and learning materials',
      'Submit departmental supply and teaching aid requisitions',
    ],
  },
  {
    id: 'class_teacher',
    name: 'Class Teacher',
    category: 'teaching',
    categoryLabel: 'Teaching Staff',
    accent: 'border-blue-200',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-700',
    iconKey: 'user-check',
    summary: 'Dedicated management of an assigned class and stream cohort.',
    capabilities: [
      'Take daily learner attendance and monitor punctuality',
      'Record class teacher remarks, values exhibited, and learner conduct',
      'Track termly learner requirements and assigned-class marksheets',
      'Generate report cards for their assigned class',
    ],
  },
  {
    id: 'teacher',
    name: 'Subject Teacher',
    category: 'teaching',
    categoryLabel: 'Teaching Staff',
    accent: 'border-teal-200',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-700',
    iconKey: 'book-open',
    summary: 'Focused classroom teaching, marks entry, and learning resources.',
    capabilities: [
      'Enter exam scores, CBC competencies, and editable subject remarks',
      'View and export assigned subject marksheets to PDF (Web & App)',
      'Upload study notes, assignments, schemes of work, and virtual classes',
      'Record learner conduct and submit classroom supply requisitions',
    ],
  },

  // 3. Finance & Operations
  {
    id: 'bursar',
    name: 'Bursar / Accounts',
    category: 'finance_ops',
    categoryLabel: 'Finance & Operations',
    accent: 'border-emerald-200',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    iconKey: 'wallet',
    summary: 'Complete school financial accounting, fees, and payroll.',
    capabilities: [
      'Set termly fee structures, bursaries, and additional fees',
      'Record fee payments, print instant receipts, and track balances',
      'Manage budgets, expenses, requisitions, and bank reconciliations',
      'Process staff payroll/salaries and student pocket money wallets',
    ],
  },
  {
    id: 'operations_manager',
    name: 'Operations Manager',
    category: 'finance_ops',
    categoryLabel: 'Finance & Operations',
    accent: 'border-amber-200',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-700',
    iconKey: 'settings',
    summary: 'Non-academic operations across stores, kitchen, transport, and utilities.',
    capabilities: [
      'Oversee school stores, kitchen stock, and operational supplies',
      'Coordinate school shuttles, routes, drivers, and transport manifests',
      'Track operational expenses, utility bills, and requisition workflows',
      'Monitor cross-department stock and service reports',
    ],
  },
  {
    id: 'store_manager',
    name: 'Store Manager',
    category: 'finance_ops',
    categoryLabel: 'Finance & Operations',
    accent: 'border-lime-200',
    badgeBg: 'bg-lime-50',
    badgeText: 'text-lime-700',
    iconKey: 'package',
    summary: 'Multi-store inventory control and stock accountability.',
    capabilities: [
      'Manage main, food, stationery, lab, and sports store locations',
      'Track stock levels, reorder alerts, and supplier delivery records',
      'Issue stock vouchers against approved department requisitions',
      'Generate stock valuation and reconciliation reports',
    ],
  },
  {
    id: 'estates_manager',
    name: 'Estates & Facilities Manager',
    category: 'finance_ops',
    categoryLabel: 'Finance & Operations',
    accent: 'border-slate-300',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    iconKey: 'building',
    summary: 'Campus buildings, assets, utilities, and preventive maintenance.',
    capabilities: [
      'Maintain the school buildings, furniture, and equipment register',
      'Log and track maintenance work orders and repair schedules',
      'Monitor campus electricity, water, and facility utility usage',
      'Manage contractor visits and facility inspection reports',
    ],
  },

  // 4. Student Welfare, Boarding & Campus Services
  {
    id: 'dean',
    name: 'Dean of Students',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-rose-200',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-700',
    iconKey: 'scale',
    summary: 'Student discipline, welfare, uniforms, and parent engagement.',
    capabilities: [
      'Manage disciplinary cases, behavior categories, and incident logs',
      'Issue disciplinary summons with instant parent notifications',
      'Approve student pass-outs and monitor school uniform issuance',
      'Oversee student leadership and co-curricular welfare',
    ],
  },
  {
    id: 'warden_matron',
    name: 'Warden & Matron',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-purple-200',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-700',
    iconKey: 'bed',
    summary: 'Boarding section supervision and dormitory welfare.',
    capabilities: [
      'Assign boarding learners to dormitories, wings, and bed spaces',
      'Conduct evening/morning dormitory roll calls and inspections',
      'Log boarding welfare reports and dormitory supply requests',
      'Print official dormitory rosters and allocation registers',
    ],
  },
  {
    id: 'senior_man_woman',
    name: 'Senior Man & Senior Woman',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-pink-200',
    badgeBg: 'bg-pink-50',
    badgeText: 'text-pink-700',
    iconKey: 'heart-handshake',
    summary: 'Guidance, counseling, and confidential learner mentorship.',
    capabilities: [
      'Record guidance and counseling sessions securely',
      'Track learner mentorship plans and welfare follow-ups',
      'Coordinate with parents and leadership on student support needs',
      'Monitor student well-being across boys and girls sections',
    ],
  },
  {
    id: 'nurse',
    name: 'School Nurse (Sick Bay)',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-red-200',
    badgeBg: 'bg-red-50',
    badgeText: 'text-red-700',
    iconKey: 'stethoscope',
    summary: 'School clinic triage, treatments, and medicine inventory.',
    capabilities: [
      'Log learner sick-bay visits, diagnoses, and treatments',
      'Track learner medical allergies and chronic health alerts',
      'Manage clinic drug stock, dispensing, and restock requests',
      'Notify parents promptly on clinic admissions or referrals',
    ],
  },
  {
    id: 'librarian',
    name: 'School Librarian',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-amber-200',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    iconKey: 'library',
    summary: 'Book cataloguing, borrowing, and overdue tracking.',
    capabilities: [
      'Catalogue textbooks, readers, and reference books by title/ISBN',
      'Issue books to learners and staff with due-date tracking',
      'Monitor overdue returns, lost books, and clearance status',
      'Track library stock counts across classes and subjects',
    ],
  },
  {
    id: 'lab_attendant',
    name: 'Lab Attendant',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-cyan-200',
    badgeBg: 'bg-cyan-50',
    badgeText: 'text-cyan-800',
    iconKey: 'flask',
    summary: 'Science laboratory apparatus, chemicals, and practical schedules.',
    capabilities: [
      'Maintain inventory of lab chemicals, glassware, and apparatus',
      'Schedule practical sessions and track equipment issuance',
      'Log lab breakages, consumables usage, and safety checks',
      'Submit laboratory restock requisitions to stores',
    ],
  },
  {
    id: 'cook',
    name: 'Cook / Kitchen Manager',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-orange-200',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-800',
    iconKey: 'utensils',
    summary: 'Daily school meals, kitchen stock requests, and consumption logs.',
    capabilities: [
      'Plan daily and weekly student meal schedules and menus',
      'Request food rations from the store and log daily usage',
      'Track kitchen stock balances and wastage minimization',
      'Coordinate boarding and day scholar meal counts',
    ],
  },
  {
    id: 'security_guard',
    name: 'Security Guard (Gate)',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    accent: 'border-slate-300',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-800',
    iconKey: 'scan-line',
    summary: 'Gate security, visitor logs, and digital pass-out verification.',
    capabilities: [
      'Scan and verify official QR student pass-outs before gate exit',
      'Log visitor check-ins, IDs, purpose of visit, and sign-outs',
      'Record staff gate arrival/departure and vehicle entry logs',
      'Report campus security incidents directly to leadership',
    ],
  },

  // 5. Parents & Learners
  {
    id: 'parent',
    name: 'Parent / Guardian',
    category: 'portals',
    categoryLabel: 'Parents & Learners',
    accent: 'border-emerald-200',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    iconKey: 'users',
    summary: 'Real-time mobile app & web portal for tracking every child.',
    capabilities: [
      'View termly performance analytics and download A4 PDF report cards',
      'Check fees balances, payment history, and official receipts',
      'Receive attendance alerts, disciplinary summons, and school notices',
      'View uploaded study notes, assignments, and term calendars in-app',
    ],
  },
  {
    id: 'student_secondary',
    name: 'Student Portal (Secondary)',
    category: 'portals',
    categoryLabel: 'Parents & Learners',
    accent: 'border-blue-200',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-[#0B4FB8]',
    iconKey: 'backpack',
    summary: 'Self-service learning & results portal for O-Level & A-Level students.',
    capabilities: [
      'View personal termly exam results and official report cards',
      'Access class timetables, assignments, and teacher study notes',
      'Check personal attendance history and school announcements',
      'Stay updated on term events and academic requirements',
    ],
  },
];
