// src/ai/flows/generate-magnetic-image.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating vivid, multi-sensory images from a given word or concept,
 *  following the KAVE COGS principles to aid memory encoding.
 *
 * - generateMagneticImage - An async function that generates a magnetic image from text.
 * - GenerateMagneticImageInput - The input type for the generateMagneticImage function.
 * - GenerateMagneticImageOutput - The return type for the generateMagneticImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMagneticImageInputSchema = z.object({
  text: z
    .string()
    .describe("The word or concept for which to generate a vivid, multi-sensory image."),
});
export type GenerateMagneticImageInput = z.infer<typeof GenerateMagneticImageInputSchema>;

const GenerateMagneticImageOutputSchema = z.object({
  magneticImage: z.string().describe("A description of a vivid, multi-sensory image for the given word or concept."),
});
export type GenerateMagneticImageOutput = z.infer<typeof GenerateMagneticImageOutputSchema>;

export async function generateMagneticImage(input: GenerateMagneticImageInput): Promise<GenerateMagneticImageOutput> {
  return generateMagneticImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMagneticImagePrompt',
  input: {schema: GenerateMagneticImageInputSchema},
  output: {schema: GenerateMagneticImageOutputSchema},
  prompt: `You are a master mnemonist, skilled at creating vivid and memorable images.

  Your task is to generate a single, highly descriptive and imaginative image for the given word or concept, following the KAVE COGS principles (Action, Vividness, Exaggeration, Concept/Conceptual, Originality, Sensory Input - Olfactory, Gustatory, Emotional, Visual, Auditory, Tactile).

  The image should be designed to be easily encoded into a Memory Palace.

  Word/Concept: {{{text}}}

  Generated Magnetic Image:`,
});

const generateMagneticImageFlow = ai.defineFlow(
  {
    name: 'generateMagneticImageFlow',
    inputSchema: GenerateMagneticImageInputSchema,
    outputSchema: GenerateMagneticImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
