import { Link } from '@inertiajs/react';
import { MainLayout } from '@/Layouts/MainLayout';
import { SITE_INFO } from '@/data/site';
import { useRoutes } from '@/lib/utils';

const SECTIONS = [
  { id: 't-1', label: '1. Account Registration & Security' },
  { id: 't-2', label: '2. Subscriptions & Financial Terms' },
  { id: 't-3', label: '3. Service Availability & SLA' },
  { id: 't-4', label: '4. IP & Client Data Ownership' },
  { id: 't-5', label: '5. Acceptable Use & Conduct' },
  { id: 't-6', label: '6. Telecom Integrations' },
  { id: 't-7', label: '7. Limitation of Liability' },
  { id: 't-8', label: '8. Termination & Offboarding' },
  { id: 't-9', label: '9. Partnerships & Custom Software' },
  { id: 't-10', label: '10. Governing Law' },
  { id: 't-11', label: '11. Inquiries & Legal Notices' },
];

export default function TermsOfService() {
  const { routeUrl } = useRoutes();

  return (
    <MainLayout
      title="Terms of Service | AX Technologies Uganda"
      whatsappMessage="Hello AX Technologies Uganda, I have an inquiry regarding your Terms of Service."
    >
      <section className="ax-page-hero overflow-x-clip">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-800">
            Institutional Master Service Agreement
          </span>
          <h1 className="mt-4 text-[30px] sm:text-5xl font-extrabold text-slate-950">Terms of Service</h1>
          <p className="mt-3 text-slate-700 text-xs sm:text-base">
            Last Revised: October 2026 &bull; Governing Law: Republic of Uganda
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-transparent overflow-x-clip">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-3 sticky top-24 ax-panel rounded-2xl p-5 shadow-sm">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-3">Agreement Sections</div>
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
                Welcome to <strong className="text-slate-950">AX Technologies Uganda</strong>. These Terms of Service ("Terms", "Agreement") constitute a legally binding contractual agreement between the subscriber &mdash; whether an educational institution, multi-campus college, or corporate entity ("Subscriber", "Client", "You") &mdash; and <strong className="text-slate-950">AX Technologies Uganda</strong> ("Company", "We", "Us"), situated in Bushenyi, Uganda.
              </p>

              <p>
                By accessing our web portal (<Link href={routeUrl('/')} className="text-blue-700 underline hover:text-blue-700">axtechnologies.net</Link>), activating an institutional subscription, logging into administrative dashboards, or integrating our APIs, you acknowledge that you have read, understood, and agreed to be legally bound by these Terms and our companion <Link href={routeUrl('/privacy-policy')} className="text-blue-700 underline hover:text-blue-700">Privacy Policy</Link>.
              </p>

              <div className="rounded-2xl border border-orange-400/25 border-l-4 border-l-[#F97316] bg-orange-500/10 p-5 text-slate-700">
                <strong className="text-orange-800">Institutional Scope:</strong> These terms govern proprietary software developed by AX Technologies Uganda, including <strong className="text-slate-950">SmartSchool.ug</strong>, as well as bespoke web, mobile, and desktop engineering projects.
              </div>

              <h2 id="t-1" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">1. Institutional Account Registration &amp; Security</h2>
              <p>To deploy our enterprise systems, your institution is provisioned with an isolated administrative workspace:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Authorized Representation:</strong> The individual registering on behalf of a school, college, or firm confirms they have lawful managerial authority (e.g. Headteacher, Principal, Bursar, Managing Director) to bind the institution to this Agreement.</li>
                <li><strong className="text-slate-950">Credential Confidentiality:</strong> Subscribers are strictly responsible for maintaining the confidentiality of administrative credentials, passwords, and multi-factor authentication tokens. You must notify us immediately at <a href={`mailto:${SITE_INFO.gmailEmail}`} className="text-blue-700 underline">{SITE_INFO.gmailEmail}</a> if you suspect unauthorized access.</li>
                <li><strong className="text-slate-950">Role-Based Access Control (RBAC):</strong> Institution administrators must assign user roles responsibly (e.g., allocating teacher, bursar, or registrar privileges) to prevent internal employee misuse.</li>
              </ul>

              <h2 id="t-2" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">2. Software Subscriptions, Tiers &amp; Financial Terms</h2>
              <p>Our software suites operate on transparent subscription models:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Institutional Capacity Tiers (SmartSchool.ug):</strong> Software subscriptions are billed annually or termly based on verified student enrollment capacity (from Free Starter up to Enterprise Tier). If student enrollment expands beyond the contracted threshold, the institution agrees to upgrade to the appropriate tier.</li>
                <li><strong className="text-slate-950">Currency &amp; Invoicing:</strong> All subscription charges are invoiced in <strong className="text-slate-950">Uganda Shillings (UGX)</strong> unless otherwise agreed in writing. Invoices are payable via bank transfer or authorized official settlement channels.</li>
                <li><strong className="text-slate-950">Grace Window:</strong> As a commitment to our partners, SmartSchool.ug grants a <strong className="text-slate-950">90-day post-activation grace window</strong> to enable schools to collect termly fees before final settlement deadlines.</li>
                <li><strong className="text-slate-950">Taxes:</strong> Unless explicitly stated, pricing excludes statutory value-added tax or electronic payment transaction levies required by the Uganda Revenue Authority (URA).</li>
              </ul>

              <h2 id="t-3" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">3. Service Availability, Uptime &amp; Technical Support (SLA)</h2>
              <p>We recognize that schools, campuses, and enterprises rely on our software for real-time daily operations:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">99.5% Target Uptime:</strong> AX Technologies Uganda maintains cloud infrastructure engineered for 99.5% operational availability, excluding announced scheduled maintenance windows.</li>
                <li><strong className="text-slate-950">Scheduled Maintenance:</strong> System upgrades, security patches, and database optimizations are scheduled during off-peak hours (typically 1:00 AM &ndash; 4:00 AM East Africa Time) with prior institutional notification.</li>
                <li><strong className="text-slate-950">Technical Support Channels:</strong> All active subscribers receive direct developer and customer support via dedicated phone hotlines (<strong className="text-slate-950">{SITE_INFO.primaryPhoneDisplay}</strong> / <strong className="text-slate-950">{SITE_INFO.secondaryPhoneDisplay}</strong>), WhatsApp technical desks, and physical on-site deployment assistance anywhere in Uganda.</li>
              </ul>

              <h2 id="t-4" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">4. Intellectual Property Rights &amp; Client Ownership of Data</h2>
              <p>A clear distinction is maintained between software technology ownership and customer institutional data:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Company Intellectual Property:</strong> AX Technologies Uganda retains exclusive, absolute ownership of all software source code, database architectures, user interface designs, algorithmic CBC grading calculators, report card generation engines, brand emblems, and documentation. Nothing in this Agreement transfers copyright or source code ownership to the Subscriber.</li>
                <li><strong className="text-slate-950">Limited License:</strong> Subject to timely subscription payment, AX Technologies Uganda grants the Subscriber a non-exclusive, non-transferable, revocable license to utilize the software for legitimate institutional operations during the active subscription period.</li>
                <li><strong className="text-slate-950">Client Data Ownership:</strong> The Subscriber exclusively owns all data, records, student marks, fee records, and institutional data uploaded into their instance. AX Technologies Uganda asserts no ownership rights over your institutional data.</li>
              </ul>

              <h2 id="t-5" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">5. Acceptable Use &amp; Prohibited Conduct</h2>
              <p>Subscribers and end-users agree strictly NOT to engage in any of the following prohibited activities:</p>
              <ol className="list-decimal pl-6 space-y-2 marker:text-blue-700">
                <li>Decompiling, disassembling, reverse-engineering, or attempting to discover the underlying source code of our systems.</li>
                <li>Circumventing licensing caps, student capacity thresholds, or terminal restrictions.</li>
                <li>Introducing malware, viruses, worms, Trojan horses, or any malicious code intended to degrade server operations.</li>
                <li>Attempting unauthorized penetration tests, vulnerability scans, or denial-of-service (DoS) attacks on our hosting network.</li>
                <li>Using the software for fraudulent transactions, money laundering, falsification of UNEB academic credentials, or unauthorized dispensing of controlled narcotics.</li>
                <li>Violating the <strong className="text-slate-950">Computer Misuse Act, 2011 (as amended)</strong> of Uganda.</li>
              </ol>
              <p>Any verified breach of acceptable use authorizes AX Technologies Uganda to suspend the offending account immediately without refund.</p>

              <h2 id="t-6" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">6. Third-Party Integrations &amp; Telecommunication Disclaimer</h2>
              <p>Our platforms integrate with licensed telecommunication networks to provide automated SMS alerts:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li>AX Technologies Uganda ensures robust API connectivity from our systems to telecom carrier gateways.</li>
                <li>However, we cannot be held liable for delayed SMS deliveries resulting from telecom network outages, carrier maintenance, or local power grid interruptions outside our reasonable control.</li>
              </ul>

              <h2 id="t-7" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">7. Limitation of Liability</h2>
              <p>To the maximum extent permitted by Ugandan law (including the Contracts Act, 2010):</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li>AX Technologies Uganda shall not be liable for any indirect, incidental, special, punitive, or consequential damages, including loss of profits, business interruptions, loss of institutional goodwill, or data loss caused by unauthorized user credential disclosure.</li>
                <li>Our aggregate monetary liability for any claim arising out of or related to this Agreement shall strictly not exceed the <strong className="text-slate-950">total subscription fees actually paid by the Subscriber in the twelve (12) months immediately preceding the event giving rise to liability</strong>.</li>
              </ul>

              <h2 id="t-8" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">8. Termination &amp; Data Offboarding Protocol</h2>
              <p>Either party may terminate this Agreement under the following terms:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li><strong className="text-slate-950">Termination for Convenience:</strong> An institution may conclude their subscription at the end of their current billing term by giving thirty (30) days written notice.</li>
                <li><strong className="text-slate-950">Termination for Cause:</strong> Either party may terminate immediately if the other commits a material breach and fails to cure such breach within fourteen (14) days of written notice.</li>
                <li><strong className="text-slate-950">Guaranteed Data Offboarding:</strong> Upon termination, the institution is entitled to request a complete export of their institutional data (student grades, bursar ledgers, and academic records) in industry-standard formats (Excel / CSV / SQL dump) within thirty (30) days, after which inactive tenant data is securely purged in accordance with our data disposal protocol.</li>
              </ul>

              <h2 id="t-9" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">9. Strategic Partnerships &amp; Custom Software Engineering</h2>
              <p>
                In alignment with our corporate mission &mdash; <em>"Contact us with any idea and we put it into play"</em> &mdash; custom development contracts, proprietary integrations, and joint venture partnerships are governed by customized Addenda and Statements of Work (SOW) executed alongside these Master Terms.
              </p>

              <h2 id="t-10" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">10. Governing Law &amp; Dispute Resolution</h2>
              <p>This Agreement shall be interpreted and governed in all respects by the <strong className="text-slate-950">Laws of the Republic of Uganda</strong>.</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-blue-700">
                <li>Any controversy, dispute, or claim arising out of or relating to this contract shall first be submitted to good-faith amicable negotiation between institutional executive leadership and AX Technologies Uganda management.</li>
                <li>If unresolved within thirty (30) days of formal notice, the dispute shall be referred to arbitration in accordance with the <strong className="text-slate-950">Arbitration and Conciliation Act (Cap. 4) of Uganda</strong>, or submitted to the jurisdiction of the commercial courts of Uganda.</li>
              </ul>

              <h2 id="t-11" className="pt-4 text-xl font-extrabold text-slate-950 scroll-mt-24">11. Inquiries &amp; Legal Notices</h2>
              <p>All formal legal notices, subscription inquiries, or partnership proposals should be directed to our executive desk:</p>
              <div className="rounded-2xl border border-slate-200 bg-white/[0.04] p-5 text-slate-700 space-y-1">
                <strong className="text-slate-950">AX Technologies Uganda &bull; Legal &amp; Client Services</strong><br />
                Headquarters: {SITE_INFO.location}<br />
                Inquiry Email: <a href={`mailto:${SITE_INFO.gmailEmail}`} className="text-orange-800 font-bold hover:underline">{SITE_INFO.gmailEmail}</a><br />
                Direct Client Lines: <strong className="text-slate-950">{SITE_INFO.primaryPhone}</strong> / <strong className="text-slate-950">{SITE_INFO.secondaryPhone}</strong><br />
                Official Website: <Link href={routeUrl('/')} className="text-blue-700 underline">axtechnologies.net</Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
