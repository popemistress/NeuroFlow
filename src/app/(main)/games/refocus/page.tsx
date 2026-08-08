'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, Zap } from 'lucide-react';
import Link from 'next/link';
import { useSession } from '@/hooks/use-session';

type GamePhase = 'start' | 'playing' | 'feedback' | 'results';

interface GameState {
  phase: GamePhase;
  score: number;
  streak: number;
  bestStreak: number;
  correctAnswers: number;
  totalAnswers: number;
  reactionTimes: number[];
  timeRemaining: number;
  currentStimulus: string;
  currentNumber: number;
  currentLetter: string;
  currentRule: Rule;
  roundStartTime: number;
  isCorrect: boolean | null;
}

interface Rule {
  id: string;
  question: string;
  check: (num: number, letter: string) => boolean;
}

const GAME_DURATION = 60; // seconds
const ROUND_DURATION = 2; // seconds per round
const RULE_CHANGE_INTERVAL = 5; // change rule every 5 rounds

const RULES: Rule[] = [
  {
    id: 'even',
    question: 'Is the number even?',
    check: (num) => num % 2 === 0,
  },
  {
    id: 'greater-than-5',
    question: 'Is the number greater than 5?',
    check: (num) => num > 5,
  },
  {
    id: 'vowel',
    question: 'Is the letter a vowel?',
    check: (_, letter) => 'AEIOU'.includes(letter),
  },
  {
    id: 'first-half',
    question: 'Is the letter in the first half of the alphabet (A-M)?',
    check: (_, letter) => letter.charCodeAt(0) <= 'M'.charCodeAt(0),
  },
  {
    id: 'odd',
    question: 'Is the number odd?',
    check: (num) => num % 2 !== 0,
  },
  {
    id: 'less-than-5',
    question: 'Is the number less than 5?',
    check: (num) => num < 5,
  },
  {
    id: 'consonant',
    question: 'Is the letter a consonant?',
    check: (_, letter) => !'AEIOU'.includes(letter),
  },
];

