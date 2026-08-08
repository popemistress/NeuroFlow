/**
 * Minimal client for the Ollama Cloud chat API (https://ollama.com/api/chat).
 * Used for the app's AI mnemonic-generation features — kept independent of
 * Genkit (which is wired for Google AI) since the app runs its cloud model
 * calls through Ollama instead.
 */

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'https://ollama.com';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'deepseek-v4-flash:cloud';
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY;

export class OllamaError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'OllamaError';
  }
}

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/**
 * Sends a chat completion request to Ollama and returns the assistant's
 * reply text. Throws OllamaError on any non-2xx response or malformed body
 * — callers are expected to catch this and surface a user-facing error
 * (and refund any credit that was reserved for the call).
 */
export async function generateWithOllama(
  messages: ChatMessage[],
  options: { temperature?: number } = {}
): Promise<string> {
  const apiKey = process.env.OLLAMA_API_KEY;
  if (!apiKey) {
    throw new OllamaError('Ollama is not configured (missing OLLAMA_API_KEY).');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages,
        stream: false,
        options: {
          temperature: options.temperature ?? 0.8,
        },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new OllamaError(
        `Ollama request failed (${response.status}): ${body.slice(0, 300)}`,
        response.status
      );
    }

    const data = await response.json();
    const content = data?.message?.content;
    if (typeof content !== 'string' || content.trim().length === 0) {
      throw new OllamaError('Ollama returned an empty or malformed response.');
    }

    return content.trim();
  } catch (error) {
    if (error instanceof OllamaError) {throw error;}
    if (error instanceof Error && error.name === 'AbortError') {
      throw new OllamaError('Ollama request timed out.');
    }
    throw new OllamaError(error instanceof Error ? error.message : 'Unknown Ollama error');
  } finally {
    clearTimeout(timeout);
  }
}
