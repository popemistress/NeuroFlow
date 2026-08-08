"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Play, RotateCcw, Check, Trophy, ArrowLeft, Grid3x3 } from "lucide-react";
import Link from "next/link";
import { useSession } from '@/hooks/use-session';

// Color palette based on the uploaded image
const COLORS = [
  { id: "purple", value: "#9B7EBD", name: "Purple" },
  { id: "blue", value: "#4A9FD8", name: "Blue" },
  { id: "green", value: "#7CB342", name: "Green" },
  { id: "yellow", value: "#FDD835", name: "Yellow" },
  { id: "orange", value: "#FF8A50", name: "Orange" },
  { id: "empty", value: "transparent", name: "Empty" },
];

type CellColor = string;
type Grid = CellColor[][];

interface GameState {
  phase: "start" | "memorize" | "recreate" | "feedback";
  level: number;
  score: number;
  targetPattern: Grid;
  playerPattern: Grid;
  gridSize: number;
  memorizeTime: number;
  selectedColor: string;
  feedback: string;
  mistakes: number;
  timeElapsed: number;
  successfulAttempts: number;
  currentStreak: number;
  bestStreak: number;
  totalAttempts: number;
}

const TOTAL_LEVELS = 10;

export default function PuzzleBloxGame() {
  const { data: session } = useSession();
  const [gameState, setGameState] = useState<GameState>({
    phase: "start",
    level: 1,
    score: 0,
    targetPattern: [],
    playerPattern: [],
    gridSize: 4,
    memorizeTime: 3,
    selectedColor: COLORS[0].id,
    feedback: "",
    mistakes: 0,
    timeElapsed: 0,
    successfulAttempts: 0,
    currentStreak: 0,
    bestStreak: 0,
    totalAttempts: 0,
  });

  const [countdown, setCountdown] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);

  // Load progress on mount
  useEffect(() => {
    const loadProgress = async () => {
      if (session?.user) {
        try {
          const response = await fetch('/api/games/progress?game=puzzle-blox');
          if (response.ok) {
            const data = await response.json();
            if (data.level > 1) {
              setGameState(prev => ({
                ...prev,
                level: data.level || 1,
                score: data.score || 0,
                currentStreak: data.streak || 0,
                bestStreak: data.data?.bestStreak || 0,
                totalAttempts: data.data?.totalAttempts || 0,
              }));
            }
          }
        } catch (error) {
          console.error('Failed to load progress:', error);
        }
      }
    };
    loadProgress();
  }, [session]);

  // Save progress
  const saveProgress = async () => {
    if (session?.user) {
      try {
        await fetch('/api/games/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            game: 'puzzle-blox',
            level: gameState.level,
            score: gameState.score,
            streak: gameState.currentStreak,
            data: {
              bestStreak: gameState.bestStreak,
              totalAttempts: gameState.totalAttempts,
            },
          }),
        });
      } catch (error) {
        console.error('Failed to save progress:', error);
      }
    }
  };

  // Generate a random pattern based on level difficulty
  const generatePattern = useCallback((level: number): { pattern: Grid; size: number; time: number } => {
    let size = 4;
    let colorCount = 3;
    let memorizeTime = 3;
    let fillPercentage = 0.3;

    // Increase difficulty with levels (4x4 → 10x10)
    if (level === 1) {
      size = 4;
      colorCount = 3;
      memorizeTime = 3;
      fillPercentage = 0.25;
    } else if (level === 2) {
      size = 5;
      colorCount = 3;
      memorizeTime = 3;
      fillPercentage = 0.3;
    } else if (level === 3) {
      size = 5;
      colorCount = 4;
      memorizeTime = 2.5;
      fillPercentage = 0.35;
    } else if (level === 4) {
      size = 6;
      colorCount = 4;
      memorizeTime = 2.5;
      fillPercentage = 0.35;
    } else if (level === 5) {
      size = 6;
      colorCount = 4;
      memorizeTime = 2;
      fillPercentage = 0.4;
    } else if (level === 6) {
      size = 7;
      colorCount = 4;
      memorizeTime = 2;
      fillPercentage = 0.4;
    } else if (level === 7) {
      size = 8;
      colorCount = 5;
      memorizeTime = 2;
      fillPercentage = 0.45;
    } else if (level === 8) {
      size = 8;
      colorCount = 5;
      memorizeTime = 1.5;
      fillPercentage = 0.45;
    } else if (level === 9) {
      size = 9;
      colorCount = 5;
      memorizeTime = 1.5;
      fillPercentage = 0.5;
    } else {
      size = 10;
      colorCount = 5;
      memorizeTime = 1.5;
      fillPercentage = 0.5;
    }

    const pattern: Grid = Array(size)
      .fill(null)
      .map(() => Array(size).fill("empty"));

    const availableColors = COLORS.slice(0, colorCount);
    const totalCells = size * size;
    const cellsToFill = Math.floor(totalCells * fillPercentage);

    // Randomly fill cells
    let filled = 0;
    while (filled < cellsToFill) {
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);

      if (pattern[row][col] === "empty") {
        const randomColor = availableColors[Math.floor(Math.random() * availableColors.length)];
        pattern[row][col] = randomColor.id;
        filled++;
      }
    }

    return { pattern, size, time: memorizeTime };
  }, []);

  // Start a new level
  const startLevel = useCallback(() => {
    const { pattern, size, time } = generatePattern(gameState.level);
    const emptyPattern = Array(size)
      .fill(null)
      .map(() => Array(size).fill("empty"));

    setGameState((prev) => ({
      ...prev,
      phase: "memorize",
      targetPattern: pattern,
      playerPattern: emptyPattern,
      gridSize: size,
      memorizeTime: time,
      feedback: "",
      mistakes: 0,
    }));

    setCountdown(time);
    setStartTime(Date.now());
  }, [gameState.level, generatePattern]);

  // Handle memorization countdown
  useEffect(() => {
    if (gameState.phase === "memorize" && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => Math.max(0, prev - 0.1));
      }, 100);
      return () => clearTimeout(timer);
    } else if (gameState.phase === "memorize" && countdown <= 0) {
      setGameState((prev) => ({ ...prev, phase: "recreate" }));
    }
  }, [gameState.phase, countdown]);

  // Track time elapsed during recreation
  useEffect(() => {
    if (gameState.phase === "recreate") {
      const interval = setInterval(() => {
        setGameState((prev) => ({
          ...prev,
          timeElapsed: Math.floor((Date.now() - startTime) / 1000),
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState.phase, startTime]);

  // Handle cell click during recreation
  const handleCellClick = (row: number, col: number) => {
    if (gameState.phase !== "recreate") {return;}

    setGameState((prev) => {
      const newPattern = prev.playerPattern.map((r) => [...r]);
      newPattern[row][col] = prev.selectedColor;
      return { ...prev, playerPattern: newPattern };
    });
  };

  // Check the player's answer
  const checkAnswer = () => {
    let mistakes = 0;
    const { targetPattern, playerPattern, gridSize } = gameState;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (targetPattern[i][j] !== playerPattern[i][j]) {
          mistakes++;
        }
      }
    }

    const totalCells = gridSize * gridSize;
    const accuracy = ((totalCells - mistakes) / totalCells) * 100;
    const timeBonus = Math.max(0, 100 - gameState.timeElapsed * 2);
    const levelScore = Math.floor(accuracy * 10 + timeBonus);
    
    // Consider it successful if mistakes are 0 (perfect match)
    const isSuccess = mistakes === 0;
    const newSuccessfulAttempts = isSuccess ? gameState.successfulAttempts + 1 : gameState.successfulAttempts;
    const newCurrentStreak = isSuccess ? gameState.currentStreak + 1 : 0;
    const newBestStreak = Math.max(gameState.bestStreak, newCurrentStreak);
    const newTotalAttempts = gameState.totalAttempts + 1;

    let feedback = "";
    if (mistakes === 0) {
      feedback = `🎉 Perfect Match! ${newSuccessfulAttempts}/3 successes`;
    } else if (mistakes <= 2) {
      feedback = `✨ Almost Perfect! ${mistakes} block${mistakes > 1 ? "s" : ""} off`;
    } else if (mistakes <= 5) {
      feedback = `👍 Good Try! ${mistakes} blocks off`;
    } else {
      feedback = `💪 Keep Practicing! ${mistakes} blocks off`;
    }

    setGameState((prev) => ({
      ...prev,
      phase: "feedback",
      feedback,
      mistakes,
      score: prev.score + (mistakes === 0 ? levelScore : Math.floor(levelScore * 0.5)),
      successfulAttempts: newSuccessfulAttempts,
      currentStreak: newCurrentStreak,
      bestStreak: newBestStreak,
      totalAttempts: newTotalAttempts,
    }));
  };

  // Move to next level (only if 3 successes achieved)
  const nextLevel = () => {
    if (gameState.successfulAttempts >= 3 && gameState.level < TOTAL_LEVELS) {
      setGameState((prev) => ({
        ...prev,
        level: prev.level + 1,
        phase: "start",
        timeElapsed: 0,
        successfulAttempts: 0, // Reset for next level
      }));
      saveProgress();
    } else if (gameState.level >= TOTAL_LEVELS) {
      // Game complete
      setGameState((prev) => ({
        ...prev,
        phase: "start",
        feedback: "🏆 Congratulations! You completed all levels!",
      }));
      saveProgress();
    }
  };
  
  // Continue current level (retry)
  const continueLevel = () => {
    setGameState((prev) => ({
      ...prev,
      phase: "start",
      timeElapsed: 0,
    }));
  };

  // Restart game
  const restartGame = () => {
    setGameState({
      phase: "start",
      level: 1,
      score: 0,
      targetPattern: [],
      playerPattern: [],
      gridSize: 4,
      memorizeTime: 3,
      selectedColor: COLORS[0].id,
      feedback: "",
      mistakes: 0,
      timeElapsed: 0,
      successfulAttempts: 0,
      currentStreak: 0,
      bestStreak: 0,
      totalAttempts: 0,
    });
    setCountdown(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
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

          {gameState.phase !== "start" && (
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
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Puzzle Blox
          </h1>
          <p className="text-muted-foreground">Memory Pattern Challenge</p>
        </motion.div>

        {/* Game Stats */}
        {gameState.phase !== "start" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-5 gap-3 mb-6"
          >
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Level</div>
              <div className="text-xl font-bold text-primary">
                {gameState.level}/{TOTAL_LEVELS}
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Progress</div>
              <div className="text-xl font-bold text-green-500">
                {gameState.successfulAttempts}/3
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Streak</div>
              <div className="text-xl font-bold text-orange-500">
                {gameState.currentStreak}
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Best</div>
              <div className="text-xl font-bold text-purple-500">
                {gameState.bestStreak}
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">Score</div>
              <div className="text-xl font-bold text-accent">{gameState.score}</div>
            </div>
          </motion.div>
        )}

        {/* Level Progress */}
        {gameState.phase !== "start" && (
          <div className="mb-6 space-y-3">
            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Level Progress</span>
                <span>{gameState.level} / {TOTAL_LEVELS}</span>
              </div>
              <Progress
                value={(gameState.level / TOTAL_LEVELS) * 100}
                className="h-3"
              />
            </div>
            
            {/* Success Indicators */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs text-muted-foreground">Level Completion:</span>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm ${
                    gameState.successfulAttempts >= i
                      ? "bg-green-500 border-green-600 text-white"
                      : "bg-card border-border text-muted-foreground"
                  }`}
                >
                  {gameState.successfulAttempts >= i ? "✓" : i}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Start Screen */}
        {gameState.phase === "start" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="bg-card border border-border rounded-2xl p-8 max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Grid3x3 className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-center">
                {gameState.level === 1 ? "Ready to Start?" : `Level ${gameState.level}`}
              </h2>
              <p className="text-muted-foreground mb-6 text-center">
                Memorize the pattern, then recreate it from memory!
              </p>
              {gameState.feedback && (
                <p className="text-xl text-accent mb-4 text-center">{gameState.feedback}</p>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startLevel}
                className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg"
              >
                <Play className="inline mr-2 h-5 w-5" />
                Start Level {gameState.level}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Memorize Phase */}
        {gameState.phase === "memorize" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Memorize This Pattern!</h2>
              <motion.p
                key={countdown}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-4xl font-bold text-accent"
              >
                {Math.ceil(countdown)}s
              </motion.p>
            </div>

            <div className="flex justify-center">
              <div
                className="grid gap-1 p-4 bg-card border border-border rounded-lg"
                style={{
                  gridTemplateColumns: `repeat(${gameState.gridSize}, minmax(0, 1fr))`,
                }}
              >
                {gameState.targetPattern.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <motion.div
                      key={`${rowIndex}-${colIndex}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: (rowIndex * gameState.gridSize + colIndex) * 0.01 }}
                      className="rounded-sm border-2 border-border"
                      style={{
                        backgroundColor:
                          COLORS.find((c) => c.id === cell)?.value || "transparent",
                        width: gameState.gridSize <= 6 ? "60px" : gameState.gridSize <= 8 ? "45px" : "35px",
                        height: gameState.gridSize <= 6 ? "60px" : gameState.gridSize <= 8 ? "45px" : "35px",
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Recreate Phase */}
        {gameState.phase === "recreate" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Recreate the Pattern</h2>
              <p className="text-muted-foreground">Click cells to place colored blocks</p>
            </div>

            {/* Color Palette */}
            <div className="flex justify-center gap-3 flex-wrap">
              {COLORS.filter((c) => c.id !== "empty").map((color) => (
                <motion.button
                  key={color.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    setGameState((prev) => ({ ...prev, selectedColor: color.id }))
                  }
                  className={`w-16 h-16 rounded-lg border-4 transition-all ${
                    gameState.selectedColor === color.id
                      ? "border-primary shadow-lg shadow-primary/50"
                      : "border-border"
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setGameState((prev) => ({ ...prev, selectedColor: "empty" }))
                }
                className={`w-16 h-16 rounded-lg border-4 transition-all bg-card ${
                  gameState.selectedColor === "empty"
                    ? "border-primary shadow-lg shadow-primary/50"
                    : "border-border"
                }`}
                title="Eraser"
              >
                <span className="text-foreground text-2xl">✕</span>
              </motion.button>
            </div>

            {/* Player Grid */}
            <div className="flex justify-center">
              <div
                className="grid gap-1 p-4 bg-card border border-border rounded-lg"
                style={{
                  gridTemplateColumns: `repeat(${gameState.gridSize}, minmax(0, 1fr))`,
                }}
              >
                {gameState.playerPattern.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <motion.button
                      key={`${rowIndex}-${colIndex}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCellClick(rowIndex, colIndex)}
                      className="rounded-sm border-2 border-border cursor-pointer hover:border-primary/50 transition-all"
                      style={{
                        backgroundColor:
                          COLORS.find((c) => c.id === cell)?.value || "transparent",
                        width: gameState.gridSize <= 6 ? "60px" : gameState.gridSize <= 8 ? "45px" : "35px",
                        height: gameState.gridSize <= 6 ? "60px" : gameState.gridSize <= 8 ? "45px" : "35px",
                      }}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Check Button */}
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={checkAnswer}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-bold text-lg shadow-lg"
              >
                <Check className="inline mr-2 h-5 w-5" />
                Check Answer
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Feedback Phase */}
        {gameState.phase === "feedback" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-card border border-border rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold mb-4">{gameState.feedback}</h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-muted-foreground text-sm">Mistakes</p>
                    <p className="text-2xl font-bold text-foreground">{gameState.mistakes}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Time</p>
                    <p className="text-2xl font-bold text-foreground">{gameState.timeElapsed}s</p>
                  </div>
                </div>
              </div>

              {/* Show both patterns for comparison */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-foreground text-center mb-2 font-semibold">Target</h3>
                  <div
                    className="grid gap-1 p-2 bg-background rounded-lg mx-auto border border-border"
                    style={{
                      gridTemplateColumns: `repeat(${gameState.gridSize}, minmax(0, 1fr))`,
                      width: "fit-content",
                    }}
                  >
                    {gameState.targetPattern.map((row, rowIndex) =>
                      row.map((cell, colIndex) => (
                        <div
                          key={`target-${rowIndex}-${colIndex}`}
                          className="rounded-sm border border-border"
                          style={{
                            backgroundColor:
                              COLORS.find((c) => c.id === cell)?.value || "transparent",
                            width: "30px",
                            height: "30px",
                          }}
                        />
                      ))
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="text-foreground text-center mb-2 font-semibold">Your Answer</h3>
                  <div
                    className="grid gap-1 p-2 bg-background rounded-lg mx-auto border border-border"
                    style={{
                      gridTemplateColumns: `repeat(${gameState.gridSize}, minmax(0, 1fr))`,
                      width: "fit-content",
                    }}
                  >
                    {gameState.playerPattern.map((row, rowIndex) =>
                      row.map((cell, colIndex) => {
                        const isCorrect =
                          gameState.targetPattern[rowIndex][colIndex] === cell;
                        return (
                          <div
                            key={`player-${rowIndex}-${colIndex}`}
                            className={`rounded-sm border-2 ${
                              isCorrect ? "border-green-500" : "border-red-500"
                            }`}
                            style={{
                              backgroundColor:
                                COLORS.find((c) => c.id === cell)?.value || "transparent",
                              width: "30px",
                              height: "30px",
                            }}
                          />
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* Progress Message */}
              {gameState.successfulAttempts < 3 && gameState.level < TOTAL_LEVELS && (
                <div className="text-center mb-4 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Complete <strong className="text-primary">{3 - gameState.successfulAttempts} more perfect match{3 - gameState.successfulAttempts > 1 ? 'es' : ''}</strong> to unlock the next level!
                  </p>
                </div>
              )}
              
              {gameState.successfulAttempts >= 3 && gameState.level < TOTAL_LEVELS && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center mb-4 p-4 bg-green-500/20 border-2 border-green-500 rounded-lg"
                >
                  <p className="text-lg font-bold text-green-600">
                    🎉 Level Complete! Ready for the next challenge?
                  </p>
                </motion.div>
              )}

              <div className="flex gap-4 justify-center">
                {gameState.successfulAttempts >= 3 && gameState.level < TOTAL_LEVELS ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={nextLevel}
                    className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg"
                  >
                    Next Level →
                  </motion.button>
                ) : gameState.level >= TOTAL_LEVELS ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={restartGame}
                    className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-lg shadow-lg"
                  >
                    <Trophy className="inline mr-2 h-5 w-5" />
                    Play Again
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={continueLevel}
                    className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold text-lg shadow-lg"
                  >
                    Try Again
                  </motion.button>
                )}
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
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
