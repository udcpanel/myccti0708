<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $filters = $request->only(['search', 'sort', 'direction']);

        $coupons = \App\Models\Coupon::query()
            ->with(['courses', 'batches'])
            ->when($filters['search'] ?? null, function ($query, $search) {
                $query->where('code', 'like', '%' . $search . '%')
                      ->orWhere('type', 'like', '%' . $search . '%');
            })
            ->when($filters['sort'] ?? null, function ($query, $sort) use ($filters) {
                $query->orderBy($sort, $filters['direction'] ?? 'asc');
            }, function ($query) {
                $query->latest();
            })
            ->paginate(10)
            ->withQueryString();

        $courses = \App\Models\CourseList::all();
        $batches = \App\Models\Batch::select('id', 'batch_number', 'batch_name')->get()->map(function ($batch) {
            $batch->displayLabel = $batch->batch_number . ' | ' . $batch->batch_name;
            return $batch;
        });

        return inertia('Dashboard/Coupons/Index', [
            'coupons' => $coupons,
            'filters' => $filters,
            'courses' => $courses,
            'batches' => $batches,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'code' => 'required|string|unique:coupons,code',
            'type' => 'required|in:fixed,percent',
            'value' => 'required|numeric|min:0',
            'course_ids' => 'nullable|array',
            'course_ids.*' => 'exists:courses_list,id',
            'batch_ids' => 'nullable|array',
            'batch_ids.*' => 'exists:batches,id',
            'active' => 'boolean',
        ]);

        $coupon = \App\Models\Coupon::create($validatedData);
        $coupon->courses()->sync($request->input('course_ids'));
        $coupon->batches()->sync($request->input('batch_ids'));

        return redirect()->route('dashboard.coupons.index')
            ->with('success', 'Coupon created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(\App\Models\Coupon $coupon)
    {
        return response()->json($coupon);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(\App\Models\Coupon $coupon)
    {
        return response()->json($coupon);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, \App\Models\Coupon $coupon)
    {
        $validatedData = $request->validate([
            'code' => 'required|string|unique:coupons,code,' . $coupon->id,
            'type' => 'required|in:fixed,percent',
            'value' => 'required|numeric|min:0',
            'course_ids' => 'nullable|array',
            'course_ids.*' => 'exists:courses_list,id',
            'batch_ids' => 'nullable|array',
            'batch_ids.*' => 'exists:batches,id',
            'active' => 'boolean',
        ]);

        $coupon->update($validatedData);
        $coupon->courses()->sync($request->input('course_ids'));
        $coupon->batches()->sync($request->input('batch_ids'));

        return redirect()->route('dashboard.coupons.index')
            ->with('success', 'Coupon updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(\App\Models\Coupon $coupon)
    {
        $coupon->delete();

        return redirect()->route('dashboard.coupons.index')
            ->with('success', 'Coupon deleted successfully.');
    }
}
