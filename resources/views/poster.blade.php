<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AX Technologies Uganda — Software Suite Poster</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: #080f1d;
      color: #fff;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem 1rem;
      min-height: 100vh;
    }
    .action-bar { display: flex; gap: 1rem; margin-bottom: 1.5rem; z-index: 10; }
    .btn {
      background: #2563eb; color: #fff; border: none; padding: 0.75rem 1.5rem;
      border-radius: 9999px; font-size: 0.95rem; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; gap: 0.5rem;
      box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4); transition: all 0.2s; text-decoration: none;
    }
    .btn:hover { background: #1d4ed8; transform: translateY(-2px); }
    .btn-secondary { background: #1e293b; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3); border: 1px solid #334155; }
    .btn-secondary:hover { background: #334155; }
    .poster {
      width: 100%; max-width: 820px;
      background: radial-gradient(circle at 10% 10%, #172554 0%, #0b1329 55%, #050b17 100%);
      border: 2px solid rgba(59, 130, 246, 0.35); border-radius: 28px;
      box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 50px rgba(37, 99, 235, 0.15);
      overflow: hidden; position: relative; padding: 2.5rem;
    }
    .poster-header {
      display: flex; justify-content: space-between; align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 1.25rem; margin-bottom: 1.5rem;
    }
    .brand-wrap { display: flex; align-items: center; gap: 1rem; }
    .brand-logo-img { width: 54px; height: 54px; object-fit: contain; }
    .brand-title { font-size: 1.5rem; font-weight: 900; letter-spacing: -0.02em; color: #fff; }
    .brand-title span { color: #60a5fa; }
    .brand-tag { font-size: 0.78rem; font-weight: 600; color: #94a3b8; letter-spacing: 0.05em; text-transform: uppercase; }
    .badge-nation {
      background: rgba(245, 158, 11, 0.15); border: 1px solid rgba(245, 158, 11, 0.4); color: #fbbf24;
      font-size: 0.8rem; font-weight: 700; padding: 0.4rem 0.9rem; border-radius: 9999px;
      display: flex; align-items: center; gap: 0.4rem;
    }
    .headline-wrap { text-align: center; margin-bottom: 2rem; }
    .top-eyebrow { display: inline-block; font-size: 0.8rem; font-weight: 800; color: #38bdf8; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 0.5rem; }
    .main-heading { font-size: 2.2rem; font-weight: 900; line-height: 1.15; letter-spacing: -0.03em; margin-bottom: 0.75rem; }
    .main-heading span { background: linear-gradient(135deg, #60a5fa 0%, #f59e0b 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .sub-heading { color: #cbd5e1; font-size: 1rem; max-width: 600px; margin: 0 auto; line-height: 1.5; }
    .systems-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 2rem; }
    @media (min-width: 769px) { .systems-grid .system-card:last-child { grid-column: 1 / -1; } }
    .system-card {
      background: rgba(15, 23, 42, 0.75); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 20px;
      padding: 1.4rem; display: flex; flex-direction: column; justify-content: space-between;
    }
    .card-top { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 0.85rem; }
    .card-icon { width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0; color: #fff; }
    .icon-school { background: linear-gradient(135deg, #1e40af, #3b82f6); }
    .icon-books { background: linear-gradient(135deg, #4338ca, #6366f1); }
    .card-title { font-size: 1.15rem; font-weight: 800; color: #fff; }
    .card-subtitle { font-size: 0.8rem; font-weight: 600; color: #94a3b8; }
    .card-points { list-style: none; margin-bottom: 1rem; }
    .card-points li { font-size: 0.82rem; color: #e2e8f0; margin-bottom: 0.45rem; display: flex; align-items: flex-start; gap: 0.45rem; line-height: 1.4; }
    .card-points li i { color: #38bdf8; font-size: 0.75rem; margin-top: 0.25rem; }
    .card-link {
      background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 0.45rem 0.75rem; border-radius: 10px; font-size: 0.75rem; font-weight: 700; color: #93c5fd;
      display: flex; align-items: center; justify-content: space-between;
    }
    .poster-footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 1.5rem;
      display: flex; justify-content: space-between; align-items: center; gap: 1rem;
    }
    .footer-left h4 { font-size: 1.1rem; font-weight: 800; color: #fff; margin-bottom: 0.2rem; }
    .footer-left p { font-size: 0.82rem; color: #94a3b8; }
    .contact-box { display: flex; align-items: center; gap: 1.25rem; }
    .contact-pill { background: #10b981; color: #fff; padding: 0.65rem 1.25rem; border-radius: 9999px; font-weight: 800; font-size: 0.95rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none; }
    .web-pill { background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); color: #fff; padding: 0.65rem 1.25rem; border-radius: 9999px; font-weight: 700; font-size: 0.9rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none; }
    @media print {
      @page { size: auto; margin: 0; }
      body { background: #080f1d !important; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      .action-bar { display: none !important; }
      .poster { border: none; border-radius: 0; max-width: 100%; width: 100%; box-shadow: none; }
    }
    @media (max-width: 768px) {
      .systems-grid { grid-template-columns: 1fr; }
      .poster-footer { flex-direction: column; text-align: center; }
      .contact-box { flex-direction: column; gap: 0.75rem; }
    }
  </style>
</head>
<body>
  <div class="action-bar">
    <button class="btn" onclick="window.print()"><i class="fa-solid fa-print"></i> Print / Save as PDF</button>
    <a href="{{ url('/') }}" class="btn btn-secondary"><i class="fa-solid fa-arrow-left"></i> Back to Website</a>
  </div>

  <div class="poster" id="printablePoster">
    <header class="poster-header">
      <div class="brand-wrap">
        <img src="{{ asset('ax-logo.png') }}" alt="AX Technologies Uganda Logo" class="brand-logo-img" onerror="this.src='{{ asset('logo.png') }}'">
        <div>
          <div class="brand-title">AX <span>TECHNOLOGIES</span></div>
          <div class="brand-tag">Uganda &bull; Bushenyi Software Engineering</div>
        </div>
      </div>
      <div class="badge-nation"><i class="fa-solid fa-shield-halved"></i> Made for Uganda</div>
    </header>

    <div class="headline-wrap">
      <span class="top-eyebrow">Enterprise Cloud &amp; Educational Software</span>
      <h1 class="main-heading">Automate Your Operations.<br><span>Eliminate Revenue Losses.</span></h1>
      <p class="sub-heading">Tailored software built for Ugandan schools, colleges &amp; campuses, and growing enterprises.</p>
    </div>

    <div class="systems-grid">
      <div class="system-card">
        <div>
          <div class="card-top">
            <div class="card-icon icon-school"><i class="fa-solid fa-graduation-cap"></i></div>
            <div>
              <div class="card-title">SmartSchool.ug</div>
              <div class="card-subtitle">School Management &amp; CBC Cloud</div>
            </div>
          </div>
          <ul class="card-points">
            <li><i class="fa-solid fa-circle-check"></i> Instant CBC Lower Secondary reports with QR codes</li>
            <li><i class="fa-solid fa-circle-check"></i> Automated tuition fees collection &amp; receipting</li>
            <li><i class="fa-solid fa-circle-check"></i> Instant parent SMS alerts for fees &amp; marks</li>
          </ul>
        </div>
        <div class="card-link"><span>school.axtechnologies.net</span><i class="fa-solid fa-arrow-up-right-from-square"></i></div>
      </div>

      <div class="system-card">
        <div>
          <div class="card-top">
            <div class="card-icon icon-school"><i class="fa-solid fa-building-columns"></i></div>
            <div>
              <div class="card-title">CampusDesk</div>
              <div class="card-subtitle">Multi-Campus &amp; Vocational School ERP</div>
            </div>
          </div>
          <ul class="card-points">
            <li><i class="fa-solid fa-circle-check"></i> SchoolPay sync, WhatsApp receipts &amp; vocational trades</li>
            <li><i class="fa-solid fa-circle-check"></i> Student &amp; parent self-service web portals</li>
            <li><i class="fa-solid fa-circle-check"></i> Schemes of work, sickbay clinic &amp; Dean passouts</li>
          </ul>
        </div>
        <div class="card-link"><span>campusdesk.axtechnologies.net</span><i class="fa-solid fa-arrow-up-right-from-square"></i></div>
      </div>

      <div class="system-card">
        <div>
          <div class="card-top">
            <div class="card-icon icon-books"><i class="fa-solid fa-chart-line"></i></div>
            <div>
              <div class="card-title">BizBooks.ug</div>
              <div class="card-subtitle">Cloud Accounting &amp; Invoicing ERP</div>
            </div>
          </div>
          <ul class="card-points">
            <li><i class="fa-solid fa-circle-check"></i> Professional invoices, quotations &amp; billing receipts</li>
            <li><i class="fa-solid fa-circle-check"></i> Real-time profit/loss audits &amp; expense ledgers</li>
            <li><i class="fa-solid fa-circle-check"></i> Bank reconciliation &amp; tax compliance records</li>
          </ul>
        </div>
        <div class="card-link"><span>books.axtechnologies.net</span><i class="fa-solid fa-arrow-up-right-from-square"></i></div>
      </div>
    </div>

    <footer class="poster-footer">
      <div class="footer-left">
        <h4>Book a Free Live Demo Today</h4>
        <p>Bushenyi, Uganda &bull; Deployments Across All Districts</p>
      </div>
      <div class="contact-box">
        <a href="https://wa.me/256772651444" class="contact-pill" target="_blank"><i class="fa-brands fa-whatsapp"></i> <span>0772 651 444</span></a>
        <a href="https://axtechnologies.net" class="web-pill" target="_blank"><i class="fa-solid fa-globe"></i> <span>axtechnologies.net</span></a>
      </div>
    </footer>
  </div>
</body>
</html>
