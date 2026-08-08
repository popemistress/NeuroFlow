'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Brain, Timer, Trophy, TrendingUp, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const setupSchema = z.object({
  mode: z.enum(['introductory', 'training', 'exam'], {
    required_error: 'You need to select a test mode.',
  }),
  numberCount: z.coerce.number().min(5).max(500).optional(),
  displaySpeed: z.coerce.number().min(1).max(10).optional(),
});

type TestMode = 'introductory' | 'training' | 'exam';
type TestPhase = 'setup' | 'memorization' | 'recall' | 'results';

interface TestConfig {
  mode: TestMode;
  numberCount: number;
  displaySpeed: number; // seconds per number
}

export function MemorizationSkillTest() {
  const [phase, setPhase] = useState<TestPhase>('setup');
  const [config, setConfig] = useState<TestConfig | null>(null);
  const [numbers, setNumbers] = useState<number[]>([]);
  const [currentNumberIndex, setCurrentNumberIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string>('');
  const [score, setScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const form = useForm<z.infer<typeof setupSchema>>({
    resolver: zodResolver(setupSchema),
    defaultValues: {
      mode: 'introductory',
      numberCount: 20,
      displaySpeed: 6,
    },
  });

  const selectedMode = form.watch('mode');

  // Generate random two-digit numbers
  const generateNumbers = (count: number): number[] => {
    return Array.from({ length: count }, () => Math.floor(Math.random() * 90) + 10);
  };

  // Calculate skill level based on score
  // Research data (2,000 participants): Mean=7.7, Median=8.0, SD=2.13
  // Distribution: 0-5 (14.7%), 6-9 (65.5%), 10-13 (19.6%), 14-20 (0.35%)
  const calculateSkillLevel = (correct: number, total: number): string => {
    if (total === 20) {
      // Introductory test - based on research data
      if (correct <= 5) {return 'Below Average (Bottom 15%)';}
      if (correct <= 7) {return 'Below Average';}
      if (correct === 8) {return 'Average (Median)';}
      if (correct === 9) {return 'Above Average';}
      if (correct >= 10 && correct <= 13) {return 'Well Above Average (Top 20%)';}
      if (correct >= 14) {return 'Exceptional (Top 0.35%)';}
      return 'Average';
    } else {
      // Exam mode - NFS trained levels
      if (correct >= 285) {return 'Master';}
      if (correct >= 143) {return 'NFS Graduate (Level 4)';}
      if (correct >= 100) {return 'Advanced';}
      if (correct >= 50) {return 'Intermediate';}
      return 'Beginner';
    }
  };

  const onSetupSubmit = (values: z.infer<typeof setupSchema>) => {
    let numberCount = 20;
    let displaySpeed = 6;

    if (values.mode === 'introductory') {
      numberCount = 20;
      displaySpeed = 6;
    } else if (values.mode === 'training') {
      numberCount = values.numberCount || 20;
      displaySpeed = values.displaySpeed || 6;
    } else if (values.mode === 'exam') {
      numberCount = values.numberCount || 100;
      displaySpeed = 6;
    }

    const testConfig: TestConfig = {
      mode: values.mode,
      numberCount,
      displaySpeed,
    };

    setConfig(testConfig);
    const generatedNumbers = generateNumbers(numberCount);
    setNumbers(generatedNumbers);
    setCurrentNumberIndex(0);
    setUserAnswers('');
    setScore(0);
    setTimeElapsed(0);
    setPhase('memorization');
  };

  // Memorization phase - display numbers one by one
  useEffect(() => {
    if (phase === 'memorization' && config) {
      if (currentNumberIndex < numbers.length) {
        const timer = setTimeout(() => {
          setCurrentNumberIndex(prev => prev + 1);
        }, config.displaySpeed * 1000);

        return () => clearTimeout(timer);
      } else {
        // Memorization complete, move to recall
        setPhase('recall');
        setTimeElapsed(0);
        // Start timing the recall phase
        timerRef.current = setInterval(() => {
          setTimeElapsed(prev => prev + 1);
        }, 1000);
      }
    }
  }, [phase, currentNumberIndex, numbers.length, config]);

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleRecallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Parse user answers (comma or space separated)
    const userNumbersRaw = userAnswers
      .split(/[\s,]+/)
      .filter(s => s.trim() !== '')
      .map(s => parseInt(s.trim()));

    // Calculate score
    let correct = 0;
    for (let i = 0; i < Math.min(userNumbersRaw.length, numbers.length); i++) {
      if (userNumbersRaw[i] === numbers[i]) {
        correct++;
      }
    }

    setScore(correct);
    setPhase('results');
  };

  const resetTest = () => {
    setPhase('setup');
    setConfig(null);
    setNumbers([]);
    setCurrentNumberIndex(0);
    setUserAnswers('');
    setScore(0);
    setTimeElapsed(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const renderSetup = () => {
    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSetupSubmit)}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-6 w-6" />
              Memorization Skill Test
            </CardTitle>
            <CardDescription>
              Measure your memorization volume, reliability, and speed with precision testing tools.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="mode"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Test Mode</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-3"
                    >
                      <FormItem className="flex items-start space-x-3 space-y-0 rounded-lg border p-4">
                        <FormControl>
                          <RadioGroupItem value="introductory" />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="font-semibold">Introductory Test</FormLabel>
                          <p className="text-sm text-muted-foreground">
                            Standardized test: 20 two-digit numbers at 6 seconds each. Determine your baseline skill.
                          </p>
                        </div>
                      </FormItem>
                      <FormItem className="flex items-start space-x-3 space-y-0 rounded-lg border p-4">
                        <FormControl>
                          <RadioGroupItem value="training" />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="font-semibold">Training Mode</FormLabel>
                          <p className="text-sm text-muted-foreground">
                            Flexible mode: manually control pace and volume to practice different techniques.
                          </p>
                        </div>
                      </FormItem>
                      <FormItem className="flex items-start space-x-3 space-y-0 rounded-lg border p-4">
                        <FormControl>
                          <RadioGroupItem value="exam" />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="font-semibold">Exam Mode</FormLabel>
                          <p className="text-sm text-muted-foreground">
                            Strict test: choose volume, graded on speed and accuracy vs. established standards.
                          </p>
                        </div>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedMode === 'training' && (
              <div className="space-y-4 rounded-lg border p-4 bg-muted/50">
                <h4 className="font-semibold text-sm">Training Settings</h4>
                <FormField
                  control={form.control}
                  name="numberCount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Items (5-500)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="displaySpeed"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display Speed (seconds per number)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 6" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {selectedMode === 'exam' && (
              <div className="space-y-4 rounded-lg border p-4 bg-muted/50">
                <h4 className="font-semibold text-sm">Exam Settings</h4>
                <FormField
                  control={form.control}
                  name="numberCount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Items (20-500)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 100" {...field} />
                      </FormControl>
                      <p className="text-xs text-muted-foreground mt-1">
                        Standard speed: 6 seconds per number
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <div className="rounded-lg border p-4 bg-primary/5">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Skill Levels
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Average:</strong> 5 out of 20 numbers (median)</li>
                <li>• <strong>NFS Graduate:</strong> 143+ numbers in exam mode</li>
                <li>• <strong>Master Level:</strong> 285+ numbers in exam mode</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              <Play className="mr-2 h-4 w-4" />
              Start Test
            </Button>
          </CardFooter>
        </form>
      </Form>
    );
  };

  const renderMemorization = () => {
    if (!config) {return null;}

    const progress = (currentNumberIndex / numbers.length) * 100;
    const currentNumber = currentNumberIndex < numbers.length ? numbers[currentNumberIndex] : null;

    return (
      <>
        <CardHeader>
          <CardTitle>Memorization Phase</CardTitle>
          <CardDescription>
            Focus and memorize each number as it appears. They will be shown for {config.displaySpeed} seconds each.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Progress</span>
              <span>{currentNumberIndex} / {numbers.length}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="flex items-center justify-center min-h-[300px]">
            {currentNumber !== null ? (
              <div className="text-center space-y-4">
                <div className="text-8xl font-bold font-mono text-primary animate-pulse">
                  {currentNumber}
                </div>
                <p className="text-sm text-muted-foreground">
                  Number {currentNumberIndex + 1} of {numbers.length}
                </p>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <Brain className="h-16 w-16 mx-auto text-primary animate-pulse" />
                <p className="text-lg font-semibold">Memorization Complete!</p>
                <p className="text-sm text-muted-foreground">Preparing recall phase...</p>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={resetTest} variant="outline" className="w-full">
            <RotateCcw className="mr-2 h-4 w-4" />
            Cancel Test
          </Button>
        </CardFooter>
      </>
    );
  };

  const renderRecall = () => {
    if (!config) {return null;}

    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;

    return (
      <>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Recall Phase</CardTitle>
              <CardDescription>
                Enter all the numbers you remember in the correct order, separated by spaces or commas.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Timer className="h-4 w-4" />
              <span className="font-mono">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRecallSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Answer</label>
              <textarea
                value={userAnswers}
                onChange={(e) => setUserAnswers(e.target.value)}
                placeholder="Enter numbers separated by spaces or commas (e.g., 45 67 23 89...)"
                className="w-full min-h-[200px] p-4 rounded-md border border-input bg-background font-mono text-lg"
                autoFocus
              />
              <p className="text-xs text-muted-foreground">
                Expected {numbers.length} numbers
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={resetTest} variant="outline" type="button" className="flex-1">
                <RotateCcw className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Submit Answers
              </Button>
            </div>
          </form>
        </CardContent>
      </>
    );
  };

  const renderResults = () => {
    if (!config) {return null;}

    const accuracy = (score / numbers.length) * 100;
    const skillLevel = calculateSkillLevel(score, numbers.length);
    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;

    // Parse user answers for comparison
    const userNumbersRaw = userAnswers
      .split(/[\s,]+/)
      .filter(s => s.trim() !== '')
      .map(s => parseInt(s.trim()));

    return (
      <>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Test Results
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Score Summary */}
          <div className="text-center space-y-2 py-6">
            <p className="text-sm text-muted-foreground">Your Score</p>
            <p className="text-6xl font-bold text-primary">{score} / {numbers.length}</p>
            <p className="text-2xl font-semibold text-muted-foreground">{accuracy.toFixed(1)}%</p>
          </div>

          {/* Skill Level */}
          <div className="rounded-lg border p-4 bg-primary/5 text-center">
            <p className="text-sm text-muted-foreground mb-1">Skill Level</p>
            <p className="text-2xl font-bold text-primary">{skillLevel}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Test Mode</p>
              <p className="font-semibold capitalize">{config.mode}</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Recall Time</p>
              <p className="font-semibold font-mono">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Display Speed</p>
              <p className="font-semibold">{config.displaySpeed}s per number</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Total Items</p>
              <p className="font-semibold">{numbers.length} numbers</p>
            </div>
          </div>

          {/* Detailed Comparison */}
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Answer Comparison</h4>
            <div className="rounded-lg border p-4 bg-muted/50 max-h-[200px] overflow-y-auto">
              <div className="grid grid-cols-3 gap-2 text-sm font-mono">
                <div className="font-semibold">#</div>
                <div className="font-semibold">Correct</div>
                <div className="font-semibold">Your Answer</div>
                {numbers.map((num, idx) => (
                  <React.Fragment key={idx}>
                    <div className="text-muted-foreground">{idx + 1}</div>
                    <div>{num}</div>
                    <div className={cn(
                      userNumbersRaw[idx] === num ? 'text-green-600 font-semibold' : 'text-red-600'
                    )}>
                      {userNumbersRaw[idx] || '-'}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Feedback */}
          {config.mode === 'exam' && (
            <div className="rounded-lg border p-4 bg-accent/10">
              <h4 className="font-semibold text-sm mb-2">Performance Analysis</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                {score >= 285 && (
                  <li>🏆 Outstanding! You've achieved Master level!</li>
                )}
                {score >= 143 && score < 285 && (
                  <li>🎓 Excellent! You've reached NFS Graduate level!</li>
                )}
                {score >= 100 && score < 143 && (
                  <li>📈 Great progress! Keep training to reach Graduate level (143+).</li>
                )}
                {score < 100 && (
                  <li>💪 Keep practicing! Focus on developing your alpha codes and connection techniques.</li>
                )}
              </ul>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button onClick={resetTest} variant="outline" className="flex-1">
            <RotateCcw className="mr-2 h-4 w-4" />
            New Test
          </Button>
        </CardFooter>
      </>
    );
  };

  return (
    <Card className="w-full">
      {phase === 'setup' && renderSetup()}
      {phase === 'memorization' && renderMemorization()}
      {phase === 'recall' && renderRecall()}
      {phase === 'results' && renderResults()}
    </Card>
  );
}
