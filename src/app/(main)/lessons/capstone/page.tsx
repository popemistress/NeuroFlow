'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Trophy, Timer, RotateCcw } from 'lucide-react';

const WORD_BANK = [
  'lantern', 'compass', 'orchard', 'thunder', 'velvet', 'anchor', 'meadow', 'sparrow',
  'granite', 'ember', 'harbor', 'willow', 'cascade', 'obelisk', 'saddle', 'quartz',
  'ribbon', 'furnace', 'glacier', 'pendulum', 'trumpet', 'canyon', 'lantern2', 'copper',
  'falcon', 'marble', 'bramble', 'tunnel', 'crimson', 'anvil', 'meridian', 'satchel',
  'pebble', 'orchid', 'thistle', 'beacon', 'cinder', 'plateau', 'ripple', 'cobalt',
];

const ITEM_COUNT = 20;
const STUDY_SECONDS = 90;

function shuffledWords() {
  const pool = [...WORD_BANK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, ITEM_COUNT);
}

type Phase = 'intro' | 'study' | 'recall' | 'results';

export default function CapstonePage() {
  const { toast } = useToast();
  const [phase, setPhase] = useState<Phase>('intro');
  const [words, setWords] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(STUDY_SECONDS);
  const [recallInput, setRecallInput] = useState('');
  const [result, setResult] = useState<{ correctCount: number; score: number; matched: string[]; missed: string[] } | null>(null);
  const [history, setHistory] = useState<Array<{ score: number; correctCount: number; itemCount: number; completedAt: string }>>([]);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    fetch('/api/lessons/capstone')
      .then(res => (res.ok ? res.json() : { attempts: [] }))
      .then(data => setHistory(data.attempts || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (phase !== 'study') {return;}
    if (secondsLeft <= 0) {
      setPhase('recall');
      return;
    }
    const t = setTimeout(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, secondsLeft]);

  function startTest() {
    const set = shuffledWords();
    setWords(set);
    setSecondsLeft(STUDY_SECONDS);
    setRecallInput('');
    setResult(null);
    startTimeRef.current = Date.now();
    setPhase('study');
  }

  function submitRecall() {
    const attempted = recallInput
      .split(/[\n,]+/)
      .map(w => w.trim().toLowerCase())
      .filter(Boolean);
    const target = words.map(w => w.toLowerCase());
    const uniqueAttempted = Array.from(new Set(attempted));
    const matched = target.filter(w => uniqueAttempted.includes(w));
    const missed = target.filter(w => !uniqueAttempted.includes(w));
    const correctCount = matched.length;
    const score = Math.round((correctCount / target.length) * 100);
    const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);

    setResult({ correctCount, score, matched, missed });
    setPhase('results');

    fetch('/api/lessons/capstone', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemCount: target.length, correctCount, durationSeconds }),
    })
      .then(res => res.json())
      .then(() => {
        setHistory(h => [{ score, correctCount, itemCount: target.length, completedAt: new Date().toISOString() }, ...h]);
      })
      .catch(() => {
        toast({ title: 'Could not save your attempt', description: 'Your score is shown below but was not saved to your history.', variant: 'destructive' });
      });
  }

  const progressPct = useMemo(() => ((STUDY_SECONDS - secondsLeft) / STUDY_SECONDS) * 100, [secondsLeft]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Capstone Assessment" />
      <div className="container mx-auto max-w-3xl flex-1 p-4 md:p-8">
        {phase === 'intro' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Trophy className="h-6 w-6 text-primary" /> The NeuroFlow Capstone</CardTitle>
              <CardDescription>
                A real, scored test of the memory techniques you've learned — not a click-to-continue quiz.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                You'll be shown {ITEM_COUNT} unrelated words for {STUDY_SECONDS} seconds. Use the techniques from this course — the Link Method, your Memory Palace, or the alpha code — to encode them. When the timer ends, you'll recall as many as you can, in any order, one per line.
              </p>
              <p className="text-sm text-muted-foreground">
                For context: competitive mnemonists at events like the World Memory Championships routinely memorize well over 100 random words in a single sitting using exactly these techniques at a larger scale. This test is a small, honest sample of the same skill — a real benchmark you can retake and improve on, not a participation badge.
              </p>
              {history.length > 0 && (
                <div className="rounded-lg border p-4">
                  <p className="text-sm font-semibold mb-2">Your last {Math.min(history.length, 5)} attempts</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {history.slice(0, 5).map((a, i) => (
                      <li key={i}>{new Date(a.completedAt).toLocaleDateString()} — {a.correctCount}/{a.itemCount} words ({a.score}%)</li>
                    ))}
                  </ul>
                </div>
              )}
              <Button size="lg" onClick={startTest}>Start Capstone Test</Button>
            </CardContent>
          </Card>
        )}

        {phase === 'study' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Timer className="h-5 w-5" /> Study Phase — {secondsLeft}s left</CardTitle>
              <Progress value={progressPct} className="mt-2" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {words.map((w, i) => (
                  <div key={i} className="rounded-lg border bg-card p-3 text-center font-medium">
                    {i + 1}. {w}
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-6" onClick={() => setPhase('recall')}>
                I'm ready — skip to recall
              </Button>
            </CardContent>
          </Card>
        )}

        {phase === 'recall' && (
          <Card>
            <CardHeader>
              <CardTitle>Recall Phase</CardTitle>
              <CardDescription>Type every word you remember, one per line. Order doesn't matter for scoring.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={recallInput}
                onChange={e => setRecallInput(e.target.value)}
                rows={12}
                placeholder="lantern&#10;compass&#10;..."
                autoFocus
              />
              <Button size="lg" onClick={submitRecall}>Submit and Score</Button>
            </CardContent>
          </Card>
        )}

        {phase === 'results' && result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Trophy className="h-6 w-6 text-primary" /> Score: {result.score}%</CardTitle>
              <CardDescription>{result.correctCount} of {words.length} words recalled correctly.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-green-600 mb-1">Recalled ({result.matched.length})</p>
                <p className="text-sm text-muted-foreground">{result.matched.join(', ') || 'None'}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-red-500 mb-1">Missed ({result.missed.length})</p>
                <p className="text-sm text-muted-foreground">{result.missed.join(', ') || 'None'}</p>
              </div>
              <Button onClick={startTest} className="mt-4">
                <RotateCcw className="h-4 w-4 mr-2" /> Try Again
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
