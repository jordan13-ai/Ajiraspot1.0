<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Job;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class JobController extends Controller
{
    public function index(Request $request)
    {
        $query = Job::query()->with(['company', 'category'])
            ->where('is_published', true)
            ->when($request->get('q'), function ($q, $term) {
                $q->where(function ($inner) use ($term) {
                    $inner->where('title', 'like', "%$term%")
                        ->orWhere('description', 'like', "%$term%");
                });
            })
            ->when($request->get('category'), fn($q, $c) => $q->whereHas('category', fn($cq) => $cq->where('slug', $c)))
            ->when($request->get('location'), fn($q, $l) => $q->where('location', 'like', "%$l%"))
            ->when($request->get('type'), fn($q, $t) => $q->where('type', $t))
            ->when(true, fn($q) => $q->where(function ($qq) {
                $qq->whereNull('deadline')->orWhereDate('deadline', '>=', now()->toDateString());
            }));

        return $query->orderByDesc('id')->paginate(12);
    }

    public function show(Job $job)
    {
        $job->load(['company', 'category']);
        return $job;
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'company_id' => ['required', 'exists:companies,id'],
            'category_id' => ['required', 'exists:categories,id'],
            'title' => ['required', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'type' => ['required', 'in:full-time,part-time,contract,internship,remote'],
            'salary_min' => ['nullable', 'numeric'],
            'salary_max' => ['nullable', 'numeric'],
            'deadline' => ['nullable', 'date'],
            'is_published' => ['boolean'],
            'description' => ['required', 'string'],
        ]);

        $data['slug'] = Str::slug($data['title']).'-'.Str::random(6);
        $job = Job::create($data);
        return response()->json($job->fresh(['company', 'category']), 201);
    }

    public function update(Request $request, Job $job)
    {
        $data = $request->validate([
            'category_id' => ['sometimes', 'exists:categories,id'],
            'title' => ['sometimes', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'type' => ['sometimes', 'in:full-time,part-time,contract,internship,remote'],
            'salary_min' => ['nullable', 'numeric'],
            'salary_max' => ['nullable', 'numeric'],
            'deadline' => ['nullable', 'date'],
            'is_published' => ['boolean'],
            'description' => ['sometimes', 'string'],
        ]);

        if (isset($data['title'])) {
            $data['slug'] = Str::slug($data['title']).'-'.Str::random(6);
        }

        $job->update($data);
        return $job->fresh(['company', 'category']);
    }

    public function destroy(Job $job)
    {
        $job->delete();
        return response()->noContent();
    }
}

