# NeuroFlow Developer Guide

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MongoDB (local or Atlas)

### Initial Setup

1. **Clone and Install**
```bash
git clone <repository-url>
cd NeuroFlow
npm install
```

2. **Environment Variables**
```bash
cp .env.example .env.local
# Edit .env.local with your actual values
```

3. **Start Development Server**
```bash
npm run dev
```

Visit `http://localhost:9002`

---

## Project Structure

```
NeuroFlow/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (main)/            # Main app pages
│   │   │   ├── games/         # Game pages
│   │   │   ├── lessons/       # Lesson pages
│   │   │   └── ...
│   │   ├── api/               # API routes
│   │   └── auth/              # Authentication pages
│   ├── components/            # React components
│   │   ├── games/             # Game-specific components
│   │   ├── ui/                # Shadcn UI components
│   │   └── ...
│   ├── lib/                   # Utilities and helpers
│   │   ├── logger.ts          # Client-side logger
│   │   ├── winston-logger.ts  # Server-side logger
│   │   └── ...
│   └── hooks/                 # Custom React hooks
├── public/                    # Static assets
├── logs/                      # Application logs (production)
└── ...
```

---

## Development Workflow

### 1. Creating a New Game

```typescript
// 1. Create game file
// src/app/(main)/games/my-game/page.tsx

'use client';

import { GameErrorBoundary } from '@/components/games/GameErrorBoundary';
import { logger } from '@/lib/logger';

export default function MyGame() {
  logger.log('Game initialized');
  
  return (
    <GameErrorBoundary gameName="My Game">
      {/* Your game component */}
    </GameErrorBoundary>
  );
}
```

```typescript
// 2. Add to dynamic components
// src/components/DynamicComponents.tsx

export const DynamicMyGame = dynamic(
  () => import('@/app/(main)/games/my-game/page'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);
```

```typescript
// 3. Add to games listing
// src/app/(main)/games/page.tsx

const games = [
  // ... existing games
  {
    id: 'my-game',
    title: 'My Game',
    description: 'Game description',
    icon: GameIcon,
    gradient: 'from-blue-500 to-purple-500',
    href: '/games/my-game',
  },
];
```

### 2. Adding API Routes

```typescript
// src/app/api/my-endpoint/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { structuredLogger } from '@/lib/winston-logger';

export async function POST(request: NextRequest) {
  try {
    structuredLogger.apiRequest('POST', '/api/my-endpoint');
    
    const body = await request.json();
    
    // Your logic here
    
    return NextResponse.json({ success: true });
  } catch (error) {
    structuredLogger.apiError('POST', '/api/my-endpoint', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### 3. Using the Logger

**Client-side** (React components):
```typescript
import { logger } from '@/lib/logger';

function MyComponent() {
  logger.log('Component mounted');
  logger.error('Something went wrong', error);
}
```

**Server-side** (API routes, server components):
```typescript
import { structuredLogger } from '@/lib/winston-logger';

export async function GET() {
  structuredLogger.info('Processing request');
  structuredLogger.error('Database error', error, { userId: '123' });
}
```

### 4. Error Handling

**Page-level**:
```tsx
import { ErrorBoundary } from '@/components/ErrorBoundary';

export default function Page() {
  return (
    <ErrorBoundary>
      <YourComponent />
    </ErrorBoundary>
  );
}
```

**Game-level**:
```tsx
import { GameErrorBoundary } from '@/components/games/GameErrorBoundary';

export default function GamePage() {
  return (
    <GameErrorBoundary gameName="My Game">
      <GameComponent />
    </GameErrorBoundary>
  );
}
```

---

## Code Standards

### TypeScript
```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
}

function getUser(id: string): User | null {
  // ...
}

// ❌ Bad
function getUser(id: any): any {
  // ...
}
```

### Error Handling
```typescript
// ✅ Good
try {
  // code
} catch (error) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  logger.error('Operation failed', message);
}

// ❌ Bad
try {
  // code
} catch (error: any) {
  console.log(error.message);
}
```

### Logging
```typescript
// ✅ Good - Development only
logger.log('User action', { action: 'click', button: 'submit' });

// ❌ Bad - Always logs
console.log('User action');

// ✅ Good - Structured
structuredLogger.gameEvent('BlockDrop', 'level_complete', {
  level: 5,
  score: 1000,
});

// ❌ Bad - Unstructured
console.log('Level 5 complete, score: 1000');
```

### Component Structure
```tsx
// ✅ Good
'use client';

import { useState } from 'react';
import { logger } from '@/lib/logger';

interface Props {
  title: string;
}

export function MyComponent({ title }: Props) {
  const [count, setCount] = useState(0);
  
  return <div>{title}: {count}</div>;
}

// ❌ Bad
export function MyComponent(props: any) {
  const [count, setCount] = useState(0);
  console.log(props);
  return <div>{props.title}: {count}</div>;
}
```

---

## Testing

### Running Tests
```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Build check
npm run build
```

### Manual Testing Checklist
- [ ] Game loads without errors
- [ ] Game mechanics work correctly
- [ ] Error boundary catches errors
- [ ] Logging works in development
- [ ] No console logs in production build
- [ ] Performance is acceptable (no lag)
- [ ] Mobile responsive

---

## Performance Tips

### 1. Use Dynamic Imports
```tsx
// Heavy component
import { DynamicPayPalButton } from '@/components/DynamicComponents';

<DynamicPayPalButton planId="premium" />
```

### 2. Optimize Images
```tsx
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={500}
  height={300}
  priority // For above-the-fold images
/>
```

### 3. Memoize Expensive Calculations
```tsx
import { useMemo } from 'react';

const expensiveValue = useMemo(() => {
  return calculateExpensiveValue(data);
}, [data]);
```

### 4. Use useCallback for Event Handlers
```tsx
import { useCallback } from 'react';

const handleClick = useCallback(() => {
  // handler logic
}, [dependencies]);
```

---

## Debugging

### Development Tools
1. **React DevTools** - Component inspection
2. **Redux DevTools** - State management (if using Redux)
3. **Network Tab** - API calls
4. **Console** - Logger output

### Common Issues

**Issue**: Game not loading
- Check browser console for errors
- Verify all imports are correct
- Check error boundary is wrapping component

**Issue**: API calls failing
- Check `.env.local` has correct values
- Verify MongoDB is running
- Check API route logs

**Issue**: Performance issues
- Check for console logs in production
- Use React DevTools Profiler
- Check for unnecessary re-renders
- Verify code splitting is working

---

## Deployment

### Production Build
```bash
# Build
npm run build

# Test production build locally
npm start
```

### Environment Variables
Ensure all required variables are set in production:
- `MONGODB_URI`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `PAYPAL_CLIENT_ID`
- `PAYPAL_CLIENT_SECRET`

### Pre-deployment Checklist
- [ ] All tests pass
- [ ] No TypeScript errors
- [ ] No console logs in production
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Error tracking configured (Sentry)
- [ ] Performance monitoring enabled

---

## Troubleshooting

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Database Issues
```bash
# Check MongoDB connection
mongosh $MONGODB_URI

# Verify collections
use neuroflow
show collections
```

### Port Already in Use
```bash
# Find process using port 9002
lsof -i :9002

# Kill process
kill -9 <PID>
```

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn UI](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)

---

## Getting Help

1. Check `IMPROVEMENTS.md` for recent changes
2. Review error logs in `/logs` directory
3. Search existing issues in repository
4. Ask in team chat/Slack
5. Create detailed bug report with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/logs
   - Environment details

---

**Happy Coding! 🚀**
