import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';
import { ObjectId } from 'mongodb';
import { getDatabase } from './mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * Membership Middleware Utilities
 * Helper functions for checking membership in middleware
 */

/**
 * Check if user has active membership (for use in middleware)
 * This is a lightweight version that doesn't update expired memberships
 */
export async function checkMembershipInMiddleware(userId: string): Promise<boolean> {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne(
      { _id: new ObjectId(userId) },
      { projection: { membership: 1 } }
    );

    if (!user || !user.membership) {
      return false;
    }

    const { status, endDate } = user.membership;

    // Check if membership is active
    if (status !== 'active') {
      return false;
    }

    // If there's an end date, check if it's still valid
    if (endDate && new Date(endDate) < new Date()) {
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error checking membership in middleware:', error);
    return false;
  }
}

/**
 * Middleware helper to protect premium routes
 * Add this to your middleware.ts to protect specific routes
 */
export async function requireMembership(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const { auth } = await import('./auth');
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session?.user?.id) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const hasActiveMembership = await checkMembershipInMiddleware(session.user.id);

  if (!hasActiveMembership) {
    const pricingUrl = new URL('/pricing', request.url);
    pricingUrl.searchParams.set('message', 'membership-required');
    return NextResponse.redirect(pricingUrl);
  }

  return NextResponse.next();
}
