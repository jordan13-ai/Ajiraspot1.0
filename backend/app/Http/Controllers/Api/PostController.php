<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $query = Post::query()->with('user')
            ->when($request->get('q'), fn($q, $term) => $q->where('title', 'like', "%$term%"))
            ->when($request->boolean('published', true), fn($q) => $q->whereNotNull('published_at'));
        return $query->orderByDesc('published_at')->paginate(10);
    }

    public function show(Post $post)
    {
        return $post->load('user');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string'],
            'content' => ['required', 'string'],
            'published_at' => ['nullable', 'date'],
        ]);
        $post = Post::create([
            'user_id' => $request->user()->id,
            'title' => $data['title'],
            'slug' => Str::slug($data['title']).'-'.Str::random(6),
            'excerpt' => $data['excerpt'] ?? null,
            'content' => $data['content'],
            'published_at' => $data['published_at'] ?? null,
        ]);
        return response()->json($post->fresh('user'), 201);
    }

    public function update(Request $request, Post $post)
    {
        $data = $request->validate([
            'title' => ['sometimes', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string'],
            'content' => ['sometimes', 'string'],
            'published_at' => ['nullable', 'date'],
        ]);
        if (isset($data['title'])) {
            $post->slug = Str::slug($data['title']).'-'.Str::random(6);
        }
        $post->fill($data)->save();
        return $post->fresh('user');
    }

    public function destroy(Post $post)
    {
        $post->delete();
        return response()->noContent();
    }
}

