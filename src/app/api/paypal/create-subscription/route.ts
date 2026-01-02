import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { MEMBERSHIP_PLANS, getAccessToken } from '@/lib/paypal';

/**
 * Create PayPal Subscription API Route
 * POST /api/paypal/create-subscription
 * Creates a recurring subscription for membership
 * 
 * Note: You need to create subscription plans in PayPal Dashboard first
 * and use the plan IDs here. For this example, we'll create a basic subscription.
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

    // Get PayPal access token
    const accessToken = await getAccessToken();
    const baseUrl = process.env.PAYPAL_MODE === 'live'
      ? 'https://api-m.paypal.com'
      : 'https://api-m.sandbox.paypal.com';

    // Create subscription
    // Note: In production, you should create billing plans in PayPal Dashboard
    // and use the plan_id from there. This is a simplified example.
    const subscriptionData = {
      plan_id: process.env[`PAYPAL_PLAN_ID_${planId.toUpperCase()}`] || 'P-XXXXXXXXXXXXXXXXXXXX', // Replace with actual plan ID
      custom_id: JSON.stringify({
        userId: session.user.id,
        planId: plan.id,
        type: 'subscription',
      }),
      application_context: {
        brand_name: 'NeuroFlow',
        shipping_preference: 'NO_SHIPPING',
        user_action: 'SUBSCRIBE_NOW',
        return_url: `${process.env.NEXTAUTH_URL}/payment/success`,
        cancel_url: `${process.env.NEXTAUTH_URL}/payment/cancel`,
      },
    };

    const response = await fetch(`${baseUrl}/v1/billing/subscriptions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(subscriptionData),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('PayPal subscription error:', error);
      return NextResponse.json(
        { error: 'Failed to create subscription. Please ensure billing plans are configured in PayPal Dashboard.' },
        { status: 500 }
      );
    }

    const subscription = await response.json();

    return NextResponse.json({
      id: subscription.id,
      status: subscription.status,
      links: subscription.links,
    });
  } catch (error) {
    console.error('Create subscription error:', error);
    return NextResponse.json(
      { error: 'Failed to create PayPal subscription' },
      { status: 500 }
    );
  }
}
