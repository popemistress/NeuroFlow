import { useState, useEffect, useCallback, useRef } from 'react';

export interface ColorWord {
  text: string;
  color: string;
  isMatch: boolean;
}

export interface GameState {
  currentWord: ColorWord | null;
  score: number;
  totalRounds: number;
  correctAnswers: number;
  phase: 'idle' | 'playing' | 'complete';
  timeRemaining: number;
  roundStartTime: number;
  reactionTimes: number[];
  difficulty: 'easy' | 'medium' | 'hard';
  colorBlindMode: boolean;
}

const COLORS = [
  { name: 'RED', value: '#EF4444', pattern: 'stripes' },
  { name: 'BLUE', value: '#3B82F6', pattern: 'dots' },
  { name: 'GREEN', value: '#10B981', pattern: 'grid' },
  { name: 'YELLOW', value: '#F59E0B', pattern: 'waves' },
  { name: 'PURPLE', value: '#A855F7', pattern: 'circles' },
  { name: 'ORANGE', value: '#F97316', pattern: 'diagonal' },
];

const DIFFICULTY_SETTINGS = {
  easy: { timePerRound: 3000, totalRounds: 20 },
  medium: { timePerRound: 2000, totalRounds: 30 },
  hard: { timePerRound: 1500, totalRounds: 40 },
};

export function useColorBlindEngine() {
  const [gameState, setGameState] = useState<GameState>({
    currentWord: null,
    score: 0,
    totalRounds: 0,
    correctAnswers: 0,
    phase: 'idle',
    timeRemaining: 3000,
    roundStartTime: 0,
    reactionTimes: [],
    difficulty: 'easy',
    colorBlindMode: false,
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const roundTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Generate a new color word
  const generateColorWord = useCallback((): ColorWord => {
    const shouldMatch = Math.random() < 0.50; // 50% chance of matching
    
    const textColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    let inkColor: typeof COLORS[0];
    
    if (shouldMatch) {
      // Make them match
      inkColor = textColor;
    } else {
      // Make them different
      do {
        inkColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      } while (inkColor.name === textColor.name);
    }
    
    return {
      text: textColor.name,
      color: inkColor.value,
      isMatch: textColor.name === inkColor.name,
    };
  }, []);

  // Start a new round
  const startNewRound = useCallback(() => {
    const newWord = generateColorWord();
    const settings = DIFFICULTY_SETTINGS[gameState.difficulty];
    
    setGameState(prev => ({
      ...prev,
      currentWord: newWord,
      timeRemaining: settings.timePerRound,
      roundStartTime: Date.now(),
    }));

    // Auto-advance after time limit
    if (roundTimerRef.current) {clearTimeout(roundTimerRef.current);}
    roundTimerRef.current = setTimeout(() => {
      handleAnswer(false); // Wrong answer if time runs out
    }, settings.timePerRound);
  }, [gameState.difficulty, generateColorWord]);

  // Handle player answer
  const handleAnswer = useCallback((playerSaysMatch: boolean) => {
    if (!gameState.currentWord || gameState.phase !== 'playing') {return;}

    const isCorrect = playerSaysMatch === gameState.currentWord.isMatch;
    const reactionTime = Date.now() - gameState.roundStartTime;

    setGameState(prev => {
      const newTotalRounds = prev.totalRounds + 1;
      const newCorrectAnswers = isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers;
      const newScore = isCorrect ? prev.score + 10 : prev.score;
      const newReactionTimes = isCorrect ? [...prev.reactionTimes, reactionTime] : prev.reactionTimes;

      const settings = DIFFICULTY_SETTINGS[prev.difficulty];
      const isComplete = newTotalRounds >= settings.totalRounds;

      return {
        ...prev,
        score: newScore,
        totalRounds: newTotalRounds,
        correctAnswers: newCorrectAnswers,
        reactionTimes: newReactionTimes,
        phase: isComplete ? 'complete' : 'playing',
      };
    });

    // Clear round timer
    if (roundTimerRef.current) {
      clearTimeout(roundTimerRef.current);
      roundTimerRef.current = null;
    }

    // Start next round if not complete
    const settings = DIFFICULTY_SETTINGS[gameState.difficulty];
    if (gameState.totalRounds + 1 < settings.totalRounds) {
      setTimeout(() => {
        startNewRound();
      }, 500);
    }

    return isCorrect;
  }, [gameState, startNewRound]);

  // Start game
  const startGame = useCallback((difficulty: 'easy' | 'medium' | 'hard' = 'easy') => {
    setGameState(prev => ({
      ...prev,
      phase: 'playing',
      score: 0,
      totalRounds: 0,
      correctAnswers: 0,
      reactionTimes: [],
      difficulty,
    }));
  }, []);

  // Toggle color blind mode
  const toggleColorBlindMode = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      colorBlindMode: !prev.colorBlindMode,
    }));
  }, []);

  // Start first round when game starts
  useEffect(() => {
    if (gameState.phase === 'playing' && gameState.totalRounds === 0) {
      startNewRound();
    }
  }, [gameState.phase, gameState.totalRounds, startNewRound]);

  // Cleanup timers
  useEffect(() => {
    return () => {
      if (timerRef.current) {clearTimeout(timerRef.current);}
      if (roundTimerRef.current) {clearTimeout(roundTimerRef.current);}
    };
  }, []);

  // Calculate stats
  const accuracy = gameState.totalRounds > 0 
    ? (gameState.correctAnswers / gameState.totalRounds) * 100 
    : 0;

  const averageReactionTime = gameState.reactionTimes.length > 0
    ? gameState.reactionTimes.reduce((a, b) => a + b, 0) / gameState.reactionTimes.length
    : 0;

  return {
    gameState,
    startGame,
    handleAnswer,
    toggleColorBlindMode,
    accuracy,
    averageReactionTime,
    colors: COLORS,
  };
}
