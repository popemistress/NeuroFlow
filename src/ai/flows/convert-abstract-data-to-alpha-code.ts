// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview A flow that converts abstract data into a visual 'Alpha Code' to aid with rapid encoding.
 *
 * - convertAbstractDataToAlphaCode - A function that returns the generated Alpha Code.
 * - ConvertAbstractDataToAlphaCodeInput - The input type for the convertAbstractDataToAlphaCode function.
 * - ConvertAbstractDataToAlphaCodeOutput - The return type for the convertAbstractDataToAlphaCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertAbstractDataToAlphaCodeInputSchema = z.object({
  data: z.string().describe('The abstract data to be converted.'),
});
export type ConvertAbstractDataToAlphaCodeInput = z.infer<
  typeof ConvertAbstractDataToAlphaCodeInputSchema
>;

const ConvertAbstractDataToAlphaCodeOutputSchema = z.object({
  alphaCode: z.string().describe('The generated Alpha Code.'),
});
export type ConvertAbstractDataToAlphaCodeOutput = z.infer<
  typeof ConvertAbstractDataToAlphaCodeOutputSchema
>;

export async function convertAbstractDataToAlphaCode(
  input: ConvertAbstractDataToAlphaCodeInput
): Promise<ConvertAbstractDataToAlphaCodeOutput> {
  return convertAbstractDataToAlphaCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertAbstractDataToAlphaCodePrompt',
  input: {schema: ConvertAbstractDataToAlphaCodeInputSchema},
  output: {schema: ConvertAbstractDataToAlphaCodeOutputSchema},
  prompt: `You are an expert in mnemonic techniques. Your task is to convert abstract data into a visual 'Alpha Code' that aids in rapid encoding and information recall.

Data to Convert: {{{data}}}

Generated Alpha Code:`,
});

const convertAbstractDataToAlphaCodeFlow = ai.defineFlow(
  {
    name: 'convertAbstractDataToAlphaCodeFlow',
    inputSchema: ConvertAbstractDataToAlphaCodeInputSchema,
    outputSchema: ConvertAbstractDataToAlphaCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
