# Environment Variables Template

Copy this content to your `.env.local` file and fill in the values.

```bash
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/neuroflow

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:9002
NEXTAUTH_SECRET=your-super-secret-key-here-generate-with-openssl

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

## How to Generate NEXTAUTH_SECRET

Run this command in your terminal:
```bash
openssl rand -base64 32
```

Copy the output and use it as your `NEXTAUTH_SECRET`.

## How to Get Google OAuth Credentials

See the GOOGLE_OAUTH_SETUP.md file for detailed instructions.
