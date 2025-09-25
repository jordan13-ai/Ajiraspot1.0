<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\EmployerNewApplicantMail;
use App\Mail\SeekerApplicationConfirmationMail;
use App\Models\Application;
use App\Models\Job;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ApplicationController extends Controller
{
    public function store(Request $request, Job $job)
    {
        $data = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email'],
            'phone' => ['nullable', 'string', 'max:50'],
            'cover_letter' => ['nullable', 'string'],
            'cv' => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
        ]);

        $cvPath = null;
        if ($request->hasFile('cv')) {
            $cvPath = $request->file('cv')->store('cvs', 'public');
        }

        $application = Application::create([
            'job_id' => $job->id,
            'user_id' => optional($request->user())->id,
            'full_name' => $data['full_name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
            'cv_path' => $cvPath,
            'cover_letter' => $data['cover_letter'] ?? null,
        ]);

        // Notify seeker
        Mail::to($application->email)->queue(new SeekerApplicationConfirmationMail($application));
        // Notify employer
        $employerEmail = $job->company->user->email ?? null;
        if ($employerEmail) {
            Mail::to($employerEmail)->queue(new EmployerNewApplicantMail($application));
        }

        return response()->json($application->load('job.company'), 201);
    }
}

