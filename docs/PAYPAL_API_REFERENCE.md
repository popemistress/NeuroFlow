# PayPal API Reference

Complete reference for all PayPal-related API endpoints and utilities.

## Table of Contents

1. [API Routes](#api-routes)
2. [Utility Functions](#utility-functions)
3. [React Hooks](#react-hooks)
4. [Components](#components)
5. [Type Definitions](#type-definitions)

---

## API Routes

### Create Order (One-Time Payment)

**Endpoint**: `POST /api/paypal/create-order`

Creates a PayPal order for one-time membership purchase.

**Request Body**:
```json
{
  "planId": "basic" | "premium" | "pro"
}
```

**Response**:
```json
{
  "id": "ORDER_ID",
  "status": "CREATED"
}
```

**Example**:
```typescript
const response = await fetch('/api/paypal/create-order', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ planId: 'premium' }),
});
const data = await response.json();
```

---

### Capture Order

**Endpoint**: `POST /api/paypal/capture-order`

Captures a PayPal order and activates membership.

**Request Body**:
```json
{
  "orderId": "ORDER_ID"
}
```

**Response**:
```json
{
  "success": true,
  "orderId": "ORDER_ID",
  "status": "COMPLETED",
  "membership": {
    "status": "active",
    "type": "one-time",
    "plan": "premium",
    "startDate": "2025-10-10T00:00:00.000Z",
    "endDate": "2025-11-09T00:00:00.000Z"
  }
}
```

**Example**:
```typescript
const response = await fetch('/api/paypal/capture-order', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ orderId: 'ORDER_ID' }),
});
const data = await response.json();
```

---

### Create Subscription

**Endpoint**: `POST /api/paypal/create-subscription`

Creates a PayPal subscription for recurring membership.

**Request Body**:
```json
{
  "planId": "basic" | "premium" | "pro"
}
```

**Response**:
```json
{
  "id": "SUBSCRIPTION_ID",
  "status": "APPROVAL_PENDING",
  "links": [
    {
      "href": "https://www.paypal.com/...",
      "rel": "approve"
    }
  ]
}
```

**Example**:
```typescript
const response = await fetch('/api/paypal/create-subscription', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ planId: 'premium' }),
});
const data = await response.json();
```

---

### Webhook Handler

**Endpoint**: `POST /api/paypal/webhook`

Handles PayPal webhook events (internal use only).

**Webhook Events Handled**:
- `BILLING.SUBSCRIPTION.ACTIVATED`
- `BILLING.SUBSCRIPTION.CANCELLED`
- `BILLING.SUBSCRIPTION.SUSPENDED`
- `BILLING.SUBSCRIPTION.EXPIRED`
- `BILLING.SUBSCRIPTION.PAYMENT.FAILED`
- `PAYMENT.SALE.COMPLETED`

**Response**:
```json
{
  "received": true
}
```

---

### Get Membership Status

**Endpoint**: `GET /api/membership/status`

Returns current user's membership status.

**Response**:
```json
{
  "membership": {
    "status": "active",
    "type": "subscription",
    "plan": "premium",
    "startDate": "2025-10-10T00:00:00.000Z",
    "autoRenew": true,
    "paypalSubscriptionId": "SUB_ID",
    "lastPaymentDate": "2025-10-10T00:00:00.000Z",
    "nextBillingDate": "2025-11-10T00:00:00.000Z"
  },
  "isActive": true
}
```

**Example**:
```typescript
const response = await fetch('/api/membership/status');
const data = await response.json();
```

---

### Cancel Membership

**Endpoint**: `POST /api/membership/cancel`

Cancels user's active membership and PayPal subscription.

**Response**:
```json
{
  "success": true,
  "message": "Membership cancelled successfully"
}
```

**Example**:
```typescript
const response = await fetch('/api/membership/cancel', {
  method: 'POST',
});
const data = await response.json();
```

---

## Utility Functions

### Membership Functions

Located in `/src/lib/membership.ts`

#### hasActiveMembership

Check if user has an active membership.

```typescript
import { hasActiveMembership } from '@/lib/membership';

const isActive = await hasActiveMembership(userId);
// Returns: boolean
```

#### getMembershipDetails

Get user's membership details.

```typescript
import { getMembershipDetails } from '@/lib/membership';

const membership = await getMembershipDetails(userId);
// Returns: Membership | null
```

#### createMembership

Create or update user membership after payment.

```typescript
import { createMembership } from '@/lib/membership';

const result = await createMembership(
  userId,
  'premium',
  'subscription',
  {
    subscriptionId: 'SUB_ID',
    amount: 19.99,
    currency: 'USD',
  }
);
// Returns: { success: boolean, membership?: Membership, error?: any }
```

#### updateMembershipStatus

Update membership status.

```typescript
import { updateMembershipStatus } from '@/lib/membership';

const result = await updateMembershipStatus(userId, 'cancelled');
// Returns: { success: boolean, error?: any }
```

#### cancelMembership

Cancel user membership.

```typescript
import { cancelMembership } from '@/lib/membership';

const result = await cancelMembership(userId);
// Returns: { success: boolean, error?: any }
```

#### renewMembership

Renew subscription membership.

```typescript
import { renewMembership } from '@/lib/membership';

const result = await renewMembership(userId, {
  orderId: 'ORDER_ID',
  amount: 19.99,
  currency: 'USD',
});
// Returns: { success: boolean, error?: any }
```

#### getUserBySubscriptionId

Get user by PayPal subscription ID.

```typescript
import { getUserBySubscriptionId } from '@/lib/membership';

const user = await getUserBySubscriptionId('SUB_ID');
// Returns: IUser | null
```

#### getPaymentHistory

Get user's payment history.

```typescript
import { getPaymentHistory } from '@/lib/membership';

const payments = await getPaymentHistory(userId);
// Returns: Payment[]
```

---

### PayPal Functions

Located in `/src/lib/paypal.ts`

#### getAccessToken

Get PayPal access token for API calls.

```typescript
import { getAccessToken } from '@/lib/paypal';

const token = await getAccessToken();
// Returns: string
```

#### getSubscriptionDetails

Get subscription details from PayPal.

```typescript
import { getSubscriptionDetails } from '@/lib/paypal';

const details = await getSubscriptionDetails('SUB_ID');
// Returns: PayPal subscription object
```

#### cancelSubscription

Cancel a PayPal subscription.

```typescript
import { cancelSubscription } from '@/lib/paypal';

const success = await cancelSubscription('SUB_ID', 'User requested');
// Returns: boolean
```

#### verifyWebhookSignature

Verify PayPal webhook signature.

```typescript
import { verifyWebhookSignature } from '@/lib/paypal';

const isValid = await verifyWebhookSignature(
  webhookId,
  headers,
  body
);
// Returns: boolean
```

---

## React Hooks

### useMembership

Main hook for accessing membership data.

```typescript
import { useMembership } from '@/hooks/useMembership';

function MyComponent() {
  const { membership, isActive, isLoading, error, refetch } = useMembership();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!isActive) return <div>No active membership</div>;
  
  return (
    <div>
      <p>Plan: {membership.plan}</p>
      <p>Status: {membership.status}</p>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

**Returns**:
```typescript
{
  membership: Membership | null;
  isActive: boolean;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}
```

---

### useHasPlan

Check if user has a specific plan.

```typescript
import { useHasPlan } from '@/hooks/useMembership';

function PremiumFeature() {
  const isPremium = useHasPlan('premium');
  
  if (!isPremium) return null;
  
  return <div>Premium content</div>;
}
```

**Returns**: `boolean`

---

### useHasMinimumPlan

Check if user has at least a certain plan level.

```typescript
import { useHasMinimumPlan } from '@/hooks/useMembership';

function Feature() {
  const hasAccess = useHasMinimumPlan('basic');
  
  if (!hasAccess) return <div>Upgrade required</div>;
  
  return <div>Feature content</div>;
}
```

**Returns**: `boolean`

---

## Components

### PayPalButton

PayPal checkout button component.

```typescript
import { PayPalButton } from '@/components/PayPalButton';

<PayPalButton
  planId="premium"
  type="subscription"
  onSuccess={() => console.log('Payment successful')}
  onError={(error) => console.error(error)}
/>
```

**Props**:
```typescript
{
  planId: 'basic' | 'premium' | 'pro';
  type?: 'one-time' | 'subscription';
  onSuccess?: () => void;
  onError?: (error: string) => void;
}
```

---

### MembershipBadge

Display user's membership badge.

```typescript
import { MembershipBadge } from '@/components/MembershipBadge';

<MembershipBadge
  showIcon={true}
  size="md"
  className="my-custom-class"
/>
```

**Props**:
```typescript
{
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
```

---

### MembershipIndicator

Inline membership indicator for menus.

```typescript
import { MembershipIndicator } from '@/components/MembershipBadge';

<MembershipIndicator />
```

---

## Type Definitions

### Membership

```typescript
interface Membership {
  status: 'active' | 'inactive' | 'cancelled' | 'expired';
  type: 'one-time' | 'subscription';
  plan: 'basic' | 'premium' | 'pro';
  startDate: Date;
  endDate?: Date;
  autoRenew: boolean;
  paypalSubscriptionId?: string;
  paypalOrderId?: string;
  lastPaymentDate?: Date;
  nextBillingDate?: Date;
}
```

### Payment

```typescript
interface Payment {
  orderId: string;
  subscriptionId?: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  type: 'one-time' | 'subscription';
  date: Date;
}
```

### MembershipPlan

```typescript
interface MembershipPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  features: string[];
}
```

---

## Error Handling

All API routes return consistent error responses:

```json
{
  "error": "Error message here"
}
```

**Common HTTP Status Codes**:
- `200` - Success
- `400` - Bad Request (invalid parameters)
- `401` - Unauthorized (not logged in)
- `403` - Forbidden (no permission)
- `404` - Not Found
- `500` - Internal Server Error

**Example Error Handling**:
```typescript
try {
  const response = await fetch('/api/paypal/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ planId: 'premium' }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error);
  }
  
  const data = await response.json();
  // Handle success
} catch (error) {
  console.error('Payment error:', error);
  // Handle error
}
```

---

## Testing

### Test User Flow

```typescript
// 1. Check membership status
const statusResponse = await fetch('/api/membership/status');
const { isActive } = await statusResponse.json();

// 2. Create order
const orderResponse = await fetch('/api/paypal/create-order', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ planId: 'premium' }),
});
const { id: orderId } = await orderResponse.json();

// 3. Capture order (after PayPal approval)
const captureResponse = await fetch('/api/paypal/capture-order', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ orderId }),
});
const { membership } = await captureResponse.json();

// 4. Verify membership activated
const verifyResponse = await fetch('/api/membership/status');
const { isActive: newStatus } = await verifyResponse.json();
console.log('Membership active:', newStatus); // true
```

---

**Last Updated**: 2025-10-10  
**Version**: 1.0.0
