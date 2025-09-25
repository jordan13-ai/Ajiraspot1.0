<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    public function index()
    {
        return Company::query()->latest()->paginate(20);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:companies,slug',
            'website' => 'nullable|url',
            'logo_path' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
        ]);
        return Company::create($data);
    }

    public function show(Company $company)
    {
        return $company->loadCount('jobs');
    }

    public function update(Request $request, Company $company)
    {
        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'slug' => "sometimes|string|max:255|unique:companies,slug,{$company->id}",
            'website' => 'nullable|url',
            'logo_path' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
        ]);
        $company->update($data);
        return $company;
    }

    public function destroy(Company $company)
    {
        $company->delete();
        return response()->noContent();
    }
}

