'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCcw, Trophy, Zap, Target, Eye, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';
import { useSession } from '@/hooks/use-session';
import TetrisShape from '@/components/games/TetrisShape';
import { logger } from '@/lib/logger';
import {
  initializeGame,
  generateRound,
  calculatePoints,
  updateDifficulty,
  calculateStars,
  determineMatchType,
  type GameState,
  type Symbol,
  type MatchType,
} from '@/lib/memoryMatchLogic';
import {
  getRank,
  getRankColor,
  getRankIcon,
  getStreakComparisonMessage,
  getProgressToNextRank,
  type RankName,
} from '@/lib/rankingSystem';

type GamePhase = 'menu' | 'showShape' | 'answer' | 'feedback' | 'gameOver';

export default function MemoryMatchShiftPage() {
  const { data: session } = useSession();
  const [bestScore, setBestScore] = useState(0);
  const [gameState, setGameState] = useState<GameState>(initializeGame());
  const [phase, setPhase] = useState<GamePhase>('menu');
  const [currentSymbol, setCurrentSymbol] = useState<Symbol | null>(null);
  const [previousSymbol, setPreviousSymbol] = useState<Symbol | null>(null);
  const [correctAnswer, setCorrectAnswer] = useState<MatchType>('yes');
  const [selectedAnswer, setSelectedAnswer] = useState<MatchType | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [roundNumber, setRoundNumber] = useState(0);
  const [isFirstShape, setIsFirstShape] = useState(true);
  const [longestStreak, setLongestStreak] = useState(0);
  const [currentRank, setCurrentRank] = useState<RankName>('NOVICE');
  const [percentile, setPercentile] = useState(50);
  const [showStreakComparison, setShowStreakComparison] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(45);
  const [isGameActive, setIsGameActive] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const phaseTimerRef = useRef<NodeJS.Timeout | null>(null);
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Load best score on mount
  useEffect(() => {
    const loadBestScore = async () => {
      if (session?.user) {
        try {
          const response = await fetch('/api/games/progress?game=memory-match-shift');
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
      if (session?.user && phase === 'gameOver' && gameState.score > bestScore) {
        try {
          await fetch('/api/games/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              game: 'memory-match-shift',
              score: gameState.score,
              data: {
                longestStreak,
                correctAnswers: correctAnswersCount,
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
  }, [session, phase, gameState.score, bestScore, longestStreak, correctAnswersCount]);

  // Update longest streak
  useEffect(() => {
    if (gameState.streak > longestStreak) {
      setLongestStreak(gameState.streak);
    }
  }, [gameState.streak, longestStreak]);

  // 45-second game timer
  useEffect(() => {
    if (isGameActive && timeRemaining > 0) {
      gameTimerRef.current = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isGameActive) {
      // Time's up - end game
      setIsGameActive(false);
      setPhase('gameOver');
    }

    return () => {
      if (gameTimerRef.current) {clearTimeout(gameTimerRef.current);}
    };
  }, [isGameActive, timeRemaining]);

  // Start new round - only used for first shape
  const startNewRound = useCallback(() => {
    const round = generateRound(gameState, undefined);
    setCurrentSymbol(round.currentSymbol);
    setSelectedAnswer(null);
    setRoundNumber(1);
    
    // First shape: show for 2 seconds, no buttons
    setPhase('showShape');
    logger.log('🎮 First shape:', round.currentSymbol.shapeType);
    phaseTimerRef.current = setTimeout(() => {
      setPreviousSymbol(round.currentSymbol);
      setIsFirstShape(false);
      // Generate the second shape and show it with buttons
      const nextRound = generateRound(gameState, round.currentSymbol);
      setCurrentSymbol(nextRound.currentSymbol);
      
      // Verify the correct answer for second shape
      const actualAnswer = determineMatchType(round.currentSymbol, nextRound.currentSymbol);
      logger.log('🔍 Second Shape Comparison:', {
        previous: round.currentSymbol.shapeType,
        current: nextRound.currentSymbol.shapeType,
        match: round.currentSymbol.shapeType === nextRound.currentSymbol.shapeType,
        correctAnswer: actualAnswer
      });
      setCorrectAnswer(actualAnswer);
      
      setRoundNumber(2);
      setPhase('answer'); // Show buttons for second shape
    }, 2000);
  }, [gameState]);

  // Handle answer selection
  const handleAnswer = (answer: MatchType) => {
    if (phase !== 'answer') {return;}
    
    setSelectedAnswer(answer);
    const correct = answer === correctAnswer;
    setIsCorrect(correct);
    
    logger.log('✅ Answer Check:', {
      userAnswer: answer,
      correctAnswer: correctAnswer,
      isCorrect: correct,
      previousShape: previousSymbol?.shapeType,
      currentShape: currentSymbol?.shapeType
    });
    
    // Play sound (disabled for now)
    // if (correct) {
    //   const audio = new Audio('/sounds/correct.mp3');
    //   audio.play().catch(() => {});
    // } else {
    //   const audio = new Audio('/sounds/wrong.mp3');
    //   audio.play().catch(() => {});
    // }
    
    const { points, newStreak, multiplier } = calculatePoints(
      correct,
      gameState.streak,
      gameState.level
    );
    
    setGameState(prev => ({
      ...prev,
      score: prev.score + points,
      streak: newStreak,
      multiplier,
    }));
    
    if (correct) {
      setCorrectAnswersCount(prev => prev + 1);
    }
    
    // Show feedback
    setShowFeedback(true);
    
    // Capture current symbol to use as next previous
    const nextPrevious = currentSymbol;
    logger.log('📝 Will update previousSymbol to:', nextPrevious?.shapeType);
    
    // Move to next round after brief feedback
    setTimeout(() => {
      setShowFeedback(false);
      const newState = updateDifficulty(gameState, correctAnswersCount + (correct ? 1 : 0));
      setGameState(newState);
      
      // Update previousSymbol with the captured value
      setPreviousSymbol(nextPrevious);
      
      // Generate next round - this will use the updated previousSymbol
      // But we need to pass it directly since state might not update immediately
      if (nextPrevious) {
        const round = generateRound(newState, nextPrevious);
        setCurrentSymbol(round.currentSymbol);
        
        const actualAnswer = determineMatchType(nextPrevious, round.currentSymbol);
        logger.log('🔍 Direct Shape Comparison:', {
          previous: nextPrevious.shapeType,
          current: round.currentSymbol.shapeType,
          match: nextPrevious.shapeType === round.currentSymbol.shapeType,
          correctAnswer: actualAnswer
        });
        setCorrectAnswer(actualAnswer);
        setSelectedAnswer(null);
        setRoundNumber(prev => prev + 1);
        setPhase('answer');
      }
    }, correct ? 500 : 1000); // Shorter delay for correct, longer for wrong
  };

  // Submit score to API
  const submitScore = async () => {
    try {
      const response = await fetch('/api/games/memory-match-shift', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: gameState.score,
          level: gameState.level,
          correctAnswers: correctAnswersCount,
          streak: longestStreak,
          playerName: 'Player', // Could be customized
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentRank(data.rank);
        setPercentile(data.percentile);
        setShowStreakComparison(true);
      }
    } catch (error) {
      logger.error('Failed to submit score:', error);
    }
  };

  // Start game
  const startGame = () => {
    logger.log('🎮 GAME STARTING - Debug mode enabled');
    setGameState(initializeGame());
    setCorrectAnswersCount(0);
    setRoundNumber(0);
    setIsFirstShape(true);
    setPreviousSymbol(null);
    setCurrentSymbol(null);
    setLongestStreak(0);
    setShowStreakComparison(false);
    setTimeRemaining(45);
    setIsGameActive(true);
    startNewRound();
  };

  // Restart game
  const restartGame = () => {
    if (phaseTimerRef.current) {clearTimeout(phaseTimerRef.current);}
    startGame();
  };

  // Submit score when game ends
  useEffect(() => {
    if (phase === 'gameOver' && !showStreakComparison) {
      submitScore();
    }
  }, [phase]);

  // Cleanup timers
  useEffect(() => {
    return () => {
      if (phaseTimerRef.current) {clearTimeout(phaseTimerRef.current);}
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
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

          {phase !== 'menu' && phase !== 'gameOver' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={restartGame}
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
            Memory Match Shift
          </h1>
          <p className="text-muted-foreground">
            Does the current shape match the previous one?
          </p>
        </motion.div>

        {/* Stats Bar */}
        {phase !== 'menu' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-6 gap-3 mb-8"
          >
            <div className={`border rounded-lg p-3 text-center ${
              timeRemaining <= 10 ? 'bg-red-500/20 border-red-500 animate-pulse' : 'bg-card border-border'
            }`}>
              <div className="text-xs text-muted-foreground mb-1">Time</div>
              <div className={`text-xl font-bold ${timeRemaining <= 10 ? 'text-red-500' : 'text-blue-500'}`}>
                {timeRemaining}s
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Score</div>
              <div className="text-xl font-bold text-primary">{gameState.score}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Level</div>
              <div className="text-xl font-bold text-accent">{gameState.level}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Streak</div>
              <div className="text-xl font-bold text-orange-500">{gameState.streak}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Best</div>
              <div className="text-xl font-bold text-green-500">{longestStreak}</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Combo</div>
              <div className="text-xl font-bold text-purple-500">{gameState.multiplier}x</div>
            </div>
          </motion.div>
        )}

        {/* Main Game Area */}
        <div className="bg-card border border-border rounded-2xl p-8 min-h-[500px] flex flex-col items-center justify-center">
          {/* Menu */}
          {phase === 'menu' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mb-8">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <Eye className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Memory Match Shift</h2>
                <p className="text-muted-foreground mb-6">
                  Compare each shape to the previous one. Only the shape type matters!
                </p>
              </div>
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

          {/* Show Shape */}
          {phase === 'showShape' && currentSymbol && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-2xl font-bold mb-8 text-primary"
              >
                {isFirstShape ? 'Remember this shape...' : 'Does this match?'}
              </motion.h3>
              <div className="w-[210px] h-[210px] mx-auto rounded-2xl flex items-center justify-center shadow-2xl border-2 border-white/10 bg-gradient-to-br from-gray-800 to-gray-900">
                <TetrisShape 
                  shapeType={currentSymbol.shapeType} 
                  color={currentSymbol.color}
                  rotation={currentSymbol.rotation}
                  size={180}
                />
              </div>
            </motion.div>
          )}

          {/* Answer Phase */}
          {phase === 'answer' && currentSymbol && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center w-full"
            >
              <div className="mb-8">
                <div className="w-[210px] h-[210px] mx-auto rounded-2xl flex items-center justify-center shadow-2xl border-2 border-white/10 bg-gradient-to-br from-gray-800 to-gray-900">
                  <TetrisShape 
                    shapeType={currentSymbol.shapeType} 
                    color={currentSymbol.color}
                    rotation={currentSymbol.rotation}
                    size={180}
                  />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6">Is this the same SHAPE TYPE as before?</h3>
              <p className="text-sm text-muted-foreground mb-4">(Ignore color and rotation)</p>
              <div className="flex gap-6 max-w-md mx-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer('no')}
                  className="flex-1 px-8 py-6 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-2xl shadow-lg transition-colors"
                >
                  No
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer('yes')}
                  className="flex-1 px-8 py-6 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold text-2xl shadow-lg transition-colors"
                >
                  Yes
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Feedback */}
          {phase === 'feedback' && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ duration: 0.5 }}
                className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center text-6xl ${
                  isCorrect ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                {isCorrect ? '✓' : '✗'}
              </motion.div>
              <h3 className={`text-3xl font-bold mb-2 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                {isCorrect ? 'Correct!' : 'Wrong!'}
              </h3>
              <p className="text-muted-foreground">
                The answer was: <strong className="text-foreground capitalize">{correctAnswer}</strong>
              </p>
              {isCorrect && gameState.multiplier > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-purple-500 font-bold text-xl"
                >
                  {gameState.multiplier}x Multiplier!
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Game Over */}
          {phase === 'gameOver' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-2xl"
            >
              <Trophy className="w-24 h-24 mx-auto mb-6 text-accent" />
              <h2 className="text-4xl font-bold mb-4">Game Over!</h2>
              
              {/* Rank Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6"
                style={{ backgroundColor: getRankColor(currentRank) + '20', borderColor: getRankColor(currentRank), borderWidth: 2 }}
              >
                <span className="text-3xl">{getRankIcon(currentRank)}</span>
                <span className="font-bold text-xl" style={{ color: getRankColor(currentRank) }}>
                  {currentRank}
                </span>
              </motion.div>

              <div className="space-y-4 mb-6">
                <div className="text-2xl">
                  Final Score: <span className="font-bold text-primary">{gameState.score}</span>
                </div>
                <div className="text-xl text-muted-foreground">
                  Level Reached: {gameState.level}
                </div>
                <div className="text-xl text-muted-foreground">
                  Correct Answers: {correctAnswersCount}
                </div>
                
                {/* Longest Streak Highlight */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border-2 border-orange-500 rounded-xl p-4 mt-4"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="w-6 h-6 text-orange-500" />
                    <span className="text-lg font-semibold">Longest Streak</span>
                  </div>
                  <div className="text-4xl font-bold text-orange-500 mb-2">{longestStreak}</div>
                  {showStreakComparison && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-sm text-muted-foreground"
                    >
                      {getStreakComparisonMessage(longestStreak, percentile, currentRank)}
                    </motion.div>
                  )}
                </motion.div>

                {/* Progress to Next Rank */}
                {(() => {
                  const progress = getProgressToNextRank(gameState.score);
                  return progress.nextRank && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="bg-card border border-border rounded-xl p-4"
                    >
                      <div className="text-sm text-muted-foreground mb-2">
                        Progress to {progress.nextRank}
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                          style={{ width: `${progress.progress}%` }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {progress.pointsNeeded} points needed
                      </div>
                    </motion.div>
                  );
                })()}

                <div className="flex justify-center gap-1">
                  {[...Array(3)].map((_, i) => (
                    <Zap
                      key={i}
                      className={`w-8 h-8 ${
                        i < calculateStars(gameState.score, gameState.level)
                          ? 'text-yellow-500 fill-yellow-500'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={restartGame}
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

        {/* Feedback Overlay */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: isCorrect ? [0, 10, -10, 0] : [0, -5, 5, 0],
                }}
                transition={{ duration: 0.4 }}
                className={`w-48 h-48 rounded-full flex items-center justify-center text-white text-8xl font-bold shadow-2xl ${
                  isCorrect ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                {isCorrect ? '✓' : '✗'}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
