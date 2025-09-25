<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
	public function uploadLogo(Request $request)
	{
		$request->validate(['file' => 'required|file|mimes:jpg,jpeg,png,webp|max:2048']);
		$path = $request->file('file')->store('logos', 'public');
		return ['path' => $path, 'url' => Storage::disk('public')->url($path)];
	}

	public function uploadCv(Request $request)
	{
		$request->validate(['file' => 'required|file|mimes:pdf,doc,docx|max:5120']);
		$path = $request->file('file')->store('cvs', 'public');
		return ['path' => $path, 'url' => Storage::disk('public')->url($path)];
	}
}