import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

/**
 * Middleware for protecting routes
 * Runs before every request to check authentication
 * 
 * Set AUTH_DISABLED=true in .env.local to bypass all auth checks.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Auth bypass for local development ONLY ──
  // This guard is intentionally restricted to NODE_ENV=development.
  // Even if AUTH_DISABLED=true is accidentally set in production,
  // auth enforcement will remain active.
  if (process.env.AUTH_DISABLED === 'true' && process.env.NODE_ENV === 'development') {
    return NextResponse.next();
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
  ];

  // Define admin routes that require admin role
  const adminRoutes = ['/admin'];

  // Define public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/auth/login',
    '/auth/register',
    '/auth/error',
    '/admin/setup', // Allow setup page without authentication
  ];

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

  // Get authentication token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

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

  // Redirect to login if accessing protected route without authentication
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', safeCallbackUrl(pathname));
    return NextResponse.redirect(loginUrl);
  }

  // Redirect to login if accessing admin route without authentication
  if (isAdminRoute && !token) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', safeCallbackUrl(pathname));
    return NextResponse.redirect(loginUrl);
  }

  // Check admin role for admin routes
  if (isAdminRoute && token) {
    // For admin routes, we need to verify the user has admin role
    // This will be double-checked in the page component
    // The middleware just ensures they're authenticated
  }

  // Redirect to memory primer if accessing auth pages while authenticated
  if ((pathname === '/auth/login' || pathname === '/auth/register') && token) {
    return NextResponse.redirect(new URL('/manual', request.url));
  }

  return NextResponse.next();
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
