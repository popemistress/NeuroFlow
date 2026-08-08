'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Circle, Trophy } from 'lucide-react';
import { CapstoneHistoryChart } from '@/components/lessons/capstone-history-chart';

const COURSE_LESSONS = [
  { slug: 'guide', label: 'Foundation Techniques' },
  { slug: 'advanced', label: 'Intensive Training' },
  { slug: 'expert', label: 'Your First Database' },
  { slug: 'supplements', label: 'Nutritional Supplements (Bonus)' },
  { slug: 'master', label: 'Foreign Languages' },
  { slug: 'pro', label: 'Text Memorization' },
  { slug: 'pro-plus', label: 'Numerical Information' },
  { slug: 'virtual-palaces', label: 'Virtual Palaces (Tool)' },
];

export default function LessonsProgressPage() {
  const [completedSlugs, setCompletedSlugs] = useState<string[] | null>(null);
  const [attempts, setAttempts] = useState<Array<{ score: number; correctCount: number; itemCount: number; completedAt: string }>>([]);

  useEffect(() => {
    fetch('/api/lessons/progress')
      .then(res => (res.ok ? res.json() : { completed: [] }))
      .then(data => setCompletedSlugs((data.completed || []).map((c: { lessonSlug: string }) => c.lessonSlug)))
      .catch(() => setCompletedSlugs([]));

    fetch('/api/lessons/capstone')
      .then(res => (res.ok ? res.json() : { attempts: [] }))
      .then(data => setAttempts(data.attempts || []))
      .catch(() => {});
  }, []);

  const completedCount = completedSlugs?.length ?? 0;
  const pct = Math.round((completedCount / COURSE_LESSONS.length) * 100);
  const bestScore = attempts.length ? Math.max(...attempts.map(a => a.score)) : null;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Your Progress" />
      <div className="container mx-auto max-w-4xl flex-1 p-4 md:p-8 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Course Completion</CardTitle>
            <CardDescription>{completedCount} of {COURSE_LESSONS.length} modules marked complete</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Progress value={pct} />
            <ul className="space-y-3">
              {COURSE_LESSONS.map(l => {
                const done = completedSlugs?.includes(l.slug);
                return (
                  <li key={l.slug}>
                    <Link
                      href={`/lessons/${l.slug}`}
                      className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
                    >
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                      )}
                      <span className={done ? 'font-medium' : 'text-muted-foreground'}>{l.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Trophy className="h-5 w-5 text-primary" /> Capstone History</CardTitle>
            <CardDescription>
              {attempts.length === 0
                ? "You haven't taken the capstone assessment yet."
                : `Best score: ${bestScore}% across ${attempts.length} attempt${attempts.length === 1 ? '' : 's'}.`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {attempts.length > 0 ? (
              <div className="h-64">
                <CapstoneHistoryChart attempts={attempts} />
              </div>
            ) : (
              <Link href="/lessons/capstone" className="text-primary hover:text-primary/80 underline font-semibold">
                Take the Capstone Assessment &rarr;
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
