# Complete Authentication Setup Guide

This guide will help you set up the complete authentication system for NeuroFlow.

## ✅ What's Already Done

The following has been implemented and configured:

### Backend Components
- ✅ User model with MongoDB schema (`src/models/User.ts`)
- ✅ Authentication utilities (password hashing, validation) (`src/lib/auth.ts`)
- ✅ NextAuth.js configuration (`src/app/api/auth/[...nextauth]/route.ts`)
- ✅ Registration API route (`src/app/api/auth/register/route.ts`)
- ✅ Authentication middleware for protected routes (`src/middleware.ts`)

### Frontend Components
- ✅ Login page with email/password and Google OAuth (`src/app/auth/login/page.tsx`)
- ✅ Registration page (`src/app/auth/register/page.tsx`)
- ✅ Error page for auth errors (`src/app/auth/error/page.tsx`)
- ✅ Session provider wrapper (`src/components/providers/SessionProvider.tsx`)

### Security Features
- ✅ Password hashing with bcrypt (12 salt rounds)
- ✅ Password validation (min 8 chars, uppercase, lowercase, number)
- ✅ Email validation
- ✅ JWT-based sessions (30-day expiration)
- ✅ Protected routes middleware
- ✅ CSRF protection (built into NextAuth)
- ✅ Input sanitization

### Packages Installed
- ✅ `next-auth` - Authentication framework
- ✅ `bcryptjs` - Password hashing
- ✅ `@types/bcryptjs` - TypeScript types

## 🔧 Setup Steps

### Step 1: Configure Google OAuth (Required for Google Sign-In)

Follow the detailed guide in `GOOGLE_OAUTH_SETUP.md` to:
1. Create a Google Cloud project
2. Enable Google+ API
3. Configure OAuth consent screen
4. Create OAuth 2.0 credentials
5. Add credentials to `.env.local`

