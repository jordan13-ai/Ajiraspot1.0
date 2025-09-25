<?php

use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => ['status' => 'ok']);

// Auth endpoints will be provided by Sanctum/Breeze scaffolding.

Route::middleware('api')->group(function () {
    Route::apiResource('categories', App\Http\Controllers\Api\CategoryController::class);
    Route::apiResource('companies', App\Http\Controllers\Api\CompanyController::class);
    Route::apiResource('jobs', App\Http\Controllers\Api\JobController::class);
    Route::apiResource('posts', App\Http\Controllers\Api\PostController::class);

    Route::post('jobs/{job}/apply', [App\Http\Controllers\Api\ApplicationController::class, 'store']);
    Route::post('jobs/{job}/save', [App\Http\Controllers\Api\SavedJobController::class, 'store']);
    Route::delete('jobs/{job}/save', [App\Http\Controllers\Api\SavedJobController::class, 'destroy']);

    Route::post('upload/logo', [App\Http\Controllers\Api\UploadController::class, 'uploadLogo']);
    Route::post('upload/cv', [App\Http\Controllers\Api\UploadController::class, 'uploadCv']);

    Route::get('plans', [App\Http\Controllers\Api\PaymentController::class, 'plans']);
    Route::post('checkout', [App\Http\Controllers\Api\PaymentController::class, 'createCheckout']);
});

