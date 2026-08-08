'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/hooks/use-session';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { logger } from '@/lib/logger';

interface PayPalButtonProps {
  planId: 'basic' | 'premium' | 'pro';
  type?: 'one-time' | 'subscription';
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function PayPalButton({
  planId,
  type = 'one-time',
  onSuccess,
  onError,
}: PayPalButtonProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!session?.user) {
    return (
      <Button
        onClick={() => router.push('/auth/login')}
        className="w-full"
      >
        Sign in to purchase
      </Button>
    );
  }

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  if (!clientId) {
    return (
      <div className="text-sm text-red-500">
        PayPal is not configured. Please add NEXT_PUBLIC_PAYPAL_CLIENT_ID to your environment variables.
      </div>
    );
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId,
        intent: type === 'subscription' ? 'subscription' : 'capture',
        vault: type === 'subscription',
      }}
    >
      <div className="w-full">
        {isProcessing && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        )}
        
        <div className={isProcessing ? 'hidden' : ''}>
          <PayPalButtons
            style={{
              layout: 'vertical',
              color: 'gold',
              shape: 'rect',
              label: 'paypal',
            }}
            createOrder={async () => {
              try {
                setIsProcessing(true);
                const endpoint = type === 'subscription'
                  ? '/api/paypal/create-subscription'
                  : '/api/paypal/create-order';

                const response = await fetch(endpoint, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({ planId }),
                });

                if (!response.ok) {
                  const error = await response.json();
                  throw new Error(error.error || 'Failed to create order');
                }

                const data = await response.json();
                return data.id;
              } catch (error) {
                logger.error('Create order error:', error);
                onError?.(error instanceof Error ? error.message : 'Failed to create order');
                setIsProcessing(false);
                throw error;
              }
            }}
            onApprove={async (data) => {
              try {
                logger.log('PayPal onApprove called with data:', data);
                
                if (type === 'subscription') {
                  // For subscriptions, the webhook will handle activation
                  logger.log('Processing subscription payment');
                  router.push('/payment/success?type=subscription');
                  onSuccess?.();
                } else {
                  // For one-time payments, capture the order
                  logger.log('Capturing one-time payment, orderID:', data.orderID);
                  
                  const response = await fetch('/api/paypal/capture-order', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ orderId: data.orderID }),
                  });

                  logger.log('Capture response status:', response.status);
                  
                  if (!response.ok) {
                    const errorData = await response.json();
                    logger.error('Capture failed with error:', errorData);
                    throw new Error(errorData.details || errorData.error || 'Failed to capture payment');
                  }

                  const result = await response.json();
                  logger.log('Capture successful:', result);
                  
                  router.push('/payment/success?type=one-time');
                  onSuccess?.();
                }
              } catch (error) {
                logger.error('Approve error:', error);
                onError?.(error instanceof Error ? error.message : 'Payment failed');
                router.push('/payment/cancel');
              } finally {
                setIsProcessing(false);
              }
            }}
            onCancel={() => {
              setIsProcessing(false);
              router.push('/payment/cancel');
            }}
            onError={(err) => {
              logger.error('PayPal error:', err);
              setIsProcessing(false);
              onError?.('An error occurred with PayPal');
            }}
          />
        </div>
      </div>
    </PayPalScriptProvider>
  );
}
