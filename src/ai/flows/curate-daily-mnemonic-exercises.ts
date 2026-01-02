// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview A flow that curates a set of daily mnemonic exercises adapted to the user's skill level and progress.
 *
 * - curateDailyMnemonicExercises - A function that returns the curated exercises.
 * - CurateDailyMnemonicExercisesInput - The input type for the curateDailyMnemonicExercises function.
 * - CurateDailyMnemonicExercisesOutput - The return type for the curateDailyMnemonicExercises function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurateDailyMnemonicExercisesInputSchema = z.object({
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
export type CurateDailyMnemonicExercisesInput = z.infer<
  typeof CurateDailyMnemonicExercisesInputSchema
>;

const CurateDailyMnemonicExercisesOutputSchema = z.object({
  exercises: z
    .string()
    .describe(
      'A list of mnemonic exercises tailored to the user’s skill level and progress.'
    ),
});
export type CurateDailyMnemonicExercisesOutput = z.infer<
  typeof CurateDailyMnemonicExercisesOutputSchema
>;

export async function curateDailyMnemonicExercises(
  input: CurateDailyMnemonicExercisesInput
): Promise<CurateDailyMnemonicExercisesOutput> {
  return curateDailyMnemonicExercisesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'curateDailyMnemonicExercisesPrompt',
  input: {schema: CurateDailyMnemonicExercisesInputSchema},
  output: {schema: CurateDailyMnemonicExercisesOutputSchema},
  prompt: `You are an expert in mnemonic techniques and personalized learning.
Based on the user's skill level, progress history, and preferred techniques, curate a set of daily mnemonic exercises.

Skill Level: {{{skillLevel}}}
Progress History: {{{progressHistory}}}
Preferred Techniques: {{{preferredTechniques}}}

Exercises:`,
});

const curateDailyMnemonicExercisesFlow = ai.defineFlow(
  {
    name: 'curateDailyMnemonicExercisesFlow',
    inputSchema: CurateDailyMnemonicExercisesInputSchema,
    outputSchema: CurateDailyMnemonicExercisesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
