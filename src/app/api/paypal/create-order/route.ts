import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import paypalClient from '@/lib/paypal';
import { MEMBERSHIP_PLANS } from '@/lib/paypal';
import paypal from '@paypal/checkout-server-sdk';

/**
 * Create PayPal Order API Route
 * POST /api/paypal/create-order
 * Creates a one-time payment order for membership purchase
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
    const { planId } = body;

    // Validate plan
    if (!planId || !(planId in MEMBERSHIP_PLANS)) {
      return NextResponse.json(
        { error: 'Invalid membership plan' },
        { status: 400 }
      );
    }

    const plan = MEMBERSHIP_PLANS[planId as keyof typeof MEMBERSHIP_PLANS];

    const userId = (session.user as any).id;
    console.log('Creating order for user:', {
      userId,
      email: session.user.email,
      planId,
    });

    // Create PayPal order request
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer('return=representation');
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [
        {
          description: plan.description,
          amount: {
            currency_code: plan.currency,
            value: plan.price.toFixed(2),
          },
          custom_id: JSON.stringify({
            userId: userId,
            planId: plan.id,
            type: 'one-time',
          }),
        },
      ],
      application_context: {
        brand_name: 'NeuroFlow',
        landing_page: 'NO_PREFERENCE',
        user_action: 'PAY_NOW',
        return_url: `${process.env.NEXTAUTH_URL}/payment/success`,
        cancel_url: `${process.env.NEXTAUTH_URL}/payment/cancel`,
      },
    });

    // Execute the request
    const response = await paypalClient().execute(request);

    return NextResponse.json({
      id: response.result.id,
      status: response.result.status,
    });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Failed to create PayPal order' },
      { status: 500 }
    );
  }
}
