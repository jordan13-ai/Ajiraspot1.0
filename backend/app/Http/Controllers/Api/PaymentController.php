<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Plan;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
	public function plans()
	{
		return Plan::all();
	}

	public function createCheckout(Request $request)
	{
		$request->validate([
			'plan_id' => 'required|exists:plans,id',
		]);
		$plan = Plan::findOrFail($request->integer('plan_id'));

		// Placeholder: integrate Stripe or Flutterwave here
		return response()->json([
			'checkout_url' => 'https://example.com/checkout/session',
		]);
	}
}