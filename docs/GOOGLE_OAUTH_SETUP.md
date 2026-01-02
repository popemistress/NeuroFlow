# Google OAuth Setup Guide

Follow these steps to set up Google OAuth for your NeuroFlow application.

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter project name: "NeuroFlow" (or your preferred name)
5. Click "Create"

## Step 2: Enable Google+ API

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google+ API"
3. Click on it and press "Enable"

## Step 3: Configure OAuth Consent Screen

1. Go to "APIs & Services" > "OAuth consent screen"
2. Select "External" user type (unless you have a Google Workspace)
3. Click "Create"

### Fill in the required information:

**App Information:**
- App name: `NeuroFlow`
- User support email: Your email address
- App logo: (Optional) Upload your app logo

**App Domain:**
- Application home page: `http://178.128.128.110:9002` (or your domain)
- Privacy policy: (Optional for development)
- Terms of service: (Optional for development)

**Developer Contact:**
- Email addresses: Your email address

4. Click "Save and Continue"
5. Skip "Scopes" for now (click "Save and Continue")
6. Skip "Test users" for now (click "Save and Continue")
7. Review and click "Back to Dashboard"

## Step 4: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Select "Web application" as the application type

### Configure the OAuth client:

**Name:** `NeuroFlow Web Client`

**Authorized JavaScript origins:**
Add these URLs (one per line):
```
http://localhost:9002
http://178.128.128.110:9002
https://yourdomain.com (if you have a custom domain)
```

**Authorized redirect URIs:**
Add these URLs (one per line):
```
http://localhost:9002/api/auth/callback/google
http://178.128.128.110:9002/api/auth/callback/google
https://yourdomain.com/api/auth/callback/google (if you have a custom domain)
```

4. Click "Create"

## Step 5: Copy Your Credentials

After creating the OAuth client, you'll see a modal with:
- **Client ID**: Something like `123456789-abc123.apps.googleusercontent.com`
- **Client Secret**: Something like `GOCSPX-abc123def456`

**IMPORTANT:** Copy these values immediately!

## Step 6: Add to Environment Variables

1. Open your `.env.local` file
2. Add the credentials:

```bash
GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret-here
```

3. Save the file

## Step 7: Restart Your Application

```bash
# Stop the current server (Ctrl+C)

# Rebuild (if using production)
npm run build

# Start the server
npm start -- -p 9002 -H 0.0.0.0

# Or for development
npm run dev -- -H 0.0.0.0
```

## Testing Google OAuth

1. Go to your login page: `http://178.128.128.110:9002/auth/login`
2. Click "Continue with Google"
3. Select your Google account
4. Grant permissions
5. You should be redirected to the dashboard

## Troubleshooting

### Error: "redirect_uri_mismatch"
- Make sure the redirect URI in Google Console exactly matches your callback URL
- Check for trailing slashes
- Ensure you're using the correct protocol (http vs https)

### Error: "Access blocked: This app's request is invalid"
- Make sure you've configured the OAuth consent screen
- Check that all required fields are filled in

### Error: "idpiframe_initialization_failed"
- Clear your browser cookies
- Try in an incognito/private window
- Check that JavaScript origins are correctly configured

## Security Notes

- **Never commit** your `.env.local` file to version control
- Keep your Client Secret private
- For production, use HTTPS and update the authorized origins/redirect URIs
- Consider adding your production domain to the authorized origins

## Production Deployment

When deploying to production:

1. Update OAuth consent screen with production URLs
2. Add production domain to authorized JavaScript origins
3. Add production callback URL to authorized redirect URIs
4. Update `.env.local` with production values:
   ```bash
   NEXTAUTH_URL=https://yourdomain.com
   ```
5. Ensure HTTPS is enabled
6. Consider publishing your OAuth consent screen (move from "Testing" to "Production")

## Additional Resources

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [NextAuth.js Google Provider](https://next-auth.js.org/providers/google)
