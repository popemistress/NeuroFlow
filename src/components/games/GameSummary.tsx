'use client';

import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Star, Award, RotateCcw, Home } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

interface GameSummaryProps {
  totalScore: number;
  roundScores: number[];
  userRank: {
    rank: number;
    totalPlayers: number;
  } | null;
  bestScore: number;
  isNewBest: boolean;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export default function GameSummary({
  totalScore,
  roundScores,
  userRank,
  bestScore,
  isNewBest,
  onPlayAgain,
  onBackToMenu,
}: GameSummaryProps) {
  useEffect(() => {
    // Celebration confetti
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FF6D5A', '#ff8a75', '#ff4d35'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FF6D5A', '#ff8a75', '#ff4d35'],
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const averageScore = Math.round(roundScores.reduce((a, b) => a + b, 0) / roundScores.length);
  const percentile = userRank ? Math.round((1 - (userRank.rank - 1) / userRank.totalPlayers) * 100) : 0;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            >
              <Trophy className="w-20 h-20 text-white mx-auto mb-4" />
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-2">Game Complete!</h1>
            <p className="text-white/90">You finished all 12 rounds</p>
          </div>

          {/* Score Section */}
          <div className="p-8 space-y-6">
            {/* Total Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="text-sm text-muted-foreground mb-2">Total Score</div>
              <div className="text-6xl font-bold text-foreground mb-2">{totalScore.toLocaleString()}</div>
              {isNewBest && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-full text-sm font-semibold"
                >
                  <Star className="w-4 h-4" />
                  New Personal Best!
                </motion.div>
              )}
              {!isNewBest && bestScore > 0 && (
                <div className="text-sm text-muted-foreground">
                  Personal Best: {bestScore.toLocaleString()}
                </div>
              )}
            </motion.div>

            {/* Ranking */}
            {userRank && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-xl p-6"
              >
                <div className="flex items-center justify-center gap-4 mb-4">
                  <TrendingUp className="w-8 h-8 text-primary" />
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Your Rank</div>
                    <div className="text-4xl font-bold text-foreground">
                      #{userRank.rank}
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">
                    Top {percentile}% of {userRank.totalPlayers} players
                  </div>
                </div>
              </motion.div>
            )}

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{averageScore}</div>
                <div className="text-xs text-muted-foreground mt-1">Avg per Round</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{Math.max(...roundScores)}</div>
                <div className="text-xs text-muted-foreground mt-1">Best Round</div>
              </div>
            </motion.div>

            {/* Round Scores */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Round Breakdown
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {roundScores.map((score, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="bg-card border border-border rounded-lg p-2 text-center"
                  >
                    <div className="text-xs text-muted-foreground mb-1">R{index + 1}</div>
                    <div className="text-sm font-semibold text-foreground">{score}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-border flex gap-4">
            <motion.button
              onClick={onBackToMenu}
              className="flex-1 px-6 py-3 bg-secondary text-secondary-foreground rounded-xl font-bold hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Home className="w-5 h-5" />
              Back to Menu
            </motion.button>
            <motion.button
              onClick={onPlayAgain}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
