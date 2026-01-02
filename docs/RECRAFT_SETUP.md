# Recraft AI Image Generation Setup

This document explains the complete Recraft AI integration with credit system.

## Overview

The application now includes an AI image generation tool powered by Recraft AI with a credit-based system:
- **50 free credits daily** (resets every 24 hours)
- **Paid credits** (never expire)
- **Rate limiting** (10 requests per minute per user)
- **Multiple styles and sizes**

## Environment Setup

Add the following to your `.env` file:

```bash
RECRAFT_API_KEY=your_recraft_api_key_here
```

### Getting a Recraft API Key

1. Visit [Recraft AI](https://www.recraft.ai/)
2. Sign up for an account
3. Navigate to API settings
4. Generate an API key
5. Copy the key to your `.env` file

## Features Implemented

### 1. Credit System

**Database Schema** (`User` model):
```typescript
credits: {
  freeCredits: number;      // Daily free credits (resets at midnight)
  paidCredits: number;      // Purchased credits (never expire)
  lastReset: Date;          // Last time free credits were reset
  totalGenerated: number;   // Total images generated (analytics)
}
```

**Credit Logic**:
- Users start with 50 free credits daily
- Credits auto-reset at midnight (local time)
- Deducts from free credits first, then paid credits
- 1 credit = 1 image generation

### 2. API Endpoints

#### `POST /api/generate-image`
Generate an image using Recraft AI.

**Request**:
```json
{
  "prompt": "A serene mountain landscape at sunset",
  "size": "1024x1024",
  "style": "realistic_image"
}
```

**Response** (Success):
```json
{
  "imageUrl": "https://...",
  "revisedPrompt": "Enhanced prompt...",
  "credits": {
    "freeCredits": 49,
    "paidCredits": 0,
    "total": 49
  },
  "rateLimit": {
    "remaining": 9
  }
}
```

**Response** (Insufficient Credits):
```json
{
  "error": "Insufficient credits",
  "message": "You have run out of credits...",
  "upgrade": true,
  "credits": {
    "freeCredits": 0,
    "paidCredits": 0,
    "total": 0
  }
}
```

#### `GET /api/credits`
Get user's current credit balance.

**Response**:
```json
{
  "freeCredits": 50,
  "paidCredits": 100,
  "totalCredits": 150,
  "totalGenerated": 25
}
```

#### `GET /api/credits/purchase`
Get available credit packages.

**Response**:
```json
{
  "packages": [
    { "credits": 100, "price": 9.99, "popular": false },
    { "credits": 250, "price": 19.99, "popular": true, "savings": "20%" },
    { "credits": 500, "price": 34.99, "popular": false, "savings": "30%" },
    { "credits": 1000, "price": 59.99, "popular": false, "savings": "40%" }
  ]
}
```

#### `POST /api/credits/purchase`
Process credit purchase (to be integrated with Stripe).

**Request**:
```json
{
  "credits": 250,
  "orderId": "STRIPE_SESSION_ID",
  "amount": 19.99
}
```

**Response**:
```json
{
  "success": true,
  "credits": {
    "freeCredits": 50,
    "paidCredits": 250,
    "totalCredits": 300
  },
  "message": "Successfully added 250 credits to your account!"
}
```

### 3. Rate Limiting

- **Limit**: 10 requests per minute per user
- **Implementation**: In-memory rate limiting (resets on server restart)
- **Response**: 429 status code when limit exceeded

### 4. Image Styles

Available styles:
- `realistic_image` - Photorealistic images
- `digital_illustration` - Digital art style
- `vector_illustration` - Clean vector graphics

### 5. Image Sizes

Available sizes:
- `1024x1024` - Square
- `1536x1024` - Landscape
- `1024x1536` - Portrait

## Frontend Components

### Image Generator Tool

Located at: `/tools` → "AI Image Generator" tab

**Features**:
- Credit balance display (free + paid)
- Real-time credit updates after generation
- Style and size selection
- Example prompts
- Download generated images
- Purchase credits dialog (UI ready for Stripe integration)

**Usage**:
1. User sees their credit balance in the header
2. Enter a prompt and select style/size
3. Click "Generate Image" (deducts 1 credit)
4. Image appears with download option
5. Credits update automatically
6. When out of credits, purchase dialog appears

## File Structure

```
src/
├── lib/
│   ├── credits.ts              # Credit management utilities
│   └── recraft.ts              # Recraft API client
├── models/
│   └── User.ts                 # Updated with credits schema
├── app/api/
│   ├── generate-image/
│   │   └── route.ts            # Image generation endpoint
│   └── credits/
│       ├── route.ts            # Get credits endpoint
│       └── purchase/
│           └── route.ts        # Purchase credits endpoint
└── components/
    └── image-generator-tool.tsx # Frontend component
```

## Testing

### Test Credit System

1. **Initial Credits**:
   - New user gets 50 free credits automatically
   - Check: `GET /api/credits`

2. **Generate Image**:
   - Generate an image
   - Verify credits deducted
   - Check: Credits should be 49

3. **Daily Reset**:
   - Wait until next day (or manually update `lastReset` in DB)
   - Generate image
   - Verify free credits reset to 50

4. **Rate Limiting**:
   - Make 11 requests within 1 minute
   - 11th request should return 429 error

### Test Without API Key

If `RECRAFT_API_KEY` is not set:
```json
{
  "error": "Service configuration error",
  "message": "The image generation service is not properly configured..."
}
```

## PayPal Integration (COMPLETED)

The credit purchase system is fully integrated with your existing PayPal setup.

### Endpoints Created:

1. **`POST /api/paypal/create-credits-order`**:
   - Creates a PayPal order for credit purchase
   - Validates credit packages
   - Returns order ID for PayPal buttons

2. **`POST /api/paypal/capture-credits-order`**:
   - Captures the payment after user approval
   - Adds credits to user account
   - Records transaction in payment history

### Frontend Integration:

The purchase dialog uses `@paypal/react-paypal-js` with PayPal buttons for each credit package:

```typescript
<PayPalButtons
  createOrder={async () => {
    const response = await fetch('/api/paypal/create-credits-order', {
      method: 'POST',
      body: JSON.stringify({ credits, price }),
    });
    const data = await response.json();
    return data.id;
  }}
  onApprove={async (data) => {
    const response = await fetch('/api/paypal/capture-credits-order', {
      method: 'POST',
      body: JSON.stringify({ orderId: data.orderID }),
    });
    // Credits automatically added to account
  }}
/>
```

### Environment Variables Required:

Your existing PayPal environment variables are used:
```bash
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_client_secret
PAYPAL_MODE=sandbox # or 'live' for production
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_client_id # For frontend
```

### Pricing Tiers:

**Free Tier:**
- **15 credits per day** (~450/month)
- Standard image generation
- 3 art styles available
- Basic support

**Subscription Plans:**
- **Pro** - $4.99/month (500 credits, 90% profit margin)
- **Creator** - $9.99/month (2,000 credits, 80% profit margin)
- **Business** - $19.99/month (5,000 credits, 75% profit margin)

**Credit Add-on Packages:**
- **Pro Pack** - $4.99 (500 credits, 90% margin) - Most Popular
- **Creator Pack** - $9.99 (2,000 credits, 80% margin)
- **Business Pack** - $19.99 (5,000 credits, 75% margin)

*Note: Add-on packages mirror subscription tiers for consistent pricing*

### Payment Flow:

1. User clicks "Buy More" or runs out of credits
2. Purchase dialog opens with 3 credit packages
3. User clicks PayPal button for desired package
4. PayPal checkout opens in popup/redirect
5. After payment approval:
   - Credits added to user account
   - Transaction recorded in payment history
   - User sees success notification
   - Credits display updates automatically

## Security Considerations

1. **Authentication**: All endpoints require valid session
2. **Rate Limiting**: Prevents abuse (10 req/min)
3. **Credit Validation**: Double-checks credits before generation
4. **User Isolation**: Credits tied to user ID
5. **Payment Verification**: Purchase endpoint verifies PayPal payment before adding credits

## Monitoring

Track these metrics:
- Total images generated per day
- Average credits used per user
- Credit purchase conversion rate
- API error rates
- Rate limit hits

## Cost Estimation

With Recraft AI pricing:
- ~$0.04 per image generation
- 50 free credits/day = $2/day per active user
- Monitor usage and adjust free credit limit as needed

## Support

For issues:
1. Check Recraft API key is valid
2. Verify MongoDB connection
3. Check server logs for errors
4. Ensure user has credits
5. Verify rate limits not exceeded
