import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { getUserCredits, initializeUserCredits } from '@/lib/credits';
import { ObjectId } from 'mongodb';

/**
 * GET /api/credits
 * Get current user's credit balance
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user from database
    const client = await clientPromise;
    const db = client.db();
    const user = await db.collection('users').findOne({ email: session.user.email });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userId = user._id as ObjectId;

    // Initialize credits if needed (handles daily reset automatically)
    await initializeUserCredits(userId);

    // Get current credits
    const credits = await getUserCredits(userId);

    return NextResponse.json({
      freeCredits: credits.freeCredits,
      paidCredits: credits.paidCredits,
      totalCredits: credits.freeCredits + credits.paidCredits,
      totalGenerated: credits.totalGenerated,
    });

  } catch (error: any) {
    console.error('Error fetching credits:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch credits',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
