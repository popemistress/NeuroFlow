import { NextRequest, NextResponse } from 'next/server';
import { getCreditPricingTiers } from '@/lib/credits';

/**
 * GET /api/credits/purchase
 * Get available credit packages
 */
export async function GET() {
  try {
    const pricingTiers = getCreditPricingTiers();
    return NextResponse.json({ packages: pricingTiers });
  } catch (error) {
    console.error('Error fetching pricing tiers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pricing' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/credits/purchase is intentionally disabled.
 *
 * It previously granted credits directly from client-supplied
 * `credits`/`amount` values with no actual payment verification (the
 * Stripe integration it was written for was never wired up anywhere in
 * this codebase) — any authenticated user could call it directly to
 * grant themselves unlimited credits. Credits are purchased through
 * /api/paypal/capture-credits-order, which verifies the payment with
 * PayPal before granting anything and is idempotent per order ID.
 */
export async function POST(_request: NextRequest) {
  return NextResponse.json(
    { error: 'Not available. Purchase credits through the PayPal checkout flow.' },
    { status: 410 }
  );
}
