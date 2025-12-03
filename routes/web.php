<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactInquiry;

// Home
Route::get('/', function () { return view('home'); });

// Contact form
Route::get('/contact', function () { return view('contact'); });
Route::post('/contact', [ContactController::class, 'send']);

// Thank you page
Route::get('/thankyou', function () { return view('thankyou'); });

// Inner pages
Route::get('/about-us', function () { return view('about_us'); });
Route::get('/brand-identity', function () { return view('brand_identity'); });
Route::get('/case-studies', function () { return view('case_studies'); });
Route::get('/corporate-website', function () { return view('corporate_website'); });
Route::get('/ecommerce-development', function () { return view('ecommerce_development'); });
Route::get('/graphic-design', function () { return view('graphic_design'); });
Route::get('/industries', function () { return view('industries'); });
Route::get('/insights', function () { return view('insights'); });
Route::get('/mobile-design', function () { return view('mobile_design'); });
Route::get('/motion-graphic', function () { return view('motion_graphic'); });
Route::get('/mvp', function () { return view('mvp'); });
Route::get('/service', function () { return view('service'); });
Route::get('/ui-ux-design', function () { return view('ui_ux_design'); });
Route::get('/web-design', function () { return view('web_design'); });
Route::get('/wow-website', function () { return view('wow_website'); });

// Test mail
Route::get('/test-mail', function () {
    $sample = [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'project_details' => 'This is a test email from /test-mail route.',
        'services' => ['Web Design', 'Development'],
        'budget' => 'Lite Mode $15,000'
    ];
    $recipient = env('MAIL_TO_ADDRESS', 'abdullah.qamar137@gmail.com');
    Mail::to($recipient)->send(new ContactInquiry($sample));
    return 'Test email sent to ' . $recipient;
});
