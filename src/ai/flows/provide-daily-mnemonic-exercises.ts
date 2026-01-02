// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview A flow that provides a curated set of daily mnemonic exercises adapted to the user's skill level and progress.
 *
 * - provideDailyMnemonicExercises - A function that returns the curated exercises.
 * - ProvideDailyMnemonicExercisesInput - The input type for the provideDailyMnemonicExercises function.
 * - ProvideDailyMnemonicExercisesOutput - The return type for the provideDailyMnemonicExercises function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideDailyMnemonicExercisesInputSchema = z.object({
  skillLevel: z
    .string()
    .describe("The user's current skill level in mnemonic techniques (e.g., beginner, intermediate, advanced)."),
  progressHistory: z
    .string()
    .describe('A summary of the user’s progress and performance in past exercises.'),
  preferredTechniques: z
    .string()
    .describe('A list of preferred techniques, such as Memory Palaces, etc.'),
});
export type ProvideDailyMnemonicExercisesInput = z.infer<
  typeof ProvideDailyMnemonicExercisesInputSchema
>;

const ProvideDailyMnemonicExercisesOutputSchema = z.object({
  exercises: z
    .string()
    .describe(
      'A list of mnemonic exercises tailored to the user’s skill level and progress.'
    ),
});
export type ProvideDailyMnemonicExercisesOutput = z.infer<
  typeof ProvideDailyMnemonicExercisesOutputSchema
>;

export async function provideDailyMnemonicExercises(
  input: ProvideDailyMnemonicExercisesInput
): Promise<ProvideDailyMnemonicExercisesOutput> {
  return provideDailyMnemonicExercisesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideDailyMnemonicExercisesPrompt',
  input: {schema: ProvideDailyMnemonicExercisesInputSchema},
  output: {schema: ProvideDailyMnemonicExercisesOutputSchema},
  prompt: `You are an expert in mnemonic techniques and personalized learning.
Based on the user's skill level, progress history, and preferred techniques, curate a set of daily mnemonic exercises.

Skill Level: {{{skillLevel}}}
Progress History: {{{progressHistory}}}
Preferred Techniques: {{{preferredTechniques}}}

Exercises:`,
});

const provideDailyMnemonicExercisesFlow = ai.defineFlow(
  {
    name: 'provideDailyMnemonicExercisesFlow',
    inputSchema: ProvideDailyMnemonicExercisesInputSchema,
    outputSchema: ProvideDailyMnemonicExercisesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
