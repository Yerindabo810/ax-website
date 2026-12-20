@php
    $metaTitle = $seo['title'] ?? 'AX Technologies Uganda | Web Application Development & Software Systems';
    $metaDescription = $seo['description'] ?? 'AX Technologies Uganda is a full stack web application development firm in Bushenyi, Uganda. Developers of SmartSchool.ug and CampusDesk.';
    $metaCanonical = $seo['canonical'] ?? url()->current();
    $metaOgImage = $seo['ogImage'] ?? asset('ax-logo.png');
    $metaOgType = $seo['ogType'] ?? 'website';
    $includeAdsense = $seo['includeAdsense'] ?? true;
    $includeTurnstile = $seo['includeTurnstile'] ?? false;
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title inertia>{{ $metaTitle }}</title>

    <meta name="description" content="{{ $metaDescription }}" />
    <meta name="author" content="AX Technologies Uganda" />
    <link rel="canonical" href="{{ $metaCanonical }}" />

    <meta property="og:type" content="{{ $metaOgType }}" />
    <meta property="og:title" content="{{ $metaTitle }}" />
    <meta property="og:description" content="{{ $metaDescription }}" />
    <meta property="og:url" content="{{ $metaCanonical }}" />
    <meta property="og:image" content="{{ $metaOgImage }}" />
    <meta name="twitter:card" content="summary_large_image" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700;800&display=swap"
        rel="stylesheet"
    />

    <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="any" />
    <link rel="icon" type="image/png" sizes="48x48" href="{{ asset('favicon-48x48.png') }}" />
    <link rel="icon" type="image/png" sizes="96x96" href="{{ asset('favicon-96x96.png') }}" />
    <link rel="icon" type="image/png" sizes="192x192" href="{{ asset('favicon-192x192.png') }}" />
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}" />

    @if ($includeAdsense)
        <meta name="google-adsense-account" content="ca-pub-4694382159711156" />
        <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4694382159711156"
            crossorigin="anonymous"
        ></script>
    @endif

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-600/15 selection:text-blue-900 overflow-x-hidden">
    @inertia

    @if ($includeTurnstile)
        <script src="{{ asset('cloudflare-security.php?js=1') }}" defer></script>
    @endif
</body>
</html>
