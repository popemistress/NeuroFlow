import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { generateRecraftImage } from '@/lib/recraft';
import { getUserCredits, deductCredits, initializeUserCredits } from '@/lib/credits';
import { ObjectId } from 'mongodb';

export const maxDuration = 300; // 5 minutes for AI image generation
export const dynamic = 'force-dynamic';

// Rate limiting: Track requests per user
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 10;

/**
 * Check rate limit for user
 */
function checkRateLimit(userId: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const userLimit = rateLimitMap.get(userId);

  if (!userLimit || now > userLimit.resetTime) {
    // Reset or initialize
    rateLimitMap.set(userId, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1 };
  }

  if (userLimit.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  userLimit.count++;
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - userLimit.count };
}

/**
 * POST /api/generate-image
 * Generate an image from a text prompt using Recraft AI
 * Requires credits: deducts 1 credit per generation
 */
export async function POST(request: NextRequest) {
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

    // Check rate limit
    const rateLimit = checkRateLimit(userId.toString());
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { 
          error: 'Rate limit exceeded',
          message: 'You have exceeded the maximum number of requests. Please try again in a minute.',
        },
        { status: 429 }
      );
    }

    const { prompt, size, style, n } = await request.json();
    const numberOfImages = n || 1;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Validate number of images
    if (numberOfImages < 1 || numberOfImages > 2) {
      return NextResponse.json(
        { error: 'Number of images must be 1 or 2' },
        { status: 400 }
      );
    }

    // Initialize credits if needed (handles daily reset automatically)
    await initializeUserCredits(userId);

    // Get current credits
    const credits = await getUserCredits(userId);
    const totalCredits = credits.freeCredits + credits.paidCredits;

    if (totalCredits < numberOfImages) {
      return NextResponse.json(
        { 
          error: 'Insufficient credits',
          message: `You need ${numberOfImages} credit${numberOfImages > 1 ? 's' : ''} to generate ${numberOfImages} image${numberOfImages > 1 ? 's' : ''}. You have ${totalCredits} credit${totalCredits !== 1 ? 's' : ''}.`,
          upgrade: true,
          credits: {
            freeCredits: credits.freeCredits,
            paidCredits: credits.paidCredits,
            total: totalCredits,
          },
        },
        { status: 402 } // Payment Required
      );
    }

    // Generate image(s) with Recraft AI
    const result = await generateRecraftImage({
      prompt,
      size: size || '1024x1024',
      style: style || 'realistic_image',
      n: numberOfImages,
    });

    // Extract all image URLs
    const imageUrls = result.data.map((item: any) => item.url).filter(Boolean);

    if (imageUrls.length === 0) {
      return NextResponse.json(
        { error: 'No image URLs returned from API' },
        { status: 500 }
      );
    }

    // Deduct credits after successful generation (1 credit per image)
    const deductionResult = await deductCredits(userId, numberOfImages);

    if (!deductionResult.success) {
      // This shouldn't happen since we checked credits above, but handle it anyway
      return NextResponse.json(
        { 
          error: 'Failed to deduct credits',
          message: deductionResult.error,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      imageUrls,
      imageUrl: imageUrls[0], // For backward compatibility
      revisedPrompt: result.data[0]?.revised_prompt,
      credits: {
        freeCredits: deductionResult.freeCredits,
        paidCredits: deductionResult.paidCredits,
        total: deductionResult.remainingCredits,
      },
      rateLimit: {
        remaining: rateLimit.remaining,
      },
    });

  } catch (error: any) {
    console.error('Error generating image:', error);
    
    // Handle specific Recraft errors
    if (error.message?.includes('Rate limit exceeded')) {
      return NextResponse.json(
        { 
          error: 'API rate limit exceeded',
          message: 'The image generation service is temporarily busy. Please try again in a moment.',
        },
        { status: 429 }
      );
    }
    
    if (error.message?.includes('Invalid Recraft API key')) {
      return NextResponse.json(
        { 
          error: 'Service configuration error',
          message: 'The image generation service is not properly configured. Please contact support.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Failed to generate image',
        message: error.message || 'An unexpected error occurred. Please try again.',
      },
      { status: 500 }
    );
  }
}
