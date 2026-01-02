# PayPal Integration Guide for NeuroFlow

Complete guide for integrating PayPal payments with membership management in your Next.js application.

## Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [PayPal Account Setup](#paypal-account-setup)
4. [Environment Configuration](#environment-configuration)
5. [Testing in Sandbox](#testing-in-sandbox)
6. [Production Deployment](#production-deployment)
7. [Webhook Configuration](#webhook-configuration)
8. [Usage Examples](#usage-examples)
9. [Troubleshooting](#troubleshooting)

---

## Overview

This integration provides:

- ✅ **One-time payments** for 30-day memberships
- ✅ **Recurring subscriptions** with automatic billing
- ✅ **Three membership tiers**: Basic, Premium, Pro
- ✅ **Secure webhook handling** for subscription events
- ✅ **Protected routes** for premium content
- ✅ **Membership management** dashboard
- ✅ **Payment history** tracking

---

## Prerequisites

Before starting, ensure you have:

- Next.js 14+ application with App Router
- MongoDB database configured
- NextAuth.js authentication set up
- Node.js 18+ installed

---

## PayPal Account Setup

### 1. Create PayPal Developer Account

1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/)
2. Sign in or create a new account
3. Navigate to **Dashboard** → **Apps & Credentials**

### 2. Create Sandbox App (for Testing)

1. Click **Create App** under "Sandbox"
2. Enter app name (e.g., "NeuroFlow Sandbox")
3. Select **Merchant** as app type
4. Click **Create App**
5. Copy your **Client ID** and **Secret**

### 3. Create Live App (for Production)

1. Switch to **Live** tab
2. Click **Create App**
3. Enter app name (e.g., "NeuroFlow Production")
4. Select **Merchant** as app type
5. Click **Create App**
6. Copy your **Client ID** and **Secret**

### 4. Create Subscription Plans (Optional for Subscriptions)

If you want to use PayPal subscriptions:

1. Go to [PayPal Products](https://www.paypal.com/billing/plans)
2. Click **Create Plan**
3. Create plans for each tier:
   - **Basic Plan**: $9.99/month
   - **Premium Plan**: $19.99/month
   - **Pro Plan**: $49.99/month
4. Copy each **Plan ID** for your environment variables

---

## Environment Configuration

Add the following variables to your `.env.local` file:

```bash
# PayPal Configuration
PAYPAL_MODE=sandbox                          # Use 'sandbox' for testing, 'live' for production
PAYPAL_CLIENT_ID=your_sandbox_client_id      # From PayPal Dashboard
PAYPAL_CLIENT_SECRET=your_sandbox_secret     # From PayPal Dashboard
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_sandbox_client_id  # Same as above (for client-side)

# PayPal Webhook (configure after deployment)
PAYPAL_WEBHOOK_ID=your_webhook_id            # From PayPal webhook configuration

# PayPal Subscription Plan IDs (optional, for subscriptions)
PAYPAL_PLAN_ID_BASIC=P-XXXXXXXXXXXXXXXXXXXX
PAYPAL_PLAN_ID_PREMIUM=P-XXXXXXXXXXXXXXXXXXXX
PAYPAL_PLAN_ID_PRO=P-XXXXXXXXXXXXXXXXXXXX

# Existing environment variables
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_URL=http://localhost:9002
NEXTAUTH_SECRET=your_nextauth_secret
```

### Environment Variables Explained

| Variable | Description | Required |
|----------|-------------|----------|
| `PAYPAL_MODE` | `sandbox` for testing, `live` for production | Yes |
| `PAYPAL_CLIENT_ID` | Server-side PayPal Client ID | Yes |
| `PAYPAL_CLIENT_SECRET` | PayPal Secret Key | Yes |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | Client-side PayPal Client ID | Yes |
| `PAYPAL_WEBHOOK_ID` | Webhook ID for signature verification | Recommended |
| `PAYPAL_PLAN_ID_*` | Subscription plan IDs | Only for subscriptions |

---

## Testing in Sandbox

### 1. Use Sandbox Test Accounts

PayPal provides test accounts for sandbox testing:

1. Go to [Sandbox Accounts](https://developer.paypal.com/dashboard/accounts)
2. You'll see pre-created **Business** and **Personal** accounts
3. Click on a **Personal** account to view credentials
4. Use these credentials to test payments

### 2. Test Payment Flow

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/pricing`
3. Select a membership plan
4. Click "Select Plan" button
5. PayPal button will appear
6. Click PayPal button
7. Log in with sandbox **Personal** account credentials
8. Complete the payment
9. You'll be redirected to success page

### 3. Verify Membership Activation

1. Check `/dashboard/premium` - you should have access
2. Check `/dashboard/settings/membership` - view membership details
3. Check MongoDB - user document should have `membership` field

### 4. Test Subscription Cancellation

1. Go to `/dashboard/settings/membership`
2. Click "Cancel Subscription"
3. Confirm cancellation
4. Verify status updates in database

---

## Production Deployment

### 1. Switch to Live Credentials

Update your production `.env` file:

```bash
PAYPAL_MODE=live
PAYPAL_CLIENT_ID=your_live_client_id
PAYPAL_CLIENT_SECRET=your_live_secret
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_live_client_id
```

### 2. Update NEXTAUTH_URL

```bash
NEXTAUTH_URL=https://yourdomain.com
```

### 3. Deploy Application

Deploy to your hosting platform (Vercel, AWS, etc.)

### 4. Test Live Payments

⚠️ **Warning**: Live mode uses real money!

1. Use a real PayPal account
2. Test with small amounts first
3. Verify webhook events are received
4. Monitor PayPal dashboard for transactions

---

## Webhook Configuration

Webhooks notify your app about subscription events (renewals, cancellations, etc.)

### 1. Configure Webhook URL

1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Select your app
3. Scroll to **Webhooks**
4. Click **Add Webhook**
5. Enter webhook URL:
   ```
   https://yourdomain.com/api/paypal/webhook
   ```

### 2. Select Events

Subscribe to these events:

- ✅ `BILLING.SUBSCRIPTION.ACTIVATED`
- ✅ `BILLING.SUBSCRIPTION.CANCELLED`
- ✅ `BILLING.SUBSCRIPTION.SUSPENDED`
- ✅ `BILLING.SUBSCRIPTION.EXPIRED`
- ✅ `BILLING.SUBSCRIPTION.PAYMENT.FAILED`
- ✅ `PAYMENT.SALE.COMPLETED`

### 3. Copy Webhook ID

After creating the webhook:
1. Click on the webhook
2. Copy the **Webhook ID**
3. Add to your `.env`:
   ```bash
   PAYPAL_WEBHOOK_ID=your_webhook_id
   ```

### 4. Test Webhook

1. Use PayPal's webhook simulator in the dashboard
2. Send test events to your endpoint
3. Check your application logs
4. Verify database updates

---

## Usage Examples

### Protect a Route with Membership

```typescript
// src/app/(main)/premium-feature/page.tsx
'use client';

import { useEffect } from 'use';
import { useRouter } from 'next/navigation';
import { useMembership } from '@/hooks/useMembership';

export default function PremiumFeaturePage() {
  const router = useRouter();
  const { isActive, isLoading } = useMembership();

  useEffect(() => {
    if (!isLoading && !isActive) {
      router.push('/pricing');
    }
  }, [isActive, isLoading, router]);

  if (isLoading) return <div>Loading...</div>;
  if (!isActive) return null;

  return (
    <div>
      <h1>Premium Feature</h1>
      {/* Your premium content */}
    </div>
  );
}
```

### Check Membership in API Route

```typescript
// src/app/api/premium-data/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { hasActiveMembership } from '@/lib/membership';

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const isActive = await hasActiveMembership(session.user.id);
  
  if (!isActive) {
    return NextResponse.json(
      { error: 'Active membership required' },
      { status: 403 }
    );
  }

  // Return premium data
  return NextResponse.json({ data: 'Premium content' });
}
```

### Use Membership Hook

```typescript
'use client';

import { useMembership, useHasPlan, useHasMinimumPlan } from '@/hooks/useMembership';

export function MyComponent() {
  const { membership, isActive, isLoading } = useMembership();
  const isPremium = useHasPlan('premium');
  const hasAtLeastBasic = useHasMinimumPlan('basic');

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {isActive && <p>You have an active membership!</p>}
      {isPremium && <p>Premium features unlocked!</p>}
      {hasAtLeastBasic && <p>Basic features available!</p>}
    </div>
  );
}
```

---

## Troubleshooting

### Common Issues

#### 1. PayPal Button Not Showing

**Problem**: PayPal button doesn't render

**Solutions**:
- Check `NEXT_PUBLIC_PAYPAL_CLIENT_ID` is set correctly
- Verify you're using the correct client ID (sandbox vs live)
- Check browser console for errors
- Ensure PayPal script is loading

#### 2. Payment Fails to Capture

**Problem**: Payment approved but not captured

**Solutions**:
- Check server logs for errors
- Verify database connection
- Ensure user ID matches session
- Check PayPal dashboard for transaction status

#### 3. Webhook Not Receiving Events

**Problem**: Subscription events not updating database

**Solutions**:
- Verify webhook URL is accessible (use ngrok for local testing)
- Check webhook is configured in PayPal dashboard
- Verify event types are selected
- Check application logs for webhook errors
- Test with PayPal webhook simulator

#### 4. Membership Not Activating

**Problem**: Payment successful but membership not active

**Solutions**:
- Check `/api/paypal/capture-order` logs
- Verify MongoDB connection
- Check user document in database
- Ensure `createMembership` function is called
- Verify no errors in browser console

#### 5. Subscription Plan ID Not Found

**Problem**: Error creating subscription

**Solutions**:
- Create billing plans in PayPal dashboard first
- Copy correct Plan IDs to environment variables
- Use format: `PAYPAL_PLAN_ID_BASIC=P-XXXXXXXXXXXXXXXXXXXX`
- Verify plan IDs match your PayPal account

### Testing Webhooks Locally

Use ngrok to expose your local server:

```bash
# Install ngrok
npm install -g ngrok

# Start your dev server
npm run dev

# In another terminal, start ngrok
ngrok http 9002

# Use the ngrok URL for webhook configuration
# Example: https://abc123.ngrok.io/api/paypal/webhook
```

### Debug Mode

Enable debug logging:

```typescript
// Add to your API routes
console.log('PayPal request:', JSON.stringify(data, null, 2));
console.log('PayPal response:', JSON.stringify(response, null, 2));
```

---

## Security Best Practices

1. **Never expose secrets**: Keep `PAYPAL_CLIENT_SECRET` server-side only
2. **Verify webhooks**: Always verify webhook signatures in production
3. **Validate amounts**: Check payment amounts match expected prices
4. **Use HTTPS**: Always use HTTPS in production
5. **Rate limiting**: Implement rate limiting on payment endpoints
6. **Error handling**: Never expose sensitive error details to clients
7. **Audit logging**: Log all payment transactions for auditing

---

## Free Trial Implementation

To add a free trial period:

```typescript
// src/lib/membership.ts - Update createMembership function

export async function createMembership(
  userId: string,
  plan: 'basic' | 'premium' | 'pro',
  type: 'one-time' | 'subscription',
  paymentDetails: any,
  trialDays: number = 0 // Add trial parameter
) {
  const now = new Date();
  
  // Calculate end date with trial
  const endDate = type === 'one-time' 
    ? new Date(now.getTime() + (30 + trialDays) * 24 * 60 * 60 * 1000)
    : undefined;

  // Rest of the function...
}
```

---

## Support

For issues or questions:

1. Check PayPal Developer Documentation: https://developer.paypal.com/docs/
2. Review application logs
3. Test in sandbox environment first
4. Contact PayPal Support for payment-specific issues

---

## Next Steps

1. ✅ Configure PayPal credentials
2. ✅ Test in sandbox environment
3. ✅ Set up webhooks
4. ✅ Test all payment flows
5. ✅ Deploy to production
6. ✅ Monitor transactions
7. ✅ Implement additional features as needed

---

**Last Updated**: 2025-10-10
**Version**: 1.0.0
