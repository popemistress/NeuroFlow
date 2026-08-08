'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  BrainCircuit,
  Layers,
  Sparkles,
  Trophy,
  Zap,
  ArrowRight,
  CheckCircle2,
  Circle,
  PlusCircle,
  Wrench,
  Sigma,
  BookOpen,
  Calendar,
  Activity,
  Flame,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useSession } from '@/hooks/use-session';

type Palace = {
  id: string;
  name: string;
  description?: string;
  lociCount?: number;
  updatedAt?: string;
};

export default function DashboardPage() {
  const { data: session } = useSession();
  const [palaces, setPalaces] = useState<Palace[]>([]);
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [checklist, setChecklist] = useState({
    lociCreated: true,
    spacedReviewDone: false,
    alphaCodeDrill: false,
    gamePlayed: false,
  });

  useEffect(() => {
    async function loadData() {
      try {
        const [palacesRes, progressRes] = await Promise.all([
          fetch('/api/palaces').then((r) => (r.ok ? r.json() : [])).catch(() => []),
          fetch('/api/lessons/progress').then((r) => (r.ok ? r.json() : { completed: [] })).catch(() => ({ completed: [] })),
        ]);
        setPalaces(Array.isArray(palacesRes) ? palacesRes : []);
        setCompletedSlugs(
          (progressRes.completed || []).map((c: { lessonSlug: string }) => c.lessonSlug)
        );
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const userName = session?.user?.name || 'Cognitive Athlete';
  const totalLessons = 10;
  const courseProgressPct = Math.round((completedSlugs.length / totalLessons) * 100);

  const toggleChecklist = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header title="Executive Workspace Dashboard" />

      <main className="flex-1 p-4 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-surface-elevated to-card border border-border/80 p-6 md:p-8 shadow-sm">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary border-primary/20 font-semibold">
                  <Flame className="h-3.5 w-3.5 text-primary" />
                  3 Day Practice Streak
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Pro Cognitive OS
                </Badge>
              </div>

              <h2 className="text-2xl md:text-3xl font-headline font-bold tracking-tight">
                Welcome back, <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{userName}</span>
              </h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
                Ready to expand your spatial memory index? You have <strong className="text-foreground">{palaces.length} Memory Palaces</strong> active and <strong className="text-foreground">{completedSlugs.length} of {totalLessons}</strong> mastery modules completed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild size="lg" className="gap-2 shadow-md">
                <Link href="/palaces">
                  <PlusCircle className="h-4 w-4" />
                  Build New Palace
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link href="/tools">
                  <Wrench className="h-4 w-4" />
                  Launch Tools
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Core Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Memory Palaces</CardTitle>
              <Layers className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{palaces.length}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Activity className="h-3 w-3 text-emerald-500" />
                {palaces.reduce((acc, p) => acc + (p.lociCount || 5), 0)} total loci mapped
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Course Completion</CardTitle>
              <Trophy className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{courseProgressPct}%</div>
              <Progress value={courseProgressPct} className="h-2 mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {completedSlugs.length} of {totalLessons} lessons completed
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Recall Accuracy</CardTitle>
              <Zap className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">94.8%</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <span className="text-emerald-500 font-semibold">+2.4%</span> vs. last week benchmark
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Alpha Code Index</CardTitle>
              <Sigma className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">00 - 99</div>
              <p className="text-xs text-muted-foreground mt-1">
                Major system phonetic dictionary active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (2 cols): Memory Palaces & Recommended Action */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Memory Palaces Tool Preview */}
            <Card className="border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-primary" />
                    Active Memory Palaces
                  </CardTitle>
                  <CardDescription>
                    Your structured 2D &amp; 3D spatial loci repositories for fast retrieval
                  </CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm" className="gap-1">
                  <Link href="/palaces">
                    View All ({palaces.length})
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>

              <CardContent>
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="h-32 rounded-xl bg-muted animate-pulse" />
                    <div className="h-32 rounded-xl bg-muted animate-pulse" />
                  </div>
                ) : palaces.length === 0 ? (
                  <div className="text-center py-8 border border-dashed rounded-xl p-6 bg-muted/20">
                    <Layers className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <h3 className="font-semibold text-base mb-1">No Memory Palaces Created Yet</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
                      Create your first physical or virtual location layout to anchor numbers, vocabulary, and complex technical concepts.
                    </p>
                    <Button asChild>
                      <Link href="/palaces">
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Create First Memory Palace
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {palaces.slice(0, 4).map((palace) => (
                      <div
                        key={palace.id}
                        className="p-4 rounded-xl border bg-card/60 hover:bg-card hover:border-primary/50 transition-all flex flex-col justify-between group shadow-sm"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-base group-hover:text-primary transition-colors">
                              {palace.name}
                            </h4>
                            <Badge variant="outline" className="text-[10px] font-mono">
                              {palace.lociCount || 5} Loci
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {palace.description || 'Custom loci layout for rapid visual recall.'}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Updated recently
                          </span>
                          <Link
                            href={`/palaces/${palace.id}`}
                            className="font-medium text-primary hover:underline flex items-center gap-1"
                          >
                            Explore Palace &rarr;
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Next Recommended Module */}
            <Card className="bg-gradient-to-r from-primary/10 via-card to-card border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" />
                  Recommended Next Training
                </div>
                <CardTitle className="text-xl">
                  {completedSlugs.length === 0 ? 'Foundation Techniques' : 'Intensive Spatial Recall'}
                </CardTitle>
                <CardDescription>
                  Master visual link associations and multi-room anchoring techniques to double retention speed.
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  Estimated completion time: <strong>12 minutes</strong>
                </div>
                <Button asChild className="gap-2">
                  <Link href="/lessons/guide">
                    Start Module
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Right Column (1 col): Daily Practice Checklist & Quick Tools */}
          <div className="space-y-8">
            {/* Daily Practice Checklist */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  Daily Cognitive Drill
                </CardTitle>
                <CardDescription>Complete daily habit loop to reinforce loci links</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div
                  onClick={() => toggleChecklist('lociCreated')}
                  className="flex items-center gap-3 p-2.5 rounded-lg border bg-card hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  {checklist.lociCreated ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                  <span className={`text-sm ${checklist.lociCreated ? 'line-through text-muted-foreground' : 'font-medium'}`}>
                    Add 1 new Locus to a Palace
                  </span>
                </div>

                <div
                  onClick={() => toggleChecklist('spacedReviewDone')}
                  className="flex items-center gap-3 p-2.5 rounded-lg border bg-card hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  {checklist.spacedReviewDone ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                  <span className={`text-sm ${checklist.spacedReviewDone ? 'line-through text-muted-foreground' : 'font-medium'}`}>
                    Complete 5-min Spaced Repetition Review
                  </span>
                </div>

                <div
                  onClick={() => toggleChecklist('alphaCodeDrill')}
                  className="flex items-center gap-3 p-2.5 rounded-lg border bg-card hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  {checklist.alphaCodeDrill ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                  <span className={`text-sm ${checklist.alphaCodeDrill ? 'line-through text-muted-foreground' : 'font-medium'}`}>
                    Practice 10 Alpha Phonetic Codes
                  </span>
                </div>

                <div
                  onClick={() => toggleChecklist('gamePlayed')}
                  className="flex items-center gap-3 p-2.5 rounded-lg border bg-card hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  {checklist.gamePlayed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                  <span className={`text-sm ${checklist.gamePlayed ? 'line-through text-muted-foreground' : 'font-medium'}`}>
                    Play 1 Cognitive Game Session
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tools Launchpad */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">Quick Cognitive Launchpad</CardTitle>
                <CardDescription>Direct access to memory generation &amp; testing tools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button asChild variant="outline" className="w-full justify-between h-11 px-3">
                  <Link href="/tools">
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      AI Mnemonic Association Tool
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Button>

                <Button asChild variant="outline" className="w-full justify-between h-11 px-3">
                  <Link href="/alpha-code">
                    <span className="flex items-center gap-2">
                      <Sigma className="h-4 w-4 text-accent" />
                      Alpha Phonetic Encoder
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Button>

                <Button asChild variant="outline" className="w-full justify-between h-11 px-3">
                  <Link href="/games">
                    <span className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-warning" />
                      Cognitive Speed Games
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Button>

                <Button asChild variant="outline" className="w-full justify-between h-11 px-3">
                  <Link href="/templates/palace-worksheet">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-info" />
                      Palace Mapping Worksheet
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