**Current `.env.local` status:**
- ✅ MongoDB URI configured
- ✅ NextAuth URL configured (http://178.128.128.110:9002)
- ✅ NextAuth secret generated
- ⚠️ Google OAuth credentials need to be added

### Step 2: Add Google OAuth Credentials

Edit `.env.local` and replace the placeholder values:

```bash
GOOGLE_CLIENT_ID=your-actual-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-actual-client-secret
```

### Step 3: Rebuild the Application

Since we're running in production mode, rebuild after adding credentials:

```bash
# Stop the current server
pkill -f "next start"

# Rebuild
npm run build

# Start production server
npm start -- -p 9002 -H 0.0.0.0
```

### Step 4: Test Authentication

#### Test Email/Password Registration:
1. Go to: http://178.128.128.110:9002/auth/register
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: Test1234 (must have uppercase, lowercase, number)
   - Confirm Password: Test1234
3. Click "Create Account"
4. You should be automatically logged in and redirected to dashboard

#### Test Email/Password Login:
1. Go to: http://178.128.128.110:9002/auth/login
2. Enter credentials:
   - Email: test@example.com
   - Password: Test1234
3. Click "Sign In"
4. You should be redirected to dashboard

#### Test Google OAuth (after configuring):
1. Go to: http://178.128.128.110:9002/auth/login
2. Click "Continue with Google"
3. Select your Google account
4. Grant permissions
5. You should be redirected to dashboard

#### Test Protected Routes:
1. Log out (we'll add a logout button next)
2. Try to access: http://178.128.128.110:9002/dashboard
3. You should be redirected to login page
4. After logging in, you'll be redirected back to dashboard

## 📁 File Structure

```
src/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── [...nextauth]/
│   │       │   └── route.ts          # NextAuth configuration
│   │       └── register/
│   │           └── route.ts          # Registration API
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx              # Login page
│   │   ├── register/
│   │   │   └── page.tsx              # Registration page
│   │   └── error/
│   │       └── page.tsx              # Error page
│   └── layout.tsx                     # Root layout with SessionProvider
├── components/
│   └── providers/
│       └── SessionProvider.tsx        # Auth context provider
├── lib/
│   ├── auth.ts                        # Auth utilities
│   └── mongodb.ts                     # Database connection
├── models/
│   └── User.ts                        # User model
└── middleware.ts                      # Route protection
```

## 🔐 Security Features Explained

### Password Security
- **Bcrypt hashing**: Passwords are hashed with 12 salt rounds (very secure)
- **Validation**: Enforces strong passwords (8+ chars, mixed case, numbers)
- **Never stored in plain text**: Only hashed passwords in database

### Session Security
- **JWT tokens**: Stateless authentication
- **30-day expiration**: Automatic logout after 30 days
- **Secure secret**: Generated with OpenSSL (256-bit)
- **HTTP-only cookies**: Prevents XSS attacks (handled by NextAuth)

### Route Protection
- **Middleware**: Checks authentication before allowing access
- **Automatic redirects**: Unauthenticated users sent to login
- **Callback URLs**: Returns users to intended page after login

### Input Validation
- **Email format**: Regex validation
- **Password strength**: Multiple criteria checked
- **Name length**: 2-100 characters
- **Sanitization**: Email converted to lowercase, names trimmed

### OAuth Security
- **PKCE flow**: Secure OAuth 2.0 flow
- **State parameter**: Prevents CSRF attacks
- **Token verification**: Google tokens verified server-side

## 🎯 Using Authentication in Your App

### Get Current User in Server Components

```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export default async function MyPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return <div>Not authenticated</div>;
  }
  
  return (
    <div>
      <h1>Welcome, {session.user.name}!</h1>
      <p>Email: {session.user.email}</p>
    </div>
  );
}
```

### Get Current User in Client Components

```typescript
'use client';

import { useSession } from 'next-auth/react';

export default function MyComponent() {
  const { data: session, status } = useSession();
  
  if (status === 'loading') {
    return <div>Loading...</div>;
  }
  
  if (!session) {
    return <div>Not authenticated</div>;
  }
  
  return (
    <div>
      <h1>Welcome, {session.user.name}!</h1>
      <img src={session.user.image} alt="Profile" />
    </div>
  );
}
```

### Add Logout Functionality

```typescript
'use client';

import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';

export function LogoutButton() {
  return (
    <Button onClick={() => signOut({ callbackUrl: '/' })}>
      Sign Out
    </Button>
  );
}
```

### Protect API Routes

```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  // Your protected API logic here
  return NextResponse.json({ data: 'Protected data' });
}
```

## 🚀 Next Steps

### 1. Add Logout Button to Header
Update `src/components/layout/header.tsx` to include a logout option in the dropdown menu.

### 2. Display User Info
Show the logged-in user's name and profile picture in the header.

### 3. Email Verification (Optional)
Implement email verification for new registrations.

### 4. Password Reset (Optional)
Add "Forgot Password" functionality.

### 5. User Profile Page
Create a page where users can update their profile information.

### 6. Session Management
Add ability to view and revoke active sessions.

## 🐛 Troubleshooting

### "Configuration" Error
- Check that all environment variables are set in `.env.local`
- Verify `NEXTAUTH_SECRET` is set
- Restart the server after changing `.env.local`

### "OAuthAccountNotLinked" Error
- This means the email is already registered with a different method
- User should sign in with the original method (email/password or Google)

### "CredentialsSignin" Error
- Check email and password are correct
- Verify user exists in database
- Check MongoDB connection

### Google OAuth Not Working
- Verify Google OAuth credentials in `.env.local`
- Check authorized redirect URIs in Google Console
- Ensure redirect URI exactly matches: `http://178.128.128.110:9002/api/auth/callback/google`

### Protected Routes Not Working
- Check middleware.ts is in the root of `src/` directory
- Verify route paths in middleware configuration
- Clear browser cookies and try again

## 📚 Additional Resources

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [MongoDB User Authentication Best Practices](https://www.mongodb.com/docs/manual/core/authentication/)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

## 🎉 Summary

Your NeuroFlow application now has:
- ✅ Complete email/password authentication
- ✅ Google OAuth integration
- ✅ Secure password hashing
- ✅ Protected routes
- ✅ JWT-based sessions
- ✅ Beautiful login/register UI
- ✅ Error handling
- ✅ Input validation
- ✅ MongoDB user storage

**To complete setup:**
1. Follow `GOOGLE_OAUTH_SETUP.md` to get Google OAuth credentials
2. Add credentials to `.env.local`
3. Rebuild and restart the application
4. Test all authentication flows

You're ready to go! 🚀
