<?php

use App\Http\Controllers\Api\ReferrerLookupController;
use App\Http\Controllers\Api\CouponController;

Route::get('/referrer/{student_id}', App\Http\Controllers\Api\ReferrerLookupController::class);
Route::post('/coupons/validate', [CouponController::class, 'validateCoupon']);