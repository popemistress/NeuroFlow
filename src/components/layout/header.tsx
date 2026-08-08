'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CommandPalette } from '@/components/command-palette';
import { Search, ChevronRight, BrainCircuit, Sparkles } from 'lucide-react';

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Generate breadcrumb segments from pathname
  const pathSegments = pathname.split('/').filter(Boolean);

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md md:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
        </div>

        {/* Breadcrumb / Title */}
        <div className="flex flex-1 items-center gap-2 overflow-hidden">
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            <BrainCircuit className="h-4 w-4 text-primary" />
            <span className="font-semibold">NeuroFlow</span>
          </Link>

          {pathSegments.length > 0 && (
            <ChevronRight className="hidden sm:inline-block h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
          )}

          <h1 className="font-headline text-lg font-semibold tracking-tight text-foreground truncate">
            {title}
          </h1>

          <Badge variant="outline" className="hidden lg:inline-flex text-[10px] uppercase font-bold tracking-wider gap-1 border-primary/30 text-primary bg-primary/5 shrink-0">
            <Sparkles className="h-3 w-3" />
            Pro Memory OS
          </Badge>
        </div>

        {/* Action controls: Command Palette & Theme Toggle */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCommandOpen(true)}
            className="hidden sm:flex items-center gap-2 h-9 px-3 text-xs text-muted-foreground bg-muted/40 hover:bg-muted border-border/80"
            aria-label="Open global command palette search"
          >
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="hidden md:inline font-normal">Search tools, lessons &amp; palaces...</span>
            <span className="md:hidden font-normal">Search...</span>
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              <span className="text-xs">⌘</span>K
            </kbd>
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setCommandOpen(true)}
            className="sm:hidden h-9 w-9"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Button>

          <ThemeToggle />
        </div>
      </header>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
