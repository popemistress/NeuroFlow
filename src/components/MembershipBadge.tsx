'use client';

import { Crown, Zap, Rocket } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useMembership } from '@/hooks/useMembership';
import { cn } from '@/lib/utils';

interface MembershipBadgeProps {
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const planConfig = {
  basic: {
    icon: Zap,
    label: 'Basic',
    color: 'bg-blue-500',
  },
  premium: {
    icon: Crown,
    label: 'Premium',
    color: 'bg-purple-500',
  },
  pro: {
    icon: Rocket,
    label: 'Pro',
    color: 'bg-yellow-500',
  },
};

export function MembershipBadge({
  className,
  showIcon = true,
  size = 'md',
}: MembershipBadgeProps) {
  const { membership, isActive } = useMembership();

  if (!isActive || !membership) {
    return null;
  }

  const config = planConfig[membership.plan];
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <Badge
      variant="default"
      className={cn(
        'font-semibold',
        config.color,
        sizeClasses[size],
        className
      )}
    >
      {showIcon && <Icon className={cn(iconSizes[size], 'mr-1')} />}
      {config.label}
    </Badge>
  );
}

/**
 * Inline membership indicator for user menus
 */
export function MembershipIndicator() {
  const { membership, isActive } = useMembership();

  if (!isActive || !membership) {
    return null;
  }

  const config = planConfig[membership.plan];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="h-4 w-4 text-yellow-500" />
      <span className="font-medium">{config.label} Member</span>
    </div>
  );
}
