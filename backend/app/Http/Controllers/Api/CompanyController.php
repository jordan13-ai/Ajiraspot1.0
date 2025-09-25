<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CompanyController extends Controller
{
    public function index(Request $request)
    {
        $query = Company::query()->withCount('jobs')
            ->when($request->get('q'), fn($q, $term) => $q->where('name', 'like', "%$term%"));
        return $query->orderBy('name')->paginate(12);
    }

    public function show(Company $company)
    {
        return $company->load(['jobs' => fn($q) => $q->where('is_published', true)]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'name' => ['required', 'string', 'max:255'],
            'website' => ['nullable', 'url'],
            'location' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string'],
            'logo' => ['nullable', 'file', 'image', 'max:2048'],
        ]);

        $slug = Str::slug($data['name']);
        $logoPath = null;
        if ($request->hasFile('logo')) {
            $logoPath = $request->file('logo')->store('logos', 'public');
        }

        $company = Company::create([
            'user_id' => $data['user_id'],
            'name' => $data['name'],
            'slug' => $slug.'-'.Str::random(6),
            'logo_path' => $logoPath,
            'website' => $data['website'] ?? null,
            'location' => $data['location'] ?? null,
            'bio' => $data['bio'] ?? null,
        ]);

        return response()->json($company, 201);
    }

    public function update(Request $request, Company $company)
    {
        $data = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'website' => ['nullable', 'url'],
            'location' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string'],
            'logo' => ['nullable', 'file', 'image', 'max:2048'],
        ]);

        if (isset($data['name'])) {
            $company->slug = Str::slug($data['name']).'-'.Str::random(6);
        }

        if ($request->hasFile('logo')) {
            $company->logo_path = $request->file('logo')->store('logos', 'public');
        }

        $company->fill($data)->save();
        return $company->fresh();
    }

    public function destroy(Company $company)
    {
        $company->delete();
        return response()->noContent();
    }
}

