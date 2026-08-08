'use client';

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export interface CreditPackage {
  id: string;
  name: string;
  price: number;
  credits: number;
  popular: boolean;
  notes?: string;
}

interface Credits {
  freeCredits: number;
  paidCredits: number;
  totalCredits: number;
}

interface BuyCreditsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  packages: CreditPackage[];
  onPurchased: (credits: Credits) => void;
  description?: string;
}

/**
 * Shared "buy AI credits" dialog — PayPal checkout for a credit package,
 * verified server-side via /api/paypal/capture-credits-order (idempotent,
 * see lib/payment-idempotency.ts) before any credits are granted. Used by
 * every feature that spends credits (Recraft image generation, Ollama
 * mnemonic generation) so there is exactly one purchase flow, not one per
 * feature.
 */
export function BuyCreditsDialog({
  open,
  onOpenChange,
  packages,
  onPurchased,
  description = 'Choose a credit package to continue',
}: BuyCreditsDialogProps) {
  const { toast } = useToast();
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Purchase AI Credits</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {!clientId ? (
          <p className="text-sm text-destructive">
            PayPal is not configured. Add NEXT_PUBLIC_PAYPAL_CLIENT_ID to your environment variables.
          </p>
        ) : (
          <PayPalScriptProvider
            options={{ clientId, currency: 'USD', disableFunding: 'paylater,credit' }}
          >
            <div className="grid gap-4 sm:grid-cols-2 py-4">
              {packages.map((pkg) => (
                <Card key={pkg.id} className={pkg.popular ? 'border-primary' : ''}>
                  <CardHeader>
                    {pkg.popular && <Badge className="w-fit mb-2">Most Popular</Badge>}
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <CardDescription>
                      <span className="text-2xl font-bold text-foreground">${pkg.price}</span>
                      {pkg.notes && <p className="text-xs mt-1">{pkg.notes}</p>}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PayPalButtons
                      style={{ layout: 'vertical', label: 'pay' }}
                      createOrder={async () => {
                        const response = await fetch('/api/paypal/create-credits-order', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ credits: pkg.credits, price: pkg.price }),
                        });
                        const data = await response.json();
                        return data.id;
                      }}
                      onApprove={async (data) => {
                        const response = await fetch('/api/paypal/capture-credits-order', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ orderId: data.orderID }),
                        });
                        const result = await response.json();

                        if (result.success) {
                          onPurchased({
                            freeCredits: result.credits.freeCredits,
                            paidCredits: result.credits.paidCredits,
                            totalCredits: result.credits.totalCredits,
                          });
                          onOpenChange(false);
                          toast({
                            title: 'Credits Added!',
                            description: result.alreadyProcessed
                              ? 'This order was already processed.'
                              : `Successfully added ${result.credits.added} credits to your account.`,
                          });
                        } else {
                          toast({
                            variant: 'destructive',
                            title: 'Purchase Failed',
                            description: result.error || 'Failed to process payment.',
                          });
                        }
                      }}
                      onError={(err) => {
                        console.error('PayPal error:', err);
                        toast({
                          variant: 'destructive',
                          title: 'Payment Error',
                          description: 'An error occurred during payment. Please try again.',
                        });
                      }}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </PayPalScriptProvider>
        )}
      </DialogContent>
    </Dialog>
  );
}
