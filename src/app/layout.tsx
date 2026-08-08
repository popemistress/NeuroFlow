import type { Metadata } from 'next';
import { headers } from 'next/headers';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SessionProvider } from '@/components/providers/SessionProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { ImageModal } from '@/components/image-modal';

export const metadata: Metadata = {
  title: 'NeuroFlow System',
  description: 'Master your memory with powerful mnemonic techniques.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Per-request nonce set by middleware, required for the strict
  // (no unsafe-inline/unsafe-eval) CSP to allow Next's own inline scripts.
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          nonce={nonce}
        >
          <SessionProvider>
            {children}
            <Toaster />
            <ImageModal />
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
