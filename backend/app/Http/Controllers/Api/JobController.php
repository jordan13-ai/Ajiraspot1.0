<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Job;
use Illuminate\Http\Request;

class JobController extends Controller
{
    public function index(Request $request)
    {
        $query = Job::query()->with(['company', 'category'])->where('is_published', true);

        if ($search = $request->string('q')->toString()) {
            $query->where(fn($q) => $q->where('title', 'like', "%$search%")->orWhere('description', 'like', "%$search%"));
        }
        if ($categoryId = $request->integer('category_id')) {
            $query->where('category_id', $categoryId);
        }
        if ($location = $request->string('location')->toString()) {
            $query->where('location', 'like', "%$location%");
        }
        if ($type = $request->string('type')->toString()) {
            $query->where('type', $type);
        }

        $query->where(function ($q) {
            $q->whereNull('deadline_at')->orWhere('deadline_at', '>', now());
        });

        return $query->orderByDesc('id')->paginate(20);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:jobs,slug',
            'company_id' => 'required|exists:companies,id',
            'category_id' => 'nullable|exists:categories,id',
            'location' => 'nullable|string|max:255',
            'type' => 'required|string|max:50',
            'description' => 'required|string',
            'salary_min' => 'nullable|integer',
            'salary_max' => 'nullable|integer',
            'deadline_at' => 'nullable|date',
            'is_published' => 'boolean',
        ]);
        return Job::create($data);
    }

    public function show(Job $job)
    {
        return $job->load(['company', 'category']);
    }

    public function update(Request $request, Job $job)
    {
        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'slug' => "sometimes|string|max:255|unique:jobs,slug,{$job->id}",
            'company_id' => 'sometimes|exists:companies,id',
            'category_id' => 'nullable|exists:categories,id',
            'location' => 'nullable|string|max:255',
            'type' => 'sometimes|string|max:50',
            'description' => 'sometimes|string',
            'salary_min' => 'nullable|integer',
            'salary_max' => 'nullable|integer',
            'deadline_at' => 'nullable|date',
            'is_published' => 'boolean',
        ]);
        $job->update($data);
        return $job;
    }

    public function destroy(Job $job)
    {
        $job->delete();
        return response()->noContent();
    }
}

