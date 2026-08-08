'use server';

import { ObjectId } from 'mongodb';
import { generateAlphaCode } from '@/ai/flows/generate-alpha-code';
import { generateMagneticImage } from '@/ai/flows/generate-magnetic-image';
import { curateDailyMnemonicExercises } from '@/ai/flows/curate-daily-mnemonic-exercises';
import { getServerSessionSafe } from '@/lib/get-session';
import { getDatabase } from '@/lib/mongodb';
import { deductCredits, refundCredits } from '@/lib/credits';
import { checkRateLimit } from '@/lib/rate-limit';
import { trackEvent, logError } from '@/lib/analytics';

/**
 * Resolves the current session to a user document and reserves one AI
 * credit for the call about to be made. Every AI action goes through this
 * so credit accounting is centralized and consistent (deduct-then-refund-
 * on-failure, atomic per user — see deductCredits in lib/credits.ts).
 */
async function reserveCreditForAiCall(): Promise<
  { ok: true; userId: ObjectId; userEmail: string } | { ok: false; error: string }
> {
  const session = await getServerSessionSafe();
  if (!session?.user?.email) {
    return { ok: false, error: 'Please log in to use AI features.' };
  }

  // Independent of the credit balance itself — caps how fast a single
  // account can hammer the (paid, rate-limited-upstream) Ollama API even
  // if they have plenty of credits.
  const rl = await checkRateLimit('ai-generation', session.user.email, {
    max: 20,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return { ok: false, error: 'Too many AI requests — please wait a moment and try again.' };
  }

  const db = await getDatabase();
  const user = await db.collection('users').findOne({ email: session.user.email });
  if (!user) {
    return { ok: false, error: 'User not found.' };
  }

  const userId = user._id as ObjectId;
  const result = await deductCredits(userId, 1);
  if (!result.success) {
    return { ok: false, error: 'You are out of AI credits. Purchase more to continue.' };
  }

  return { ok: true, userId, userEmail: session.user.email };
}

export async function getMagneticImage(text: string) {
  const reservation = await reserveCreditForAiCall();
  if (!reservation.ok) {
    return { success: false, error: reservation.error };
  }

  try {
    const result = await generateMagneticImage({ text });
    trackEvent('ai_generation_used', { type: 'magnetic_image' }, reservation.userEmail);
    return { success: true, data: result.magneticImage };
  } catch (error) {
    await refundCredits(reservation.userId, 1);
    logError('ai.generateMagneticImage', error, { userEmail: reservation.userEmail });
    return { success: false, error: 'Failed to generate magnetic image.' };
  }
}

export async function getAlphaCode(data: string) {
  const reservation = await reserveCreditForAiCall();
  if (!reservation.ok) {
    return { success: false, error: reservation.error };
  }

  try {
    const result = await generateAlphaCode({ data });
    trackEvent('ai_generation_used', { type: 'alpha_code' }, reservation.userEmail);
    return { success: true, data: result.alphaCode };
  } catch (error) {
    await refundCredits(reservation.userId, 1);
    logError('ai.generateAlphaCode', error, { userEmail: reservation.userEmail });
    return { success: false, error: 'Failed to generate alpha code.' };
  }
}

export async function getDailyExercises(
  skillLevel: string,
  progressHistory: string,
  preferredTechniques: string
) {
  const reservation = await reserveCreditForAiCall();
  if (!reservation.ok) {
    return { success: false, error: reservation.error };
  }

  try {
    const result = await curateDailyMnemonicExercises({
      skillLevel,
      progressHistory,
      preferredTechniques,
    });
    trackEvent('ai_generation_used', { type: 'daily_exercises' }, reservation.userEmail);
    return { success: true, data: result.exercises };
  } catch (error) {
    await refundCredits(reservation.userId, 1);
    logError('ai.getDailyExercises', error, { userEmail: reservation.userEmail });
    return { success: false, error: 'Failed to fetch daily exercises.' };
  }
}
