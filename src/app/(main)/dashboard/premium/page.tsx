'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/hooks/use-session';
import { motion } from 'framer-motion';
import { Crown, Calendar, CreditCard, Settings, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useMembership } from '@/hooks/useMembership';
import { Skeleton } from '@/components/ui/skeleton';

export default function PremiumDashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { membership, isActive, isLoading } = useMembership();

  useEffect(() => {
    // Redirect if not authenticated
    if (status === 'unauthenticated') {
      router.push('/auth/login?callbackUrl=/dashboard/premium');
    }
    
    // Redirect if no active membership
    if (!isLoading && !isActive) {
      router.push('/pricing');
    }
  }, [status, isActive, isLoading, router]);

  if (status === 'loading' || isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="space-y-4">
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-24 w-full" />
          <div className="grid md:grid-cols-3 gap-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </div>
      </div>
    );
  }

  if (!isActive || !membership) {
    return null; // Will redirect
  }

  const formatDate = (date: Date | undefined) => {
    if (!date) {return 'N/A';}
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const premiumFeatures = [
    {
      icon: Sparkles,
      title: 'Advanced Analytics',
      description: 'Deep insights into your progress and performance',
    },
    {
      icon: TrendingUp,
      title: 'Priority Support',
      description: 'Get help faster with dedicated premium support',
    },
    {
      icon: Users,
      title: 'Exclusive Community',
      description: 'Access to premium-only community features',
    },
    {
      icon: Zap,
      title: 'Advanced Features',
      description: 'Unlock all premium tools and capabilities',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <Crown className="h-8 w-8 text-yellow-500" />
          <h1 className="text-4xl font-bold">Premium Dashboard</h1>
        </div>

        {/* Membership Status Card */}
        <Card className="mb-8 border-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  Your Membership
                  <Badge variant="default" className="capitalize">
                    {membership.plan}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  {membership.type === 'subscription' ? 'Monthly Subscription' : 'One-Time Purchase'}
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/dashboard/settings/membership')}
              >
                <Settings className="h-4 w-4 mr-2" />
                Manage
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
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
                    <p className="text-sm font-medium">Expires</p>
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
                    <p className="text-sm font-medium">Next Billing</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(membership.nextBillingDate)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Premium Features */}
        <h2 className="text-2xl font-bold mb-6">Premium Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {premiumFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Premium Content Section */}
        <Card>
          <CardHeader>
            <CardTitle>Exclusive Premium Content</CardTitle>
            <CardDescription>
              Access advanced features and content available only to premium members
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Sparkles className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Welcome to Premium!
              </h3>
              <p className="text-muted-foreground mb-6">
                This is a protected area only accessible to premium members.
                Add your premium features and content here.
              </p>
              <Button onClick={() => router.push('/')}>
                Explore Features
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
