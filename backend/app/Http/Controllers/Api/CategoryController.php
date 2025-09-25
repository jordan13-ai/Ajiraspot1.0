<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function index()
    {
        return Category::query()->orderBy('name')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:categories,name'],
        ]);
        $category = Category::create([
            'name' => $data['name'],
            'slug' => Str::slug($data['name']),
        ]);
        return response()->json($category, 201);
    }

    public function update(Request $request, Category $category)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:categories,name,'.$category->id],
        ]);
        $category->update([
            'name' => $data['name'],
            'slug' => Str::slug($data['name']),
        ]);
        return $category->fresh();
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return response()->noContent();
    }
}

