// src/ai/flows/generate-alpha-code.ts
'use server';

/**
 * Generates visual alpha codes from abstract data to aid in rapid encoding
 * and recall. Backed by Ollama (see src/lib/ollama.ts) rather than
 * Genkit/Google AI.
 */

import { generateWithOllama } from '@/lib/ollama';

export interface GenerateAlphaCodeInput {
  data: string;
}

export interface GenerateAlphaCodeOutput {
  alphaCode: string;
}

const SYSTEM_PROMPT = `You are an expert in memory techniques, particularly The NeuroFlow System.

Based on the data the user provides, generate a creative and memorable visual alpha code that can be easily recalled. Respond with only the alpha code — no preamble, no explanation.`;

export async function generateAlphaCode(
  input: GenerateAlphaCodeInput
): Promise<GenerateAlphaCodeOutput> {
  const alphaCode = await generateWithOllama([
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: `Data: ${input.data}` },
  ]);

  return { alphaCode };
}
