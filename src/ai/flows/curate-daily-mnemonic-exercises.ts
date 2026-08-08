'use server';
/**
 * Curates a set of daily mnemonic exercises adapted to the user's skill
 * level and progress. Backed by Ollama (see src/lib/ollama.ts) rather than
 * Genkit/Google AI.
 */

import { generateWithOllama } from '@/lib/ollama';

export interface CurateDailyMnemonicExercisesInput {
  skillLevel: string;
  progressHistory: string;
  preferredTechniques: string;
}

export interface CurateDailyMnemonicExercisesOutput {
  exercises: string[];
}

const SYSTEM_PROMPT = `You are an expert in mnemonic techniques and personalized learning.

Based on the user's skill level, progress history, and preferred techniques, curate exactly 5 daily mnemonic exercises.

Respond with ONLY a numbered list, one exercise per line, in the form:
1. <exercise>
2. <exercise>
...
No preamble, no explanation, no extra text before or after the list.`;

export async function curateDailyMnemonicExercises(
  input: CurateDailyMnemonicExercisesInput
): Promise<CurateDailyMnemonicExercisesOutput> {
  const raw = await generateWithOllama([
    { role: 'system', content: SYSTEM_PROMPT },
    {
      role: 'user',
      content: [
        `Skill Level: ${input.skillLevel}`,
        `Progress History: ${input.progressHistory}`,
        `Preferred Techniques: ${input.preferredTechniques}`,
      ].join('\n'),
    },
  ]);

  const exercises = raw
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^\d+\./.test(line))
    .map((line) => line.substring(line.indexOf('.') + 1).trim())
    .filter((line) => line.length > 0);

  if (exercises.length === 0) {
    throw new Error(`Could not parse exercises from Ollama response: ${raw.slice(0, 300)}`);
  }

  return { exercises };
}
