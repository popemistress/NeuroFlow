import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

/**
 * Middleware for protecting routes
 * Runs before every request to check authentication
 * 
 * Set AUTH_DISABLED=true in .env.local to bypass all auth checks.
 */
/**
 * Builds the Content-Security-Policy value for a request, keyed to a
 * per-request nonce so script-src never needs 'unsafe-inline'/'unsafe-eval'.
 * 'unsafe-eval' is allowed only in development, where Next's dev tooling
 * (HMR/source maps) relies on it — production never receives it.
 */
function buildCsp(nonce: string): string {
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    process.env.NODE_ENV === 'development' ? "'unsafe-eval'" : '',
    'https://www.paypal.com',
    'https://www.paypalobjects.com',
  ].filter(Boolean).join(' ');

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob: https://placehold.co https://images.unsplash.com https://picsum.photos https://learn.creditacademy.net https://lh3.googleusercontent.com https://cdn-2.matterport.com",
    "media-src 'self' blob:",
    "connect-src 'self' https://api.recraft.ai https://www.paypal.com https://api-m.paypal.com https://api-m.sandbox.paypal.com",
    "frame-src 'self' https://my.matterport.com https://www.paypal.com https://www.sandbox.paypal.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join('; ');
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Handled here rather than in app/(main)/page.tsx: a page whose only job
  // is calling redirect() gets statically optimized away by Next.js, which
  // then fails to emit that route's client-reference-manifest and crashes
  // with a clientReferenceManifest InvariantError in production.
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  const nonce = crypto.randomUUID().replace(/-/g, '');
  const csp = buildCsp(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  // Every response — regardless of which branch below returns — must carry
  // the CSP header, and every pass-through must forward the nonce so pages
  // can read it via headers().get('x-nonce').
  const next = () => {
    const res = NextResponse.next({ request: { headers: requestHeaders } });
    res.headers.set('Content-Security-Policy', csp);
    return res;
  };
  const redirect = (url: URL) => {
    const res = NextResponse.redirect(url);
    res.headers.set('Content-Security-Policy', csp);
    return res;
  };
  const json = (body: unknown, status: number) => {
    const res = NextResponse.json(body, { status });
    res.headers.set('Content-Security-Policy', csp);
    return res;
  };

  // ── Auth bypass for local development ONLY ──
  // This guard is intentionally restricted to NODE_ENV=development.
  // Even if AUTH_DISABLED=true is accidentally set in production,
  // auth enforcement will remain active.
  if (process.env.AUTH_DISABLED === 'true' && process.env.NODE_ENV === 'development') {
    return next();
  }

  // Define protected routes that require authentication
  const protectedRoutes = [
    '/manual',
    '/palaces',
    '/tools',
    '/lessons',
    '/alpha-code',
    '/link-method',
    '/memory-palace-method',
    '/dashboard',
    '/games',
    '/onboarding',
  ];

  // Define admin routes that require admin role.
  // Includes both the admin UI (/admin) and the admin API surface
  // (/api/admin/**) — previously only page routes were covered here,
  // leaving API routes with no middleware-level defense-in-depth.
  const adminRoutes = ['/admin', '/api/admin', '/api/test-db'];

  // Define public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/auth/login',
    '/auth/register',
    '/auth/error',
    '/admin/setup', // Allow setup page without authentication
    '/api/admin/setup', // Allow setup endpoint without authentication (rate-limited internally)
  ];

  const isApiRoute = pathname.startsWith('/api/');

  // Check if current path is protected
  const isProtectedRoute = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  // Check if current path is public
  const isPublicRoute = publicRoutes.some(route =>
    pathname === route || pathname.startsWith('/api/auth')
  );

  // Check if current path is admin route (but not setup page)
  const isAdminRoute = adminRoutes.some(route =>
    pathname.startsWith(route)
  ) && !isPublicRoute;

  // Optimistic session check (cookie presence only — real validation
  // happens server-side via getServerSessionSafe in pages/API routes).
  const token = getSessionCookie(request);

  /**
   * Validate a callbackUrl to prevent open redirect.
   * Only accept paths that start with '/' and do not begin with '//'.
   * This ensures the redirect stays on the same origin.
   */
  function safeCallbackUrl(url: string): string {
    if (url && url.startsWith('/') && !url.startsWith('//')) {
      return url;
    }
    return '/manual'; // Fallback to a safe default
  }

  // Unauthenticated access to a protected/admin API route gets a 401 JSON
  // response — redirecting an API call to an HTML login page breaks the
  // JSON contract callers expect.
  if ((isProtectedRoute || isAdminRoute) && !token && isApiRoute) {
    return json({ error: 'Unauthorized' }, 401);
  }

  // Redirect to login if accessing protected route without authentication
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', safeCallbackUrl(pathname));
    return redirect(loginUrl);
  }

  // Redirect to login if accessing admin route without authentication
  if (isAdminRoute && !token) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', safeCallbackUrl(pathname));
    return redirect(loginUrl);
  }

  // Check admin role for admin routes
  if (isAdminRoute && token) {
    // For admin routes, we need to verify the user has admin role
    // This will be double-checked in the page component
    // The middleware just ensures they're authenticated
  }

  // Redirect to memory primer if accessing auth pages while authenticated
  if ((pathname === '/auth/login' || pathname === '/auth/register') && token) {
    return redirect(new URL('/manual', request.url));
  }

  return next();
}

/**
 * Configure which routes the middleware should run on
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
