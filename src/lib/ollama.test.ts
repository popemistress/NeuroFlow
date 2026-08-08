import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateWithOllama, OllamaError } from './ollama';

describe('Ollama AI Helper', () => {
  const originalApiKey = process.env.OLLAMA_API_KEY;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('throws OllamaError when OLLAMA_API_KEY is missing', async () => {
    delete process.env.OLLAMA_API_KEY;
    await expect(generateWithOllama([{ role: 'user', content: 'hello' }]))
      .rejects.toThrow('Ollama is not configured');
    process.env.OLLAMA_API_KEY = originalApiKey;
  });

  it('returns content on successful API call', async () => {
    process.env.OLLAMA_API_KEY = 'test-key';
    const fakeFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ message: { content: 'Mnemonic: Visualizing a giant glowing elephant.' } }),
    });
    vi.stubGlobal('fetch', fakeFetch);

    const result = await generateWithOllama([{ role: 'user', content: 'Generate mnemonic for elephant' }]);
    expect(result).toBe('Mnemonic: Visualizing a giant glowing elephant.');
    process.env.OLLAMA_API_KEY = originalApiKey;
  });

  it('handles non-200 responses cleanly with OllamaError', async () => {
    process.env.OLLAMA_API_KEY = 'test-key';
    const fakeFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      text: () => Promise.resolve('Rate limit exceeded on Ollama Cloud'),
    });
    vi.stubGlobal('fetch', fakeFetch);

    await expect(generateWithOllama([{ role: 'user', content: 'Test' }]))
      .rejects.toThrow(OllamaError);
    process.env.OLLAMA_API_KEY = originalApiKey;
  });
});
