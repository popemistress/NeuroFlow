import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { getMembershipDetails, hasActiveMembership } from '@/lib/membership';

/**
 * Get Membership Status API Route
 * GET /api/membership/status
 * Returns the current user's membership status
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const [membership, isActive] = await Promise.all([
      getMembershipDetails(session.user.id),
      hasActiveMembership(session.user.id),
    ]);

    return NextResponse.json({
      membership,
      isActive,
    });
  } catch (error) {
    console.error('Membership status error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch membership status' },
      { status: 500 }
    );
  }
}
