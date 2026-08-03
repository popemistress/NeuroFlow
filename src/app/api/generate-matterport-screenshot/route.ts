import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { getServerSessionSafe } from '@/lib/get-session';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export const maxDuration = 300; // 5 minutes for Vercel/serverless
export const dynamic = 'force-dynamic';

// Strict allowlist of accepted Matterport hostnames
const ALLOWED_MATTERPORT_HOSTS = new Set([
  'my.matterport.com',
  'cdn-2.matterport.com',
]);

/**
 * Sanitize an arbitrary string to a safe filesystem name.
 * Keeps only alphanumerics and hyphens; strips dots and slashes.
 */
function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 64);
}

export async function POST(request: NextRequest) {
  // Auth guard — must be signed in to trigger Puppeteer
  const session = await getServerSessionSafe(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { matterportUrl, palaceId } = await request.json();

    if (!matterportUrl || typeof matterportUrl !== 'string') {
      return NextResponse.json(
        { error: 'Matterport URL is required' },
        { status: 400 }
      );
    }

    // SSRF guard — validate the URL is a legitimate Matterport domain
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(matterportUrl);
    } catch {
      return NextResponse.json(
        { error: 'Invalid Matterport URL' },
        { status: 400 }
      );
    }

    if (
      parsedUrl.protocol !== 'https:' ||
      !ALLOWED_MATTERPORT_HOSTS.has(parsedUrl.hostname)
    ) {
      return NextResponse.json(
        { error: 'Invalid Matterport URL' },
        { status: 400 }
      );
    }

    // Extract model ID from URL
    const modelIdMatch = matterportUrl.match(/m=([a-zA-Z0-9]+)/);
    if (!modelIdMatch) {
      return NextResponse.json(
        { error: 'Invalid Matterport URL' },
        { status: 400 }
      );
    }

    const modelId = modelIdMatch[1];

    // Sanitize palaceId to prevent path traversal
    const safePalaceId = palaceId ? sanitizeFilename(String(palaceId)) : '';
    const screenshotBase = safePalaceId || sanitizeFilename(modelId);
    const screenshotDir = path.join(process.cwd(), 'public', 'matterport-screenshots');
    const screenshotFilename = `${screenshotBase}-${Date.now()}.png`;
    const screenshotPath = path.join(screenshotDir, screenshotFilename);

    // Ensure directory exists
    await mkdir(screenshotDir, { recursive: true });

    // Launch Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
      ],
      defaultViewport: {
        width: 1920,
        height: 1080,
      },
    });

    const page = await browser.newPage();

    // Navigate to Matterport tour with extended timeout
    await page.goto(matterportUrl, {
      waitUntil: 'networkidle2',
      timeout: 120000, // Increased to 2 minutes
    });

    // Wait for the tour to load
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Take screenshot
    const screenshot = await page.screenshot({
      type: 'png',
      fullPage: false,
    });

    await browser.close();

    // Save screenshot
    await writeFile(screenshotPath, screenshot);

    // Return the public URL
    const publicUrl = `/matterport-screenshots/${screenshotFilename}`;

    return NextResponse.json({
      success: true,
      imageUrl: publicUrl,
      modelId,
    });
  } catch (error) {
    console.error('Error generating screenshot:', error);
    return NextResponse.json(
      { error: 'Failed to generate screenshot', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

