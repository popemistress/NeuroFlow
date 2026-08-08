import {
  BrainCircuit,
  Sigma,
  Wrench,
  BookOpen,
  Layers,
  BookMarked,
  MessageSquare,
  Gamepad2,
  FileText,
} from 'lucide-react';

export type MenuLink = {
  label: string;
  path: string;
  icon: React.ComponentType<any>;
  subLinks?: { label: string; path: string; featured?: boolean }[];
};

export const menuLinks: MenuLink[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: BrainCircuit,
  },
  {
    label: 'Memory Palaces',
    path: '/palaces',
    icon: Layers,
  },
  {
    label: 'System Manual',
    path: '/manual',
    icon: BookMarked,
  },
  {
    label: 'Lessons & Mastery',
    path: '#',
    icon: BookOpen,
    subLinks: [
      { label: 'Your Progress & Stats', path: '/lessons/progress' },
      { label: 'Foundation Techniques', path: '/lessons/guide' },
      { label: 'Intensive Training', path: '/lessons/advanced' },
      { label: 'Your First Database', path: '/lessons/expert' },
      { label: 'Nutritional Supplements', path: '/lessons/supplements' },
      { label: 'Foreign Language', path: '/lessons/master' },
      { label: 'Text Memorization', path: '/lessons/pro' },
      { label: 'Numerical Information', path: '/lessons/pro-plus' },
      { label: 'Virtual Palaces', path: '/lessons/virtual-palaces' },
      { label: 'Capstone Assessment', path: '/lessons/capstone', featured: true },
    ],
  },
  {
    label: 'Mnemonic Tools',
    path: '/tools',
    icon: Wrench,
  },
  {
    label: 'Cognitive Games',
    path: '/games',
    icon: Gamepad2,
  },
  {
    label: 'Alpha Codes',
    path: '/alpha-code',
    icon: Sigma,
  },
  {
    label: 'Templates & Worksheets',
    path: '#',
    icon: FileText,
    subLinks: [
      { label: 'Palace Planning Worksheet', path: '/templates/palace-worksheet' },
      { label: 'Spaced-Repetition Review Calendar', path: '/templates/review-calendar' },
    ],
  },
  {
    label: 'Discord Community',
    path: '/discord',
    icon: MessageSquare,
  },
];
