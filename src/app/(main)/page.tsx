import { redirect } from 'next/navigation';

// Without this, Next.js sometimes fails to emit a client-reference-manifest
// for this route since it statically optimizes away to just a redirect,
// causing a "clientReferenceManifest" InvariantError in production.
export const dynamic = 'force-dynamic';

export default function Home() {
  redirect('/dashboard');
}
