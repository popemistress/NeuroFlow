import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSessionSafe } from '@/lib/get-session';
import { getDatabase } from '@/lib/mongodb';
import { parseBody } from '@/lib/api-validation';
import { trackEvent } from '@/lib/analytics';

/**
 * GET /api/onboarding/status
 * Whether the current user has completed onboarding.
 */
export async function GET() {
  const session = await getServerSessionSafe();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = await getDatabase();
  const user = await db.collection('users').findOne(
    { email: session.user.email },
    { projection: { onboardingCompletedAt: 1 } }
  );

  return NextResponse.json({ completed: Boolean(user?.onboardingCompletedAt) });
}

const CompleteSchema = z.object({
  goal: z.string().max(200).optional(),
});

/**
 * POST /api/onboarding/status
 * Marks onboarding complete for the current user.
 */
export async function POST(request: NextRequest) {
  const session = await getServerSessionSafe();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = await parseBody(request, CompleteSchema);
  if ('response' in parsed) {return parsed.response;}

  const db = await getDatabase();
  await db.collection('users').updateOne(
    { email: session.user.email },
    { $set: { onboardingCompletedAt: new Date(), onboardingGoal: parsed.data.goal } }
  );

  trackEvent('onboarding_completed', { goal: parsed.data.goal }, session.user.email);

  return NextResponse.json({ success: true });
}
