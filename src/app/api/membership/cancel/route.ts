import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { cancelMembership, getMembershipDetails } from '@/lib/membership';
import { cancelSubscription } from '@/lib/paypal';

/**
 * Cancel Membership API Route
 * POST /api/membership/cancel
 * Cancels the user's active membership and PayPal subscription
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const membership = await getMembershipDetails(userId);

    if (!membership) {
      return NextResponse.json(
        { error: 'No active membership found' },
        { status: 404 }
      );
    }

    // If it's a subscription, cancel it with PayPal
    if (membership.type === 'subscription' && membership.paypalSubscriptionId) {
      const cancelled = await cancelSubscription(
        membership.paypalSubscriptionId,
        'User requested cancellation'
      );

      if (!cancelled) {
        return NextResponse.json(
          { error: 'Failed to cancel PayPal subscription' },
          { status: 500 }
        );
      }
    }

    // Update membership status in database
    const result = await cancelMembership(userId);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Failed to cancel membership' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Membership cancelled successfully',
    });
  } catch (error) {
    console.error('Cancel membership error:', error);
    return NextResponse.json(
      { error: 'Failed to cancel membership' },
      { status: 500 }
    );
  }
}
