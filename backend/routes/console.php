<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('jobs:scrape')->everyThirtyMinutes();
Schedule::call(function () {
    \App\Models\Job::query()
        ->whereNotNull('deadline')
        ->whereDate('deadline', '<', now()->toDateString())
        ->update(['is_published' => false]);
})->dailyAt('01:00');
