<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\PreferredBatchTime;
use Inertia\Inertia;

class PreferredBatchTimeController extends Controller
{
    public function index(Request $request)
    {
        $query = PreferredBatchTime::query();

        if ($request->has('search')) {
            $query->where('shift', 'like', '%' . $request->search . '%');
        }

        $preferredBatchTimes = $query->paginate($request->get('per_page', 10));

        return Inertia::render('Dashboard/PreferredBatchTime/Index', [
            'preferredBatchTimes' => $preferredBatchTimes,
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'shift' => 'required|string|in:Morning,Afternoon,Evening,Weekend',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
        ]);

        PreferredBatchTime::create($request->all());

        return redirect()->route('dashboard.preferred-batch-times.index')
            ->with('success', 'Preferred batch time created successfully.');
    }

    public function update(Request $request, PreferredBatchTime $preferredBatchTime)
    {
        $request->validate([
            'shift' => 'required|string|in:Morning,Afternoon,Evening,Weekend',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
        ]);

        $preferredBatchTime->update($request->all());

        return redirect()->route('dashboard.preferred-batch-times.index')
            ->with('success', 'Preferred batch time updated successfully.');
    }

    public function destroy(PreferredBatchTime $preferredBatchTime)
    {
        $preferredBatchTime->delete();

        return redirect()->route('dashboard.preferred-batch-times.index')
            ->with('success', 'Preferred batch time deleted successfully.');
    }
}

