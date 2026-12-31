import { MainLayout } from '@/Layouts/MainLayout';
import { SITE_INFO } from '@/data/site';

const SECTIONS = [
  { id: 'sec-1', label: '1. Principles of Data Protection' },
  { id: 'sec-2', label: '2. Categories of Information' },
  { id: 'sec-3', label: '3. Architectural Isolation' },
  { id: 'sec-4', label: '4. Third-Party Gateways' },
  { id: 'sec-5', label: '5. Data Subject Rights' },
  { id: 'sec-6', label: '6. Children’s Educational Privacy' },
  { id: 'sec-7', label: '7. Breach Protocol' },
  { id: 'sec-8', label: '8. Data Protection Officer' },
];

export default function PrivacyPolicy() {
  return (
    <MainLayout
      title="Privacy Policy | AX Technologies Uganda"
      whatsappMessage="Hello AX Technologies Uganda, I have an inquiry regarding your Privacy Policy."
    >
      <section className="ax-page-hero overflow-x-clip">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-blue-700">
            Uganda DPPA 2019 Compliant &bull; Version 2.4
          </span>
          <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-slate-950">Privacy Policy</h1>
          <p className="mt-3 text-slate-700 text-xs sm:text-base">
            Effective Date: October 2026 &bull; AX Technologies Uganda, Bushenyi
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-transparent overflow-x-clip">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-3 sticky top-24 ax-panel rounded-2xl p-5 shadow-sm">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-3">On This Page</div>
              <nav className="space-y-1.5">
                {SECTIONS.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                    {s.label}
                  </a>
                ))}
              </nav>
            </aside>

            <article className="lg:col-span-9 ax-panel rounded-2xl sm:rounded-3xl p-5 sm:p-10 shadow-sm space-y-5 sm:space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed break-words">
              <p>
                At <strong className="text-slate-950">AX Technologies Uganda</strong> ("we", "us", "our", or "the Company"), operating from Bushenyi, Western Uganda, we hold the privacy, integrity, and confidentiality of our clients, institutional partners, staff, students, and consumers in the highest regard. This Privacy Policy outlines the standards, procedures, and legal safeguards governed by the <strong className="text-slate-950">Data Protection and Privacy Act, 2019 of the Republic of Uganda</strong>, the <strong className="text-slate-950">Computer Misuse Act, 2011 (as amended)</strong>, the <strong className="text-slate-950">Electronic Transactions Act, 2011</strong>, and guidelines from the <strong className="text-slate-950">National Information Technology Authority Uganda (NITA-U)</strong>.
              </p>

              <p>
                This Policy applies to all digital applications, portals, APIs, cloud services, and enterprise software suites engineered, operated, and maintained by AX Technologies Uganda, including <strong className="text-slate-950">SmartSchool.ug</strong> and bespoke web platforms developed for our institutional clients.
              </p>

              <div className="rounded-2xl border border-sky-400/25 border-l-4 border-l-sky-400 bg-sky-500/10 p-5 text-slate-700">
                <strong className="text-blue-700">Core Guarantee:</strong> AX Technologies Uganda operates strictly as a Software-as-a-Service (SaaS) provider and Technology Data Processor. <strong className="text-slate-950">We do not sell, rent, monetize, broker, or trade institutional or personal data to third parties, advertisers, or behavioral profiling agencies.</strong>
              </div>

              <h2 id="sec-1" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">1. Principles of Data Protection</h2>
              <p>
                In accordance with Section 3 of the Uganda Data Protection and Privacy Act 2019, AX Technologies Uganda adheres strictly to the following fundamental principles across all software engineering and data hosting operations:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Lawfulness, Fairness, and Transparency:</strong> All personal and organizational data is collected and processed with explicit authorization, lawful purpose, and clear visibility to the institutional data controller.</li>
                <li><strong className="text-slate-950">Purpose Specification and Limitation:</strong> Information collected for educational management or campus administration is processed strictly within that intended functional domain.</li>
                <li><strong className="text-slate-950">Data Minimization:</strong> We only collect information strictly required to operate the requested software modules, grade report cards, or maintain institutional records.</li>
                <li><strong className="text-slate-950">Data Quality and Accuracy:</strong> Our software architecture includes automated validation routines to prevent corrupted, duplicated, or inaccurate entries.</li>
                <li><strong className="text-slate-950">Storage Limitation:</strong> Data is preserved only for the duration stipulated by educational guidelines, tax statutes, or contractual retention terms.</li>
                <li><strong className="text-slate-950">Integrity and Confidentiality:</strong> Enterprise-grade cryptography, isolated relational database instances, and role-based permissions safeguard all stored records against unauthorized breach, theft, or tampering.</li>
              </ul>

              <h2 id="sec-2" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">2. Categories of Information We Process</h2>
              <p>Depending on the software system deployed by your institution or enterprise, we process the following categories of information:</p>

              <h3 className="text-base font-extrabold text-blue-700">A. SmartSchool.ug (Primary &amp; Secondary Educational ERP)</h3>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Student Academic Information:</strong> Student registration numbers, full names, gender, dates of birth, class streams, subject combinations, Continuous Assessment formative marks (Activities of Integration - AoI), summative examination scores, and New Lower Secondary CBC grading descriptors.</li>
                <li><strong className="text-slate-950">Institutional Bursar Records:</strong> School fees collection ledgers, payment voucher reference numbers, scholarship records, and student tuition balances.</li>
                <li><strong className="text-slate-950">Parent and Guardian Contacts:</strong> Telephone numbers and email addresses used solely for automated SMS broadcast alerts (end-of-term report release notifications and bursar fees payment receipts).</li>
                <li><strong className="text-slate-950">Teacher and Staff Portals:</strong> Staff identifiers, subject allocations, and encrypted administrative access credentials.</li>
              </ul>

              <h3 className="text-base font-extrabold text-blue-700">B. Website Inquiries &amp; Technical Support</h3>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Inbound Communications:</strong> Full name, organizational email address, telephone/WhatsApp contact, and specific project requirements submitted via our contact portal.</li>
              </ul>

              <h2 id="sec-3" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">3. Multi-Tenant Architectural Isolation &amp; Security Safeguards</h2>
              <p>Security is engineered into our core application architecture rather than applied as an afterthought:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Tenant Database Isolation:</strong> Each school and enterprise operates within a logically segregated database schema or partitioned container. Tenant A cannot read, query, or leak data into Tenant B&rsquo;s environment.</li>
                <li><strong className="text-slate-950">Cryptographic Encryption:</strong> All client-to-server traffic is transmitted over Transport Layer Security (TLS 1.3 / SSL 256-bit encryption). Sensitive secrets and passwords are cryptographic hashes generated using modern salted hashing algorithms (Argon2 / Bcrypt).</li>
                <li><strong className="text-slate-950">Role-Based Access Control (RBAC):</strong> Within each software system, administrative privileges are partitioned. For example, in SmartSchool.ug, a classroom teacher cannot view bursar school fees balances.</li>
                <li><strong className="text-slate-950">Continuous Backup Protocols:</strong> Automated database snapshots are executed every 24 hours and stored in secure, encrypted offsite cloud storage to guarantee disaster recovery.</li>
              </ul>

              <h2 id="sec-4" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">4. Third-Party Integrations &amp; Telecom Gateways</h2>
              <p>To deliver operational automation across Uganda, our software integrates with licensed telecommunication operators and utility gateways:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">SMS Broadcast Gateways:</strong> SmartSchool.ug connects to licensed Ugandan SMS gateways (UCC-compliant shortcodes) strictly to dispatch school receipts and academic notices. Contact phone numbers are never shared with bulk advertising networks.</li>
              </ul>

              <h2 id="sec-5" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">5. Data Subject Rights Under Uganda Law</h2>
              <p>Under Sections 24 through 30 of the Uganda Data Protection and Privacy Act 2019, individuals whose personal data is processed through our systems retain specific enforceable rights:</p>
              <ol className="list-decimal pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Right to be Informed:</strong> The right to know what personal data is being processed, the lawful grounds, and the retention timeframe.</li>
                <li><strong className="text-slate-950">Right of Access:</strong> The right to request a verifiable copy of all personal records held in the system.</li>
                <li><strong className="text-slate-950">Right to Rectification:</strong> The right to correct inaccurate, outdated, or incomplete academic, financial, or demographic entries.</li>
                <li><strong className="text-slate-950">Right to Data Portability:</strong> The right of an institution to export their records in standard machine-readable formats (CSV, Excel, JSON, SQL) upon offboarding.</li>
              </ol>

              <h2 id="sec-6" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">6. Children&rsquo;s Educational Privacy Safeguards</h2>
              <p>SmartSchool.ug processes the academic performance records of primary and secondary school students. We recognize the heightened sensitivity of minor student data under Ugandan law:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li>Educational records are processed strictly on behalf of the registered school administration acting <em>in loco parentis</em>.</li>
                <li>Student records are accessible only to authenticated teachers, headteachers, and verified parents for their own children.</li>
                <li>Student performance data is never indexed by public search engines or made available without authorized institutional login credentials.</li>
              </ul>

              <h2 id="sec-7" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">7. Incident Notification &amp; Data Breach Protocol</h2>
              <p>In the unlikely event of a security compromise or unauthorized data access affecting our infrastructure:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li>AX Technologies Uganda will notify affected institutional data controllers in writing within <strong className="text-slate-950">72 hours</strong> of confirmation.</li>
                <li>We will cooperate fully with institutional administrators and the <strong className="text-slate-950">Personal Data Protection Office (PDPO) under NITA-U</strong> to contain the incident, disclose the affected scope, and restore normal operations.</li>
              </ul>

              <h2 id="sec-8" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">8. Contact the Data Protection Officer (DPO)</h2>
              <p>For inquiries regarding this Privacy Policy, data subject access requests, or regulatory audits, contact our compliance desk:</p>
              <div className="rounded-2xl border border-slate-200 bg-white/[0.04] p-5 text-slate-700 space-y-1">
                <strong className="text-slate-950">AX Technologies Uganda &bull; Data Protection Desk</strong><br />
                Physical Address: {SITE_INFO.location}<br />
                Email: <a href={`mailto:${SITE_INFO.gmailEmail}`} className="text-blue-700 font-bold hover:underline">{SITE_INFO.gmailEmail}</a><br />
                Telephone / WhatsApp: <strong className="text-slate-950">{SITE_INFO.primaryPhone}</strong> / <strong className="text-slate-950">{SITE_INFO.secondaryPhone}</strong><br />
                Support Hours: Monday &ndash; Saturday, 8:00 AM &ndash; 6:00 PM (EAT)
              </div>
            </article>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
