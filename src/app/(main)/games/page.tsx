'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Brain, Zap, HelpCircle, Grid3x3, Eye, Blocks, Focus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import HowToPlayModal from '@/components/games/HowToPlayModal';

const games = [
  {
    id: 'perilous-path',
    title: 'Path Hunter',
    description: 'Hunt for the perfect path! Memorize obstacles, navigate through 50 levels across 7 tiers of progressive difficulty!',
    icon: Brain,
    color: 'from-primary to-accent',
    difficulty: 'Progressive',
    skills: ['Visual Memory', 'Path Planning', 'Spatial Awareness'],
  },
  {
    id: 'memory-match-shift',
    title: 'Memory Match Shift',
    description: 'Compare each shape to the previous one and identify if they match. Ignore color and rotation - only shape type matters. Build streaks for bonus points!',
    icon: Zap,
    color: 'from-purple-500 to-pink-500',
    difficulty: 'Progressive',
    skills: ['Visual Memory', 'Pattern Match', 'Speed'],
  },
  {
    id: 'memory-scrape',
    title: 'Memory Scrape',
    description: 'Memorize tile patterns on a grid, then click the correct tiles from memory. Progressive difficulty with larger grids and more tiles!',
    icon: Grid3x3,
    color: 'from-indigo-500 to-purple-500',
    difficulty: 'Progressive',
    skills: ['Visual Memory', 'Pattern Recognition', 'Focus'],
  },
  {
    id: 'puzzle-blox',
    title: 'Puzzle Blox',
    description: 'Memorize colorful block patterns, then recreate them from memory. Start with 4×4 grids and progress to 10×10 across 10 challenging levels!',
    icon: Grid3x3,
    color: 'from-purple-500 to-pink-500',
    difficulty: 'Progressive',
    skills: ['Visual Memory', 'Pattern Recognition', 'Spatial Memory'],
  },
  {
    id: 'color-blind',
    title: 'Color Blind',
    description: 'Test your focus with the Stroop effect! Determine if the word meaning matches its ink color. Fast-paced cognitive challenge!',
    icon: Eye,
    color: 'from-red-500 to-blue-500',
    difficulty: 'Progressive',
    skills: ['Focus', 'Quick Response', 'Cognitive Control'],
  },
  {
    id: 'refocus',
    title: 'Refocus',
    description: 'Test your quick thinking and mental flexibility! Answer logic questions about letter-number pairs as rules change during play.',
    icon: Focus,
    color: 'from-blue-600 to-red-600',
    difficulty: 'Progressive',
    skills: ['Task Switching', 'Quick Thinking', 'Mental Flexibility'],
  },
];

