'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Building2,
  Gamepad2,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Check,
  BrainCircuit,
  Eye,
  Trophy,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const GOALS = [
  { id: 'competition', label: 'Compete in memory championships', icon: Sparkles, desc: 'Master speed cards, spoken numbers, and binary series.' },
  { id: 'study', label: 'Study & learn technical subjects faster', icon: GraduationCap, desc: 'Anchor medical terms, legal statutes, or code syntaxes.' },
  { id: 'general', label: 'Improve daily memory & recall', icon: Building2, desc: 'Never forget names, speeches, or task lists again.' },
];

const BASELINE_TEST_ITEMS = [
  { locus: 'Front Door', item: 'Giant Neon Pineapple' },
  { locus: 'Living Room Sofa', item: 'Hovering Golden Telescope' },
  { locus: 'Kitchen Counter', item: 'Flying Sapphire Clock' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedGoal, setSelectedGoal] = useState<string | null>('study');
  const [testInputs, setTestInputs] = useState<Record<number, string>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [isFinishing, setIsFinishing] = useState(false);

  const evaluateBaselineTest = () => {
    let correct = 0;
    BASELINE_TEST_ITEMS.forEach((target, i) => {
      const userVal = (testInputs[i] || '').trim().toLowerCase();
      const targetWords = target.item.toLowerCase().split(' ');
      if (targetWords.some(w => w.length > 3 && userVal.includes(w))) {
        correct++;
      }
    });
    setScore(correct);
    setTestSubmitted(true);
  };

  const finishOnboarding = async () => {
    setIsFinishing(true);
    try {
      // Create initial starter palace
      await fetch('/api/palaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'My First Memory Palace (Home)',
          description: 'Starter palace auto-created during onboarding.',
          loci: [
            { id: 'locus-1', name: 'Front Entrance', description: 'Main front door locus point' },
            { id: 'locus-2', name: 'Living Room', description: 'Central sofa seating area' },
            { id: 'locus-3', name: 'Kitchen Island', description: 'Countertop loci anchor' },
          ],
        }),
      }).catch(() => {});

      // Mark onboarding complete
      await fetch('/api/onboarding/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: selectedGoal,
          baselineScore: score ?? 3,
        }),
      });

      router.push('/dashboard');
    } finally {
      setIsFinishing(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header title="Welcome to NeuroFlow System" />
      <main className="flex-1 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full space-y-8">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs text-muted-foreground font-mono px-2">
            <span className={step >= 1 ? 'text-primary font-bold' : ''}>1. Cognitive Goal</span>
            <span className={step >= 2 ? 'text-primary font-bold' : ''}>2. Loci Recall Baseline</span>
            <span className={step >= 3 ? 'text-primary font-bold' : ''}>3. Workspace Launch</span>
          </div>

          {step === 1 && (
            <Card className="glass-panel border-border shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" />
                  Personalized Setup
                </div>
                <CardTitle className="font-headline text-2xl">What is your primary memory objective?</CardTitle>
                <CardDescription>We will customize your daily cognitive drills around this objective.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {GOALS.map((goal) => {
                  const Icon = goal.icon;
                  const isSelected = selectedGoal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      onClick={() => setSelectedGoal(goal.id)}
                      className={cn(
                        'w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all',
                        isSelected
                          ? 'border-primary bg-primary/10 shadow-sm'
                          : 'border-border/80 hover:border-primary/40 hover:bg-muted/40'
                      )}
                    >
                      <div className={cn(
                        'p-2.5 rounded-lg shrink-0 mt-0.5',
                        isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      )}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-base">{goal.label}</span>
                          {isSelected && <Check className="h-5 w-5 text-primary" />}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{goal.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full h-11"
                  disabled={!selectedGoal}
                  onClick={() => setStep(2)}
                >
                  Continue to Loci Test <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card className="glass-panel border-border shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider">
                  <Eye className="h-4 w-4" />
                  Diagnostic Micro-Drill
                </div>
                <CardTitle className="font-headline text-2xl">Test Your Loci Visual Association</CardTitle>
                <CardDescription>
                  Visualize these 3 items placed in a house palace. Then recall what object was placed at each location.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!testSubmitted ? (
                  <>
                    <div className="grid grid-cols-1 gap-3 p-4 rounded-xl bg-muted/40 border">
                      {BASELINE_TEST_ITEMS.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="font-medium text-muted-foreground">{idx + 1}. {item.locus}:</span>
                          <span className="font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">{item.item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Type what item was anchored at each locus:</p>
                      {BASELINE_TEST_ITEMS.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <label className="text-xs font-medium">{item.locus}</label>
                          <Input
                            placeholder={`e.g. ${item.item.split(' ')[1] || 'item'}`}
                            value={testInputs[idx] || ''}
                            onChange={(e) => setTestInputs({ ...testInputs, [idx]: e.target.value })}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <Trophy className="h-12 w-12 text-warning mx-auto" />
                    <h3 className="text-xl font-bold font-headline">Baseline Test Completed!</h3>
                    <p className="text-sm text-muted-foreground">
                      You correctly anchored <strong className="text-foreground">{score} of 3</strong> loci items.
                    </p>
                    <Badge variant="outline" className="text-xs bg-emerald-500/10 text-emerald-500 border-emerald-500/30">
                      Cognitive Capacity: High Potential
                    </Badge>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                {!testSubmitted ? (
                  <Button className="w-full h-11" onClick={evaluateBaselineTest}>
                    Verify Baseline Score <Check className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button className="w-full h-11" onClick={() => setStep(3)}>
                    Launch Workspace <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </CardFooter>
            </Card>
          )}

          {step === 3 && (
            <Card className="glass-panel border-border shadow-xl">
              <CardHeader className="text-center">
                <div className="mx-auto p-3 rounded-full bg-primary/10 text-primary w-fit mb-2">
                  <BrainCircuit className="h-10 w-10 animate-pulse" />
                </div>
                <CardTitle className="font-headline text-2xl">Your Cognitive Workspace is Ready</CardTitle>
                <CardDescription>
                  We are building your first starter Memory Palace with 3 pre-mapped loci anchor points.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-xl border bg-card/60 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Layers className="h-5 w-5 text-primary shrink-0" />
                    <div>
                      <div className="font-semibold">My First Memory Palace (Home)</div>
                      <div className="text-xs text-muted-foreground">3 initial loci generated</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Sparkles className="h-5 w-5 text-accent shrink-0" />
                    <div>
                      <div className="font-semibold">Custom Training Track</div>
                      <div className="text-xs text-muted-foreground">Configured for: {GOALS.find(g => g.id === selectedGoal)?.label}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full h-12 text-base font-semibold" disabled={isFinishing} onClick={finishOnboarding}>
                  {isFinishing ? 'Initializing Workspace...' : 'Enter Executive Dashboard →'}
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
