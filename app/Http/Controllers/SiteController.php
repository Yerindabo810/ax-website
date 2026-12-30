<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class SiteController extends Controller
{
    private function renderPage(string $component, array $seo, array $props = []): Response
    {
        return Inertia::render($component, [
            ...$props,
            'seo' => $seo,
        ])->withViewData('seo', $seo);
    }

    public function home(): Response
    {
        return $this->renderPage('Home', [
            'title' => 'AX Technologies Uganda | Web Application Development & Software Systems',
            'description' => 'AX Technologies Uganda is a full stack web application development firm in Bushenyi, Uganda. Creators of SmartSchool.ug.',
            'canonical' => 'https://axtechnologies.net/',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
        ]);
    }

    public function systems(): Response
    {
        return $this->renderPage('Systems', [
            'title' => 'SmartSchool.ug & Software Systems | AX Technologies Uganda',
            'description' => 'Explore SmartSchool.ug and custom software systems engineered by AX Technologies Uganda.',
            'canonical' => 'https://axtechnologies.net/systems',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
        ]);
    }

    public function smartschool(): Response
    {
        return $this->renderPage('SmartSchool', [
            'title' => 'SmartSchool.ug | Primary & Secondary School Management System Uganda',
            'description' => 'SmartSchool.ug is an all-in-one school ERP for primary and secondary schools in Uganda. CBC Lower Secondary Curriculum grading, automated instant report cards, and parent SMS.',
            'canonical' => 'https://axtechnologies.net/systems/smartschool',
            'ogImage' => 'https://axtechnologies.net/images/smartschool-executive-dashboard.png',
        ]);
    }

    public function openBooks(): Response
    {
        return $this->renderPage('OpenBooks', [
            'title' => 'Open Books Uganda | Free Online Digital Library by AX Technologies',
            'description' => 'Explore 400+ free Ugandan O-Level and A-Level textbooks and educational resources on Open Books Uganda (ebooks.axtechnologies.net), managed by AX Technologies.',
            'canonical' => 'https://axtechnologies.net/systems/open-books',
            'ogImage' => 'https://axtechnologies.net/images/open-books-desktop-hero.png',
        ]);
    }

    public function services(): Response
    {
        return $this->renderPage('Services', [
            'title' => 'Software Engineering Services & Partnerships | AX Technologies Uganda',
            'description' => 'Custom web applications, Android mobile apps, institutional websites, and strategic software partnerships in Bushenyi, Uganda.',
            'canonical' => 'https://axtechnologies.net/services',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
        ]);
    }

    public function pricing(): Response
    {
        return $this->renderPage('Pricing', [
            'title' => 'SmartSchool.ug Pricing | AX Technologies Uganda',
            'description' => 'Compare SmartSchool.ug annual school management plans from AX Technologies Uganda.',
            'canonical' => 'https://axtechnologies.net/pricing',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
        ]);
    }

    public function about(): Response
    {
        return $this->renderPage('About', [
            'title' => 'About AX Technologies Uganda | Software Engineering in Bushenyi',
            'description' => 'Learn about AX Technologies Uganda, our software engineering mission in Bushenyi, data security standards, and partner school network.',
            'canonical' => 'https://axtechnologies.net/about',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
        ]);
    }

    public function portfolio(): Response
    {
        return $this->renderPage('Portfolio', [
            'title' => 'Mr. Anthony Yerindabo | Founder & Software Developer — AX Technologies Uganda',
            'description' => 'Developer portfolio of Mr. Anthony Yerindabo, Founder of AX Technologies Uganda. B.Sc. with Education (Physics & Mathematics) from Muni University with 3+ years building websites, web applications, mobile apps, and desktop applications.',
            'canonical' => 'https://axtechnologies.net/portfolio',
            'ogImage' => 'https://axtechnologies.net/developer.jpg',
            'ogType' => 'profile',
        ]);
    }

    public function downloads(): Response
    {
        return $this->renderPage('Downloads', [
            'title' => 'Downloads, Android APK & Brochures | AX Technologies Uganda',
            'description' => 'Download the official SmartSchool Mobile Android APK, access printable brochures, and open verified AX Technologies client portals.',
            'canonical' => 'https://axtechnologies.net/downloads',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
        ]);
    }

    public function contact(): Response
    {
        return $this->renderPage('Contact', [
            'title' => 'Contact AX Technologies Uganda | Bushenyi, Uganda',
            'description' => 'Contact AX Technologies Uganda in Bushenyi. Call 0772 651 444 / 0740 233 225 or email axtechnologiesug@gmail.com for web development and software inquiries.',
            'canonical' => 'https://axtechnologies.net/contact',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
            'includeTurnstile' => true,
        ]);
    }

    public function privacyPolicy(): Response
    {
        return $this->renderPage('PrivacyPolicy', [
            'title' => 'Privacy Policy | AX Technologies Uganda',
            'description' => 'Official Privacy Policy of AX Technologies Uganda. Learn how we collect, protect, and process data across SmartSchool.ug under Uganda DPPA 2019.',
            'canonical' => 'https://axtechnologies.net/privacy-policy',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
            'includeAdsense' => false,
        ]);
    }

    public function termsOfService(): Response
    {
        return $this->renderPage('TermsOfService', [
            'title' => 'Terms of Service | AX Technologies Uganda',
            'description' => 'Official Terms of Service of AX Technologies Uganda. Review institutional licensing, subscriptions, SLA, and acceptable use terms for SmartSchool.ug and our systems.',
            'canonical' => 'https://axtechnologies.net/terms-of-service',
            'ogImage' => 'https://axtechnologies.net/ax-logo.png',
            'includeAdsense' => false,
        ]);
    }

    public function poster()
    {
        return view('poster');
    }

    public function downloadBrochure()
    {
        $path = base_path('files/AX_Technologies_Uganda_Brochure.pdf');
        abort_unless(file_exists($path), 404);

        return response()->download($path, 'AX_Technologies_Uganda_Brochure.pdf', [
            'Content-Type' => 'application/pdf',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }

    public function resume()
    {
        return view('resume');
    }

    public function downloadResume()
    {
        $path = base_path('files/Anthony_Yerindabo_Resume.pdf');
        abort_unless(file_exists($path), 404);

        return response()->download($path, 'Anthony_Yerindabo_Resume.pdf', [
            'Content-Type' => 'application/pdf',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }
}
