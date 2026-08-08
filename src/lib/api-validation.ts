import { NextResponse } from 'next/server';
import { z, ZodSchema } from 'zod';

/**
 * Parses and validates a request body against a zod schema.
 * Returns { data } on success, or { response } with a ready-to-return
 * 400 NextResponse on failure — callers do:
 *
 *   const parsed = await parseBody(request, MySchema);
 *   if ('response' in parsed) return parsed.response;
 *   const { data } = parsed;
 */
export async function parseBody<T extends ZodSchema>(
  request: Request,
  schema: T
): Promise<{ data: z.infer<T> } | { response: NextResponse }> {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return { response: NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 }) };
  }

  const result = schema.safeParse(json);
  if (!result.success) {
    return {
      response: NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      ),
    };
  }

  return { data: result.data };
}

/** Same as parseBody but for query string params (already-string values). */
export function parseQuery<T extends ZodSchema>(
  searchParams: URLSearchParams,
  schema: T
): { data: z.infer<T> } | { response: NextResponse } {
  const raw = Object.fromEntries(searchParams.entries());
  const result = schema.safeParse(raw);
  if (!result.success) {
    return {
      response: NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      ),
    };
  }
  return { data: result.data };
}
