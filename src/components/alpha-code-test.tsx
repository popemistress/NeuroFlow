
'use client';

import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sparkles, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { allCodes } from '@/lib/alpha-codes';
import { cn } from '@/lib/utils';
import { FlipCard, FlipCardFront, FlipCardBack } from './ui/flip-card';

const formSchema = z.object({
  testType: z.enum(['number-to-code', 'code-to-number'], {
    required_error: 'You need to select a test type.',
  }),
  rangeType: z.enum(['full', 'custom'], {
    required_error: 'You need to select a range type.',
  }),
  customRangeStart: z.coerce.number().min(0).max(999).optional(),
  customRangeEnd: z.coerce.number().min(0).max(999).optional(),
  codeCount: z.coerce.number().min(1, 'Please generate at least 1 code.').max(50, 'Cannot exceed 50 codes.'),
}).refine((data) => {
  if (data.rangeType === 'custom') {
    return data.customRangeStart !== undefined && data.customRangeEnd !== undefined;
  }
  return true;
}, {
  message: 'Please specify both start and end for custom range.',
  path: ['customRangeStart'],
}).refine((data) => {
  if (data.rangeType === 'custom' && data.customRangeStart !== undefined && data.customRangeEnd !== undefined) {
    return data.customRangeStart <= data.customRangeEnd;
  }
  return true;
}, {
  message: 'Start must be less than or equal to end.',
  path: ['customRangeStart'],
});

type Code = {
  key: string;
  value: string;
};

type TestState = 'setup' | 'testing' | 'results';

