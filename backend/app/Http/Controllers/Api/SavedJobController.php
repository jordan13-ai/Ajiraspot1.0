<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Job;
use App\Models\SavedJob;
use Illuminate\Http\Request;

class SavedJobController extends Controller
{
    public function store(Request $request, Job $job)
    {
        $request->validate([]);
        $userId = optional($request->user())->id;
        abort_if(!$userId, 401);
        $saved = SavedJob::firstOrCreate(['job_id' => $job->id, 'user_id' => $userId]);
        return response()->json($saved, 201);
    }

    public function destroy(Request $request, Job $job)
    {
        $userId = optional($request->user())->id;
        abort_if(!$userId, 401);
        SavedJob::where('job_id', $job->id)->where('user_id', $userId)->delete();
        return response()->noContent();
    }
}

