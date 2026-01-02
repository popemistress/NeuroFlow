# Environment Variables for Admin Panel

Add this to your `.env.local` file:

```env
# Admin Setup Key
# Generate a secure random string for this value
# This is required to grant admin access via /admin/setup
ADMIN_SETUP_KEY=your-secure-random-key-here
```

## Generating a Secure Key

You can generate a secure random key using:

**Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**OpenSSL:**
```bash
openssl rand -hex 32
```

**Online:**
- Use a password generator like 1Password or LastPass
- Generate a 32+ character random string

## Example

```env
ADMIN_SETUP_KEY=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

## Security

⚠️ **Important:**
- Never commit this key to version control
- Use a different key for each environment (dev, staging, production)
- Keep this key secret and secure
- Consider rotating the key periodically
- After initial admin setup, you can remove this key or the setup endpoint
