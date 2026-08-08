'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  BrainCircuit,
  Search,
  BookOpen,
  Wrench,
  Gamepad2,
  Sigma,
  FileText,
  Sparkles,
  Trophy,
  Shield,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type CommandItem = {
  id: string;
  title: string;
  category: 'Navigation' | 'Tools' | 'Lessons' | 'Games' | 'Account';
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  description?: string;
};

const COMMAND_ITEMS: CommandItem[] = [
  { id: 'dash', title: 'Executive Workspace Dashboard', category: 'Navigation', path: '/dashboard', icon: BrainCircuit, description: 'View cognitive performance, active palaces & recall trends' },
  { id: 'palaces', title: 'Memory Palaces Tool', category: 'Tools', path: '/palaces', icon: Layers, description: 'Build 3D & 2D spatial loci memory palaces' },
  { id: 'matterport', title: 'Virtual 3D Palaces', category: 'Tools', path: '/tools', icon: Wrench, description: 'Explore immersive virtual environments' },
  { id: 'alpha', title: 'Alpha Code Encoder', category: 'Tools', path: '/alpha-code', icon: Sigma, description: 'Convert numbers into phonetic mnemonic codes' },
  { id: 'mnemonic-gen', title: 'Mnemonic AI Generator', category: 'Tools', path: '/tools', icon: Sparkles, description: 'Generate AI-assisted memory associations' },
  { id: 'skill-test', title: 'Memorization Skill Test', category: 'Tools', path: '/tools', icon: Trophy, description: 'Benchmark your retention speed and accuracy' },
  { id: 'lessons-start', title: 'Start Here - System Manual', category: 'Lessons', path: '/manual', icon: BookOpen, description: 'Core principles of spatial memory' },
  { id: 'lessons-progress', title: 'Course Progress & History', category: 'Lessons', path: '/lessons/progress', icon: Trophy, description: 'Track completed modules and capstone assessment history' },
  { id: 'lessons-guide', title: 'Foundation Techniques', category: 'Lessons', path: '/lessons/guide', icon: BookOpen, description: 'Loci method and visual imagery fundamentals' },
  { id: 'lessons-capstone', title: 'Capstone Assessment', category: 'Lessons', path: '/lessons/capstone', icon: Trophy, description: 'Final certification memory assessment' },
  { id: 'game-scrape', title: 'Memory Scrape Game', category: 'Games', path: '/games/memory-scrape', icon: Gamepad2, description: 'Pattern recall under timed pressure' },
  { id: 'game-refocus', title: 'Refocus Speed Game', category: 'Games', path: '/games/refocus', icon: Gamepad2, description: 'Visual reaction and spatial focus trainer' },
  { id: 'game-perilous', title: 'Perilous Path Game', category: 'Games', path: '/games/perilous-path', icon: Gamepad2, description: 'Sequence recall maze' },
  { id: 'template-palace', title: 'Palace Planning Worksheet', category: 'Navigation', path: '/templates/palace-worksheet', icon: FileText, description: 'Worksheet to map out physical loci' },
  { id: 'template-calendar', title: 'Spaced Repetition Calendar', category: 'Navigation', path: '/templates/review-calendar', icon: FileText, description: 'SM-2 spaced review schedule template' },
  { id: 'admin', title: 'Admin Control Center', category: 'Account', path: '/admin', icon: Shield, description: 'System parameters and user management' },
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const filteredItems = COMMAND_ITEMS.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase()) ||
    (item.description && item.description.toLowerCase().includes(query.toLowerCase()))
  );

  const handleSelect = (item: CommandItem) => {
    onOpenChange(false);
    setQuery('');
    router.push(item.path);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-border bg-card shadow-2xl">
        <DialogTitle className="sr-only">Quick Command Search</DialogTitle>
        <div className="flex items-center border-b px-4 bg-muted/30">
          <Search className="h-5 w-5 text-muted-foreground mr-3 shrink-0" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command, tool, or lesson name... (e.g. Palaces, Alpha Code, Games)"
            className="border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 h-14 text-base bg-transparent"
            autoFocus
          />
          <kbd className="hidden sm:inline-block rounded bg-muted px-2 py-1 text-xs text-muted-foreground font-mono">
            ESC
          </kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No matching tools, lessons, or actions found for &quot;{query}&quot;.
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={cn(
                      'w-full flex items-center justify-between p-3 rounded-lg text-left text-sm transition-all',
                      isSelected
                        ? 'bg-primary/10 text-primary font-medium border border-primary/20'
                        : 'hover:bg-muted/60 text-foreground'
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={cn(
                        'p-2 rounded-md shrink-0',
                        isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      )}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{item.title}</span>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                            {item.category}
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <ArrowRight className={cn('h-4 w-4 shrink-0 transition-transform', isSelected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2')} />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t px-4 py-2 bg-muted/30 flex items-center justify-between text-xs text-muted-foreground font-mono">
          <div className="flex items-center gap-3">
            <span><kbd className="bg-muted px-1.5 py-0.5 rounded border">↑</kbd> <kbd className="bg-muted px-1.5 py-0.5 rounded border">↓</kbd> Navigate</span>
            <span><kbd className="bg-muted px-1.5 py-0.5 rounded border">↵</kbd> Select</span>
          </div>
          <div>NeuroFlow System OS</div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
