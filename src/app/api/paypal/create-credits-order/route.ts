import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import paypalClient from '@/lib/paypal';
import { getCreditPricingTiers } from '@/lib/credits';
import paypal from '@paypal/checkout-server-sdk';

/**
 * Create PayPal Order for Credits Purchase
 * POST /api/paypal/create-credits-order
 * Creates a one-time payment order for credit purchase
 */
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { credits, price } = body;

    // Validate credits package
    const pricingTiers = await getCreditPricingTiers();
    const validPackage = pricingTiers.find(
      (tier: any) => tier.credits === credits && tier.price === price
    );

    if (!validPackage) {
      return NextResponse.json(
        { error: 'Invalid credit package' },
        { status: 400 }
      );
    }

    const userId = (session.user as any).id;
    console.log('Creating credits order for user:', {
      userId,
      email: session.user.email,
      credits,
      price,
    });

    // Create PayPal order request
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer('return=representation');
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [
        {
          description: `${credits} AI Image Generation Credits`,
          amount: {
            currency_code: 'USD',
            value: price.toFixed(2),
          },
          custom_id: JSON.stringify({
            userId: userId,
            credits: credits,
            type: 'credits',
          }),
        },
      ],
      application_context: {
        brand_name: 'NeuroFlow - AI Credits',
        landing_page: 'NO_PREFERENCE',
        user_action: 'PAY_NOW',
        return_url: `${process.env.NEXTAUTH_URL}/tools?credits_success=true`,
        cancel_url: `${process.env.NEXTAUTH_URL}/tools?credits_cancelled=true`,
      },
      payment_source: {
        paypal: {
          experience_context: {
            payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
          },
        },
      },
    });

    // Execute the request
    const response = await paypalClient().execute(request);

    return NextResponse.json({
      id: response.result.id,
      status: response.result.status,
    });
  } catch (error) {
    console.error('Create credits order error:', error);
    return NextResponse.json(
      { error: 'Failed to create PayPal order' },
      { status: 500 }
    );
  }
}
