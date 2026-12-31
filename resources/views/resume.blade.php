<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Anthony Yerindabo | Executive Resume &amp; Curriculum Vitae</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --navy-dark: #0A162E;
      --navy-mid: #13284D;
      --accent: #2563EB;
      --accent-bright: #38BDF8;
      --orange: #F97316;
      --accent-soft: #EFF6FF;
      --accent-light: #93C5FD;
      --text-main: #1E293B;
      --text-muted: #475569;
      --text-light: #64748B;
      --border: #E2E8F0;
      --sidebar-text: #E2E8F0;
      --sidebar-muted: #CBD5E1;
      --sidebar-heading: #7DD3FC;
    }

    html, body {
      background: #0B1224;
      font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--text-main);
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      font-size: 9pt;
      line-height: 1.44;
    }

    body {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 18px 14px 42px;
      gap: 18px;
      min-height: 100vh;
    }

    /* ================= FLOATING ACTION TOOLBAR (HIDDEN IN PRINT) ================= */
    .toolbar {
      position: sticky;
      top: 12px;
      z-index: 50;
      width: 100%;
      max-width: 210mm;
      background: rgba(10, 22, 46, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 9999px;
      padding: 8px 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(12px);
    }

    .toolbar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #F8FAFC;
      font-size: 13px;
      font-weight: 700;
    }

    .toolbar-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #34D399;
      box-shadow: 0 0 10px #34D399;
      flex-shrink: 0;
    }

    .toolbar-sub {
      font-size: 11px;
      color: #94A3B8;
      font-weight: 500;
    }

    .toolbar-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      border-radius: 9999px;
      padding: 8px 16px;
      font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      border: none;
      text-decoration: none;
      transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #38BDF8 0%, #2563EB 100%);
      color: #FFFFFF;
      box-shadow: 0 8px 22px rgba(37, 99, 235, 0.4);
    }

    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 10px 26px rgba(56, 189, 248, 0.45);
    }

    .btn-ghost {
      background: rgba(255, 255, 255, 0.08);
      color: #E2E8F0;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }

    .btn-ghost:hover {
      background: rgba(255, 255, 255, 0.15);
      color: #FFFFFF;
    }

    .print-tip {
      max-width: 210mm;
      width: 100%;
      text-align: center;
      color: #94A3B8;
      font-size: 11.5px;
    }

    .print-tip strong {
      color: #E2E8F0;
    }

    /* ================= A4 PAGE SHELL ================= */
    .pages-wrap {
      display: flex;
      flex-direction: column;
      gap: 18px;
      align-items: center;
      width: 100%;
    }

    .page {
      width: 210mm;
      min-height: 297mm;
      height: 297mm;
      background: #FFFFFF;
      display: grid;
      grid-template-columns: 67mm 143mm;
      overflow: hidden;
      position: relative;
      border-radius: 6px;
      box-shadow: 0 28px 75px rgba(0, 0, 0, 0.55);
      page-break-after: always;
      break-after: page;
    }

    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    /* ================= SIDEBAR ================= */
    .sidebar {
      background: linear-gradient(180deg, var(--navy-dark) 0%, var(--navy-mid) 100%);
      color: var(--sidebar-text);
      padding: 11mm 7mm 10mm 7mm;
      display: flex;
      flex-direction: column;
      gap: 5.2mm;
      position: relative;
    }

    .sidebar::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3.5px;
      background: linear-gradient(90deg, #38BDF8 0%, #2563EB 55%, #F97316 100%);
    }

    .photo-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 0.5mm;
    }

    .photo-frame {
      width: 37mm;
      height: 37mm;
      border-radius: 50%;
      padding: 1.4mm;
      background: linear-gradient(135deg, #38BDF8 0%, #FFFFFF 48%, #F97316 100%);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
    }

    .photo-frame img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      object-position: center 15%;
      display: block;
      background: #FFFFFF;
    }

    .sidebar-section-title {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 8.1pt;
      font-weight: 800;
      letter-spacing: 1.25px;
      text-transform: uppercase;
      color: var(--sidebar-heading);
      padding-bottom: 1.4mm;
      margin-bottom: 2.2mm;
      border-bottom: 0.75pt solid rgba(125, 211, 252, 0.28);
    }

    .contact-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 2.1mm;
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 2.2mm;
      font-size: 8pt;
      line-height: 1.32;
      color: #F1F5F9;
      word-break: break-word;
    }

    .contact-icon {
      width: 12.5px;
      height: 12.5px;
      flex-shrink: 0;
      margin-top: 1.2px;
      color: var(--accent-bright);
    }

    .lang-list {
      display: flex;
      flex-direction: column;
      gap: 2.4mm;
    }

    .lang-item {
      display: flex;
      flex-direction: column;
      gap: 0.9mm;
    }

    .lang-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 8.1pt;
    }

    .lang-name {
      font-weight: 600;
      color: #FFFFFF;
    }

    .lang-level {
      font-size: 7.3pt;
      color: var(--sidebar-muted);
    }

    .lang-bar {
      width: 100%;
      height: 3.5px;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 99px;
      overflow: hidden;
    }

    .lang-fill {
      height: 100%;
      background: linear-gradient(90deg, #38BDF8, #60A5FA);
      border-radius: 99px;
    }

    .sidebar-bullets {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1.45mm;
    }

    .sidebar-bullets li {
      position: relative;
      padding-left: 3.4mm;
      font-size: 7.95pt;
      line-height: 1.32;
      color: var(--sidebar-text);
    }

    .sidebar-bullets li::before {
      content: "";
      position: absolute;
      left: 0;
      top: 4.5px;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: #38BDF8;
    }

    .tech-stack-group {
      margin-bottom: 2mm;
    }

    .tech-stack-label {
      font-size: 7.2pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: #FDBA74;
      margin-bottom: 1.1mm;
    }

    .competency-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 1.4mm;
    }

    .pill {
      display: inline-block;
      padding: 0.9mm 2mm;
      background: rgba(255, 255, 255, 0.08);
      border: 0.6pt solid rgba(125, 211, 252, 0.28);
      border-radius: 3px;
      font-size: 7.45pt;
      line-height: 1.22;
      color: #F1F5F9;
      font-weight: 500;
    }

    .sidebar-note {
      margin-top: 1.5mm;
      padding: 2mm 2.5mm;
      background: rgba(56, 189, 248, 0.1);
      border-left: 2px solid #F97316;
      border-radius: 0 3px 3px 0;
      font-size: 7.55pt;
      line-height: 1.35;
      color: #DBEAFE;
    }

    .sidebar-mini-id {
      padding-bottom: 2.5mm;
      border-bottom: 0.75pt solid rgba(255, 255, 255, 0.14);
      margin-bottom: -0.5mm;
    }

    .sidebar-mini-name {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 10.2pt;
      font-weight: 800;
      color: #FFFFFF;
      letter-spacing: 0.5px;
    }

    .sidebar-mini-role {
      font-size: 7.6pt;
      color: var(--accent-bright);
      margin-top: 0.6mm;
      font-weight: 600;
    }

    /* ================= MAIN CONTENT ================= */
    .main {
      padding: 10mm 11mm 10mm 10.5mm;
      display: flex;
      flex-direction: column;
      gap: 3.9mm;
      position: relative;
    }

    .main::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3.5px;
      background: linear-gradient(90deg, #F97316 0%, #2563EB 100%);
    }

    .header-block {
      border-bottom: 1.5pt solid var(--navy-dark);
      padding-bottom: 3mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 4mm;
    }

    .name {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 21pt;
      font-weight: 800;
      letter-spacing: 0.7px;
      color: var(--navy-dark);
      line-height: 1.1;
      text-transform: uppercase;
    }

    .role-title {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 10pt;
      font-weight: 700;
      color: var(--accent);
      margin-top: 1.2mm;
      letter-spacing: 0.2px;
    }

    .role-sub {
      font-size: 8.1pt;
      color: var(--text-muted);
      margin-top: 0.6mm;
      font-weight: 500;
    }

    .header-badge {
      background: #FFF7ED;
      border: 0.8pt solid #FDBA74;
      color: #C2410C;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 7.4pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      padding: 1.4mm 2.8mm;
      border-radius: 4px;
      white-space: nowrap;
      text-align: center;
    }

    .section-heading {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 9.6pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.95px;
      color: var(--navy-dark);
      display: flex;
      align-items: center;
      gap: 2.3mm;
      margin-bottom: 2.2mm;
    }

    .section-heading::after {
      content: "";
      flex: 1;
      height: 1pt;
      background: var(--border);
    }

    .section-accent-bar {
      width: 3.5px;
      height: 11px;
      background: linear-gradient(180deg, var(--accent) 0%, var(--orange) 100%);
      border-radius: 2px;
      display: inline-block;
    }

    .profile-text {
      display: flex;
      flex-direction: column;
      gap: 1.8mm;
      font-size: 8.55pt;
      line-height: 1.43;
      color: var(--text-main);
      text-align: justify;
    }

    .impact-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2mm;
    }

    .impact-box {
      background: #F8FAFC;
      border: 0.75pt solid var(--border);
      border-top: 2pt solid var(--accent);
      border-radius: 4px;
      padding: 1.8mm 2mm;
      text-align: center;
    }

    .impact-box.orange {
      border-top-color: var(--orange);
    }

    .impact-val {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 9.8pt;
      font-weight: 800;
      color: var(--navy-dark);
      line-height: 1.15;
    }

    .impact-lbl {
      font-size: 6.9pt;
      color: var(--text-light);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.35px;
      margin-top: 0.5mm;
    }

    /* ================= EXPERIENCE ================= */
    .exp-list {
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }

    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
      margin-bottom: 0.4mm;
    }

    .exp-org {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 9.3pt;
      font-weight: 800;
      color: var(--navy-dark);
    }

    .exp-date {
      font-size: 7.7pt;
      font-weight: 700;
      color: var(--accent);
      background: var(--accent-soft);
      padding: 0.5mm 2mm;
      border-radius: 3px;
      white-space: nowrap;
    }

    .exp-role {
      font-size: 8.4pt;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 1.3mm;
    }

    .exp-bullets {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.95mm;
    }

    .exp-bullets li {
      position: relative;
      padding-left: 3.5mm;
      font-size: 8.25pt;
      line-height: 1.36;
      color: var(--text-main);
    }

    .exp-bullets li::before {
      content: "\25B8";
      position: absolute;
      left: 0;
      top: 0;
      color: var(--accent);
      font-size: 8pt;
      line-height: 1.36;
    }

    /* ================= PROJECTS GRID ================= */
    .project-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.6mm;
    }

    .project-card {
      border: 0.75pt solid var(--border);
      border-left: 2.5pt solid var(--accent);
      border-radius: 4px;
      padding: 2.4mm 3mm;
      background: #F8FAFC;
    }

    .project-card.orange {
      border-left-color: var(--orange);
    }

    .project-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 8.8pt;
      font-weight: 800;
      color: var(--navy-dark);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 2mm;
    }

    .project-tag {
      font-size: 6.9pt;
      font-weight: 700;
      color: var(--accent);
      background: #DBEAFE;
      padding: 0.35mm 1.5mm;
      border-radius: 3px;
    }

    .project-desc {
      font-size: 7.9pt;
      color: var(--text-muted);
      margin-top: 1mm;
      line-height: 1.36;
    }

    /* ================= EDUCATION ================= */
    .edu-list {
      display: flex;
      flex-direction: column;
      gap: 2.8mm;
      border-left: 1.5pt solid #CBD5E1;
      padding-left: 4.2mm;
      margin-left: 1.2mm;
    }

    .edu-item {
      position: relative;
    }

    .edu-item::before {
      content: "";
      position: absolute;
      left: -5.85mm;
      top: 4px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent);
      border: 1.5px solid #FFFFFF;
      box-shadow: 0 0 0 1px var(--accent);
    }

    .edu-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 3mm;
    }

    .edu-degree {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 8.9pt;
      font-weight: 700;
      color: var(--navy-dark);
    }

    .edu-year {
      font-size: 7.8pt;
      font-weight: 600;
      color: var(--text-light);
      white-space: nowrap;
    }

    .edu-school {
      font-size: 8.3pt;
      color: var(--text-muted);
      margin-top: 0.35mm;
    }

    /* ================= REFEREES ================= */
    .ref-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5mm;
    }

    .ref-card {
      border: 0.75pt solid var(--border);
      border-left: 2.5pt solid var(--navy-mid);
      border-radius: 4px;
      padding: 2.2mm 2.8mm;
      background: #F8FAFC;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.4mm;
    }

    .ref-name {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      color: var(--navy-dark);
    }

    .ref-role {
      font-size: 7.8pt;
      color: var(--text-muted);
      margin-top: 0.3mm;
      line-height: 1.3;
    }

    .ref-phone {
      font-size: 7.8pt;
      font-weight: 700;
      color: var(--accent);
      white-space: nowrap;
      align-self: flex-start;
      background: #FFFFFF;
      border: 0.6pt solid #DBEAFE;
      padding: 0.45mm 1.8mm;
      border-radius: 3px;
    }

    /* ================= DECLARATION ================= */
    .declaration-box {
      border: 0.75pt solid var(--border);
      border-radius: 5px;
      padding: 3mm 3.8mm;
      background: #FFFFFF;
    }

    .declaration-text {
      font-size: 8.15pt;
      line-height: 1.4;
      color: var(--text-main);
      font-style: italic;
      margin-bottom: 3.5mm;
    }

    .sig-row {
      display: grid;
      grid-template-columns: 1.2fr 1fr 0.9fr;
      gap: 5mm;
      align-items: end;
    }

    .sig-col {
      display: flex;
      flex-direction: column;
      gap: 0.8mm;
    }

    .sig-value {
      font-size: 8.5pt;
      font-weight: 700;
      color: var(--navy-dark);
      min-height: 11mm;
      border-bottom: 0.8pt solid #94A3B8;
      padding-bottom: 0.6mm;
      display: flex;
      align-items: flex-end;
    }

    .sig-img {
      height: 11mm;
      max-width: 100%;
      object-fit: contain;
      display: block;
      mix-blend-mode: multiply;
      margin-bottom: -1mm;
    }

    .sig-label {
      font-size: 7pt;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--text-light);
      font-weight: 600;
    }

    .page-number {
      position: absolute;
      bottom: 4.5mm;
      right: 11mm;
      font-size: 7.3pt;
      color: var(--text-light);
      letter-spacing: 0.5px;
    }

    /* ================= MOBILE SCREEN PREVIEW ================= */
    @media screen and (max-width: 820px) {
      body {
        padding: 12px 10px 30px;
      }
      .toolbar {
        border-radius: 18px;
        padding: 10px 12px;
      }
      .page {
        width: 100%;
        height: auto;
        min-height: auto;
        grid-template-columns: 1fr;
        border-radius: 12px;
      }
      .sidebar {
        padding: 20px 18px;
      }
      .main {
        padding: 20px 18px 34px;
      }
      .header-block {
        flex-direction: column;
        align-items: flex-start;
      }
      .impact-strip {
        grid-template-columns: 1fr 1fr;
      }
      .project-grid,
      .ref-grid,
      .sig-row {
        grid-template-columns: 1fr;
      }
    }

    /* ================= EXACT A4 PRINT / PDF EXPORT ================= */
    @media screen {
      html, body { background: #f6f8fb; }
      .toolbar {
        background: #eaf1f9;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);
      }
      .toolbar-left, .btn-ghost, .btn-ghost:hover { color: #0f172a; }
      .toolbar-sub, .print-tip { color: #475569; }
      .btn { border-radius: 8px; }
      .btn-primary { background: #1d4ed8; box-shadow: none; }
      .btn-primary:hover { background: #1e40af; box-shadow: none; }
      .btn-ghost { background: #fff; border-color: #94a3b8; }
      .btn-ghost:hover { background: #eff6ff; }
    }

    @media (prefers-reduced-motion: reduce) {
      .btn { transition: none; }
      .btn-primary:hover { transform: none; }
    }

    @media print {
      html, body {
        width: 210mm;
        background: #FFFFFF !important;
        padding: 0 !important;
        margin: 0 !important;
        display: block;
      }
      .toolbar,
      .print-tip {
        display: none !important;
      }
      .pages-wrap {
        gap: 0;
        display: block;
      }
      .page {
        width: 210mm !important;
        height: 297mm !important;
        min-height: 297mm !important;
        grid-template-columns: 67mm 143mm !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
      }
    }
  </style>
</head>
<body>

  <!-- Floating Download / Print Bar -->
  <div class="toolbar">
    <div class="toolbar-left">
      <span class="toolbar-dot"></span>
      <div>
        <div>Anthony Yerindabo | Curriculum Vitae</div>
        <div class="toolbar-sub">A4 Print-Ready Executive Resume (2 Pages)</div>
      </div>
    </div>
    <div class="toolbar-actions">
      <a href="{{ url('/resume/download') }}" download="Anthony_Yerindabo_Resume.pdf" class="btn btn-primary">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
        Download PDF
      </a>
      <a href="{{ url('/portfolio') }}" class="btn btn-ghost">
        &larr; Back to Portfolio
      </a>
    </div>
  </div>

  <div class="pages-wrap">
    <!-- ==================== PAGE 1 ==================== -->
    <div class="page">
      <!-- Left Sidebar -->
      <aside class="sidebar">
        <div class="photo-wrap">
          <div class="photo-frame">
            <img src="{{ asset('developer.jpg') }}" alt="Anthony Yerindabo" />
          </div>
        </div>

        <!-- Contact -->
        <section>
          <h2 class="sidebar-section-title">Contact</h2>
          <ul class="contact-list">
            <li class="contact-item">
              <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>+256 772 651 444 / 0740 233 225</span>
            </li>
            <li class="contact-item">
              <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>anthonyerindabo01@gmail.com</span>
            </li>
            <li class="contact-item">
              <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
              <span>axtechnologies.net</span>
            </li>
            <li class="contact-item">
              <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Bushenyi / Kyegegwa, Uganda</span>
            </li>
            <li class="contact-item">
              <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 15h4"/><path d="M15 15h2"/><path d="M7 11h2"/><path d="M13 11h4"/></svg>
              <span>TMIS No: 21021788440224</span>
            </li>
          </ul>
        </section>

        <!-- Technical Stack -->
        <section>
          <h2 class="sidebar-section-title">Technical Skills</h2>
          <div class="tech-stack-group">
            <div class="tech-stack-label">Backend &amp; Databases</div>
            <div class="competency-pills">
              <span class="pill">PHP &amp; Laravel</span>
              <span class="pill">MySQL &amp; SQL</span>
              <span class="pill">REST APIs</span>
              <span class="pill">Payment &amp; SMS APIs</span>
              <span class="pill">Cloud Deployment</span>
            </div>
          </div>
          <div class="tech-stack-group">
            <div class="tech-stack-label">Web &amp; Mobile</div>
            <div class="competency-pills">
              <span class="pill">React &amp; TypeScript</span>
              <span class="pill">JavaScript &amp; HTML5</span>
              <span class="pill">Tailwind CSS</span>
              <span class="pill">React Native (Android)</span>
              <span class="pill">Responsive Design</span>
            </div>
          </div>
          <div class="tech-stack-group" style="margin-bottom: 0;">
            <div class="tech-stack-label">Teaching &amp; Tools</div>
            <div class="competency-pills">
              <span class="pill">Mathematics &amp; Physics</span>
              <span class="pill">LaTeX Typesetting</span>
              <span class="pill">MS Office Suite</span>
              <span class="pill">Educational Tech</span>
            </div>
          </div>
        </section>

        <!-- Languages -->
        <section>
          <h2 class="sidebar-section-title">Languages</h2>
          <div class="lang-list">
            <div class="lang-item">
              <div class="lang-row">
                <span class="lang-name">English</span>
                <span class="lang-level">Fluent</span>
              </div>
              <div class="lang-bar"><div class="lang-fill" style="width: 100%;"></div></div>
            </div>
            <div class="lang-item">
              <div class="lang-row">
                <span class="lang-name">Runyankore / Rukiga</span>
                <span class="lang-level">Fluent</span>
              </div>
              <div class="lang-bar"><div class="lang-fill" style="width: 100%;"></div></div>
            </div>
            <div class="lang-item">
              <div class="lang-row">
                <span class="lang-name">Luganda</span>
                <span class="lang-level">Good</span>
              </div>
              <div class="lang-bar"><div class="lang-fill" style="width: 78%;"></div></div>
            </div>
          </div>
        </section>

        <div class="sidebar-note">
          Combining rigorous Mathematics &amp; Physics training with production software engineering to solve real institutional challenges across East Africa.
        </div>
      </aside>

      <!-- Right Main Content -->
      <main class="main">
        <header class="header-block">
          <div>
            <h1 class="name">Anthony Yerindabo</h1>
            <div class="role-title">Full-Stack Software Engineer &amp; Mathematics / Physics Educator</div>
            <div class="role-sub">Founder &amp; Lead Developer, AX Technologies Uganda &bull; B.Sc. with Education (Upper Second)</div>
          </div>
          <div class="header-badge">Available for<br>Projects &amp; Roles</div>
        </header>

        <!-- Impact KPIs -->
        <div class="impact-strip">
          <div class="impact-box">
            <div class="impact-val">3+ Years</div>
            <div class="impact-lbl">Software Eng.</div>
          </div>
          <div class="impact-box orange">
            <div class="impact-val">15+ Schools</div>
            <div class="impact-lbl">Live on ERP</div>
          </div>
          <div class="impact-box">
            <div class="impact-val">2nd Upper</div>
            <div class="impact-lbl">B.Sc. Ed Honors</div>
          </div>
          <div class="impact-box orange">
            <div class="impact-val">Full Stack</div>
            <div class="impact-lbl">Web &amp; Android</div>
          </div>
        </div>

        <!-- Professional Summary -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Executive Profile
          </h2>
          <div class="profile-text">
            <p>Results-driven Full-Stack Software Engineer and Secondary School Mathematics &amp; Physics Educator holding a <strong>Bachelor of Science with Education (Physics &amp; Mathematics, Second Class Honours Upper Division)</strong> from Muni University. Founder of <strong>AX Technologies Uganda</strong>, with 3+ years of hands-on experience architecting, launching, and supporting production cloud ERPs, Android mobile apps, and custom institutional web portals.</p>
            <p>Uniquely bridges deep classroom pedagogy (O-Level &amp; A-Level Mathematics and Physics, UNEB CBC &amp; national assessment standards) with modern software engineering to deliver scalable EdTech systems actively relied upon by school directors, bursars, teachers, and parents across Uganda.</p>
          </div>
        </section>

        <!-- Professional Experience -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Professional Experience
          </h2>

          <div class="exp-list">
            <article class="exp-item">
              <div class="exp-header">
                <div class="exp-org">AX Technologies Uganda (Founder &amp; Lead Software Developer)</div>
                <div class="exp-date">2023 &ndash; Present</div>
              </div>
              <div class="exp-role">Bushenyi, Uganda &bull; Multi-Tenant SaaS, Android Apps &amp; Institutional Systems</div>
              <ul class="exp-bullets">
                <li>Architected and launched <strong>SmartSchool.ug</strong>, a multi-tenant cloud school ERP serving 15+ Primary and Secondary schools across Uganda with role-based portals for Headteachers, DOS, Bursars, Teachers, and Parents.</li>
                <li>Engineered automated UNEB Primary, O-Level CBC, and A-Level (Old &amp; New) grading engines, instant QR-verified PDF report cards, bursar fee ledgers, Mobile Money sync, and automated parent SMS gateways.</li>
                <li>Built and shipped the <strong>SmartSchool Android App</strong> (React Native / Expo) with offline-capable marks entry, attendance, report card exports, and real-time parent updates.</li>
                <li>Delivered bespoke institutional websites, LAN/desktop tools, database architectures, daily automated cloud backups, and on-site staff onboarding across Western Uganda.</li>
              </ul>
            </article>

            <article class="exp-item">
              <div class="exp-header">
                <div class="exp-org">King Solomon&rsquo;s College Kyatega</div>
                <div class="exp-date">Aug 2025 &ndash; Present</div>
              </div>
              <div class="exp-role">Teacher of Mathematics (O-Level &amp; A-Level)</div>
              <ul class="exp-bullets">
                <li>Deliver learner-centred O-Level and A-Level Mathematics instruction aligned with national curriculum and examination standards.</li>
                <li>Conduct continuous assessments, track learner performance data, provide targeted exam coaching, and integrate digital tools &amp; ICT problem-solving into classroom instruction.</li>
              </ul>
            </article>

            <article class="exp-item">
              <div class="exp-header">
                <div class="exp-org">Soma Secondary School</div>
                <div class="exp-date">Feb 2025 &ndash; Jun 2025</div>
              </div>
              <div class="exp-role">Assistant Teacher of Mathematics &amp; Physics (O-Level &amp; A-Level)</div>
              <ul class="exp-bullets">
                <li>Planned and taught O-Level and A-Level Mathematics and Physics using interactive, learner-centred methods, practical science sessions, and digital teaching aids.</li>
                <li>Prepared examination candidates and collaborated with school leadership on academic performance and digital administration initiatives.</li>
              </ul>
            </article>

            <article class="exp-item">
              <div class="exp-header">
                <div class="exp-org">Nyakabanga Secondary School</div>
                <div class="exp-date">Feb 2021 &ndash; Aug 2022</div>
              </div>
              <div class="exp-role">Assistant Teacher of Mathematics &amp; Physics (O-Level &amp; A-Level)</div>
              <ul class="exp-bullets">
                <li>Taught O-Level and A-Level Mathematics &amp; Physics, facilitated practical Physics laboratory sessions, remedial coaching, and candidate examination preparation.</li>
              </ul>
            </article>
          </div>
        </section>

        <div class="page-number">Page 1 of 2</div>
      </main>
    </div>

    <!-- ==================== PAGE 2 ==================== -->
    <div class="page">
      <!-- Left Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-mini-id">
          <div class="sidebar-mini-name">ANTHONY YERINDABO</div>
          <div class="sidebar-mini-role">Software Engineer &amp; STEM Educator</div>
        </div>

        <!-- Core Competencies -->
        <section>
          <h2 class="sidebar-section-title">Core Competencies</h2>
          <div class="competency-pills">
            <span class="pill">System Architecture</span>
            <span class="pill">Database Design</span>
            <span class="pill">Web Applications</span>
            <span class="pill">Android Development</span>
            <span class="pill">Mathematics Teaching</span>
            <span class="pill">Physics Teaching</span>
            <span class="pill">UNEB / CBC Grading</span>
            <span class="pill">Educational Technology</span>
            <span class="pill">Assessment &amp; Analytics</span>
            <span class="pill">Curriculum Delivery</span>
            <span class="pill">Staff Training</span>
            <span class="pill">Technical Support</span>
            <span class="pill">Learner Mentorship</span>
          </div>
        </section>

        <!-- Professional Attributes -->
        <section>
          <h2 class="sidebar-section-title">Professional Attributes</h2>
          <ul class="sidebar-bullets">
            <li>Strong analytical &amp; mathematical foundation</li>
            <li>End-to-end product builder (concept to launch)</li>
            <li>Dedicated to reliability &amp; clean UX</li>
            <li>Innovative technology-first problem solver</li>
            <li>Clear communicator &amp; collaborative leader</li>
            <li>Dependable, adaptable &amp; learner-focused</li>
            <li>Committed to continuous self-development</li>
          </ul>
        </section>

        <!-- Interests -->
        <section>
          <h2 class="sidebar-section-title">Focus &amp; Interests</h2>
          <ul class="sidebar-bullets">
            <li>Cloud SaaS &amp; multi-tenant architecture</li>
            <li>Educational technology (EdTech)</li>
            <li>Mobile &amp; offline-first engineering</li>
            <li>Mathematical modeling &amp; Physics</li>
            <li>International STEM education</li>
            <li>Research &amp; emerging technologies</li>
          </ul>
        </section>
      </aside>

      <!-- Right Main Content -->
      <main class="main" style="gap: 4.8mm; padding-top: 11mm;">
        <!-- Flagship Software Projects -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Key Software Systems &amp; Projects
          </h2>
          <div class="project-grid">
            <div class="project-card">
              <div class="project-title">
                <span>SmartSchool.ug Cloud ERP</span>
                <span class="project-tag">Production SaaS</span>
              </div>
              <p class="project-desc">
                Multi-tenant school ERP (Laravel, MySQL, Blade/React) serving 15+ Ugandan schools with UNEB Primary, O-Level CBC &amp; A-Level grading, instant QR report cards, bursar ledgers, Mobile Money &amp; bulk SMS alerts.
              </p>
            </div>
            <div class="project-card orange">
              <div class="project-title">
                <span>SmartSchool Android App</span>
                <span class="project-tag">React Native</span>
              </div>
              <p class="project-desc">
                Role-based Android companion app for Teachers, DOS, Parents, and Operations staff with offline-first marks &amp; attendance sync, in-app PDF report card export, and push notifications.
              </p>
            </div>
            <div class="project-card orange">
              <div class="project-title">
                <span>AX Technologies Web Platform</span>
                <span class="project-tag">React + TS</span>
              </div>
              <p class="project-desc">
                Modern full-stack corporate web platform (Laravel 12, Inertia.js, React, TypeScript, Tailwind CSS) with interactive product showcases, inquiry pipelines, and printable brochures.
              </p>
            </div>
            <div class="project-card">
              <div class="project-title">
                <span>Custom School Websites &amp; LAN Tools</span>
                <span class="project-tag">Web &amp; Desktop</span>
              </div>
              <p class="project-desc">
                Fast, SEO-ready institutional websites, online admission portals, and offline-capable desktop administration tools tailored for schools and growing businesses across Uganda.
              </p>
            </div>
          </div>
        </section>

        <!-- Education Background -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Education Background
          </h2>
          <div class="edu-list">
            <div class="edu-item">
              <div class="edu-header">
                <div class="edu-degree">Bachelor of Science with Education (Physics &amp; Mathematics)</div>
                <div class="edu-year">2022 &ndash; 2025</div>
              </div>
              <div class="edu-school">Muni University, Uganda &nbsp;&bull;&nbsp; <strong>Second Class Honours (Upper Division)</strong></div>
            </div>

            <div class="edu-item">
              <div class="edu-header">
                <div class="edu-degree">Uganda Advanced Certificate of Education (UACE)</div>
                <div class="edu-year">2019 &ndash; 2020</div>
              </div>
              <div class="edu-school">St. Kana Secondary School, Uganda</div>
            </div>

            <div class="edu-item">
              <div class="edu-header">
                <div class="edu-degree">Uganda Certificate of Education (UCE)</div>
                <div class="edu-year">2015 &ndash; 2018</div>
              </div>
              <div class="edu-school">Nyakabanga Secondary School, Uganda</div>
            </div>
          </div>
        </section>

        <!-- Leadership & Academic Service -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Leadership &amp; Academic Service
          </h2>
          <div class="exp-list">
            <article class="exp-item">
              <div class="exp-header">
                <div class="exp-org">Class Coordinator, Muni University</div>
                <div class="exp-date">2022 &ndash; 2025</div>
              </div>
              <div class="exp-role">Faculty of Education (B.Sc. with Education Cohort)</div>
              <ul class="exp-bullets">
                <li>Represented the year cohort throughout the degree programme and coordinated academic communication between students and faculty.</li>
                <li>Assisted in executing administrative and academic coordination duties assigned by the Office of the Dean, Faculty of Education.</li>
              </ul>
            </article>
          </div>
        </section>

        <!-- Referees -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Referees
          </h2>
          <div class="ref-grid">
            <div class="ref-card">
              <div>
                <div class="ref-name">Mr. Bonny Barinyenka G.K</div>
                <div class="ref-role">Rtd. Headteacher, Nyakabanga Secondary School</div>
              </div>
              <div class="ref-phone">Tel: 0772 467 775</div>
            </div>

            <div class="ref-card">
              <div>
                <div class="ref-name">Mrs. Bukirwa Joyce</div>
                <div class="ref-role">Dean, Faculty of Education, Muni University</div>
              </div>
              <div class="ref-phone">Tel: 0788 900 860</div>
            </div>

            <div class="ref-card">
              <div>
                <div class="ref-name">Mr. Taban Rashid</div>
                <div class="ref-role">Headteacher, Soma Secondary School</div>
              </div>
              <div class="ref-phone">Tel: 0774 815 179</div>
            </div>

            <div class="ref-card">
              <div>
                <div class="ref-name">Ms. Ninsiima Jolly</div>
                <div class="ref-role">Headteacher, Nyakabanga Secondary School</div>
              </div>
              <div class="ref-phone">Tel: 0772 906 716</div>
            </div>
          </div>
        </section>

        <!-- Declaration -->
        <section>
          <h2 class="section-heading">
            <span class="section-accent-bar"></span>
            Declaration
          </h2>
          <div class="declaration-box">
            <p class="declaration-text">
              I hereby declare that the information provided in this Curriculum Vitae is true and correct to the best of my knowledge and belief.
            </p>
            <div class="sig-row">
              <div class="sig-col">
                <div class="sig-value">Anthony Yerindabo</div>
                <div class="sig-label">Full Name</div>
              </div>
              <div class="sig-col">
                <div class="sig-value">
                  <img class="sig-img" src="{{ asset('images/anthony-signature.png') }}" alt="Signature of Anthony Yerindabo" />
                </div>
                <div class="sig-label">Signature</div>
              </div>
              <div class="sig-col">
                <div class="sig-value">{{ date('d M Y') }}</div>
                <div class="sig-label">Date</div>
              </div>
            </div>
          </div>
        </section>

        <div class="page-number">Page 2 of 2</div>
      </main>
    </div>
  </div>
</body>
</html>
