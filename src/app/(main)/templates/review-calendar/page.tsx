'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CalendarClock, Plus, Printer } from 'lucide-react';

const SCHEDULE_OFFSETS = [
  { label: 'Immediately', days: 0 },
  { label: '24 hours later', days: 1 },
  { label: '1 week later', days: 7 },
  { label: '1 month later', days: 30 },
  { label: '3 months later', days: 90 },
];

type ReviewItem = { subject: string; encodedOn: string; source: 'lesson' | 'manual' };

const LESSON_LABELS: Record<string, string> = {
  guide: 'Foundation Techniques',
  advanced: 'Intensive Training',
  expert: 'Your First Database',
  supplements: 'Nutritional Supplements',
  master: 'Foreign Languages',
  pro: 'Text Memorization',
  'pro-plus': 'Numerical Information',
  'virtual-palaces': 'Virtual Palaces',
};

function addDays(dateStr: string, days: number) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ReviewCalendarPage() {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [manualSubject, setManualSubject] = useState('');
  const [manualDate, setManualDate] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    fetch('/api/lessons/progress')
      .then(res => (res.ok ? res.json() : { completed: [] }))
      .then(data => {
        const lessonItems: ReviewItem[] = (data.completed || []).map((c: { lessonSlug: string; completedAt: string }) => ({
          subject: LESSON_LABELS[c.lessonSlug] || c.lessonSlug,
          encodedOn: new Date(c.completedAt).toISOString().slice(0, 10),
          source: 'lesson' as const,
        }));
        setItems(lessonItems);
      })
      .catch(() => {});
  }, []);

  function addManual() {
    if (!manualSubject.trim()) {return;}
    setItems(prev => [...prev, { subject: manualSubject.trim(), encodedOn: manualDate, source: 'manual' }]);
    setManualSubject('');
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Spaced-Repetition Review Calendar" />
      <div className="container mx-auto max-w-4xl flex-1 p-4 md:p-8 space-y-6 print:p-0">
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarClock className="h-5 w-5 text-primary" /> Review Calendar</CardTitle>
            <CardDescription>
              Built from the course's Recommended Review Schedule: immediately, 24 hours, 1 week, 1 month, and 3 months after you first encode something. Lessons you've marked complete are added automatically — add anything else you've memorized manually below.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">What did you memorize?</Label>
              <Input value={manualSubject} onChange={e => setManualSubject(e.target.value)} placeholder="e.g. Deck of cards, French vocab list" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Date encoded</Label>
              <Input type="date" value={manualDate} onChange={e => setManualDate(e.target.value)} />
            </div>
            <Button onClick={addManual} className="self-end"><Plus className="h-4 w-4 mr-2" /> Add</Button>
          </CardContent>
        </Card>

        <Button variant="outline" onClick={() => window.print()} className="print:hidden">
          <Printer className="h-4 w-4 mr-2" /> Print / Export PDF
        </Button>

        {items.length === 0 ? (
          <p className="text-muted-foreground">No items yet. Mark a lesson complete or add something above to build your review schedule.</p>
        ) : (
          <div className="space-y-4">
            {items.map((item, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.subject}</CardTitle>
                  <CardDescription>Encoded on {new Date(item.encodedOn + 'T00:00:00').toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-sm">
                    {SCHEDULE_OFFSETS.map(offset => (
                      <li key={offset.label} className="rounded-lg border p-2 text-center">
                        <div className="text-xs text-muted-foreground">{offset.label}</div>
                        <div className="font-medium">{addDays(item.encodedOn, offset.days)}</div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
