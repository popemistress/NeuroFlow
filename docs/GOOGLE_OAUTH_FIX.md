# Google OAuth Error Fix

## Error Message
```
Error 400: invalid_request
Request details: redirect_uri=http://178.128.128.110:9002/api/auth/callback/google
```

## The Problem
Google OAuth is rejecting the redirect URI because it's not configured in your Google Cloud Console.

## Solution

### Step 1: Add the Redirect URI to Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to **APIs & Services** > **Credentials**
4. Click on your OAuth 2.0 Client ID
5. Under **Authorized redirect URIs**, add:
   ```
   http://178.128.128.110:9002/api/auth/callback/google
   ```
6. Click **Save**

### Step 2: Verify Your Environment Variables

Make sure your `.env.local` file has:

```env
NEXTAUTH_URL=http://178.128.128.110:9002
NEXTAUTH_SECRET=your-secret-here
GOOGLE_CLIENT_ID=631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Step 3: Important Notes

- The redirect URI **must match exactly** - including:
  - Protocol (http vs https)
  - Domain/IP address
  - Port number
  - Path (`/api/auth/callback/google`)
  - No trailing slashes

- If you're using multiple domains (e.g., localhost for development), add both:
  ```
  http://localhost:9002/api/auth/callback/google
  http://178.128.128.110:9002/api/auth/callback/google
  ```

### Step 4: Test Again

After adding the redirect URI to Google Cloud Console:
1. Wait a few minutes for the changes to propagate
2. Clear your browser cache/cookies
3. Try signing in with Google again

## Common Issues

### "Access blocked: This app's request is invalid"
- The redirect URI in Google Console doesn't match
- Check for typos, trailing slashes, or incorrect protocol

### "Error 400: redirect_uri_mismatch"
- The exact same issue - URI mismatch
- Double-check the URI in Google Console

### Still not working?
- Make sure OAuth consent screen is configured
- Verify the app is not in "Testing" mode with restricted users
- Check that the Google+ API is enabled (if required)

## Current Configuration

Your app is trying to use:
- **Redirect URI**: `http://178.128.128.110:9002/api/auth/callback/google`
- **Client ID**: `631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com`

Make sure this exact redirect URI is added to your Google Cloud Console!
