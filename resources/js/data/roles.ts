export type RoleCategoryId =
  | 'all'
  | 'leadership'
  | 'teaching'
  | 'finance_ops'
  | 'welfare_campus'
  | 'portals';

export type AccessLevel = 'full' | 'scoped' | 'view' | 'none';

export type ModuleKey =
  | 'academics'
  | 'finance'
  | 'attendance'
  | 'welfare'
  | 'operations'
  | 'portals';

export interface SystemRole {
  id: string;
  code: string;
  name: string;
  category: Exclude<RoleCategoryId, 'all'>;
  categoryLabel: string;
  scope: string;
  platforms: ('Web Portal' | 'Android App')[];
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
  moduleAccess: Record<ModuleKey, AccessLevel>;
}

export const MODULE_COLUMNS: { key: ModuleKey; label: string; short: string }[] = [
  { key: 'academics', label: 'Academics & Reports', short: 'Academics' },
  { key: 'finance', label: 'Finance & Payroll', short: 'Finance' },
  { key: 'attendance', label: 'Attendance & Conduct', short: 'Attendance' },
  { key: 'welfare', label: 'Welfare & Boarding', short: 'Welfare' },
  { key: 'operations', label: 'Stores & Estates', short: 'Operations' },
  { key: 'portals', label: 'Notices & Portals', short: 'Portals' },
];

export const ROLE_CATEGORIES: { id: RoleCategoryId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All Roles', shortLabel: 'All' },
  { id: 'leadership', label: 'Leadership & Admin', shortLabel: 'Leadership' },
  { id: 'teaching', label: 'Teaching Staff', shortLabel: 'Teaching' },
  { id: 'finance_ops', label: 'Finance & Ops', shortLabel: 'Finance & Ops' },
  { id: 'welfare_campus', label: 'Welfare & Campus', shortLabel: 'Welfare' },
  { id: 'portals', label: 'Parents & Learners', shortLabel: 'Portals' },
];

