import {genkit} from 'genkit';
// import {googleAI} from '@genkit-ai/googleai';

// Google AI disabled to run standalone without external API calls
export const ai = genkit({
  plugins: [], // googleAI() removed
  // model: 'googleai/gemini-2.5-flash',
});
