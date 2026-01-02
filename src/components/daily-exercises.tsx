import { getDailyExercises } from '@/app/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export async function DailyExercises() {
  // In a real app, these values might come from user settings or progress tracking.
  const { data: exercises, error } = await getDailyExercises(
    'Beginner',
    'Just started using the app.',
    'Memory Palaces, Magnetic Imagery'
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Daily Mnemonic Exercises</CardTitle>
        <CardDescription>
          Curated exercises to sharpen your memory skills today.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && <p className="text-destructive">{error}</p>}
        {exercises && exercises.length > 0 ? (
          <ul className="space-y-4">
            {exercises.map((exercise, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-sm">{exercise}</span>
              </li>
            ))}
          </ul>
        ) : (
          !error && (
            <p className="text-sm text-muted-foreground">
              Could not load exercises at this time. Please try again later.
            </p>
          )
        )}
      </CardContent>
    </Card>
  );
}
