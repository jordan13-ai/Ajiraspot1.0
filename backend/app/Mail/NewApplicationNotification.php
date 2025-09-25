<?php

namespace App\Mail;

use App\Models\Application;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class NewApplicationNotification extends Mailable
{
	use Queueable, SerializesModels;

	public function __construct(public Application $application) {}

	public function build(): self
	{
		return $this->subject('New Job Application')
			->view('emails.new-application');
	}
}