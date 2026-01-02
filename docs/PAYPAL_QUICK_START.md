# PayPal Integration - Quick Start Guide

Get up and running with PayPal payments in 5 minutes.

## 🚀 Quick Setup

### Step 1: Get PayPal Credentials

1. Go to https://developer.paypal.com/
2. Create a Sandbox app
3. Copy **Client ID** and **Secret**

### Step 2: Configure Environment

Add to `.env.local`:

```bash
# PayPal Sandbox (for testing)
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your_sandbox_client_id
PAYPAL_CLIENT_SECRET=your_sandbox_secret
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_sandbox_client_id

# Your existing variables
MONGODB_URI=your_mongodb_uri
NEXTAUTH_URL=http://localhost:9002
NEXTAUTH_SECRET=your_secret
```

### Step 3: Install Dependencies

Already installed! ✅
- `@paypal/checkout-server-sdk`
- `@paypal/react-paypal-js`

### Step 4: Test It Out

```bash
# Start your dev server
npm run dev

# Navigate to:
http://localhost:9002/pricing

# Select a plan and test with PayPal sandbox account
```

## 📋 Test Accounts

PayPal provides test accounts automatically:

1. Go to https://developer.paypal.com/dashboard/accounts
2. Use the **Personal** account to make test payments
3. Click "View/Edit Account" to see credentials

**Test Email**: Usually `sb-xxxxx@personal.example.com`  
**Password**: Shown in account details

## 🎯 Key Features

### Pages Created

- `/pricing` - Membership plans with PayPal buttons
- `/payment/success` - Success page after payment
- `/payment/cancel` - Cancel page
- `/dashboard/premium` - Protected premium content
- `/dashboard/settings/membership` - Manage membership

### API Routes Created

- `/api/paypal/create-order` - Create one-time payment
- `/api/paypal/capture-order` - Capture payment
- `/api/paypal/create-subscription` - Create subscription
- `/api/paypal/webhook` - Handle PayPal events
- `/api/membership/status` - Get membership status
- `/api/membership/cancel` - Cancel membership

### Hooks

```typescript
import { useMembership } from '@/hooks/useMembership';

function MyComponent() {
  const { membership, isActive, isLoading } = useMembership();
  
  if (isActive) {
    return <div>Premium Member!</div>;
  }
}
```

## 🔒 Protect Routes

### Client-Side Protection

```typescript
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMembership } from '@/hooks/useMembership';

export default function PremiumPage() {
  const router = useRouter();
  const { isActive, isLoading } = useMembership();

  useEffect(() => {
    if (!isLoading && !isActive) {
      router.push('/pricing');
    }
  }, [isActive, isLoading, router]);

  if (!isActive) return null;

  return <div>Premium Content</div>;
}
```

### Server-Side Protection

```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { hasActiveMembership } from '@/lib/membership';

export async function GET() {
  const session = await getServerSession(authOptions);
  const isActive = await hasActiveMembership(session.user.id);
  
  if (!isActive) {
    return NextResponse.json({ error: 'Membership required' }, { status: 403 });
  }
  
  // Return premium data
}
```

## 💳 Membership Plans

Three tiers configured in `/src/lib/paypal.ts`:

| Plan | Price | Features |
|------|-------|----------|
| Basic | $9.99 | Basic features |
| Premium | $19.99 | All premium features |
| Pro | $49.99 | Everything + API access |

**Customize**: Edit `MEMBERSHIP_PLANS` in `/src/lib/paypal.ts`

## 🔄 Payment Types

### One-Time Payment
- 30-day access
- No auto-renewal
- Single charge

### Subscription
- Monthly billing
- Auto-renewal
- Cancel anytime

**Note**: Subscriptions require creating billing plans in PayPal Dashboard first.

## 🎨 Customize Plans

Edit `/src/lib/paypal.ts`:

```typescript
export const MEMBERSHIP_PLANS = {
  basic: {
    id: 'basic',
    name: 'Your Plan Name',
    description: 'Your description',
    price: 9.99,
    currency: 'USD',
    features: [
      'Feature 1',
      'Feature 2',
    ],
  },
  // ... more plans
};
```

## 🐛 Troubleshooting

### PayPal Button Not Showing?

1. Check `NEXT_PUBLIC_PAYPAL_CLIENT_ID` is set
2. Restart dev server after adding env variables
3. Check browser console for errors

### Payment Not Capturing?

1. Check server logs
2. Verify MongoDB connection
3. Check `/api/paypal/capture-order` logs

### Membership Not Activating?

1. Check user is logged in
2. Verify database connection
3. Check MongoDB user document for `membership` field

## 📚 Full Documentation

See `PAYPAL_INTEGRATION_GUIDE.md` for:
- Production deployment
- Webhook configuration
- Security best practices
- Advanced features

## 🚀 Going to Production

1. Create Live app in PayPal Dashboard
2. Update `.env`:
   ```bash
   PAYPAL_MODE=live
   PAYPAL_CLIENT_ID=your_live_client_id
   PAYPAL_CLIENT_SECRET=your_live_secret
   NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_live_client_id
   NEXTAUTH_URL=https://yourdomain.com
   ```
3. Configure webhooks
4. Test with small amounts first

## ✅ Checklist

- [ ] PayPal sandbox account created
- [ ] Environment variables configured
- [ ] Dev server running
- [ ] Test payment completed
- [ ] Membership activated
- [ ] Premium page accessible
- [ ] Cancellation tested

## 🆘 Need Help?

1. Check `PAYPAL_INTEGRATION_GUIDE.md`
2. Review PayPal docs: https://developer.paypal.com/docs/
3. Check application logs
4. Test in sandbox first

---

**Ready to accept payments!** 🎉
