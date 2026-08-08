/**
 * Dynamic imports for code splitting
 * Lazy load heavy components to improve initial page load
 */

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <Loader2 className="w-8 h-8 animate-spin text-primary" />
  </div>
);

// Game components (heavy, should be lazy loaded)
export const DynamicMemoryMatchGame = dynamic(
  () => import('@/app/(main)/games/memory-match-shift/page'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

export const DynamicMemoryScrapeGame = dynamic(
  () => import('@/app/(main)/games/memory-scrape/page'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

export const DynamicPuzzleBloxGame = dynamic(
  () => import('@/app/(main)/games/puzzle-blox/page'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

export const DynamicPerilousPathGame = dynamic(
  () => import('@/app/(main)/games/perilous-path/page'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

export const DynamicColorBlindGame = dynamic(
  () => import('@/app/(main)/games/color-blind/page'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

// Heavy UI components
export const DynamicPayPalButton = dynamic(
  () => import('@/components/PayPalButton').then(mod => ({ default: mod.PayPalButton })),
  {
    loading: () => <LoadingSpinner />,
    ssr: false, // PayPal requires client-side
  }
);

// Note: Other components (ImageGenerator, MatterportTool, Charts, MemoryPalaces)
// don't have default exports, so they should be imported normally.
// The games above are the main candidates for code splitting as they're
// the heaviest components and not needed on initial page load.
