import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { addPaidCredits, getCreditPricingTiers } from '@/lib/credits';
import { ObjectId } from 'mongodb';

/**
 * GET /api/credits/purchase
 * Get available credit packages
 */
export async function GET(request: NextRequest) {
  try {
    const pricingTiers = getCreditPricingTiers();
    return NextResponse.json({ packages: pricingTiers });
  } catch (error: any) {
    console.error('Error fetching pricing tiers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pricing' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/credits/purchase
 * Process credit purchase (to be integrated with Stripe)
 * This endpoint will be called after successful Stripe payment
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { credits, orderId, amount } = await request.json();

    if (!credits || !orderId) {
      return NextResponse.json(
        { error: 'Credits amount and order ID are required' },
        { status: 400 }
      );
    }

    // Get user from database
    const client = await clientPromise;
    const db = client.db();
    const user = await db.collection('users').findOne({ email: session.user.email });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userId = user._id as ObjectId;

    // Verify the order exists and hasn't been processed
    // This would integrate with your Stripe verification logic
    // For now, we'll assume the payment is verified

    // Add paid credits to user account
    const updatedCredits = await addPaidCredits(userId, credits);

    // Record the purchase in payment history
    await db.collection('users').updateOne(
      { _id: userId },
      {
        $push: {
          payments: {
            orderId,
            amount,
            currency: 'USD',
            status: 'completed',
            type: 'credits' as any,
            credits,
            date: new Date(),
          },
        } as any,
      }
    );

    return NextResponse.json({
      success: true,
      credits: {
        freeCredits: updatedCredits.freeCredits,
        paidCredits: updatedCredits.paidCredits,
        totalCredits: updatedCredits.freeCredits + updatedCredits.paidCredits,
      },
      message: `Successfully added ${credits} credits to your account!`,
    });

  } catch (error: any) {
    console.error('Error processing credit purchase:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process purchase',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
