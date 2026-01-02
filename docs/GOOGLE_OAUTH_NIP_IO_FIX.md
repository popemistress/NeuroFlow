# Google OAuth Fix: Using nip.io

## The Problem
Google OAuth doesn't accept IP addresses as redirect URIs. You need a domain name.

## Quick Solution: Use nip.io

nip.io is a free service that provides DNS for any IP address.

### Step 1: Update Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to: **APIs & Services** → **Credentials**
3. Click on your OAuth 2.0 Client ID
4. Under **Authorized JavaScript origins**, add:
   ```
   http://178.128.128.110.nip.io:9002
   ```
5. Under **Authorized redirect URIs**, add:
   ```
   http://178.128.128.110.nip.io:9002/api/auth/callback/google
   http://localhost:9002/api/auth/callback/google
   ```
6. Click **Save**

### Step 2: Update Your .env.local File

Edit `/home/yamz/sites/NeuroFlow/.env.local`:

```env
# Change this line:
NEXTAUTH_URL=http://178.128.128.110:9002

# To this:
NEXTAUTH_URL=http://178.128.128.110.nip.io:9002

# Keep these the same:
NEXTAUTH_SECRET=your-secret-here
GOOGLE_CLIENT_ID=631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
MONGODB_URI=your-mongodb-uri
```

### Step 3: Rebuild and Restart

```bash
cd /home/yamz/sites/NeuroFlow
npm run build
pm2 restart neuroflow
```

### Step 4: Access Your App

Now access your app at:
```
http://178.128.128.110.nip.io:9002
```

Google OAuth should now work!

## How nip.io Works

- `178.128.128.110.nip.io` automatically resolves to `178.128.128.110`
- It's a valid domain with a .io TLD, so Google accepts it
- No DNS configuration needed on your end

## Alternative: Use Your Own Domain

If you want to use `neuroacademy.io`:

1. Point your domain's A record to `178.128.128.110`
2. Set up SSL/HTTPS with Let's Encrypt
3. Configure nginx to proxy to port 9002
4. Update redirect URIs to use `https://www.neuroacademy.io`
5. Update `NEXTAUTH_URL=https://www.neuroacademy.io`

## Testing

After making these changes:
1. Clear browser cache/cookies
2. Go to: `http://178.128.128.110.nip.io:9002/auth/login`
3. Try "Sign in with Google"
4. It should work now! ✅
