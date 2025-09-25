<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
	public function up(): void
	{
		Schema::table('users', function (Blueprint $table) {
			$table->string('role')->default('seeker'); // admin, employer, seeker
			$table->string('phone')->nullable();
			$table->string('location')->nullable();
			$table->string('cv_path')->nullable();
		});
	}

	public function down(): void
	{
		Schema::table('users', function (Blueprint $table) {
			$table->dropColumn(['role', 'phone', 'location', 'cv_path']);
		});
	}
};