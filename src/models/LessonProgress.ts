export interface ILessonProgress {
  email: string;
  lessonSlug: string;
  completedAt: Date;
}

export interface ICapstoneAttempt {
  email: string;
  itemCount: number;
  correctCount: number;
  score: number;
  durationSeconds: number;
  completedAt: Date;
}
