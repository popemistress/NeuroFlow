import { NextRequest, NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import paypalClient from '@/lib/paypal';
import { createMembership } from '@/lib/membership';
import { claimPaymentOrder } from '@/lib/payment-idempotency';
import { trackEvent, logError } from '@/lib/analytics';
import paypal from '@paypal/checkout-server-sdk';

/**
 * Capture PayPal Order API Route
 * POST /api/paypal/capture-order
 * Captures payment and activates membership
 */
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSessionSafe();
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    if (!userId) {
      return NextResponse.json(
        { error: 'User ID not found in session' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json(
        { error: 'Order ID is required' },
        { status: 400 }
      );
    }

    // Capture the order
    const request = new paypal.orders.OrdersCaptureRequest(orderId);
    request.requestBody({});

    const response = await paypalClient().execute(request);
    const captureData = response.result;

    // Verify the capture was successful
    if (captureData.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: 'Payment capture failed' },
        { status: 400 }
      );
    }

    // Extract custom data (for plan info)
    const customData = JSON.parse(
      captureData.purchase_units[0].custom_id || '{}'
    );
    const { planId } = customData;

    // Use the session user ID (more secure - trust the session, not the order data)
    // This prevents any tampering with the order's custom_id

    // Get payment details
    const capture = captureData.purchase_units[0].payments.captures[0];
    const amount = parseFloat(capture.amount.value);
    const currency = capture.amount.currency_code;

    // Atomically claim this order ID before granting anything. If it was
    // already claimed (retried/replayed capture call, or the PayPal SDK
    // returning COMPLETED again for an already-captured order), this
    // request is a no-op — membership is not re-granted a second time.
    const claimed = await claimPaymentOrder(captureData.id, {
      userId,
      type: 'membership',
      amount,
      currency,
    });

    if (!claimed) {
      return NextResponse.json({
        success: true,
        orderId: captureData.id,
        status: captureData.status,
        alreadyProcessed: true,
      });
    }

    // Create membership
    const result = await createMembership(
      userId,
      planId,
      'one-time',
      {
        orderId: captureData.id,
        amount,
        currency,
      }
    );

    if (!result.success) {
      return NextResponse.json(
        { error: 'Failed to activate membership' },
        { status: 500 }
      );
    }

    trackEvent('purchase_completed', { type: 'membership', planId, amount, currency }, session.user.email);

    return NextResponse.json({
      success: true,
      orderId: captureData.id,
      status: captureData.status,
      membership: result.membership,
    });
  } catch (error: any) {
    logError('paypal.captureOrder', error, {
      statusCode: error?.statusCode,
      details: error?.details,
    });
    return NextResponse.json(
      { 
        error: 'Failed to capture PayPal order',
        details: error?.message || 'Unknown error'
      },
      { status: 500 }
    );
  }
}
