# PayPal Environment Variables Template

Copy these variables to your `.env.local` file and fill in your values.

## Required Variables

```bash
# ============================================
# PayPal Configuration
# ============================================

# PayPal Mode: 'sandbox' for testing, 'live' for production
PAYPAL_MODE=sandbox

# PayPal API Credentials (get from https://developer.paypal.com/)
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here

# Public PayPal Client ID (same as PAYPAL_CLIENT_ID, used in browser)
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id_here

# ============================================
# PayPal Webhook (Optional but Recommended)
# ============================================

# Webhook ID for signature verification (get after configuring webhook)
PAYPAL_WEBHOOK_ID=your_webhook_id_here

# ============================================
# PayPal Subscription Plans (Optional)
# ============================================
# Only needed if using PayPal subscription plans
# Create plans at: https://www.paypal.com/billing/plans

PAYPAL_PLAN_ID_BASIC=P-XXXXXXXXXXXXXXXXXXXX
PAYPAL_PLAN_ID_PREMIUM=P-XXXXXXXXXXXXXXXXXXXX
PAYPAL_PLAN_ID_PRO=P-XXXXXXXXXXXXXXXXXXXX
```

## How to Get These Values

### 1. PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET

**For Sandbox (Testing):**
1. Go to https://developer.paypal.com/dashboard/
2. Click "Apps & Credentials"
3. Under "Sandbox", click "Create App"
4. Enter app name and click "Create App"
5. Copy "Client ID" and "Secret"

**For Production:**
1. Same steps as above, but use "Live" tab instead of "Sandbox"

### 2. PAYPAL_WEBHOOK_ID

1. In PayPal Developer Dashboard, select your app
2. Scroll to "Webhooks" section
3. Click "Add Webhook"
4. Enter your webhook URL: `https://yourdomain.com/api/paypal/webhook`
5. Select events (see guide for list)
6. Click "Save"
7. Copy the "Webhook ID"

### 3. PAYPAL_PLAN_ID_* (For Subscriptions)

1. Go to https://www.paypal.com/billing/plans
2. Click "Create Plan"
3. Fill in plan details:
   - Name: "Basic Membership"
   - Price: $9.99
   - Billing cycle: Monthly
4. Click "Create"
5. Copy the Plan ID (starts with "P-")
6. Repeat for Premium and Pro plans

## Example Configuration

### Development (.env.local)

```bash
# PayPal Sandbox
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=AeB1234567890abcdefGHIJKLMNOPQRSTUVWXYZ
PAYPAL_CLIENT_SECRET=EFG1234567890abcdefGHIJKLMNOPQRSTUVWXYZ
NEXT_PUBLIC_PAYPAL_CLIENT_ID=AeB1234567890abcdefGHIJKLMNOPQRSTUVWXYZ

# MongoDB
MONGODB_URI=mongodb://localhost:27017/neuroflow

# NextAuth
NEXTAUTH_URL=http://localhost:9002
NEXTAUTH_SECRET=your-secret-key-here

# Google OAuth (if using)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Production (.env)

```bash
# PayPal Live
PAYPAL_MODE=live
PAYPAL_CLIENT_ID=your_live_client_id
PAYPAL_CLIENT_SECRET=your_live_client_secret
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_live_client_id
PAYPAL_WEBHOOK_ID=your_webhook_id

# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/neuroflow

# NextAuth
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-production-secret-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

## Security Notes

⚠️ **Important:**
- Never commit `.env.local` or `.env` to version control
- Keep `PAYPAL_CLIENT_SECRET` secret (server-side only)
- Use different credentials for sandbox and production
- Rotate secrets regularly
- Use strong `NEXTAUTH_SECRET` (generate with: `openssl rand -base64 32`)

## Verification

After setting up, verify your configuration:

```bash
# Check environment variables are loaded
npm run dev

# In browser console:
console.log(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID)
# Should show your client ID

# Server-side check (in API route):
console.log(process.env.PAYPAL_CLIENT_SECRET)
# Should show your secret (never expose to client)
```

## Troubleshooting

### Variables Not Loading?

1. Restart dev server after changing `.env.local`
2. Check file is named exactly `.env.local` (not `.env.local.txt`)
3. Check file is in project root directory
4. No spaces around `=` sign
5. No quotes needed around values

### Wrong Credentials?

- Sandbox credentials only work in sandbox mode
- Live credentials only work in live mode
- Check you're using matching Client ID and Secret from same app

---

**Next Steps:**
1. Copy template to `.env.local`
2. Fill in your PayPal credentials
3. Restart dev server
4. Test at http://localhost:9002/pricing
