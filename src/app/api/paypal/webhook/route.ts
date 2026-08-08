import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/lib/paypal';
import {
  createMembership,
  renewMembership,
  updateMembershipStatus,
  getUserBySubscriptionId,
} from '@/lib/membership';
import { claimPaymentOrder } from '@/lib/payment-idempotency';

/**
 * PayPal Webhook Handler
 * POST /api/paypal/webhook
 * Handles PayPal webhook events for subscriptions and payments
 * 
 * Important: Configure this URL in your PayPal Dashboard:
 * https://yourdomain.com/api/paypal/webhook
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const headers: Record<string, string> = {};
    
    // Extract PayPal headers
    req.headers.forEach((value, key) => {
      headers[key] = value;
    });

    // Verify webhook signature
    // PAYPAL_WEBHOOK_ID must be set in production. If absent in dev, we warn and skip.
    const webhookId = process.env.PAYPAL_WEBHOOK_ID;
    if (!webhookId) {
      if (process.env.NODE_ENV === 'production') {
        console.error('PAYPAL_WEBHOOK_ID is not configured. Rejecting unverified webhook.');
        return NextResponse.json(
          { error: 'Webhook verification not configured' },
          { status: 500 }
        );
      } else {
        console.warn('[dev] PAYPAL_WEBHOOK_ID not set — skipping signature verification.');
      }
    } else {
      const isValid = await verifyWebhookSignature(webhookId, headers, body);
      if (!isValid) {
        console.error('Invalid webhook signature');
        return NextResponse.json(
          { error: 'Invalid signature' },
          { status: 401 }
        );
      }
    }

    const eventType = body.event_type;
    console.log('PayPal webhook event:', eventType);

    // Handle different webhook events
    switch (eventType) {
      // Subscription activated
      case 'BILLING.SUBSCRIPTION.ACTIVATED': {
        const subscription = body.resource;
        const customData = JSON.parse(subscription.custom_id || '{}');
        const { userId, planId } = customData;

        if (userId && planId) {
          // Webhook deliveries can be retried by PayPal — claim the
          // subscription id + event type before granting anything so a
          // retried ACTIVATED event never re-creates the membership.
          const claimed = await claimPaymentOrder(`sub-activated-${subscription.id}`, {
            userId,
            type: 'membership',
            amount: parseFloat(subscription.billing_info?.last_payment?.amount?.value || '0'),
            currency: subscription.billing_info?.last_payment?.amount?.currency_code || 'USD',
          });
          if (claimed) {
            await createMembership(userId, planId, 'subscription', {
              subscriptionId: subscription.id,
              amount: parseFloat(subscription.billing_info.last_payment.amount.value),
              currency: subscription.billing_info.last_payment.amount.currency_code,
            });
          }
        }
        break;
      }

      // Subscription payment completed
      case 'PAYMENT.SALE.COMPLETED': {
        const sale = body.resource;
        const billingAgreementId = sale.billing_agreement_id;

        if (billingAgreementId) {
          const user = await getUserBySubscriptionId(billingAgreementId);
          if (user) {
            // Claim this specific sale id so a retried webhook delivery
            // can't renew the same billing cycle twice.
            const claimed = await claimPaymentOrder(`sale-${sale.id}`, {
              userId: user._id!.toString(),
              type: 'membership',
              amount: parseFloat(sale.amount.total),
              currency: sale.amount.currency,
            });
            if (claimed) {
              await renewMembership(user._id!.toString(), {
                orderId: sale.id,
                amount: parseFloat(sale.amount.total),
                currency: sale.amount.currency,
              });
            }
          }
        }
        break;
      }

      // Subscription cancelled
      case 'BILLING.SUBSCRIPTION.CANCELLED': {
        const subscription = body.resource;
        const user = await getUserBySubscriptionId(subscription.id);
        
        if (user) {
          await updateMembershipStatus(user._id!.toString(), 'cancelled');
        }
        break;
      }

      // Subscription suspended (payment failed)
      case 'BILLING.SUBSCRIPTION.SUSPENDED': {
        const subscription = body.resource;
        const user = await getUserBySubscriptionId(subscription.id);
        
        if (user) {
          await updateMembershipStatus(user._id!.toString(), 'inactive');
        }
        break;
      }

      // Subscription expired
      case 'BILLING.SUBSCRIPTION.EXPIRED': {
        const subscription = body.resource;
        const user = await getUserBySubscriptionId(subscription.id);
        
        if (user) {
          await updateMembershipStatus(user._id!.toString(), 'expired');
        }
        break;
      }

      // Subscription payment failed
      case 'BILLING.SUBSCRIPTION.PAYMENT.FAILED': {
        const subscription = body.resource;
        const user = await getUserBySubscriptionId(subscription.id);
        
        if (user) {
          await updateMembershipStatus(user._id!.toString(), 'inactive');
        }
        break;
      }

      default:
        console.log('Unhandled webhook event:', eventType);
    }

    // Always return 200 to acknowledge receipt
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    // Still return 200 to prevent PayPal from retrying
    return NextResponse.json({ received: true });
  }
}
