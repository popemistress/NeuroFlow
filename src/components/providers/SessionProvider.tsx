'use client';

import { ReactNode } from 'react';

/**
 * Better Auth's useSession() reads from its own client-side store and
 * doesn't need a React context provider. Kept as a passthrough so
 * layout.tsx doesn't need to change.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
