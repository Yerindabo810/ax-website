<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AX Technologies Uganda &amp; SmartSchool.ug | Official Institutional Brochure</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 landscape;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --navy-deep: #070D1F;
      --navy-mid: #102145;
      --royal: #1B64DA;
      --smart-blue: #1B64DA;
      --school-red: #DC2626;
      --orange: #F97316;
      --text-main: #0F172A;
      --text-body: #334155;
      --text-muted: #64748B;
      --border: #E2E8F0;
      --surface: #F8FAFC;
    }

    html, body {
      background: #0F172A;
      font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--text-main);
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      font-size: 8.2pt;
      line-height: 1.38;
    }

    .toolbar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(7, 13, 31, 0.95);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .tb-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 18px;
      border-radius: 999px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 13px;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid transparent;
      transition: transform 0.15s ease, opacity 0.15s ease;
    }

    .tb-btn:hover { transform: translateY(-1px); }
    .tb-primary { background: linear-gradient(135deg, #2563EB, #1D4ED8); color: #ffffff; }
    .tb-accent { background: linear-gradient(135deg, #F97316, #EA580C); color: #ffffff; }
    .tb-ghost { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.16); color: #E2E8F0; }

    .sheet-wrap {
      display: flex;
      justify-content: center;
      padding: 20px 12px 44px;
    }

    /* ================= SINGLE A4 LANDSCAPE TRI-FOLD SHEET ================= */
    .brochure-sheet {
      width: 297mm;
      height: 210mm;
      background: #FFFFFF;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      overflow: hidden;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
      position: relative;
    }

    .panel {
      height: 210mm;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
    }

    /* ================= COLUMN 1: EXECUTIVE NAVY COVER PANEL ================= */
    .panel-cover {
      background: linear-gradient(160deg, #060C1D 0%, #0E2046 58%, #173A7E 100%);
      color: #FFFFFF;
      padding: 6.5mm 6.5mm 5.5mm;
      gap: 3mm;
    }

    .panel-cover::after {
      content: "";
      position: absolute;
      right: -20mm;
      top: -18mm;
      width: 62mm;
      height: 62mm;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(249, 115, 22, 0.24) 0%, rgba(249, 115, 22, 0) 70%);
      pointer-events: none;
    }

    .brand-lockup {
      display: flex;
      align-items: center;
      gap: 2.8mm;
      padding-bottom: 3mm;
      border-bottom: 0.7pt solid rgba(255, 255, 255, 0.14);
      position: relative;
      z-index: 2;
    }

    .brand-logo {
      width: 10.5mm;
      height: 10.5mm;
      border-radius: 2.4mm;
      background: rgba(255, 255, 255, 0.1);
      border: 0.6pt solid rgba(255, 255, 255, 0.2);
      padding: 1mm;
      object-fit: contain;
      flex-shrink: 0;
    }

    .brand-name {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 11.5pt;
      font-weight: 900;
      letter-spacing: 0.25px;
      color: #FFFFFF;
      line-height: 1.08;
    }

    .brand-name span { color: var(--orange); }

    .brand-sub {
      font-size: 6.6pt;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #93C5FD;
      font-weight: 700;
      margin-top: 0.5mm;
    }

    .cover-copy {
      position: relative;
      z-index: 2;
    }

    .eyebrow {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 6.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.3px;
      color: #FDBA74;
      margin-bottom: 1.2mm;
    }

    .cover-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 14.2pt;
      font-weight: 900;
      line-height: 1.16;
      letter-spacing: -0.25px;
      color: #FFFFFF;
    }

    .cover-title span { color: #60A5FA; }

    .cover-desc {
      margin-top: 1.8mm;
      font-size: 7.7pt;
      color: #CBD5E1;
      line-height: 1.42;
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2mm;
      position: relative;
      z-index: 2;
    }

    .kpi-card {
      background: rgba(255, 255, 255, 0.08);
      border: 0.65pt solid rgba(255, 255, 255, 0.14);
      border-radius: 2.2mm;
      padding: 2mm 2.6mm;
    }

    .kpi-val {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 9.8pt;
      font-weight: 800;
      color: #FFFFFF;
      line-height: 1.15;
    }

    .kpi-val.sky { color: #7DD3FC; }
    .kpi-val.orange { color: #FDBA74; }

    .kpi-lbl {
      font-size: 6.4pt;
      color: #CBD5E1;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
      margin-top: 0.4mm;
    }

    /* Full uncropped image container */
    .full-img-frame {
      border-radius: 2.4mm;
      overflow: hidden;
      border: 0.75pt solid rgba(255, 255, 255, 0.2);
      background: #050914;
      position: relative;
      z-index: 2;
      flex-shrink: 0;
    }

    .full-img-frame.light {
      border-color: #CBD5E1;
      background: #FFFFFF;
    }

    .full-img-frame img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: contain;
    }

    .img-caption {
      padding: 1.3mm 2.4mm;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 6.9pt;
      font-weight: 700;
      text-align: center;
      background: rgba(7, 13, 31, 0.92);
      color: #E2E8F0;
      border-top: 0.6pt solid rgba(255, 255, 255, 0.12);
    }

    .full-img-frame.light .img-caption {
      background: #F8FAFC;
      color: var(--navy-deep);
      border-top: 0.6pt solid var(--border);
    }

    .trust-panel {
      background: rgba(255, 255, 255, 0.06);
      border: 0.65pt solid rgba(147, 197, 253, 0.2);
      border-radius: 2.4mm;
      padding: 2.6mm 3mm;
      position: relative;
      z-index: 2;
    }

    .trust-head {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 7.4pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.9px;
      color: #93C5FD;
      margin-bottom: 1.4mm;
    }

    .trust-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1.1mm;
    }

    .trust-list li {
      position: relative;
      padding-left: 3.2mm;
      font-size: 7.4pt;
      color: #E2E8F0;
      line-height: 1.32;
    }

    .trust-list li::before {
      content: "▸";
      position: absolute;
      left: 0;
      top: 0;
      color: #FDBA74;
      font-weight: 800;
    }

    .cover-footer {
      margin-top: auto;
      padding-top: 2mm;
      border-top: 0.6pt solid rgba(255, 255, 255, 0.14);
      display: flex;
      justify-content: space-between;
      font-size: 6.7pt;
      color: #94A3B8;
      font-weight: 600;
    }

    /* ================= COLUMN 2: SMARTSCHOOL.UG CORE PANEL ================= */
    .panel-middle {
      background: #FFFFFF;
      border-left: 0.6pt dashed #CBD5E1;
      border-right: 0.6pt dashed #CBD5E1;
    }

    .top-stripe {
      height: 2.8mm;
      width: 100%;
      flex-shrink: 0;
    }

    .top-stripe.blue-red {
      background: linear-gradient(90deg, var(--smart-blue) 0%, var(--smart-blue) 52%, var(--school-red) 52%, var(--school-red) 82%, var(--smart-blue) 82%, var(--smart-blue) 100%);
    }

    .top-stripe.orange-blue {
      background: linear-gradient(90deg, var(--orange) 0%, var(--orange) 45%, var(--navy-mid) 45%, var(--navy-mid) 100%);
    }

    .panel-inner {
      padding: 4.8mm 6mm 5.2mm;
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
      flex: 1;
    }

    .ss-header {
      display: flex;
      align-items: center;
      gap: 2.6mm;
      padding-bottom: 2.4mm;
      border-bottom: 0.75pt solid var(--border);
    }

    .ss-logo {
      width: 9.5mm;
      height: 9.5mm;
      border-radius: 2mm;
      border: 0.65pt solid var(--border);
      background: #FFFFFF;
      padding: 0.8mm;
      object-fit: contain;
      flex-shrink: 0;
    }

    .ss-wordmark {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 13pt;
      font-weight: 900;
      line-height: 1.05;
      letter-spacing: -0.2px;
    }

    .ss-smart { color: var(--smart-blue); }
    .ss-school { color: var(--school-red); }
    .ss-ug { color: var(--smart-blue); }

    .ss-sub {
      font-size: 6.7pt;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.6px;
      margin-top: 0.4mm;
    }

    .module-stack {
      display: flex;
      flex-direction: column;
      gap: 2mm;
    }

    .mod-card {
      background: var(--surface);
      border: 0.65pt solid var(--border);
      border-left: 2.4pt solid var(--smart-blue);
      border-radius: 2mm;
      padding: 2mm 2.6mm;
    }

    .mod-card.red { border-left-color: var(--school-red); }
    .mod-card.orange { border-left-color: var(--orange); }

    .mod-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 8pt;
      font-weight: 800;
      color: var(--navy-deep);
      margin-bottom: 0.6mm;
    }

    .mod-text {
      font-size: 7.25pt;
      color: var(--text-body);
      line-height: 1.33;
    }

    /* Dual portrait showcase with ZERO cropping */
    .dual-portrait-row {
      margin-top: auto;
      display: grid;
      grid-template-columns: 0.86fr 1.14fr;
      gap: 2.4mm;
      align-items: stretch;
    }

    .portrait-card {
      border: 0.7pt solid #CBD5E1;
      border-radius: 2.2mm;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background: #FFFFFF;
    }

    .portrait-stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.6mm;
      background: #F1F5F9;
      min-height: 46mm;
    }

    .portrait-stage.dark {
      background: linear-gradient(155deg, #091124, #162B57);
    }

    .portrait-stage img {
      max-height: 44.5mm;
      max-width: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      display: block;
    }

    .portrait-cap {
      padding: 1.2mm 1.8mm;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 6.7pt;
      font-weight: 700;
      text-align: center;
      color: var(--navy-deep);
      background: #FFFFFF;
      border-top: 0.6pt solid var(--border);
    }

    /* ================= COLUMN 3: SERVICES, ONBOARDING & CONTACT ================= */
    .panel-right {
      background: #F8FAFC;
    }

    .sec-head {
      display: flex;
      align-items: center;
      gap: 2mm;
    }

    .sec-bar {
      width: 3px;
      height: 11px;
      border-radius: 1.5px;
      background: var(--orange);
      flex-shrink: 0;
    }

    .sec-bar.blue { background: var(--smart-blue); }

    .sec-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 8.6pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: var(--navy-deep);
    }

    .sec-line {
      flex: 1;
      height: 0.7pt;
      background: #CBD5E1;
    }

    .svc-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2mm;
    }

    .svc-card {
      background: #FFFFFF;
      border: 0.65pt solid var(--border);
      border-top: 2pt solid var(--smart-blue);
      border-radius: 2mm;
      padding: 2mm 2.4mm;
    }

    .svc-card.orange { border-top-color: var(--orange); }

    .svc-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 7.7pt;
      font-weight: 800;
      color: var(--navy-deep);
      margin-bottom: 0.6mm;
    }

    .svc-desc {
      font-size: 7pt;
      color: var(--text-body);
      line-height: 1.32;
    }

    .steps-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.8mm;
    }

    .step-card {
      background: #FFFFFF;
      border: 0.65pt solid var(--border);
      border-radius: 2mm;
      padding: 1.8mm 2.3mm;
      display: flex;
      gap: 2mm;
      align-items: flex-start;
    }

    .step-badge {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 6.8pt;
      font-weight: 900;
      color: #FFFFFF;
      background: var(--navy-mid);
      padding: 0.5mm 1.5mm;
      border-radius: 1.2mm;
      flex-shrink: 0;
      margin-top: 0.2mm;
    }

    .step-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 7.4pt;
      font-weight: 800;
      color: var(--navy-deep);
      line-height: 1.2;
    }

    .step-desc {
      font-size: 6.75pt;
      color: var(--text-muted);
      line-height: 1.28;
      margin-top: 0.4mm;
    }

    .contact-box {
      margin-top: auto;
      background: linear-gradient(145deg, #070D1F 0%, #102145 65%, #1A428A 100%);
      color: #FFFFFF;
      border-radius: 2.6mm;
      padding: 3.4mm 3.8mm;
      border-top: 2pt solid var(--orange);
    }

    .contact-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 9.8pt;
      font-weight: 900;
      color: #FFFFFF;
      line-height: 1.18;
      margin-bottom: 1mm;
    }

    .contact-sub {
      font-size: 7.1pt;
      color: #CBD5E1;
      line-height: 1.35;
      margin-bottom: 2.2mm;
    }

    .contact-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1.1mm;
      font-size: 7.4pt;
      color: #F8FAFC;
    }

    .contact-list strong {
      color: #FDBA74;
      font-weight: 700;
    }

    @media screen {
      html, body { background: #f6f8fb; }
      .toolbar {
        background: #eaf1f9;
        border-bottom: 1px solid #cbd5e1;
      }
      .tb-btn { border-radius: 8px; }
      .tb-primary, .tb-accent { background: #1d4ed8; color: #fff; }
      .tb-ghost { background: #fff; border-color: #94a3b8; color: #0f172a; }
    }

    @media (prefers-reduced-motion: reduce) {
      .tb-btn { transition: none; }
      .tb-btn:hover { transform: none; }
    }

    @media print {
      html, body {
        background: #FFFFFF;
        width: 297mm;
        height: 210mm;
      }
      .toolbar {
        display: none !important;
      }
      .sheet-wrap {
        padding: 0;
      }
      .brochure-sheet {
        width: 297mm;
        height: 210mm;
        box-shadow: none;
        margin: 0;
      }
    }

    @media screen and (max-width: 960px) {
      .sheet-wrap {
        padding: 12px 10px 32px;
      }
      .brochure-sheet {
        width: 100%;
        height: auto;
        grid-template-columns: 1fr;
      }
      .panel {
        height: auto;
      }
      .panel-middle {
        border-left: none;
        border-right: none;
        border-top: 1px solid var(--border);
        border-bottom: 1px solid var(--border);
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <a href="{{ url('/brochure/download') }}" class="tb-btn tb-accent">
      Download Brochure PDF
    </a>
    <a href="https://school.axtechnologies.net/" class="tb-btn tb-primary">
      Open SmartSchool.ug Portal
    </a>
    <a href="{{ url('/downloads') }}" class="tb-btn tb-ghost">
      &larr; Back to Website
    </a>
  </div>

  <div class="sheet-wrap">
    <div class="brochure-sheet">
      <!-- ==================== COLUMN 1: EXECUTIVE COVER & OVERVIEW ==================== -->
      <section class="panel panel-cover">
        <div class="brand-lockup">
          <img src="{{ asset('ax-logo.png') }}" alt="AX Technologies Uganda" class="brand-logo" />
          <div>
            <div class="brand-name">AX <span>TECHNOLOGIES</span></div>
            <div class="brand-sub">Uganda &bull; Enterprise Software Engineering</div>
          </div>
        </div>

        <div class="cover-copy">
          <div class="eyebrow">Official Institutional Brochure</div>
          <h1 class="cover-title">Smart Digital Systems for <span>Ugandan Schools</span> &amp; Institutions.</h1>
          <p class="cover-desc">
            AX Technologies Uganda designs reliable cloud school management platforms, institutional websites, and Android companion apps built for Ugandan schools and growing organizations.
          </p>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-val sky">15+ Schools</div>
            <div class="kpi-lbl">Active Institutions</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val orange">CBC &amp; UNEB</div>
            <div class="kpi-lbl">Primary, O &amp; A-Level</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val">Web + Android</div>
            <div class="kpi-lbl">Cloud &amp; Mobile App</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val sky">99.9% Uptime</div>
            <div class="kpi-lbl">Daily Cloud Backups</div>
          </div>
        </div>

        <div class="full-img-frame">
          <img src="{{ asset('images/smartschool-executive-dashboard.png') }}" alt="SmartSchool Executive Dashboard" />
          <div class="img-caption">SmartSchool.ug Executive School Dashboard</div>
        </div>

        <div class="trust-panel">
          <div class="trust-head">Enterprise Security &amp; Reliability</div>
          <ul class="trust-list">
            <li>Isolated private database per school with automated daily cloud backups.</li>
            <li>Granular role-based access control across 15+ school departments.</li>
            <li>Built in alignment with Uganda's Data Protection &amp; Privacy Act (2019).</li>
            <li>Direct, responsive engineering support from our Ugandan team.</li>
          </ul>
        </div>

        <div class="cover-footer">
          <span>axtechnologies.net</span>
          <span>Bushenyi, Western Uganda</span>
        </div>
      </section>

      <!-- ==================== COLUMN 2: SMARTSCHOOL.UG PLATFORM ==================== -->
      <section class="panel panel-middle">
        <div class="top-stripe blue-red"></div>
        <div class="panel-inner">
          <div class="ss-header">
            <img src="{{ asset('logo.png?v=c0dde1dc') }}" alt="SmartSchool.ug Logo" class="ss-logo" />
            <div>
              <div class="ss-wordmark">
                <span class="ss-smart">Smart</span><span class="ss-school">School</span><span class="ss-ug">.ug</span>
              </div>
              <div class="ss-sub">Primary &amp; Secondary Cloud School ERP</div>
            </div>
          </div>

          <div class="full-img-frame light">
            <img src="{{ asset('images/smartschool-fees-finance.png') }}" alt="SmartSchool Fees and Finance Ledger" />
            <div class="img-caption">Real-Time Fees Ledger &amp; Bursar Collections</div>
          </div>

          <div class="module-stack">
            <div class="mod-card">
              <div class="mod-title">Academics, Grading &amp; Report Cards</div>
              <p class="mod-text">
                Full Primary, Lower Secondary CBC (AOI &amp; EOC), and A-Level grading. Generate one-click QR-verified A4 PDF report cards, marksheets, schemes of work, and digital signatures.
              </p>
            </div>

            <div class="mod-card red">
              <div class="mod-title">Bursar Finance, Fees &amp; Payroll</div>
              <p class="mod-text">
                Live learner fee ledgers, instant receipts, arrears tracking, bursaries, Mobile Money / SchoolPay reconciliation, department budgets, expenses, and staff payroll.
              </p>
            </div>

            <div class="mod-card orange">
              <div class="mod-title">15+ Role Portals, Parent Portal &amp; SMS</div>
              <p class="mod-text">
                Dedicated portals for Headteacher, DOS, HOD, Class Teacher, Bursar, Warden, Nurse, Librarian, Lab, Store, Kitchen, Gate &amp; Parents, plus instant UCC-compliant SMS alerts.
              </p>
            </div>
          </div>

          <div class="dual-portrait-row">
            <div class="portrait-card">
              <div class="portrait-stage dark">
                <img src="{{ asset('images/smartschool-mobile-framed.png') }}" alt="SmartSchool Android App" />
              </div>
              <div class="portrait-cap">Android Mobile App</div>
            </div>

            <div class="portrait-card">
              <div class="portrait-stage">
                <img src="{{ asset('images/smartschool-report-card-student.jpg') }}" alt="Official UNEB and CBC Report Cards" />
              </div>
              <div class="portrait-cap">UNEB &amp; CBC Report Cards</div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== COLUMN 3: CUSTOM SERVICES, ONBOARDING & CONTACT ==================== -->
      <section class="panel panel-right">
        <div class="top-stripe orange-blue"></div>
        <div class="panel-inner">
          <div class="sec-head">
            <span class="sec-bar"></span>
            <h2 class="sec-title">Custom Software &amp; Web Services</h2>
            <span class="sec-line"></span>
          </div>

          <div class="full-img-frame light">
            <img src="{{ asset('images/school-websites-showcase.jpg') }}" alt="Custom School and Institutional Websites" />
            <div class="img-caption">Custom School &amp; Institutional Web Platforms</div>
          </div>

          <div class="svc-grid">
            <div class="svc-card">
              <div class="svc-title">School Websites</div>
              <p class="svc-desc">Fast, mobile-ready websites with online admissions, galleries, and direct portal links.</p>
            </div>
            <div class="svc-card orange">
              <div class="svc-title">Custom Cloud ERPs</div>
              <p class="svc-desc">Tailored Laravel, React &amp; MySQL platforms for SACCOs, clinics, and multi-branch firms.</p>
            </div>
            <div class="svc-card orange">
              <div class="svc-title">Android Mobile Apps</div>
              <p class="svc-desc">Lightweight React Native apps with offline resilience, camera uploads, and push alerts.</p>
            </div>
            <div class="svc-card">
              <div class="svc-title">Migration &amp; Training</div>
              <p class="svc-desc">Smooth learner data import, custom report cards, and hands-on staff onboarding.</p>
            </div>
          </div>

          <div class="sec-head">
            <span class="sec-bar blue"></span>
            <h2 class="sec-title">4-Step School Onboarding</h2>
            <span class="sec-line"></span>
          </div>

          <div class="steps-grid">
            <div class="step-card">
              <span class="step-badge">01</span>
              <div>
                <div class="step-title">Demo &amp; Scope</div>
                <p class="step-desc">Live SmartSchool.ug walkthrough tailored to your school.</p>
              </div>
            </div>
            <div class="step-card">
              <span class="step-badge">02</span>
              <div>
                <div class="step-title">Portal Setup</div>
                <p class="step-desc">Private portal configured with badge, classes &amp; grading.</p>
              </div>
            </div>
            <div class="step-card">
              <span class="step-badge">03</span>
              <div>
                <div class="step-title">Import &amp; Train</div>
                <p class="step-desc">Data migration plus practical training for staff &amp; bursars.</p>
              </div>
            </div>
            <div class="step-card">
              <span class="step-badge">04</span>
              <div>
                <div class="step-title">Live Launch</div>
                <p class="step-desc">Go live on web &amp; Android with direct termly support.</p>
              </div>
            </div>
          </div>

          <div class="contact-box">
            <div class="contact-title">Ready to Transform Your School or Institution?</div>
            <p class="contact-sub">
              Contact our engineering team directly for a live SmartSchool.ug demonstration, onboarding, or custom software proposal.
            </p>
            <ul class="contact-list">
              <li><strong>Calls / WhatsApp:</strong> +256 772 651 444 &bull; +256 740 233 225</li>
              <li><strong>Email:</strong> info@axtechnologies.net &bull; support@axtechnologies.net</li>
              <li><strong>Web:</strong> axtechnologies.net &bull; school.axtechnologies.net</li>
              <li><strong>Office:</strong> Bushenyi Town / Ishaka, Western Uganda</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</body>
</html>
