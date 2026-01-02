'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, Rocket } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PayPalButton } from '@/components/PayPalButton';
import { useMembership } from '@/hooks/useMembership';
import { MEMBERSHIP_PLANS } from '@/lib/membership-plans';

const planIcons = {
  basic: Zap,
  premium: Crown,
  pro: Rocket,
};

export default function PricingPage() {
  const [paymentType, setPaymentType] = useState<'one-time' | 'subscription'>('one-time');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const { membership, isActive } = useMembership();

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Choose Your Membership
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Unlock premium features and take your experience to the next level
        </p>
      </motion.div>

      {isActive && membership && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center"
        >
          <p className="text-green-800 dark:text-green-200">
            You currently have an active <strong>{membership.plan}</strong> membership
          </p>
        </motion.div>
      )}

      <Tabs
        value={paymentType}
        onValueChange={(value) => setPaymentType(value as 'one-time' | 'subscription')}
        className="mb-12"
      >
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="one-time">One-Time Payment</TabsTrigger>
          <TabsTrigger value="subscription">Monthly Subscription</TabsTrigger>
        </TabsList>

        <TabsContent value="one-time" className="mt-8">
          <p className="text-center text-muted-foreground mb-8">
            Pay once and get 30 days of access
          </p>
        </TabsContent>

        <TabsContent value="subscription" className="mt-8">
          <p className="text-center text-muted-foreground mb-8">
            Automatic monthly billing with the flexibility to cancel anytime
          </p>
        </TabsContent>
      </Tabs>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {Object.entries(MEMBERSHIP_PLANS).map(([key, plan], index) => {
          const Icon = planIcons[key as keyof typeof planIcons];
          const isCurrentPlan = membership?.plan === key && isActive;
          const isPremiumPlan = key === 'premium';

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`relative h-full flex flex-col ${isPremiumPlan ? 'border-primary shadow-lg' : ''}`}>
                {isPremiumPlan && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-6 w-6 text-primary" />
                    <CardTitle>{plan.name}</CardTitle>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-muted-foreground">
                      {paymentType === 'subscription' ? '/month' : '/30 days'}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  {isCurrentPlan ? (
                    <Button variant="outline" className="w-full" disabled>
                      Current Plan
                    </Button>
                  ) : selectedPlan === key ? (
                    <div className="w-full">
                      <PayPalButton
                        planId={key as 'basic' | 'premium' | 'pro'}
                        type={paymentType}
                        onSuccess={() => {
                          setSelectedPlan(null);
                        }}
                        onError={(error) => {
                          console.error('Payment error:', error);
                          setSelectedPlan(null);
                        }}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => setSelectedPlan(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      variant={isPremiumPlan ? 'default' : 'outline'}
                      onClick={() => setSelectedPlan(key)}
                    >
                      Select {plan.name}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 text-center text-sm text-muted-foreground"
      >
        <p>All payments are securely processed by PayPal</p>
        <p className="mt-2">Cancel anytime • No hidden fees • 100% secure</p>
      </motion.div>
    </div>
  );
}