export const SYSTEM_ROLES: SystemRole[] = [
  // 1. Leadership & Administration
  {
    id: 'administrator',
    code: 'ADM-01',
    name: 'School Administrator',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    scope: 'School-Wide',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-blue-400/40',
    badgeBg: 'bg-blue-500/15',
    badgeText: 'text-blue-300',
    iconKey: 'shield',
    summary: 'Complete institutional setup, user roles, academic structure, and system audit controls.',
    capabilities: [
      'Configure academic terms, classes, streams, and school branding',
      'Create staff & parent accounts with granular role permissions',
      'Manage learner admissions, bulk imports, and class promotions',
      'Control SMS wallet, system logs, and official portal notices',
    ],
    moduleAccess: { academics: 'full', finance: 'full', attendance: 'full', welfare: 'full', operations: 'full', portals: 'full' },
  },
  {
    id: 'director',
    code: 'DIR-02',
    name: 'School Director / Proprietor',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    scope: 'Executive',
    platforms: ['Web Portal'],
    accent: 'border-indigo-400/40',
    badgeBg: 'bg-indigo-500/15',
    badgeText: 'text-indigo-300',
    iconKey: 'crown',
    summary: 'Executive visibility across collections, staffing, budgets, and academic trends with protected exam integrity.',
    capabilities: [
      'Monitor real-time fees collections, balances, income, and expenses',
      'Review school-wide learner enrollment and staff performance',
      'Approve budgets, requisitions, and institutional financial reports',
      'Audit academic analytics while keeping score entry strictly protected',
    ],
    moduleAccess: { academics: 'view', finance: 'full', attendance: 'view', welfare: 'view', operations: 'view', portals: 'full' },
  },
  {
    id: 'headteacher',
    code: 'HTR-03',
    name: 'Headteacher / Principal',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    scope: 'School-Wide',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-sky-400/40',
    badgeBg: 'bg-sky-500/15',
    badgeText: 'text-sky-300',
    iconKey: 'award',
    summary: 'End-to-end academic and operational supervision with official report card sign-off authority.',
    capabilities: [
      'Supervise academics, staff appraisals, and termly calendars',
      'Sign off official report cards with digital signature & school stamp',
      'Approve staff requisitions, leave requests, and disciplinary actions',
      'Broadcast official school notices and parent engagement summons',
    ],
    moduleAccess: { academics: 'full', finance: 'full', attendance: 'full', welfare: 'full', operations: 'full', portals: 'full' },
  },
  {
    id: 'deputy_headteacher',
    code: 'DHT-04',
    name: 'Deputy Headteacher',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    scope: 'School Oversight',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-cyan-400/40',
    badgeBg: 'bg-cyan-500/15',
    badgeText: 'text-cyan-300',
    iconKey: 'clipboard',
    summary: 'Daily campus supervision, staff duty rosters, discipline reviews, and classroom compliance.',
    capabilities: [
      'Coordinate staff duty rosters, attendance, and daily supervision',
      'Manage learner conduct reviews, discipline cases, and pass-outs',
      'Schedule termly school events and internal staff announcements',
      'Track academic progress, marksheets, and teacher compliance',
    ],
    moduleAccess: { academics: 'scoped', finance: 'none', attendance: 'full', welfare: 'full', operations: 'scoped', portals: 'full' },
  },
  {
    id: 'director_of_studies',
    code: 'DOS-05',
    name: 'Director of Studies (DOS)',
    category: 'leadership',
    categoryLabel: 'Leadership & Admin',
    scope: 'Academic Engine',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-orange-400/40',
    badgeBg: 'bg-orange-500/15',
    badgeText: 'text-orange-300',
    iconKey: 'graduation',
    summary: 'Command center for exams, UNEB/CBC/A-Level grading, marksheets, analytics, and bulk report cards.',
    capabilities: [
      'Configure exam sets, competencies, and UNEB/CBC/A-Level grading',
      'Manage automatic report comments and subject-teacher allocations',
      'Generate class marksheets, performance analytics, and bulk PDF reports',
      'Build timetables and monitor marks entry from Web & Android App',
    ],
    moduleAccess: { academics: 'full', finance: 'none', attendance: 'scoped', welfare: 'view', operations: 'none', portals: 'scoped' },
  },

  // 2. Teaching Staff
  {
    id: 'head_of_department',
    code: 'HOD-06',
    name: 'Head of Department (HoD)',
    category: 'teaching',
    categoryLabel: 'Teaching Staff',
    scope: 'Department',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-violet-400/40',
    badgeBg: 'bg-violet-500/15',
    badgeText: 'text-violet-300',
    iconKey: 'layers',
    summary: 'Departmental syllabus governance, scheme approvals, and subject performance tracking.',
    capabilities: [
      'Review and approve teacher schemes of work and lesson plans',
      'Monitor departmental subject marksheets and syllabus coverage',
      'Coordinate subject teachers, exams, and shared learning materials',
      'Submit departmental supply and teaching aid requisitions',
    ],
    moduleAccess: { academics: 'scoped', finance: 'none', attendance: 'scoped', welfare: 'none', operations: 'scoped', portals: 'scoped' },
  },
  {
    id: 'class_teacher',
    code: 'CTR-07',
    name: 'Class Teacher',
    category: 'teaching',
    categoryLabel: 'Teaching Staff',
    scope: 'Assigned Class',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-blue-400/40',
    badgeBg: 'bg-blue-500/15',
    badgeText: 'text-blue-300',
    iconKey: 'user-check',
    summary: 'Dedicated cohort management for an assigned class and stream from attendance to report cards.',
    capabilities: [
      'Take daily learner attendance and track punctuality trends',
      'Record class teacher remarks, values exhibited, and learner conduct',
      'Track termly learner requirements and assigned-class marksheets',
      'Generate report cards strictly for their assigned class cohort',
    ],
    moduleAccess: { academics: 'scoped', finance: 'none', attendance: 'full', welfare: 'scoped', operations: 'none', portals: 'scoped' },
  },
  {
    id: 'teacher',
    code: 'TCH-08',
    name: 'Subject Teacher',
    category: 'teaching',
    categoryLabel: 'Teaching Staff',
    scope: 'Assigned Subjects',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-teal-400/40',
    badgeBg: 'bg-teal-500/15',
    badgeText: 'text-teal-300',
    iconKey: 'book-open',
    summary: 'Streamlined score entry, marksheets, study materials, and classroom workflows on web & mobile.',
    capabilities: [
      'Enter exam scores, CBC competencies, and editable subject remarks',
      'View and export assigned subject marksheets to PDF (Web & App)',
      'Upload study notes, assignments, schemes of work, and virtual classes',
      'Record learner conduct and submit classroom supply requisitions',
    ],
    moduleAccess: { academics: 'scoped', finance: 'none', attendance: 'scoped', welfare: 'scoped', operations: 'scoped', portals: 'scoped' },
  },

  // 3. Finance & Operations
  {
    id: 'bursar',
    code: 'BUR-09',
    name: 'Bursar / Accounts',
    category: 'finance_ops',
    categoryLabel: 'Finance & Ops',
    scope: 'Finance & Payroll',
    platforms: ['Web Portal'],
    accent: 'border-emerald-400/40',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-300',
    iconKey: 'wallet',
    summary: 'Complete school accounting, fee structures, receipts, payroll, and bank reconciliation.',
    capabilities: [
      'Set termly fee structures, bursaries, and additional school charges',
      'Record fee payments, print instant receipts, and track arrears',
      'Manage vote-book budgets, expenses, requisitions, and bank reconciliations',
      'Process staff payroll/salaries and student pocket money wallets',
    ],
    moduleAccess: { academics: 'none', finance: 'full', attendance: 'none', welfare: 'none', operations: 'scoped', portals: 'scoped' },
  },
  {
    id: 'operations_manager',
    code: 'OPS-10',
    name: 'Operations Manager',
    category: 'finance_ops',
    categoryLabel: 'Finance & Ops',
    scope: 'Campus Operations',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-amber-400/40',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-300',
    iconKey: 'settings',
    summary: 'Unified operational command across stores, kitchen stock, transport fleet, and utilities.',
    capabilities: [
      'Oversee school stores, kitchen stock, and operational supplies',
      'Coordinate school shuttles, routes, drivers, and transport manifests',
      'Track operational expenses, utility bills, and requisition workflows',
      'Monitor cross-department stock and facility readiness reports',
    ],
    moduleAccess: { academics: 'none', finance: 'scoped', attendance: 'none', welfare: 'scoped', operations: 'full', portals: 'none' },
  },
  {
    id: 'store_manager',
    code: 'STR-11',
    name: 'Store Manager',
    category: 'finance_ops',
    categoryLabel: 'Finance & Ops',
    scope: 'Inventory Control',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-lime-400/40',
    badgeBg: 'bg-lime-500/15',
    badgeText: 'text-lime-300',
    iconKey: 'package',
    summary: 'Multi-store inventory ledgers, reorder alerts, supplier tracking, and stock issuance vouchers.',
    capabilities: [
      'Manage main, food, stationery, lab, and sports store locations',
      'Track stock levels, reorder alerts, and supplier delivery records',
      'Issue stock vouchers against approved department requisitions',
      'Generate stock valuation and reconciliation audit reports',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'none', welfare: 'none', operations: 'full', portals: 'none' },
  },
  {
    id: 'estates_manager',
    code: 'EST-12',
    name: 'Estates & Facilities Manager',
    category: 'finance_ops',
    categoryLabel: 'Finance & Ops',
    scope: 'Campus Assets',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-slate-400/40',
    badgeBg: 'bg-slate-500/20',
    badgeText: 'text-slate-200',
    iconKey: 'building',
    summary: 'Asset register, building maintenance orders, utilities tracking, and vendor inspections.',
    capabilities: [
      'Maintain the school buildings, furniture, and equipment register',
      'Log and track maintenance work orders and repair schedules',
      'Monitor campus electricity, water, and facility utility usage',
      'Manage contractor visits and facility inspection reports',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'none', welfare: 'none', operations: 'full', portals: 'none' },
  },

  // 4. Student Welfare, Boarding & Campus Services
  {
    id: 'dean',
    code: 'DEN-13',
    name: 'Dean of Students',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Student Welfare',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-rose-400/40',
    badgeBg: 'bg-rose-500/15',
    badgeText: 'text-rose-300',
    iconKey: 'scale',
    summary: 'Discipline governance, emergency incident tracking, pass-outs, and parent summons.',
    capabilities: [
      'Manage disciplinary cases, behavior categories, and incident logs',
      'Issue disciplinary summons with instant parent notifications',
      'Approve student pass-outs and oversee school uniform distribution',
      'Supervise student leadership and co-curricular welfare',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'full', welfare: 'full', operations: 'scoped', portals: 'scoped' },
  },
  {
    id: 'warden_matron',
    code: 'WRD-14',
    name: 'Warden & Matron',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Boarding Section',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-purple-400/40',
    badgeBg: 'bg-purple-500/15',
    badgeText: 'text-purple-300',
    iconKey: 'bed',
    summary: 'Dormitory allocation registers, boarding roll calls, and resident learner care.',
    capabilities: [
      'Assign boarding learners to dormitories, wings, and bed spaces',
      'Conduct evening/morning dormitory roll calls and inspections',
      'Log boarding welfare reports and dormitory supply requests',
      'Print official dormitory rosters and allocation registers',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'scoped', welfare: 'full', operations: 'scoped', portals: 'none' },
  },
  {
    id: 'senior_man_woman',
    code: 'SMW-15',
    name: 'Senior Man & Senior Woman',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Counseling',
    platforms: ['Web Portal'],
    accent: 'border-pink-400/40',
    badgeBg: 'bg-pink-500/15',
    badgeText: 'text-pink-300',
    iconKey: 'heart-handshake',
    summary: 'Confidential student guidance, counseling logs, and mentorship follow-ups.',
    capabilities: [
      'Record guidance and counseling sessions securely',
      'Track learner mentorship plans and welfare follow-ups',
      'Coordinate with parents and leadership on student support needs',
      'Monitor student well-being across boys and girls sections',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'view', welfare: 'full', operations: 'none', portals: 'scoped' },
  },
  {
    id: 'nurse',
    code: 'NRS-16',
    name: 'School Nurse (Sick Bay)',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Health Clinic',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-red-400/40',
    badgeBg: 'bg-red-500/15',
    badgeText: 'text-red-300',
    iconKey: 'stethoscope',
    summary: 'Clinic triage, learner health histories, medicine stock, and parent medical alerts.',
    capabilities: [
      'Log learner sick-bay visits, diagnoses, and treatments',
      'Track learner medical allergies and chronic health alerts',
      'Manage clinic drug stock, dispensing, and restock requests',
      'Notify parents promptly on clinic admissions or referrals',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'none', welfare: 'full', operations: 'scoped', portals: 'scoped' },
  },
  {
    id: 'librarian',
    code: 'LIB-17',
    name: 'School Librarian',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Library',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-amber-400/40',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-300',
    iconKey: 'library',
    summary: 'Book catalogue management, borrowing circulation, and overdue clearance.',
    capabilities: [
      'Catalogue textbooks, readers, and reference books by title/ISBN',
      'Issue books to learners and staff with due-date tracking',
      'Monitor overdue returns, lost books, and clearance status',
      'Track library stock counts across classes and subjects',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'none', welfare: 'scoped', operations: 'full', portals: 'none' },
  },
  {
    id: 'lab_attendant',
    code: 'LAB-18',
    name: 'Lab Attendant',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Science Labs',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-cyan-400/40',
    badgeBg: 'bg-cyan-500/15',
    badgeText: 'text-cyan-300',
    iconKey: 'flask',
    summary: 'Science laboratory equipment, chemicals inventory, practical schedules, and safety logs.',
    capabilities: [
      'Maintain inventory of lab chemicals, glassware, and apparatus',
      'Schedule practical sessions and track equipment issuance',
      'Log lab breakages, consumables usage, and safety checks',
      'Submit laboratory restock requisitions directly to stores',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'none', welfare: 'none', operations: 'full', portals: 'none' },
  },
  {
    id: 'cook',
    code: 'KTC-19',
    name: 'Cook / Kitchen Manager',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Catering & Meals',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-orange-400/40',
    badgeBg: 'bg-orange-500/15',
    badgeText: 'text-orange-300',
    iconKey: 'utensils',
    summary: 'Daily meal planning, kitchen ration requisitions, and food stock consumption.',
    capabilities: [
      'Plan daily and weekly student meal schedules and menus',
      'Request food rations from the store and log daily usage',
      'Track kitchen stock balances and wastage minimization',
      'Coordinate boarding and day scholar meal counts',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'none', welfare: 'scoped', operations: 'full', portals: 'none' },
  },
  {
    id: 'security_guard',
    code: 'SEC-20',
    name: 'Security Guard (Gate)',
    category: 'welfare_campus',
    categoryLabel: 'Welfare & Campus',
    scope: 'Gate Control',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-slate-400/40',
    badgeBg: 'bg-slate-500/20',
    badgeText: 'text-slate-200',
    iconKey: 'scan-line',
    summary: 'QR student pass-out scanning, visitor registers, and campus gate security.',
    capabilities: [
      'Scan and verify official QR student pass-outs before gate exit',
      'Log visitor check-ins, IDs, purpose of visit, and sign-outs',
      'Record staff gate arrival/departure and vehicle entry logs',
      'Report campus security incidents directly to leadership',
    ],
    moduleAccess: { academics: 'none', finance: 'none', attendance: 'scoped', welfare: 'scoped', operations: 'scoped', portals: 'none' },
  },

  // 5. Parents & Learners
  {
    id: 'parent',
    code: 'PAR-21',
    name: 'Parent / Guardian',
    category: 'portals',
    categoryLabel: 'Parents & Learners',
    scope: 'Family Portal',
    platforms: ['Web Portal', 'Android App'],
    accent: 'border-emerald-400/40',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-300',
    iconKey: 'users',
    summary: 'Real-time mobile & web access to every child’s results, fees, attendance, and notices.',
    capabilities: [
      'View termly performance analytics and download A4 PDF report cards',
      'Check fees balances, payment history, and official receipts',
      'Receive attendance alerts, disciplinary summons, and school notices',
      'View uploaded study notes, assignments, and term calendars in-app',
    ],
    moduleAccess: { academics: 'view', finance: 'view', attendance: 'view', welfare: 'view', operations: 'none', portals: 'full' },
  },
  {
    id: 'student_secondary',
    code: 'STD-22',
    name: 'Student Portal (Secondary)',
    category: 'portals',
    categoryLabel: 'Parents & Learners',
    scope: 'Self-Service',
    platforms: ['Web Portal'],
    accent: 'border-blue-400/40',
    badgeBg: 'bg-blue-500/15',
    badgeText: 'text-blue-300',
    iconKey: 'backpack',
    summary: 'Dedicated O-Level & A-Level student workspace for results, notes, and timetables.',
    capabilities: [
      'View personal termly exam results and official report cards',
      'Access class timetables, assignments, and teacher study notes',
      'Check personal attendance history and school announcements',
      'Stay updated on term events and academic requirements',
    ],
    moduleAccess: { academics: 'view', finance: 'none', attendance: 'view', welfare: 'none', operations: 'none', portals: 'full' },
  },
];