export default function GamesPage() {
  const router = useRouter();
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [selectedGameId, setSelectedGameId] = useState<string>('perilous-path');

  const handlePlayNow = () => {
    setShowHowToPlay(false);
    router.push(`/games/${selectedGameId}`);
  };

  const handleHowToPlay = (gameId: string) => {
    setSelectedGameId(gameId);
    setShowHowToPlay(true);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gamepad2 className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold text-foreground">Cognitive Training Games</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sharpen your mind with scientifically-designed games that challenge memory, focus, and cognitive flexibility.
          </p>
        </motion.div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/games/${game.id}`}>
                <div className="group relative bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer overflow-hidden">
                  {/* Animated Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  {/* Gameplay Screenshot - Upper Right Corner */}
                  <div className="absolute top-4 right-4 w-24 h-24 rounded-lg overflow-hidden border-2 border-primary/30 shadow-lg group-hover:scale-110 group-hover:border-primary transition-all duration-300">
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      {/* Different preview for each game */}
                      {game.id === 'perilous-path' ? (
                        // Grid Pattern for Perilous Path
                        <div className="grid grid-cols-4 gap-0.5 w-16 h-16">
                          {[...Array(16)].map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-sm ${
                                [0, 15].includes(i) 
                                  ? 'bg-accent' // Start and end balls
                                  : [3, 5, 7, 10, 12].includes(i)
                                  ? 'bg-destructive/60' // Obstacles
                                  : 'bg-primary/20' // Empty cells
                              }`}
                            />
                          ))}
                        </div>
                      ) : game.id === 'memory-scrape' ? (
                        // Grid with highlighted tiles for Memory Scrape
                        <div className="grid grid-cols-4 gap-1 w-16 h-16">
                          {[...Array(16)].map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-sm ${
                                [2, 5, 9, 14].includes(i)
                                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50'
                                  : 'bg-card border border-border'
                              }`}
                            />
                          ))}
                        </div>
                      ) : game.id === 'puzzle-blox' ? (
                        // Colorful block pattern for Puzzle Blox
                        <div className="grid grid-cols-4 gap-1 w-16 h-16">
                          {[...Array(16)].map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-sm ${
                                [0, 1, 4].includes(i)
                                  ? 'bg-purple-500'
                                  : [2, 6, 10].includes(i)
                                  ? 'bg-blue-500'
                                  : [5, 9].includes(i)
                                  ? 'bg-yellow-500'
                                  : [8, 12, 13].includes(i)
                                  ? 'bg-orange-500'
                                  : 'bg-transparent border border-border'
                              }`}
                            />
                          ))}
                        </div>
                      ) : game.id === 'color-blind' ? (
                        // Color word display for Color Blind
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="text-xs font-bold text-red-500">RED</div>
                          <div className="text-xs font-bold text-blue-500">BLUE</div>
                          <div className="text-xs font-bold text-green-500">GREEN</div>
                        </div>
                      ) : game.id === 'refocus' ? (
                        // Letter-number card for Refocus
                        <div className="flex flex-col items-center justify-center gap-1">
                          <div className="bg-white rounded px-3 py-2">
                            <div className="text-2xl font-bold text-red-600">2U</div>
                          </div>
                          <div className="flex gap-1 mt-1">
                            <div className="w-6 h-2 bg-blue-500 rounded"></div>
                            <div className="w-6 h-2 bg-green-500 rounded"></div>
                          </div>
                        </div>
                      ) : (
                        // Shape comparison for Memory Match Shift
                        <div className="flex flex-col gap-1 items-center">
                          {/* First shape - L shape in green */}
                          <div className="flex gap-0.5">
                            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                            <div className="w-3 h-3 bg-transparent"></div>
                          </div>
                          <div className="flex gap-0.5">
                            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                          </div>
                          
                          {/* Arrow/Question indicator */}
                          <div className="text-yellow-400 text-xs font-bold">?</div>
                          
                          {/* Second shape - L shape in different color (purple) */}
                          <div className="flex gap-0.5">
                            <div className="w-3 h-3 bg-purple-500 rounded-sm"></div>
                            <div className="w-3 h-3 bg-transparent"></div>
                          </div>
                          <div className="flex gap-0.5">
                            <div className="w-3 h-3 bg-purple-500 rounded-sm"></div>
                            <div className="w-3 h-3 bg-purple-500 rounded-sm"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Icon */}
                  <div className="relative mb-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <game.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {game.description}
                    </p>

                    {/* Difficulty Badge */}
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-4 h-4 text-accent" />
                      <span className="text-xs font-semibold text-accent">
                        {game.difficulty}
                      </span>
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2">
                      {game.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs text-primary font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex gap-3">
                      <Link href={`/games/${game.id}`} className="flex-1">
                        <motion.button
                          className="w-full px-4 py-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Play Now
                        </motion.button>
                      </Link>
                      <motion.button
                        onClick={(e) => {
                          e.preventDefault();
                          handleHowToPlay(game.id);
                        }}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-colors flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <HelpCircle className="w-4 h-4" />
                        How to Play
                      </motion.button>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-2xl px-8 py-6">
            <h3 className="text-2xl font-bold text-foreground mb-2">More Games Coming Soon!</h3>
            <p className="text-muted-foreground">
              We're developing additional cognitive challenges to expand your mental toolkit.
            </p>
          </div>
        </motion.div>
      </div>

      {/* How to Play Modal */}
      <HowToPlayModal
        isOpen={showHowToPlay}
        onClose={() => setShowHowToPlay(false)}
        onPlay={handlePlayNow}
        gameId={selectedGameId}
      />
    </div>
  );
}
