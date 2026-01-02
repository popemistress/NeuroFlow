# 💳 PayPal Payment Integration

Complete PayPal payment processing with membership management for NeuroFlow.

---

## 🎯 Quick Links

- **[Quick Start Guide](PAYPAL_QUICK_START.md)** - Get up and running in 5 minutes
- **[Integration Guide](PAYPAL_INTEGRATION_GUIDE.md)** - Complete setup instructions
- **[API Reference](PAYPAL_API_REFERENCE.md)** - All endpoints and utilities
- **[Environment Template](PAYPAL_ENV_TEMPLATE.md)** - Configuration guide
- **[Implementation Summary](PAYPAL_IMPLEMENTATION_SUMMARY.md)** - What was built

---

## ⚡ Quick Start

### 1. Get PayPal Credentials

```bash
# Go to: https://developer.paypal.com/
# Create Sandbox App → Copy Client ID & Secret
```

### 2. Configure Environment

```bash
# Add to .env.local
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_secret
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_client_id
```

### 3. Test It

```bash
npm run dev
# Visit: http://localhost:9002/pricing
```

---

## 📦 What's Included

### ✅ Payment Features
- One-time payments (30-day access)
- Recurring subscriptions (monthly billing)
- Three membership tiers (Basic, Premium, Pro)
- Secure PayPal checkout
- Webhook event handling

### ✅ Membership Management
- Automatic activation after payment
- Real-time status tracking
- Payment history
- Subscription cancellation
- Expiration handling

### ✅ UI Components
- Pricing page with PayPal buttons
- Premium dashboard
- Membership settings
- Success/cancel pages
- Membership badges

### ✅ Developer Tools
- React hooks (`useMembership`)
- API routes (create, capture, webhook)
- Utility functions
- TypeScript support
- Comprehensive documentation

---

## 🎨 Membership Tiers

| Tier | Price | Access |
|------|-------|--------|
| **Basic** | $9.99/mo | Basic features |
| **Premium** | $19.99/mo | All premium features |
| **Pro** | $49.99/mo | Everything + API access |

*Customize in `/src/lib/paypal.ts`*

---

## 🔐 Security Features

- ✅ Webhook signature verification
- ✅ Server-side payment processing
- ✅ User authentication required
- ✅ HTTPS enforcement
- ✅ Environment variable protection

---

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/pricing` | View plans & purchase |
| `/payment/success` | Payment confirmation |
| `/payment/cancel` | Payment cancelled |
| `/dashboard/premium` | Premium content |
| `/dashboard/settings/membership` | Manage subscription |

---

## 🛠️ API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/paypal/create-order` | POST | Create payment |
| `/api/paypal/capture-order` | POST | Capture payment |
| `/api/paypal/create-subscription` | POST | Create subscription |
| `/api/paypal/webhook` | POST | Handle events |
| `/api/membership/status` | GET | Get status |
| `/api/membership/cancel` | POST | Cancel membership |

---

## 💻 Usage Examples

### Check Membership Status

```typescript
import { useMembership } from '@/hooks/useMembership';

function MyComponent() {
  const { isActive, membership } = useMembership();
  
  return isActive ? (
    <div>Welcome, {membership.plan} member!</div>
  ) : (
    <div>Upgrade to premium</div>
  );
}
```

### Protect a Page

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

### Add PayPal Button

```typescript
import { PayPalButton } from '@/components/PayPalButton';

<PayPalButton
  planId="premium"
  type="subscription"
  onSuccess={() => console.log('Success!')}
/>
```

---

## 🧪 Testing

### Sandbox Test Accounts

PayPal provides test accounts automatically:

1. Go to https://developer.paypal.com/dashboard/accounts
2. Use **Personal** account for test payments
3. No real money charged

### Test Flow

1. Navigate to `/pricing`
2. Select a plan
3. Click PayPal button
4. Log in with test account
5. Complete payment
6. Verify membership at `/dashboard/premium`

---

## 🚀 Production Deployment

### Checklist

- [ ] Create Live PayPal app
- [ ] Update `.env` with live credentials
- [ ] Set `PAYPAL_MODE=live`
- [ ] Configure webhook URL
- [ ] Test with small amounts
- [ ] Monitor transactions

### Live Environment

```bash
PAYPAL_MODE=live
PAYPAL_CLIENT_ID=your_live_client_id
PAYPAL_CLIENT_SECRET=your_live_secret
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_live_client_id
NEXTAUTH_URL=https://yourdomain.com
```

---

## 📖 Documentation

### For Developers

- **[API Reference](PAYPAL_API_REFERENCE.md)** - All endpoints, hooks, and utilities
- **[Implementation Summary](PAYPAL_IMPLEMENTATION_SUMMARY.md)** - Technical details

### For Setup

- **[Quick Start](PAYPAL_QUICK_START.md)** - 5-minute setup
- **[Integration Guide](PAYPAL_INTEGRATION_GUIDE.md)** - Complete guide
- **[Environment Template](PAYPAL_ENV_TEMPLATE.md)** - Configuration help

---

## 🆘 Support

### Common Issues

**PayPal button not showing?**
- Check `NEXT_PUBLIC_PAYPAL_CLIENT_ID` is set
- Restart dev server
- Check browser console

**Payment not capturing?**
- Check server logs
- Verify MongoDB connection
- Check user is logged in

**Membership not activating?**
- Check `/api/paypal/capture-order` logs
- Verify database connection
- Check user document in MongoDB

### Get Help

1. Check troubleshooting in `PAYPAL_INTEGRATION_GUIDE.md`
2. Review PayPal docs: https://developer.paypal.com/docs/
3. Check application logs
4. Test in sandbox first

---

## 🎯 Next Steps

### Recommended Enhancements

1. **Email Notifications** - Send payment confirmations
2. **Admin Dashboard** - Manage all memberships
3. **Promo Codes** - Add discount functionality
4. **Analytics** - Track revenue and conversions
5. **Multiple Payment Methods** - Add more options

---

## 📊 File Structure

```
src/
├── app/
│   ├── api/paypal/          # Payment API routes
│   ├── api/membership/      # Membership API routes
│   └── (main)/
│       ├── pricing/         # Pricing page
│       ├── payment/         # Success/cancel pages
│       └── dashboard/       # Premium pages
├── components/
│   ├── PayPalButton.tsx     # PayPal checkout
│   └── MembershipBadge.tsx  # Membership UI
├── hooks/
│   └── useMembership.ts     # Membership hook
├── lib/
│   ├── paypal.ts           # PayPal config
│   ├── membership.ts       # Membership logic
│   └── membership-middleware.ts
└── models/
    └── User.ts             # User model (updated)
```

---

## ✨ Features

- ✅ Secure PayPal integration
- ✅ One-time & subscription payments
- ✅ Three membership tiers
- ✅ Automatic membership activation
- ✅ Real-time status updates
- ✅ Payment history tracking
- ✅ Subscription management
- ✅ Protected routes
- ✅ Responsive UI
- ✅ TypeScript support
- ✅ Comprehensive documentation

---

## 🎉 Ready to Go!

Your PayPal integration is complete and production-ready.

**Start here**: [PAYPAL_QUICK_START.md](PAYPAL_QUICK_START.md)

---

**Version**: 1.0.0  
**Last Updated**: 2025-10-10  
**Status**: ✅ Production Ready
