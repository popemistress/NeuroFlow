'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AlertTriangle, Calendar, CreditCard, Info, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useMembership } from '@/hooks/useMembership';
import { useToast } from '@/hooks/use-toast';

export default function MembershipSettingsPage() {
  const router = useRouter();
  const { membership, isActive, refetch } = useMembership();
  const { toast } = useToast();
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancelMembership = async () => {
    try {
      setIsCancelling(true);
      
      const response = await fetch('/api/membership/cancel', {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to cancel membership');
      }

      toast({
        title: 'Membership Cancelled',
        description: 'Your membership has been cancelled successfully.',
      });

      // Refetch membership status
      await refetch();
      
      // Redirect to pricing page
      setTimeout(() => {
        router.push('/pricing');
      }, 2000);
    } catch (error) {
      console.error('Cancel error:', error);
      toast({
        title: 'Error',
        description: 'Failed to cancel membership. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsCancelling(false);
    }
  };

  if (!isActive || !membership) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card>
          <CardHeader>
            <CardTitle>No Active Membership</CardTitle>
            <CardDescription>
              You don't have an active membership at the moment.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/pricing')}>
              View Pricing Plans
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDate = (date: Date | undefined) => {
    if (!date) {return 'N/A';}
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-8">Membership Settings</h1>

        {/* Current Membership */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  Current Plan
                  <Badge variant="default" className="capitalize">
                    {membership.plan}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  {membership.type === 'subscription' ? 'Monthly Subscription' : 'One-Time Purchase'}
                </CardDescription>
              </div>
              <Badge
                variant={membership.status === 'active' ? 'default' : 'secondary'}
                className="capitalize"
              >
                {membership.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Start Date</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(membership.startDate)}
                  </p>
                </div>
              </div>

              {membership.endDate && (
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">
                      {membership.type === 'subscription' ? 'Valid Until' : 'Expires'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(membership.endDate)}
                    </p>
                  </div>
                </div>
              )}

              {membership.nextBillingDate && (
                <div className="flex items-start gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Next Billing Date</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(membership.nextBillingDate)}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Auto-Renew</p>
                  <p className="text-sm text-muted-foreground">
                    {membership.autoRenew ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        {membership.paypalSubscriptionId && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
              <CardDescription>
                Your subscription is managed through PayPal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Subscription ID</span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {membership.paypalSubscriptionId}
                  </code>
                </div>
                {membership.lastPaymentDate && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Last Payment</span>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(membership.lastPaymentDate)}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Membership Actions</CardTitle>
            <CardDescription>
              Manage your membership and billing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => router.push('/pricing')}
            >
              Upgrade Plan
            </Button>

            {membership.type === 'subscription' && membership.status === 'active' && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full" disabled={isCancelling}>
                    {isCancelling ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Cancelling...
                      </>
                    ) : (
                      'Cancel Subscription'
                    )}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      Cancel Subscription?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to cancel your subscription? You will lose access to
                      premium features at the end of your current billing period.
                      {membership.nextBillingDate && (
                        <span className="block mt-2 font-semibold">
                          Your access will continue until {formatDate(membership.nextBillingDate)}
                        </span>
                      )}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep Subscription</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleCancelMembership}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Yes, Cancel
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </CardContent>
        </Card>

        {/* Help */}
        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
            <CardDescription>
              Contact our support team for assistance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              If you have any questions about your membership or billing, our support team is here to help.
            </p>
            <Button variant="outline">Contact Support</Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
