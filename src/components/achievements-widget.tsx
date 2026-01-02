
'use client';

import { History, ClipboardCheck } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const lessonsFinished = [
  { count: 1, label: '1 Lesson' },
  { count: 10, label: '10 Lessons' },
  { count: 20, label: '20 Lessons' },
  { count: 50, label: '50 Lessons' },
  { count: 100, label: '100 Lessons' },
  { count: 300, label: '300 Lessons' },
];

const bestStreaks = [
  { count: 1, label: '1 Day Streak' },
  { count: 5, label: '5 Days Streak' },
  { count: 10, label: '10 Days Streak' },
  { count: 15, label: '15 Days Streak' },
  { count: 30, label: '30 Days Streak' },
  { count: 50, label: '50 Days Streak' },
];

// In a real app, this would come from user data
const userProgress = {
  lessonsCompleted: 12,
  bestStreak: 8,
};

export function AchievementsWidget() {
  return (
    <div className="grid gap-8 md:grid-cols-1">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Lessons Finished</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 sm:grid-cols-6 gap-4 text-center">
          {lessonsFinished.map((milestone) => (
            <div key={milestone.count} className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  'flex h-16 w-16 items-center justify-center rounded-full bg-secondary transition-colors',
                  userProgress.lessonsCompleted >= milestone.count && 'bg-primary text-primary-foreground'
                )}
              >
                <History className="h-8 w-8" />
              </div>
              <Badge variant={userProgress.lessonsCompleted >= milestone.count ? 'default' : 'secondary'}>
                {milestone.label}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Best Streak</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 sm:grid-cols-6 gap-4 text-center">
          {bestStreaks.map((milestone) => (
            <div key={milestone.count} className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  'flex h-16 w-16 items-center justify-center rounded-full bg-secondary transition-colors',
                  userProgress.bestStreak >= milestone.count && 'bg-primary text-primary-foreground'
                )}
              >
                <ClipboardCheck className="h-8 w-8" />
              </div>
              <Badge variant={userProgress.bestStreak >= milestone.count ? 'default' : 'secondary'}>
                {milestone.label}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
