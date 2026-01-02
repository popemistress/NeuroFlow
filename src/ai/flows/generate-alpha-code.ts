// src/ai/flows/generate-alpha-code.ts
'use server';

/**
 * @fileOverview Generates visual alpha codes from abstract data to aid in rapid encoding and recall.
 *
 * - generateAlphaCode - A function that generates a visual alpha code for the given input.
 * - GenerateAlphaCodeInput - The input type for the generateAlphaCode function.
 * - GenerateAlphaCodeOutput - The return type for the generateAlphaCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAlphaCodeInputSchema = z.object({
  data: z.string().describe('The abstract data (e.g., numbers, dates) to generate a alpha code for.'),
});
export type GenerateAlphaCodeInput = z.infer<typeof GenerateAlphaCodeInputSchema>;

const GenerateAlphaCodeOutputSchema = z.object({
  alphaCode: z.string().describe('A visual alpha code for the input data.'),
});
export type GenerateAlphaCodeOutput = z.infer<typeof GenerateAlphaCodeOutputSchema>;

export async function generateAlphaCode(input: GenerateAlphaCodeInput): Promise<GenerateAlphaCodeOutput> {
  return generateAlphaCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAlphaCodePrompt',
  input: {schema: GenerateAlphaCodeInputSchema},
  output: {schema: GenerateAlphaCodeOutputSchema},
  prompt: `You are an expert in memory techniques, particularly The NeuroFlow System.

  Based on the provided data, generate a creative and memorable visual alpha code that can be easily recalled.

  Data: {{{data}}}

  Alpha Code:`,
});

const generateAlphaCodeFlow = ai.defineFlow(
  {
    name: 'generateAlphaCodeFlow',
    inputSchema: GenerateAlphaCodeInputSchema,
    outputSchema: GenerateAlphaCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {alphaCode: output!.alphaCode!};
  }
);