
import {
  Sigma,
  Wrench,
  BookOpen,
  Camera,
  BookMarked,
  MessageSquare,
  Gamepad2,
} from 'lucide-react';

type MenuLink = {
  label: string;
  path: string;
  icon: React.ComponentType<any>;
  subLinks?: { label: string; path: string; featured?: boolean }[];
};

export const menuLinks: MenuLink[] = [
  {
    label: 'Start Here!',
    path: '/manual',
    icon: BookMarked,
  },
  {
    label: 'Lessons',
    path: '#',
    icon: BookOpen,
    subLinks: [
      { label: 'Foundation Techniques', path: '/lessons/guide' },
      { label: 'Intensive Training', path: '/lessons/advanced' },
      { label: 'Your First Database', path: '/lessons/expert' },
      { label: 'Nutritional Supplements', path: '/lessons/final-test' },
      { label: 'Foreign Language', path: '/lessons/master' },
      { label: 'Text Memorization', path: '/lessons/pro' },
      { label: 'Numerical Information', path: '/lessons/pro-plus' },
      { label: 'Virtual Palaces', path: '/lessons/virtual-palaces', featured: true },
    ],
  },
  {
    label: 'Tools',
    path: '/tools',
    icon: Wrench,
  },
  {
    label: 'Games',
    path: '/games',
    icon: Gamepad2,
  },
  {
    label: 'Alpha Codes',
    path: '/alpha-code',
    icon: Sigma,
  },
  {
    label: 'Discord Server',
    path: '/discord',
    icon: MessageSquare,
  },
];
