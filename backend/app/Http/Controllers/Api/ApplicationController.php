<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NewApplicationNotification;
use App\Models\Application;
use App\Models\Job;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ApplicationController extends Controller
{
	public function store(Request $request, Job $job)
	{
		$data = $request->validate([
			'full_name' => 'required|string|max:255',
			'email' => 'required|email',
			'phone' => 'nullable|string|max:50',
			'cover_letter' => 'nullable|string',
			'cv_path' => 'nullable|string',
		]);
		$data['job_id'] = $job->id;
		$data['user_id'] = optional($request->user())->id;

		$application = Application::create($data);

		// Notify employer (placeholder: send to company website email if available)
		try {
			Mail::to('employer@example.com')->queue(new NewApplicationNotification($application));
			Mail::to($application->email)->queue(new NewApplicationNotification($application));
		} catch (\Throwable $e) {
			// ignore mail failures in this scaffold
		}

		return response()->json($application, 201);
	}
}