export default function RefocusGame() {
  const { data: session } = useSession();
  const [bestScore, setBestScore] = useState(0);
  const [gameState, setGameState] = useState<GameState>({
    phase: 'start',
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctAnswers: 0,
    totalAnswers: 0,
    reactionTimes: [],
    timeRemaining: GAME_DURATION,
    currentStimulus: '',
    currentNumber: 0,
    currentLetter: '',
    currentRule: RULES[0],
    roundStartTime: 0,
    isCorrect: null,
  });

  // Load best score on mount
  useEffect(() => {
    const loadBestScore = async () => {
      if (session?.user) {
        try {
          const response = await fetch('/api/games/progress?game=refocus');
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
      if (session?.user && gameState.phase === 'results' && gameState.score > bestScore) {
        try {
          await fetch('/api/games/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              game: 'refocus',
              score: gameState.score,
              data: {
                accuracy: (gameState.correctAnswers / gameState.totalAnswers) * 100,
                bestStreak: gameState.bestStreak,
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
  }, [session, gameState.phase, gameState.score, bestScore]);

  // Generate random stimulus
  const generateStimulus = useCallback(() => {
    const number = Math.floor(Math.random() * 9) + 1; // 1-9
    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26)); // A-Z
    return { number, letter, stimulus: `${number}${letter}` };
  }, []);

  // Get rule based on round number
  const getRule = useCallback((roundNumber: number) => {
    const ruleIndex = Math.floor(roundNumber / RULE_CHANGE_INTERVAL) % RULES.length;
    return RULES[ruleIndex];
  }, []);

  // Start new round
  const startNewRound = useCallback(() => {
    const { number, letter, stimulus } = generateStimulus();
    const roundNumber = gameState.totalAnswers;
    const rule = getRule(roundNumber);

    setGameState((prev) => ({
      ...prev,
      currentStimulus: stimulus,
      currentNumber: number,
      currentLetter: letter,
      currentRule: rule,
      roundStartTime: Date.now(),
      isCorrect: null,
    }));
  }, [generateStimulus, getRule, gameState.totalAnswers]);

  // Start game
  const startGame = () => {
    const { number, letter, stimulus } = generateStimulus();
    setGameState({
      phase: 'playing',
      score: 0,
      streak: 0,
      bestStreak: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      reactionTimes: [],
      timeRemaining: GAME_DURATION,
      currentStimulus: stimulus,
      currentNumber: number,
      currentLetter: letter,
      currentRule: RULES[0],
      roundStartTime: Date.now(),
      isCorrect: null,
    });
  };

  // Handle answer
  const handleAnswer = useCallback((answer: boolean) => {
    if (gameState.phase !== 'playing') {return;}

    const reactionTime = Date.now() - gameState.roundStartTime;
    const correctAnswer = gameState.currentRule.check(
      gameState.currentNumber,
      gameState.currentLetter
    );
    const isCorrect = answer === correctAnswer;

    setGameState((prev) => ({
      ...prev,
      phase: 'feedback',
      isCorrect,
      score: isCorrect ? prev.score + 10 : prev.score,
      streak: isCorrect ? prev.streak + 1 : 0,
      bestStreak: isCorrect
        ? Math.max(prev.bestStreak, prev.streak + 1)
        : prev.bestStreak,
      correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
      totalAnswers: prev.totalAnswers + 1,
      reactionTimes: isCorrect ? [...prev.reactionTimes, reactionTime] : prev.reactionTimes,
    }));

    // Move to next round after brief feedback
    setTimeout(() => {
      if (gameState.timeRemaining > 0) {
        startNewRound();
        setGameState((prev) => ({ ...prev, phase: 'playing' }));
      }
    }, 400);
  }, [gameState, startNewRound]);

  // Game timer
  useEffect(() => {
    if (gameState.phase !== 'playing') {return;}

    const interval = setInterval(() => {
      setGameState((prev) => {
        const newTime = prev.timeRemaining - 1;
        if (newTime <= 0) {
          return { ...prev, phase: 'results', timeRemaining: 0 };
        }
        return { ...prev, timeRemaining: newTime };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.phase]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState.phase !== 'playing') {return;}
      
      if (e.key === 'ArrowLeft') {
        handleAnswer(false);
      } else if (e.key === 'ArrowRight') {
        handleAnswer(true);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.phase, handleAnswer]);

  // Calculate stats
  const accuracy = gameState.totalAnswers > 0
    ? Math.round((gameState.correctAnswers / gameState.totalAnswers) * 100)
    : 0;
  const avgReactionTime = gameState.reactionTimes.length > 0
    ? Math.round(
        gameState.reactionTimes.reduce((a, b) => a + b, 0) / gameState.reactionTimes.length
      )
    : 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center gap-4 shadow-lg">
        <Link href="/games">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
        </Link>
        <h1 className="text-2xl font-bold tracking-wider">REFOCUS</h1>
        {gameState.phase === 'playing' && (
          <div className="ml-auto flex items-center gap-4">
            <div className="text-sm bg-white/10 px-3 py-1 rounded-full">
              <span className="opacity-80">Time:</span>{' '}
              <span className="font-bold">{gameState.timeRemaining}s</span>
            </div>
            <div className="text-sm bg-white/10 px-3 py-1 rounded-full">
              <span className="opacity-80">Score:</span>{' '}
              <span className="font-bold">{gameState.score}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        <AnimatePresence mode="wait">
          {/* Start Screen */}
          {gameState.phase === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-8 max-w-md"
            >
              <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-foreground mb-4">Refocus</h2>
                <p className="text-muted-foreground text-lg mb-6">
                  Test your quick thinking and mental flexibility! Answer questions about
                  letter-number pairs as fast as you can.
                </p>
                <div className="space-y-2 text-left text-muted-foreground text-sm">
                  <p>• Answer YES or NO based on the rule shown</p>
                  <p>• Rules change every few rounds</p>
                  <p>• You have 60 seconds to score as high as possible</p>
                  <p>• Use arrow keys: ← NO, → YES</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="w-full px-12 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-full font-bold text-xl shadow-lg transition-all"
              >
                PLAY GAME
              </motion.button>
            </motion.div>
          )}

          {/* Playing Screen */}
          {(gameState.phase === 'playing' || gameState.phase === 'feedback') && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-lg space-y-6"
            >
              {/* Rule Display */}
              <motion.div
                key={gameState.currentRule.id}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center shadow-lg"
              >
                <p className="text-foreground text-xl font-semibold">
                  {gameState.currentRule.question}
                </p>
              </motion.div>

              {/* Stimulus Card */}
              <motion.div
                animate={{
                  scale: gameState.phase === 'feedback'
                    ? gameState.isCorrect
                      ? [1, 1.05, 1]
                      : [1, 0.95, 1]
                    : 1,
                }}
                transition={{ duration: 0.3 }}
                className={`bg-card rounded-2xl p-12 text-center shadow-2xl border-4 transition-colors ${
                  gameState.phase === 'feedback'
                    ? gameState.isCorrect
                      ? 'border-green-500'
                      : 'border-red-500'
                    : 'border-primary'
                }`}
              >
                <div className="text-8xl font-bold text-accent tracking-wider">
                  {gameState.currentStimulus}
                </div>
              </motion.div>

              {/* Streak Indicator */}
              {gameState.streak > 2 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    <Zap className="w-4 h-4" />
                    {gameState.streak} Streak!
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Results Screen */}
          {gameState.phase === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md"
            >
              <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-8">
                  <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                  <h2 className="text-4xl font-bold text-foreground mb-2">Game Over!</h2>
                  <p className="text-muted-foreground">Here's how you did</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex justify-between items-center">
                    <span className="text-muted-foreground">Final Score</span>
                    <span className="text-3xl font-bold text-accent">{gameState.score}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-xl p-4 text-center">
                      <div className="text-muted-foreground text-sm mb-1">Accuracy</div>
                      <div className="text-2xl font-bold text-green-500">{accuracy}%</div>
                    </div>
                    <div className="bg-card border border-border rounded-xl p-4 text-center">
                      <div className="text-muted-foreground text-sm mb-1">Best Streak</div>
                      <div className="text-2xl font-bold text-yellow-500">
                        {gameState.bestStreak}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-xl p-4 text-center">
                      <div className="text-muted-foreground text-sm mb-1">Correct</div>
                      <div className="text-xl font-bold text-foreground">
                        {gameState.correctAnswers}/{gameState.totalAnswers}
                      </div>
                    </div>
                    <div className="bg-card border border-border rounded-xl p-4 text-center">
                      <div className="text-muted-foreground text-sm mb-1">Avg Time</div>
                      <div className="text-xl font-bold text-foreground">{avgReactionTime}ms</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={startGame}
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-bold text-lg shadow-lg transition-all"
                  >
                    Play Again
                  </motion.button>
                  <Link href="/games">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-8 py-4 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-xl font-bold text-lg transition-colors"
                    >
                      Back to Games
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Answer Buttons */}
      {(gameState.phase === 'playing' || gameState.phase === 'feedback') && (
        <div className="fixed bottom-0 left-0 right-0">
          {/* Instruction Hint */}
          <div className="bg-card border border-border mx-4 mb-2 rounded-2xl p-4 shadow-lg">
            <p className="text-muted-foreground text-sm text-center">
              Determine if the {gameState.currentRule.question.toLowerCase().replace('?', '')}...
            </p>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(false)}
              disabled={gameState.phase === 'feedback'}
              className="bg-blue-600 hover:bg-blue-700 text-white py-8 text-3xl font-bold disabled:opacity-50 transition-colors"
            >
              NO
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(true)}
              disabled={gameState.phase === 'feedback'}
              className="bg-green-600 hover:bg-green-700 text-white py-8 text-3xl font-bold disabled:opacity-50 transition-colors"
            >
              YES
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
