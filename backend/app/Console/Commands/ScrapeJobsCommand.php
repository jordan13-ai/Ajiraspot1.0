<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class ScrapeJobsCommand extends Command
{
	protected $signature = 'jobs:scrape {--source=tanzania : Source site key}';
	protected $description = 'Scrape jobs from external Tanzanian job sites';

	public function handle(): int
	{
		$this->info('Starting job scrape…');
		// Placeholder: integrate real scrapers per source
		// e.g., dispatch(new \App\Jobs\ScrapeJobsJob($this->option('source')));
		$this->info('Scrape completed.');
		return self::SUCCESS;
	}
}