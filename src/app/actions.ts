
'use server';

import { generateAlphaCode } from '@/ai/flows/generate-alpha-code';
import { generateMagneticImage } from '@/ai/flows/generate-magnetic-image';
import { curateDailyMnemonicExercises } from '@/ai/flows/curate-daily-mnemonic-exercises';

export async function getMagneticImage(text: string) {
  try {
    // AI features disabled - return a simple placeholder response
    return { 
      success: true, 
      data: `Magnetic image for: ${text}\n\n(AI features are currently disabled. The app is running in standalone mode without external API calls.)` 
    };
    
    // Original AI code (disabled):
    // const result = await generateMagneticImage({ text });
    // let magneticImageText = result.magneticImage;
    // if (magneticImageText && typeof magneticImageText === 'object' && 'magneticImage' in magneticImageText) {
    //     magneticImageText = (magneticImageText as any).magneticImage;
    // }
    // if (!magneticImageText || typeof magneticImageText !== 'string') {
    //     throw new Error(`Invalid format for magnetic image response: ${JSON.stringify(result)}`);
    // }
    // return { success: true, data: magneticImageText };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error generating magnetic image:', errorMessage);
    return { success: false, error: 'Failed to generate magnetic image.' };
  }
}

export async function getAlphaCode(data: string) {
  try {
    // AI features disabled - return a simple placeholder response
    return { 
      success: true, 
      data: `Alpha code: ${data.substring(0, 20)}...\n\n(AI features are currently disabled. The app is running in standalone mode without external API calls.)` 
    };
    
    // Original AI code (disabled):
    // const result = await generateAlphaCode({ data });
    // return { success: true, data: result.alphaCode };
  } catch (error) {
    console.error('Error generating alpha code:', error);
    return { success: false, error: 'Failed to generate alpha code.' };
  }
}

export async function getDailyExercises(
  skillLevel: string,
  progressHistory: string,
  preferredTechniques: string
) {
  try {
    // AI features disabled - return sample exercises
    const sampleExercises = [
      'Practice the Major System with numbers 1-10',
      'Create a memory palace for your daily routine',
      'Memorize a list of 10 random words using the Link Method',
      'Review and strengthen your existing memory palaces',
      'Practice converting numbers to images using the PAO system'
    ];
    
    return { success: true, data: sampleExercises };
    
    // Original AI code (disabled):
    // const result = await curateDailyMnemonicExercises({
    //   skillLevel,
    //   progressHistory,
    //   preferredTechniques,
    // });
    // let exercisesText = result.exercises;
    // if (exercisesText && typeof exercisesText === 'object' && 'exercises' in exercisesText) {
    //   exercisesText = (exercisesText as any).exercises;
    // }
    // if (!exercisesText || typeof exercisesText !== 'string') {
    //     throw new Error(`Invalid format for exercises response: ${JSON.stringify(result)}`);
    // }
    // const exercises = exercisesText
    //   .split('\n')
    //   .map((line) => line.trim())
    //   .filter((line) => line.length > 0 && /^\d+\./.test(line))
    //   .map((line) => line.substring(line.indexOf('.') + 1).trim());
    // if (exercises.length === 0) {
    //     console.warn("Could not parse exercises from response:", exercisesText);
    //     throw new Error('No valid exercises found in the response.');
    // }
    // return { success: true, data: exercises };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error fetching daily exercises:', errorMessage);
    return { success: false, error: 'Failed to fetch daily exercises.' };
  }
}