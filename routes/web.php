<?php

use App\Http\Controllers\InquiryController;
use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'home'])->name('home');
Route::get('/systems', [SiteController::class, 'systems'])->name('systems');
Route::get('/systems/smartschool', [SiteController::class, 'smartschool'])->name('smartschool');
Route::get('/systems/open-books', [SiteController::class, 'openBooks'])->name('open-books');
Route::redirect('/systems/campusdesk', '/systems/smartschool', 301);
Route::get('/services', [SiteController::class, 'services'])->name('services');
Route::redirect('/pricing', '/systems/smartschool', 301);
Route::get('/about', [SiteController::class, 'about'])->name('about');
Route::get('/portfolio', [SiteController::class, 'portfolio'])->name('portfolio');
Route::get('/resume', [SiteController::class, 'resume'])->name('resume');
Route::get('/resume/download', [SiteController::class, 'downloadResume'])->name('resume.download');
Route::get('/downloads', [SiteController::class, 'downloads'])->name('downloads');
Route::get('/contact', [SiteController::class, 'contact'])->name('contact');
Route::post('/contact', [InquiryController::class, 'store'])->name('contact.submit');
Route::get('/privacy-policy', [SiteController::class, 'privacyPolicy'])->name('privacy-policy');
Route::get('/terms-of-service', [SiteController::class, 'termsOfService'])->name('terms-of-service');
Route::get('/poster', [SiteController::class, 'poster'])->name('poster');
Route::get('/brochure', [SiteController::class, 'poster'])->name('brochure');
Route::get('/brochure/download', [SiteController::class, 'downloadBrochure'])->name('brochure.download');

// Backward-compatible 301 redirects for legacy .html URLs
Route::redirect('/index.html', '/', 301);
Route::redirect('/smartschool.html', '/systems/smartschool', 301);
Route::redirect('/campusdesk.html', '/systems/smartschool', 301);
foreach ([
    'systems',
    'services',
    'pricing',
    'about',
    'portfolio',
    'downloads',
    'contact',
    'privacy-policy',
    'terms-of-service',
    'poster',
] as $slug) {
    Route::redirect('/' . $slug . '.html', '/' . $slug, 301);
}
