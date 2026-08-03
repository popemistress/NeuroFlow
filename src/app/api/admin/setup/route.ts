import { NextRequest, NextResponse } from 'next/server';
import { grantAdminRole } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

// Simple in-memory brute-force protection for the setup key
// 5 attempts per IP per 15 minutes, then locked until the window resets
const setupAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_SETUP_ATTEMPTS = 5;
const SETUP_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

function checkSetupRateLimit(ip: string): { allowed: boolean } {
  const now = Date.now();
  const entry = setupAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    setupAttempts.set(ip, { count: 1, resetAt: now + SETUP_LOCKOUT_MS });
    return { allowed: true };
  }

  if (entry.count >= MAX_SETUP_ATTEMPTS) {
    return { allowed: false };
  }

  entry.count++;
  return { allowed: true };
}

/**
 * POST /api/admin/setup
 * Initial setup endpoint to grant admin role to the first user.
 * Self-disables once any admin account exists in the database.
 */
export async function POST(request: NextRequest) {
  try {
    // Rate-limit by IP to prevent setup-key brute force
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    const rl = checkSetupRateLimit(ip);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: 'Too many attempts. Try again later.' },
        { status: 429 }
      );
    }

    // Self-disable: if any admin already exists, return 404
    // (avoids leaking that this endpoint exists post-setup)
    const db = await getDatabase();
    const existingAdmin = await db
      .collection<IUser>(USERS_COLLECTION)
      .findOne({ role: 'admin' });

    if (existingAdmin) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const body = await request.json();
    const { email, setupKey } = body;

    // Check if setup key matches (set this in your .env file)
    const expectedSetupKey = process.env.ADMIN_SETUP_KEY;

    if (!expectedSetupKey) {
      return NextResponse.json(
        { error: 'Admin setup is not configured. Set ADMIN_SETUP_KEY in environment variables.' },
        { status: 500 }
      );
    }

    if (setupKey !== expectedSetupKey) {
      return NextResponse.json(
        { error: 'Invalid setup key' },
        { status: 403 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({ email });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found. Please register first.' },
        { status: 404 }
      );
    }

    // Grant admin role
    const success = await grantAdminRole(email);

    if (success) {
      return NextResponse.json({
        success: true,
        message: `Admin role granted to ${email}`,
      });
    } else {
      return NextResponse.json(
        { error: 'Failed to grant admin role' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in admin setup:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
