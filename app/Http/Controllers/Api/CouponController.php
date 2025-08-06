<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function validateCoupon(Request $request)
    {
        $request->validate([
            'coupon_code' => 'required|string',
            'course_id' => 'required|string',
            'batch_id' => 'required|string',
        ]);

        $coupon = Coupon::where('code', $request->coupon_code)->first();

        if (!$coupon || !$coupon->active) {
            return response()->json(['error' => 'Invalid or expired coupon.'], 404);
        }

        if ($coupon->course_id && $coupon->course_id != $request->course_id) {
            return response()->json(['error' => 'Coupon not valid for this course.'], 422);
        }

        if ($coupon->batch_id && $coupon->batch_id != $request->batch_id) {
            return response()->json(['error' => 'Coupon not valid for this batch.'], 422);
        }

        return response()->json([
            'id' => $coupon->id,
            'code' => $coupon->code,
            'type' => $coupon->type,
            'value' => $coupon->value,
        ]);
    }
}
