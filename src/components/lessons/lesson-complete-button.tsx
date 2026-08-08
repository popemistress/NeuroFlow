'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function LessonCompleteButton({ lessonSlug, label }: { lessonSlug: string; label: string }) {
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'incomplete' | 'complete' | 'saving'>('loading');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/lessons/progress')
      .then(res => (res.ok ? res.json() : { completed: [] }))
      .then(data => {
        if (cancelled) {return;}
        const done = (data.completed || []).some((c: { lessonSlug: string }) => c.lessonSlug === lessonSlug);
        setStatus(done ? 'complete' : 'incomplete');
      })
      .catch(() => !cancelled && setStatus('incomplete'));
    return () => {
      cancelled = true;
    };
  }, [lessonSlug]);

  async function markComplete() {
    setStatus('saving');
    try {
      const res = await fetch('/api/lessons/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonSlug }),
      });
      if (!res.ok) {throw new Error('Request failed');}
      setStatus('complete');
      toast({ title: 'Lesson marked complete', description: `${label} saved to your progress.` });
    } catch {
      setStatus('incomplete');
      toast({ title: 'Could not save progress', description: 'Please try again.', variant: 'destructive' });
    }
  }

  if (status === 'loading') {
    return (
      <Button disabled variant="outline">
        <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Loading...
      </Button>
    );
  }

  if (status === 'complete') {
    return (
      <Button disabled variant="outline" className="border-green-600 text-green-600">
        <CheckCircle2 className="h-4 w-4 mr-2" /> Lesson Complete
      </Button>
    );
  }

  return (
    <Button onClick={markComplete} disabled={status === 'saving'}>
      {status === 'saving' ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <Circle className="h-4 w-4 mr-2" />
      )}
      Mark {label} Complete
    </Button>
  );
}
