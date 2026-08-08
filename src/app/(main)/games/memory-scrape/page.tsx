'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCcw, Trophy, Heart, Zap, Target, Grid3x3, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useSession } from '@/hooks/use-session';
import { useMemoryScrapeEngine, TilePosition } from '@/hooks/useMemoryScrapeEngine';
import confetti from 'canvas-confetti';

export default function MemoryScrapePage() {
  const { data: session } = useSession();
  const [bestScore, setBestScore] = useState(0);
  const { gameState, stats, startGame, startRound, handleTileClick, tileInArray } = useMemoryScrapeEngine();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showStats, setShowStats] = useState(false);

  // Load best score on mount
  useEffect(() => {
    const loadBestScore = async () => {
      if (session?.user) {
        try {
          const response = await fetch('/api/games/progress?game=memory-scrape');
          if (response.ok) {
            const data = await response.json();
            setBestScore(data.score || 0);
          }
        } catch (error) {
          console.error('Failed to load best score:', error);
        }
      }
    };
    loadBestScore();
  }, [session]);

  // Save score when game ends
  useEffect(() => {
    const saveScore = async () => {
      if (session?.user && gameState.phase === 'complete' && gameState.score > bestScore) {
        try {
          await fetch('/api/games/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              game: 'memory-scrape',
              score: gameState.score,
              data: {
                round: gameState.round,
                accuracy: stats.accuracy,
                gridSize: gameState.gridSize,
              },
            }),
          });
          setBestScore(gameState.score);
        } catch (error) {
          console.error('Failed to save score:', error);
        }
      }
    };
    saveScore();
  }, [session, gameState.phase, gameState.score, bestScore, gameState.round, stats.accuracy, gameState.gridSize]);

  // Auto-start next round when in idle phase
  useEffect(() => {
    if (gameState.phase === 'idle' && gameState.round >= 0 && gameState.lives > 0) {
      const timer = setTimeout(() => {
        startRound();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [gameState.phase, gameState.round, gameState.lives, startRound]);

  // Play sound effects
  const playSound = (type: 'tile' | 'correct' | 'wrong' | 'complete') => {
    if (!soundEnabled) {return;}
    
    let audioFile = '';
    
    switch (type) {
      case 'tile':
        audioFile = '/sounds/clickon tile.wav';
        break;
      case 'correct':
        audioFile = '/sounds/lvl completion.wav';
        break;
      case 'wrong':
        audioFile = '/sounds/lvl lost.wav';
        break;
      case 'complete':
        // Determine if player achieved 70% or greater accuracy
        audioFile = stats.accuracy >= 70 ? '/sounds/lvl completion.wav' : '/sounds/lvl lost.wav';
        break;
    }
    
    const audio = new Audio(audioFile);
    audio.volume = 0.5;
    audio.play().catch(err => console.log('Audio play failed:', err));
  };

  // Trigger confetti on correct round
  useEffect(() => {
    if (gameState.phase === 'feedback' && gameState.isCorrect) {
      playSound('correct');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#ec4899', '#f97316'],
      });
    } else if (gameState.phase === 'feedback' && gameState.isCorrect === false) {
      playSound('wrong');
    }
  }, [gameState.phase, gameState.isCorrect]);

  // Submit score when game ends
  const submitScore = async () => {
    try {
      await fetch('/api/games/memory-scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: gameState.score,
          round: gameState.round,
          accuracy: stats.accuracy,
          gridSize: gameState.gridSize,
        }),
      });
    } catch (error) {
      console.error('Failed to submit score:', error);
    }
  };

  useEffect(() => {
    if (gameState.phase === 'complete') {
      submitScore();
      playSound('complete');
    }
  }, [gameState.phase]);

  // Check if tile should be highlighted
  const isTileHighlighted = (row: number, col: number): boolean => {
    if (gameState.phase !== 'showing') {return false;}
    return tileInArray({ row, col }, gameState.highlightedTiles);
  };

  // Check if tile is selected
  const isTileSelected = (row: number, col: number): boolean => {
    return tileInArray({ row, col }, gameState.selectedTiles);
  };

  // Check if tile should show as correct/wrong
  const getTileFeedback = (row: number, col: number): 'correct' | 'wrong' | null => {
    if (gameState.phase !== 'feedback') {return null;}
    const tile = { row, col };
    const isSelected = tileInArray(tile, gameState.selectedTiles);
    const shouldBeHighlighted = tileInArray(tile, gameState.highlightedTiles);
    
    if (isSelected && shouldBeHighlighted) {return 'correct';}
    if (isSelected && !shouldBeHighlighted) {return 'wrong';}
    return null;
  };

  // Handle tile click with sound
  const onTileClick = (row: number, col: number) => {
    playSound('tile');
    handleTileClick(row, col);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-500/5 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/games">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Games</span>
            </motion.button>
          </Link>

          {gameState.phase !== 'complete' && gameState.round > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg font-semibold hover:bg-destructive/80 transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Restart
            </motion.button>
          )}
        </div>

        {/* Game Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-foreground mb-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Memory Scrape
          </h1>
          <p className="text-muted-foreground">
            Memorize the pattern and click the correct tiles!
          </p>
        </motion.div>

        {/* Stats Bar */}
        {gameState.round > 0 && gameState.phase !== 'complete' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-5 gap-3 mb-8"
          >
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Round</div>
              <div className="text-xl font-bold text-primary">{gameState.round}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Score</div>
              <div className="text-xl font-bold text-accent">{gameState.score}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Grid</div>
              <div className="text-xl font-bold text-purple-500">{gameState.gridSize}×{gameState.gridSize}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Tiles</div>
              <div className="text-xl font-bold text-orange-500">{gameState.tilesCount}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Lives</div>
              <div className="flex items-center justify-center gap-1">
                {[...Array(3)].map((_, i) => (
                  <Heart
                    key={i}
                    className={`w-5 h-5 ${
                      i < gameState.lives
                        ? 'text-red-500 fill-red-500'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Game Area */}
        <div className="bg-card border border-border rounded-2xl p-8 min-h-[600px] flex flex-col items-center justify-center">
          {/* Start Screen */}
          {gameState.round === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-2xl"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Grid3x3 className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Memory Scrape</h2>
              <p className="text-muted-foreground mb-8">
                Memorize the pattern and click the correct tiles!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Start Game
              </motion.button>
            </motion.div>
          )}

          {/* Game Grid */}
          {gameState.round > 0 && gameState.phase !== 'complete' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-2xl"
            >
              <div
                className="grid gap-3 mx-auto"
                style={{
                  gridTemplateColumns: `repeat(${gameState.gridSize}, 1fr)`,
                  maxWidth: `${gameState.gridSize * 100}px`,
                }}
              >
                {[...Array(gameState.gridSize)].map((_, row) =>
                  [...Array(gameState.gridSize)].map((_, col) => {
                    const highlighted = isTileHighlighted(row, col);
                    const selected = isTileSelected(row, col);
                    const feedback = getTileFeedback(row, col);

                    return (
                      <motion.button
                        key={`${row}-${col}`}
                        onClick={() => onTileClick(row, col)}
                        disabled={gameState.phase !== 'input'}
                        whileHover={gameState.phase === 'input' ? { scale: 1.05 } : {}}
                        whileTap={gameState.phase === 'input' ? { scale: 0.95 } : {}}
                        className={`
                          aspect-square rounded-xl border-2 transition-all duration-300
                          ${highlighted
                            ? 'bg-gradient-to-br from-purple-500 to-pink-500 border-purple-400 shadow-lg shadow-purple-500/50 scale-105'
                            : selected && feedback === 'correct'
                            ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-400 shadow-lg shadow-green-500/50'
                            : selected && feedback === 'wrong'
                            ? 'bg-gradient-to-br from-red-500 to-rose-500 border-red-400 shadow-lg shadow-red-500/50'
                            : selected
                            ? 'bg-gradient-to-br from-blue-500 to-cyan-500 border-blue-400'
                            : 'bg-card border-border hover:border-primary/50'
                          }
                          ${gameState.phase === 'input' ? 'cursor-pointer' : 'cursor-not-allowed'}
                        `}
                        animate={
                          highlighted
                            ? {
                                scale: [1, 1.1, 1],
                                boxShadow: [
                                  '0 0 0 rgba(168, 85, 247, 0)',
                                  '0 0 20px rgba(168, 85, 247, 0.5)',
                                  '0 0 0 rgba(168, 85, 247, 0)',
                                ],
                              }
                            : {
                                scale: 1,
                                boxShadow: '0 0 0 rgba(168, 85, 247, 0)',
                              }
                        }
                        transition={{ 
                          duration: highlighted ? 0.5 : 0.2, 
                          repeat: highlighted ? Infinity : 0 
                        }}
                      />
                    );
                  })
                )}
              </div>

              {/* Phase Indicator */}
              <div className="text-center mt-6">
                {gameState.phase === 'showing' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-lg font-semibold text-purple-500"
                  >
                    Memorize the pattern...
                  </motion.p>
                )}
                {gameState.phase === 'input' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-lg font-semibold text-primary"
                  >
                    Click the tiles! ({gameState.selectedTiles.length}/{gameState.tilesCount})
                  </motion.p>
                )}
              </div>
            </motion.div>
          )}

          {/* Game Over Screen */}
          {gameState.phase === 'complete' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-2xl"
            >
              <Trophy className="w-24 h-24 mx-auto mb-6 text-accent" />
              <h2 className="text-4xl font-bold mb-4">Game Over!</h2>

              <div className="space-y-4 mb-6">
                <div className="text-2xl">
                  Final Score: <span className="font-bold text-primary">{gameState.score}</span>
                </div>
                <div className="text-xl text-muted-foreground">
                  Rounds Completed: {gameState.round - 1}
                </div>
                <div className="text-xl text-muted-foreground">
                  Accuracy: {stats.accuracy.toFixed(1)}%
                </div>
                <div className="text-xl text-muted-foreground">
                  Highest Grid: {gameState.gridSize}×{gameState.gridSize}
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg"
                >
                  Play Again
                </motion.button>
                <Link href="/games">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-secondary text-secondary-foreground rounded-xl font-bold text-lg"
                  >
                    Back to Games
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
