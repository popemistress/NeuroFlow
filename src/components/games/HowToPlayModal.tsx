'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Pencil, Target, Award, Sparkles } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlay: () => void;
  gameId?: string;
}

export default function HowToPlayModal({ isOpen, onClose, onPlay, gameId = 'perilous-path' }: HowToPlayModalProps) {
  const perilousPathSteps = [
    {
      icon: Eye,
      title: 'Step 1: Memorize',
      description: 'Red obstacles will flash for 2 seconds. Remember their positions!',
      color: 'from-red-500 to-rose-600',
    },
    {
      icon: Target,
      title: 'Step 2: Identify',
      description: 'After obstacles disappear, green (start) and blue (end) balls appear.',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: Pencil,
      title: 'Step 3: Draw',
      description: 'Click and drag from green to blue, avoiding the obstacles you memorized.',
      color: 'from-primary to-accent',
    },
    {
      icon: Award,
      title: 'Step 4: Hunt Through Tiers',
      description: 'Navigate 50 levels across 7 tiers! Every 7 levels brings harder grids, more obstacles, and tighter time limits!',
      color: 'from-primary to-accent',
    },
  ];

  const memoryMatchSteps = [
    {
      icon: Eye,
      title: 'Step 1: First Shape',
      description: 'The first shape appears for 2 seconds. Memorize its shape type (L, T, Square, Z, etc.).',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'Step 2: Compare',
      description: 'Each new shape appears instantly. Compare it to the previous shape.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Pencil,
      title: 'Step 3: Answer',
      description: 'Click YES if the shape TYPE matches, NO if different. Ignore color and rotation!',
      color: 'from-green-500 to-red-500',
    },
    {
      icon: Award,
      title: 'Step 4: Build Streaks',
      description: 'Correct answers build streaks for multiplier bonuses. You have 45 seconds!',
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  const memoryScrapeSteps = [
    {
      icon: Eye,
      title: 'Step 1: Memorize',
      description: 'Watch as tiles light up in a pattern for 1.5 seconds. Focus on which tiles are highlighted!',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Target,
      title: 'Step 2: Recall',
      description: 'After tiles disappear, click the exact same tiles that were highlighted.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Pencil,
      title: 'Step 3: Select',
      description: 'Click all correct tiles to complete the round. Wrong tiles cost you a life!',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Award,
      title: 'Step 4: Progress',
      description: 'Complete rounds to increase difficulty with larger grids and more tiles. You have 3 lives!',
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  const colorBlindSteps = [
    {
      icon: Eye,
      title: 'Step 1: Read',
      description: 'A color word appears (like "RED" or "BLUE") in a colored font.',
      color: 'from-red-500 to-blue-500',
    },
    {
      icon: Target,
      title: 'Step 2: Compare',
      description: 'Check if the word\'s meaning matches its ink color.',
      color: 'from-blue-500 to-green-500',
    },
    {
      icon: Pencil,
      title: 'Step 3: Answer',
      description: 'Click YES if they match, NO if they don\'t. You have 3 seconds per round!',
      color: 'from-green-500 to-yellow-500',
    },
    {
      icon: Award,
      title: 'Step 4: Score',
      description: 'Earn 10 points per correct answer. Choose difficulty for faster rounds!',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const puzzleBloxSteps = [
    {
      icon: Eye,
      title: 'Step 1: Memorize',
      description: 'A colorful block pattern appears for 1.5-3 seconds. Focus on which blocks are colored and their positions!',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'Step 2: Recall',
      description: 'After the pattern disappears, recreate it from memory by clicking cells.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Pencil,
      title: 'Step 3: Place Blocks',
      description: 'Select colors from the palette and click cells to place blocks. Use the eraser to fix mistakes!',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: 'Step 4: Master & Progress',
      description: 'Get 3 perfect matches to unlock the next level! Build streaks and complete all 10 levels with increasing difficulty!',
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  const refocusSteps = [
    {
      icon: Eye,
      title: 'Step 1: Read Rule',
      description: 'A rule appears at the top (e.g., "Is the number even?"). Read it carefully!',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      icon: Target,
      title: 'Step 2: View Card',
      description: 'A letter-number pair appears (e.g., "2U"). Analyze it based on the current rule.',
      color: 'from-red-600 to-pink-500',
    },
    {
      icon: Pencil,
      title: 'Step 3: Answer Fast',
      description: 'Click YES (green) or NO (blue) within 2 seconds. Use arrow keys: ← NO, → YES.',
      color: 'from-green-500 to-blue-500',
    },
    {
      icon: Award,
      title: 'Step 4: Adapt',
      description: 'Rules change every 5 rounds! Stay focused and build streaks for 60 seconds!',
      color: 'from-orange-500 to-yellow-500',
    },
  ];


  const steps = gameId === 'memory-match-shift' 
    ? memoryMatchSteps 
    : gameId === 'memory-scrape'
    ? memoryScrapeSteps
    : gameId === 'puzzle-blox'
    ? puzzleBloxSteps
    : gameId === 'color-blind'
    ? colorBlindSteps
    : gameId === 'refocus'
    ? refocusSteps
    : perilousPathSteps;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
                <h2 className="text-3xl font-bold text-foreground">How to Play</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-muted-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Game Overview */}
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-xl p-4">
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {gameId === 'memory-match-shift' 
                      ? 'Memory Match Shift Challenge' 
                      : gameId === 'memory-scrape'
                      ? 'Memory Scrape Challenge'
                      : gameId === 'puzzle-blox'
                      ? 'Puzzle Blox Challenge'
                      : gameId === 'color-blind'
                      ? 'Color Blind Challenge'
                      : gameId === 'refocus'
                      ? 'Refocus Challenge'
                      : 'Path Hunter Challenge'}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {gameId === 'memory-match-shift'
                      ? 'Test your pattern recognition and visual memory in this fast-paced 45-second challenge. Compare shapes and build streaks for bonus points!'
                      : gameId === 'memory-scrape'
                      ? 'Test your visual memory by memorizing tile patterns on progressively larger grids. Click the correct tiles to advance through challenging rounds!'
                      : gameId === 'puzzle-blox'
                      ? 'Challenge your visual memory with colorful block patterns! Memorize and recreate patterns across 10 levels with increasing difficulty, larger grids, and shorter memorization times.'
                      : gameId === 'color-blind'
                      ? 'Experience the Stroop effect! Test your cognitive control by determining if color words match their ink colors. Fast-paced rounds challenge your focus and reaction time!'
                      : gameId === 'refocus'
                      ? 'Train your quick thinking and mental flexibility! Answer logic questions about letter-number pairs as rules change every few rounds. You have 60 seconds to score as high as possible!'
                      : 'Hunt for the perfect path! Test your visual memory and spatial planning across 50 levels in 7 tiers. Each tier brings larger grids, more obstacles, and tighter time limits!'}
                  </p>
                </div>

                {/* Steps */}
                <div className="space-y-4">
                  {steps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4 items-start"
                    >
                      {/* Icon */}
                      <motion.div
                        className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                        animate={{
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      >
                        <step.icon className="w-6 h-6 text-white" />
                      </motion.div>

                      {/* Content */}
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-foreground mb-1">{step.title}</h4>
                        <p className="text-muted-foreground text-sm">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tips */}
                <div className="bg-muted/50 border border-border rounded-xl p-4">
                  <h4 className="text-sm font-bold text-foreground mb-2">💡 Pro Tips</h4>
                  {gameId === 'memory-match-shift' ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Only the SHAPE TYPE matters - ignore color and rotation!</li>
                      <li>• Focus on the shape structure: L, T, Square, Z, etc.</li>
                      <li>• Colors and rotations change randomly to test your focus</li>
                      <li>• Build streaks for multiplier bonuses (up to 5x!)</li>
                      <li>• Every 3 correct answers increases your multiplier</li>
                      <li>• You have 45 seconds - speed and accuracy both matter</li>
                      <li>• Level increases every 5 correct answers with more shapes</li>
                    </ul>
                  ) : gameId === 'memory-scrape' ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Focus intently during the 1.5-second display - tiles won't show again!</li>
                      <li>• Try to visualize the pattern or create a mental map</li>
                      <li>• Wrong tiles cost you a life - you have 3 lives total</li>
                      <li>• Grid size increases every 3 rounds (4×4 → 5×5 → 6×6)</li>
                      <li>• More tiles are added as you progress</li>
                      <li>• Display time decreases at higher levels for extra challenge</li>
                      <li>• Score bonuses for speed, grid size, and round number!</li>
                    </ul>
                  ) : gameId === 'puzzle-blox' ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• <strong className="text-yellow-500">You must complete 3 perfect matches to advance to the next level!</strong></li>
                      <li>• Focus on the pattern during memorization - it won't show again!</li>
                      <li>• Try to create a mental map or visualize the pattern</li>
                      <li>• Use the color palette to select blocks, then click cells to place them</li>
                      <li>• The eraser (✕) lets you clear blocks if you make mistakes</li>
                      <li>• Build streaks by getting consecutive perfect matches!</li>
                      <li>• Grids grow from 4×4 to 10×10 as you progress through levels</li>
                      <li>• Memorization time decreases from 3s to 1.5s at higher levels</li>
                    </ul>
                  ) : gameId === 'color-blind' ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Read the WORD meaning, not just the color you see!</li>
                      <li>• The Stroop effect makes this harder than it seems</li>
                      <li>• Don't rush - you have 3 seconds per round (Easy mode)</li>
                      <li>• Medium (2s) and Hard (1.5s) modes test your speed</li>
                      <li>• Enable Pattern Mode if you have color vision deficiency</li>
                      <li>• Your best score is saved automatically</li>
                      <li>• Earn 10 points per correct answer - aim for perfection!</li>
                    </ul>
                  ) : gameId === 'refocus' ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Focus on the rule displayed at the top of the screen</li>
                      <li>• Analyze the letter-number pair quickly (you have 2 seconds)</li>
                      <li>• Rules change every 5 rounds - stay alert!</li>
                      <li>• Use keyboard shortcuts: Left Arrow = NO, Right Arrow = YES</li>
                      <li>• Build streaks for bonus recognition</li>
                      <li>• Earn 10 points per correct answer</li>
                      <li>• Game lasts 60 seconds - maximize your score!</li>
                      <li>• Track your accuracy and average reaction time</li>
                    </ul>
                  ) : (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Focus during the 2-second preview - obstacles won't be visible while drawing</li>
                      <li>• Balls appear AFTER obstacles disappear</li>
                      <li>• You can only move up, down, left, or right (no diagonals)</li>
                      <li>• If you fail, faded obstacles show where your mistakes were</li>
                      <li>• Shorter paths earn bonus points!</li>
                      <li>• Every 7 levels = new tier with harder challenges!</li>
                      <li>• Complete all 50 levels across 7 tiers to become a Grandmaster!</li>
                    </ul>
                  )}
                </div>

                {/* Difficulty Info */}
                {gameId === 'memory-match-shift' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Streak Bonus</div>
                      <div className="text-sm font-semibold text-foreground">Every 3 correct</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Max Multiplier</div>
                      <div className="text-sm font-semibold text-foreground">5x Points</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Time Limit</div>
                      <div className="text-sm font-semibold text-foreground">45 Seconds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Shape Pool</div>
                      <div className="text-sm font-semibold text-foreground">6-9 Types</div>
                    </div>
                  </div>
                ) : gameId === 'memory-scrape' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Starting Grid</div>
                      <div className="text-sm font-semibold text-foreground">4×4 (3 tiles)</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Max Grid</div>
                      <div className="text-sm font-semibold text-foreground">6×6</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Lives</div>
                      <div className="text-sm font-semibold text-foreground">3 Total</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Display Time</div>
                      <div className="text-sm font-semibold text-foreground">1.5s - 0.5s</div>
                    </div>
                  </div>
                ) : gameId === 'puzzle-blox' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Level 1</div>
                      <div className="text-sm font-semibold text-foreground">4×4 / 3s</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Levels 2-6</div>
                      <div className="text-sm font-semibold text-foreground">5-7×7 / 2-3s</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Levels 7-10</div>
                      <div className="text-sm font-semibold text-foreground">8-10×10 / 1.5-2s</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Colors</div>
                      <div className="text-sm font-semibold text-foreground">3-5 types</div>
                    </div>
                  </div>
                ) : gameId === 'color-blind' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Easy Mode</div>
                      <div className="text-sm font-semibold text-foreground">3s / 20 rounds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Medium Mode</div>
                      <div className="text-sm font-semibold text-foreground">2s / 30 rounds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Hard Mode</div>
                      <div className="text-sm font-semibold text-foreground">1.5s / 40 rounds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Points</div>
                      <div className="text-sm font-semibold text-foreground">10 per correct</div>
                    </div>
                  </div>
                ) : gameId === 'refocus' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Game Duration</div>
                      <div className="text-sm font-semibold text-foreground">60 seconds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Time Per Round</div>
                      <div className="text-sm font-semibold text-foreground">2 seconds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Rule Changes</div>
                      <div className="text-sm font-semibold text-foreground">Every 5 rounds</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Points</div>
                      <div className="text-sm font-semibold text-foreground">10 per correct</div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Total Levels</div>
                      <div className="text-sm font-semibold text-foreground">50 Levels</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Difficulty Tiers</div>
                      <div className="text-sm font-semibold text-foreground">7 Tiers</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Grid Size</div>
                      <div className="text-sm font-semibold text-foreground">4×4 → 10×10</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Tier Progression</div>
                      <div className="text-sm font-semibold text-foreground">Every 7 levels</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-card border-t border-border p-6 flex gap-4">
                <motion.button
                  onClick={onClose}
                  className="flex-1 px-6 py-3 bg-secondary text-secondary-foreground rounded-xl font-bold hover:bg-secondary/80 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  onClick={onPlay}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold hover:shadow-lg hover:shadow-primary/50 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Play Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
