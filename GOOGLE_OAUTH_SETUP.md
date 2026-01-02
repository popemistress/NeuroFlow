# Google OAuth Setup Guide

## Current Configuration

**Your Application:**
- Domain: `https://www.neuroacademy.io`
- Callback URL: `https://www.neuroacademy.io/api/auth/callback/google`
- Google Client ID: `631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com`

## Required Steps in Google Cloud Console

### 1. Go to Google Cloud Console
Visit: https://console.cloud.google.com/

### 2. Navigate to Credentials
1. Select your project (or the project associated with your Client ID)
2. Go to **APIs & Services** → **Credentials**
3. Find and click on your OAuth 2.0 Client ID:
   - Client ID: `631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com`

### 3. Update Authorized JavaScript Origins

Add these origins:
```
https://www.neuroacademy.io
https://neuroacademy.io
```

**Important:** Do NOT include the port number or any path. Just the domain with https://

### 4. Update Authorized Redirect URIs

Add these exact URIs:
```
https://www.neuroacademy.io/api/auth/callback/google
https://neuroacademy.io/api/auth/callback/google
```

**Critical:** The redirect URI must match EXACTLY including:
- Protocol: `https://` (not http://)
- Domain: `www.neuroacademy.io` or `neuroacademy.io`
- Path: `/api/auth/callback/google`
- No trailing slash
- No port number

### 5. Save Changes

Click **Save** at the bottom of the page.

## Common Issues & Solutions

### Issue 1: "redirect_uri_mismatch" Error
**Cause:** The redirect URI in Google Cloud Console doesn't match exactly.

**Solution:**
- Double-check spelling and capitalization
- Ensure you're using `https://` not `http://`
- Make sure there's no trailing slash
- Verify you added both `www.neuroacademy.io` and `neuroacademy.io` versions

### Issue 2: "Access blocked: Authorization Error"
**Cause:** Your app might be in testing mode with restricted users.

**Solution:**
1. In Google Cloud Console, go to **OAuth consent screen**
2. Either:
   - Add your email to the test users list, OR
   - Publish your app (if ready for production)

### Issue 3: Changes Not Taking Effect
**Cause:** Google's changes can take a few minutes to propagate.

**Solution:**
- Wait 2-5 minutes after saving changes
- Clear your browser cache
- Try in an incognito/private window

## Testing Google OAuth

After updating Google Cloud Console:

1. Go to: https://www.neuroacademy.io/auth/login
2. Click "Sign in with Google"
3. You should be redirected to Google's login page
4. After signing in, you should be redirected back to your app

## Current Environment Variables

Your `.env.local` is correctly configured:
```
NEXTAUTH_URL=https://www.neuroacademy.io
NEXTAUTH_SECRET=Y/5k2gSy+OHe5haFu3bGd9a/RG3m5FGn7RW6vqtRZJ8=
GOOGLE_CLIENT_ID=631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
```

✅ No changes needed to your application code or environment variables.

## Verification

After updating Google Cloud Console, test the auth flow:

```bash
# Check that providers are available
curl -s "https://www.neuroacademy.io/api/auth/providers" | python3 -m json.tool

# You should see both "credentials" and "google" providers
```

## Need Help?

If you're still experiencing issues after following these steps:

1. Check the browser console for specific error messages
2. Look at PM2 logs: `pm2 logs neuroflow --lines 50`
3. Verify your Google Cloud Console project is the correct one
4. Make sure the OAuth consent screen is properly configured

---

**Last Updated:** December 16, 2025
