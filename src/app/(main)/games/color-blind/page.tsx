'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCcw, Trophy, Eye, EyeOff, Zap } from 'lucide-react';
import Link from 'next/link';
import { useSession } from '@/hooks/use-session';
import { useColorBlindEngine } from '@/hooks/useColorBlindEngine';
import confetti from 'canvas-confetti';

export default function ColorBlindPage() {
  const { data: session } = useSession();
  const { gameState, startGame, handleAnswer, toggleColorBlindMode, accuracy, averageReactionTime, colors } = useColorBlindEngine();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bestScore, setBestScore] = useState(0);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);

  // Load best score on mount
  useEffect(() => {
    const loadBestScore = async () => {
      if (session?.user) {
        try {
          const response = await fetch('/api/games/progress?game=color-blind');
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

  // Save best score
  useEffect(() => {
    const saveScore = async () => {
      if (session?.user && gameState.phase === 'complete' && gameState.score > bestScore) {
        try {
          await fetch('/api/games/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              game: 'color-blind',
              score: gameState.score,
              data: {
                accuracy,
                averageReactionTime,
                difficulty: gameState.difficulty,
              },
            }),
          });
          setBestScore(gameState.score);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch (error) {
          console.error('Failed to save score:', error);
        }
      }
    };
    saveScore();
  }, [session, gameState.phase, gameState.score, bestScore, accuracy, averageReactionTime, gameState.difficulty]);

  // Play sound effects
  const playSound = (type: 'correct' | 'wrong') => {
    if (!soundEnabled) {return;}
    
    const audioFile = type === 'correct' 
      ? '/sounds/lvl completion.wav' 
      : '/sounds/lvl lost.wav';
    
    const audio = new Audio(audioFile);
    audio.volume = 0.5;
    audio.play().catch(err => console.log('Audio play failed:', err));
  };

  // Handle answer with feedback
  const onAnswer = (playerSaysMatch: boolean) => {
    const isCorrect = handleAnswer(playerSaysMatch);
    setLastAnswerCorrect(isCorrect ?? false);
    playSound(isCorrect ? 'correct' : 'wrong');
    
    // Clear feedback after animation
    setTimeout(() => setLastAnswerCorrect(null), 500);
  };

  // Submit score when game ends
  const submitScore = async () => {
    try {
      await fetch('/api/games/color-blind', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: gameState.score,
          accuracy,
          averageReactionTime,
          difficulty: gameState.difficulty,
        }),
      });
    } catch (error) {
      console.error('Failed to submit score:', error);
    }
  };

  useEffect(() => {
    if (gameState.phase === 'complete') {
      submitScore();
    }
  }, [gameState.phase]);

  // Get pattern for color blind mode
  const getPattern = (colorValue: string) => {
    const color = colors.find(c => c.value === colorValue);
    return color?.pattern || 'stripes';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-red-500/5 p-6">
      <div className="max-w-4xl mx-auto">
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

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleColorBlindMode}
              className="px-4 py-2 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors flex items-center gap-2"
            >
              {gameState.colorBlindMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span className="text-sm">{gameState.colorBlindMode ? 'Pattern Mode' : 'Color Mode'}</span>
            </motion.button>
          </div>
        </div>

        {/* Game Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-foreground mb-2 bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">
            Color Blind
          </h1>
          <p className="text-muted-foreground">
            Does the meaning match the ink color?
          </p>
        </motion.div>

        {/* Start Screen */}
        {gameState.phase === 'idle' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl p-8 text-center"
          >
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-red-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <Zap className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-foreground mb-4">How to Play</h2>
            <div className="text-left space-y-3 text-muted-foreground mb-8 max-w-md mx-auto">
              <p>• A color word appears in a colored font</p>
              <p>• Click <span className="text-green-400 font-bold">YES</span> if the word's meaning matches its ink color</p>
              <p>• Click <span className="text-blue-400 font-bold">NO</span> if they don't match</p>
              <p>• You have 3 seconds per round (less on harder difficulties)</p>
              <p>• Try to get the highest score possible!</p>
            </div>

            {bestScore > 0 && (
              <div className="mb-6 text-accent">
                <Trophy className="w-6 h-6 inline mr-2" />
                Best Score: {bestScore}
              </div>
            )}

            <div className="space-y-3">
              <h3 className="text-foreground font-semibold mb-2">Select Difficulty</h3>
              <div className="flex gap-3 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => startGame('easy')}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-500 transition-colors"
                >
                  Easy (3s)
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => startGame('medium')}
                  className="px-6 py-3 bg-yellow-600 text-white rounded-xl font-bold hover:bg-yellow-500 transition-colors"
                >
                  Medium (2s)
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => startGame('hard')}
                  className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-500 transition-colors"
                >
                  Hard (1.5s)
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Game Screen */}
        {gameState.phase === 'playing' && gameState.currentWord && (
          <div className="space-y-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="text-muted-foreground text-sm mb-1">Score</div>
                <div className="text-2xl font-bold text-primary">{gameState.score}</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="text-muted-foreground text-sm mb-1">Round</div>
                <div className="text-2xl font-bold text-foreground">
                  {gameState.totalRounds + 1}/{gameState.difficulty === 'easy' ? 20 : gameState.difficulty === 'medium' ? 30 : 40}
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="text-muted-foreground text-sm mb-1">Accuracy</div>
                <div className="text-2xl font-bold text-accent">{accuracy.toFixed(0)}%</div>
              </div>
            </div>

            {/* Main Game Card */}
            <motion.div
              key={gameState.currentWord.text + gameState.currentWord.color}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              {/* Meaning Label */}
              <div className="bg-muted text-muted-foreground text-center py-3 text-sm font-medium">
                meaning
              </div>

              {/* Word Text */}
              <div className="bg-white py-16 flex items-center justify-center">
                <motion.div
                  animate={lastAnswerCorrect !== null ? { scale: [1, 1.1, 1] } : {}}
                  className="text-7xl font-black tracking-wider"
                  style={{ color: '#000' }}
                >
                  {gameState.currentWord.text}
                </motion.div>
              </div>

              {/* Ink Color Display */}
              <div className="bg-white py-16 flex items-center justify-center border-t-4 border-black/10">
                <motion.div
                  animate={lastAnswerCorrect !== null ? { scale: [1, 1.1, 1] } : {}}
                  className="text-7xl font-black tracking-wider"
                  style={{ color: gameState.currentWord.color }}
                >
                  {gameState.currentWord.text}
                </motion.div>
              </div>

              {/* Ink Color Label */}
              <div className="bg-muted text-muted-foreground text-center py-3 text-sm font-medium">
                ink color
              </div>
            </motion.div>

            {/* Question */}
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-muted-foreground text-lg">
                Does the meaning match the ink color?
              </p>
            </div>

            {/* Answer Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAnswer(false)}
                className={`py-8 rounded-2xl font-bold text-3xl text-white transition-all ${
                  lastAnswerCorrect === false
                    ? 'bg-red-600 ring-4 ring-red-400'
                    : 'bg-blue-600 hover:bg-blue-500'
                }`}
              >
                NO
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAnswer(true)}
                className={`py-8 rounded-2xl font-bold text-3xl text-white transition-all ${
                  lastAnswerCorrect === true
                    ? 'bg-green-600 ring-4 ring-green-400'
                    : 'bg-blue-600 hover:bg-blue-500'
                }`}
              >
                YES
              </motion.button>
            </div>
          </div>
        )}

        {/* Game Over Screen */}
        {gameState.phase === 'complete' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl p-8 text-center"
          >
            <Trophy className="w-24 h-24 mx-auto mb-6 text-accent" />
            <h2 className="text-4xl font-bold text-foreground mb-6">Game Over!</h2>

            <div className="space-y-4 mb-8">
              <div className="text-3xl text-foreground">
                Final Score: <span className="font-bold text-primary">{gameState.score}</span>
              </div>
              <div className="text-xl text-muted-foreground">
                Accuracy: {accuracy.toFixed(1)}%
              </div>
              <div className="text-xl text-muted-foreground">
                Avg Reaction Time: {averageReactionTime.toFixed(0)}ms
              </div>
              <div className="text-xl text-muted-foreground">
                Correct: {gameState.correctAnswers}/{gameState.totalRounds}
              </div>
              {gameState.score === bestScore && gameState.score > 0 && (
                <div className="text-2xl text-accent font-bold">
                  🎉 New Best Score! 🎉
                </div>
              )}
            </div>

            <div className="flex gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startGame(gameState.difficulty)}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg shadow-lg"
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
  );
}