export function AlphaCodeTest() {
  const [testState, setTestState] = useState<TestState>('setup');
  const [testItems, setTestItems] = useState<Code[]>([]);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [responseTimes, setResponseTimes] = useState<number[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState<number>(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      testType: 'number-to-code',
      rangeType: 'full',
      codeCount: 10,
    },
  });

  const rangeType = form.watch('rangeType');

  function shuffle(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function onSetupSubmit(values: z.infer<typeof formSchema>) {
    let codesToUse: Code[] = [];
    
    if (values.rangeType === 'full') {
      codesToUse = [...allCodes];
    } else {
      // Custom range - determine if user wants 2-digit or 3-digit codes
      const start = values.customRangeStart!;
      const end = values.customRangeEnd!;
      
      // If start or end is >= 100, user wants 3-digit codes (000-999)
      // Otherwise, user wants 2-digit codes (0-99, displayed as 00-99)
      const wants3DigitCodes = start >= 100 || end >= 100;
      
      codesToUse = allCodes.filter(code => {
        const numKey = parseInt(code.key);
        if (!isNaN(numKey)) {
          const is3DigitCode = code.key.length >= 3;
          
          // Include only if:
          // 1. In the numeric range
          // 2. Matches the desired code type (2-digit or 3-digit)
          if (numKey >= start && numKey <= end) {
            if (wants3DigitCodes && is3DigitCode) {
              return true;
            } else if (!wants3DigitCodes && !is3DigitCode) {
              return true;
            }
          }
        }
        return false;
      });
    }
    
    if (codesToUse.length === 0) {
      alert('No codes found in the specified range.');
      return;
    }
    
    const shuffled = shuffle([...codesToUse]);
    const selectedItems = shuffled.slice(0, Math.min(values.codeCount, codesToUse.length));
    
    setTestItems(selectedItems);
    setTestState('testing');
    setCurrentItemIndex(0);
    setScore(0);
    setUserAnswer('');
    setFeedback(null);
    setIsFlipped(false);
    setResponseTimes([]);
    setQuestionStartTime(Date.now());
  }

  function handleAnswerSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (feedback) {return;}

    // Calculate response time
    const responseTime = Date.now() - questionStartTime;
    setResponseTimes(prev => [...prev, responseTime]);

    const currentItem = testItems[currentItemIndex];
    const testType = form.getValues('testType');
    let isCorrect = false;

    if (testType === 'number-to-code') {
      const cleanUserAnswer = userAnswer.trim().toLowerCase();
      // Handle cases like "NiB or NiBlick"
      const correctAnswers = currentItem.value.split(' or ').map(v => v.trim().toLowerCase());
      isCorrect = correctAnswers.some(answer => cleanUserAnswer === answer);
    } else {
      // Case-insensitive comparison for code-to-number
      isCorrect = userAnswer.trim().toLowerCase() === currentItem.key.toLowerCase();
    }

    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('incorrect');
    }
    setIsFlipped(true);
  }

  function handleNextQuestion() {
    if (currentItemIndex < testItems.length - 1) {
      setIsFlipped(false);
      // We need a short delay to allow the card to flip back before changing content
      setTimeout(() => {
        setCurrentItemIndex(i => i + 1);
        setUserAnswer('');
        setFeedback(null);
        setQuestionStartTime(Date.now()); // Start timing the next question
      }, 350); // This should be about half of the flip duration
    } else {
      setTestState('results');
    }
  }

  function renderSetup() {
    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSetupSubmit)}>
          <CardHeader>
            <CardTitle>Alpha Code Test</CardTitle>
            <CardDescription>
              Test your knowledge of the alpha code system. Choose to be tested on numbers or their alpha codes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="testType"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Test Mode</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="number-to-code" />
                        </FormControl>
                        <FormLabel className="font-normal">Number to Code</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="code-to-number" />
                        </FormControl>
                        <FormLabel className="font-normal">Code to Number</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rangeType"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Code Range</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="full" />
                        </FormControl>
                        <FormLabel className="font-normal">Full Set (All Codes)</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="custom" />
                        </FormControl>
                        <FormLabel className="font-normal">Custom Range</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {rangeType === 'custom' && (
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="customRangeStart"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start (0-999)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="customRangeEnd"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End (0-999)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 9" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
            <FormField
              control={form.control}
              name="codeCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Questions</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit">
              <Sparkles className="mr-2" />
              Start Test
            </Button>
          </CardFooter>
        </form>
      </Form>
    );
  }

  function renderTesting() {
    if (testItems.length === 0) {return null;}

    const currentItem = testItems[currentItemIndex];
    const testType = form.getValues('testType');
    const question = testType === 'number-to-code' ? currentItem.key : currentItem.value;
    const answer = testType === 'number-to-code' ? currentItem.value : currentItem.key;
    const answerType = testType === 'number-to-code' ? 'Alpha Code' : 'Number';

    return (
        <>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle>Code Testing</CardTitle>
                    <div className="text-sm text-muted-foreground">Question {currentItemIndex + 1} of {testItems.length}</div>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-6 pt-6">
                <FlipCard isFlipped={isFlipped} className="w-full max-w-md h-48">
                    <FlipCardFront>
                        <div className="flex flex-col items-center justify-center h-full text-center">
                             <p className="text-sm text-muted-foreground mb-2">What is the {answerType} for:</p>
                             <p className="text-4xl font-bold font-mono text-primary">{question}</p>
                        </div>
                    </FlipCardFront>
                    <FlipCardBack>
                        <div className={cn("flex flex-col items-center justify-center h-full text-center p-4", feedback === 'correct' ? 'bg-green-500/10 text-green-700' : 'bg-red-500/10 text-red-700')}>
                            {feedback ? (
                                <>
                                    <div className="mb-2">{feedback === 'correct' ? <Check className="w-10 h-10" /> : <X className="w-10 h-10" />}</div>
                                    <p className="font-bold text-xl">{feedback === 'correct' ? 'Correct!' : 'Incorrect!'}</p>
                                    {feedback === 'incorrect' && <p className="mt-2">The correct answer is: <span className="font-bold font-mono">{answer}</span></p>}
                                </>
                            ) : null}
                        </div>
                    </FlipCardBack>
                </FlipCard>

                <form onSubmit={handleAnswerSubmit} className="w-full max-w-md space-y-4">
                    <Input 
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder={`Enter the ${answerType}...`}
                        disabled={!!feedback}
                        className="text-center text-lg h-12"
                        autoFocus
                    />
                    {!feedback ? (
                         <Button type="submit" className="w-full">
                            Check Answer
                        </Button>
                    ) : (
                        <Button onClick={handleNextQuestion} className="w-full" type="button">
                            {currentItemIndex < testItems.length - 1 ? 'Next Question' : 'Finish Test'}
                        </Button>
                    )}
                </form>
            </CardContent>
        </>
    );
  }

  function renderResults() {
    // Calculate average response time
    const averageResponseTime = responseTimes.length > 0
      ? responseTimes.reduce((sum, time) => sum + time, 0) / responseTimes.length
      : 0;

    return (
        <>
            <CardHeader>
                <CardTitle>Test Results</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 text-center space-y-4">
                <p className="text-lg">You scored</p>
                <p className="text-6xl font-bold text-primary">{score} / {testItems.length}</p>
                <p className="text-muted-foreground">({Math.round((score / testItems.length) * 100)}%)</p>
                
                <div className="pt-4 space-y-2">
                  <div className="rounded-lg border p-4 bg-muted/50">
                    <p className="text-sm text-muted-foreground mb-1">Average Response Time</p>
                    <p className="text-2xl font-bold text-primary">{(averageResponseTime / 1000).toFixed(2)}s</p>
                    <p className="text-xs text-muted-foreground mt-1">({averageResponseTime.toFixed(0)}ms)</p>
                  </div>
                  {averageResponseTime > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {averageResponseTime > 3000 ? '💪 Focus on memorizing codes to improve response time.' :
                       '💪 Great job! Your response times are phenomenal.'}
                    </p>
                  )}
                </div>

                <Button onClick={() => setTestState('setup')}>
                    Take Another Test
                </Button>
            </CardContent>
        </>
    );
  }

  return (
    <Card>
        {testState === 'setup' && renderSetup()}
        {testState === 'testing' && renderTesting()}
        {testState === 'results' && renderResults()}
    </Card>
  );
}

    