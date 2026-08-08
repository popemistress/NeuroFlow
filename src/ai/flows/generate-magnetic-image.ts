// src/ai/flows/generate-magnetic-image.ts
'use server';

/**
 * Generates a vivid, multi-sensory image description from a given word or
 * concept, following the KAVE COGS principles to aid memory encoding.
 * Backed by Ollama (see src/lib/ollama.ts) rather than Genkit/Google AI.
 */

import { generateWithOllama } from '@/lib/ollama';

export interface GenerateMagneticImageInput {
  text: string;
}

export interface GenerateMagneticImageOutput {
  magneticImage: string;
}

const SYSTEM_PROMPT = `You are a master mnemonist, skilled at creating vivid and memorable images.

Your task is to generate a single, highly descriptive and imaginative image for the given word or concept, following the KAVE COGS principles (Action, Vividness, Exaggeration, Concept/Conceptual, Originality, Sensory Input - Olfactory, Gustatory, Emotional, Visual, Auditory, Tactile).

The image should be designed to be easily encoded into a Memory Palace. Respond with only the image description — no preamble, no explanation.`;

export async function generateMagneticImage(
  input: GenerateMagneticImageInput
): Promise<GenerateMagneticImageOutput> {
  const magneticImage = await generateWithOllama([
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: `Word/Concept: ${input.text}` },
  ]);

  return { magneticImage };
}
