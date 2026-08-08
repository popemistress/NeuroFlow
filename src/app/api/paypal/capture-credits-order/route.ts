import { NextRequest, NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import paypalClient from '@/lib/paypal';
import { addPaidCredits, getUserCredits } from '@/lib/credits';
import { claimPaymentOrder } from '@/lib/payment-idempotency';
import { trackEvent, logError } from '@/lib/analytics';
import paypal from '@paypal/checkout-server-sdk';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

/**
 * Capture PayPal Order for Credits Purchase
 * POST /api/paypal/capture-credits-order
 * Captures payment and adds credits to user account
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

    // Extract custom data (for credits info)
    const customData = JSON.parse(
      captureData.purchase_units[0].custom_id || '{}'
    );
    const { credits } = customData;

    if (!credits || typeof credits !== 'number') {
      return NextResponse.json(
        { error: 'Invalid credits data in order' },
        { status: 400 }
      );
    }

    // Get payment details
    const capture = captureData.purchase_units[0].payments.captures[0];
    const amount = parseFloat(capture.amount.value);
    const currency = capture.amount.currency_code;

    // Atomically claim this order ID before granting anything — see
    // capture-order/route.ts for why this must happen before any credit
    // mutation, not after.
    const claimed = await claimPaymentOrder(captureData.id, {
      userId,
      type: 'credits',
      amount,
      currency,
    });

    if (!claimed) {
      const existingCredits = await getUserCredits(new ObjectId(userId));
      return NextResponse.json({
        success: true,
        orderId: captureData.id,
        status: captureData.status,
        alreadyProcessed: true,
        credits: {
          added: 0,
          freeCredits: existingCredits.freeCredits,
          paidCredits: existingCredits.paidCredits,
          totalCredits: existingCredits.freeCredits + existingCredits.paidCredits,
        },
      });
    }

    // Add credits to user account
    const userObjectId = new ObjectId(userId);
    const updatedCredits = await addPaidCredits(userObjectId, credits);

    // Record the purchase in payment history
    const client = await clientPromise;
    const db = client.db();
    
    await db.collection('users').updateOne(
      { _id: userObjectId },
      {
        $push: {
          payments: {
            orderId: captureData.id,
            amount,
            currency,
            status: 'completed',
            type: 'credits' as any,
            credits,
            date: new Date(),
          },
        } as any,
      }
    );

    trackEvent('purchase_completed', { type: 'credits', credits, amount, currency }, session.user.email);

    return NextResponse.json({
      success: true,
      orderId: captureData.id,
      status: captureData.status,
      credits: {
        added: credits,
        freeCredits: updatedCredits.freeCredits,
        paidCredits: updatedCredits.paidCredits,
        totalCredits: updatedCredits.freeCredits + updatedCredits.paidCredits,
      },
    });
  } catch (error: any) {
    logError('paypal.captureCreditsOrder', error, {
      statusCode: error?.statusCode,
      details: error?.details,
      stack: error?.stack,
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
