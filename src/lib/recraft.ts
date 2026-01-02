/**
 * Recraft AI Image Generation API Client
 * Uses OpenAI-compatible structure as per Recraft documentation
 */

interface RecraftGenerationOptions {
  prompt: string;
  size?: '1024x1024' | '1536x1024' | '1024x1536';
  style?: 'realistic_image' | 'digital_illustration' | 'vector_illustration';
  n?: number;
}

interface RecraftImageResponse {
  data: Array<{
    url: string;
    revised_prompt?: string;
  }>;
}

/**
 * Generate an image using Recraft AI
 */
export async function generateRecraftImage(
  options: RecraftGenerationOptions
): Promise<RecraftImageResponse> {
  const apiKey = process.env.RECRAFT_API_KEY;
  
  if (!apiKey) {
    throw new Error('RECRAFT_API_KEY is not configured in environment variables');
  }

  const {
    prompt,
    size = '1024x1024',
    style = 'realistic_image',
    n = 1,
  } = options;

  try {
    const response = await fetch('https://external.api.recraft.ai/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt,
        size,
        style,
        n,
        response_format: 'url',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Recraft API error:', errorData);
      
      if (response.status === 401) {
        throw new Error('Invalid Recraft API key');
      }
      
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      
      if (response.status === 400) {
        throw new Error(errorData.error?.message || 'Invalid request parameters');
      }
      
      throw new Error(`Recraft API error: ${response.status}`);
    }

    const data: RecraftImageResponse = await response.json();
    
    if (!data.data || data.data.length === 0) {
      throw new Error('No image generated');
    }

    return data;
  } catch (error: any) {
    console.error('Error generating image with Recraft:', error);
    throw error;
  }
}

/**
 * Validate Recraft API key
 */
export async function validateRecraftApiKey(): Promise<boolean> {
  const apiKey = process.env.RECRAFT_API_KEY;
  
  if (!apiKey) {
    return false;
  }

  try {
    // Make a minimal test request
    const response = await fetch('https://external.api.recraft.ai/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt: 'test',
        size: '1024x1024',
        n: 1,
      }),
    });

    // If we get 401, the key is invalid
    // If we get 400 or 200, the key is valid (we're just testing auth)
    return response.status !== 401;
  } catch (error) {
    console.error('Error validating Recraft API key:', error);
    return false;
  }
}

/**
 * Get available image styles
 */
export function getAvailableStyles() {
  return [
    {
      id: 'realistic_image',
      name: 'Realistic Image',
      description: 'Photorealistic images with natural lighting and details',
    },
    {
      id: 'digital_illustration',
      name: 'Digital Illustration',
      description: 'Digital art style with vibrant colors and artistic flair',
    },
    {
      id: 'vector_illustration',
      name: 'Vector Illustration',
      description: 'Clean, scalable vector graphics with flat colors',
    },
  ];
}

/**
 * Get available image sizes
 */
export function getAvailableSizes() {
  return [
    { id: '1024x1024', name: 'Square (1024x1024)', width: 1024, height: 1024 },
    { id: '1536x1024', name: 'Landscape (1536x1024)', width: 1536, height: 1024 },
    { id: '1024x1536', name: 'Portrait (1024x1536)', width: 1024, height: 1536 },
  ];
}
