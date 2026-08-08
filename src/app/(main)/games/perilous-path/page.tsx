'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from '@/hooks/use-session';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  Play,
  RotateCcw,
  Trophy,
  Star,
  Clock,
  Zap,
  Award,
  TrendingUp,
  Volume2,
  VolumeX,
  Target,
  AlertCircle,
} from 'lucide-react';
import Grid from '@/components/games/Grid';
import GameSummary from '@/components/games/GameSummary';
import RankDisplay from '@/components/games/RankDisplay';
import PromotionAnimation from '@/components/games/PromotionAnimation';
import { UserRank, calculateRank } from '@/lib/ranks';
import {
  Position,
  GameSetup,
  generateGameSetup,
  validateUserPath,
  calculateScore,
  getNextLevelConfig,
  getAdaptiveGridSize,
  MAX_ROUNDS,
} from '@/lib/gameLogic';

type GamePhase = 'idle' | 'preview' | 'ballsAppearing' | 'playing' | 'success' | 'failure' | 'complete';

export default function PerilousPathGame() {
  const { data: session } = useSession();
  const router = useRouter();
  const [gamePhase, setGamePhase] = useState<GamePhase>('idle');
  const [currentRound, setCurrentRound] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [roundScores, setRoundScores] = useState<number[]>([]);
  const [successfulRounds, setSuccessfulRounds] = useState(0);
  const [gridSize, setGridSize] = useState(4);
  const [obstacleCount, setObstacleCount] = useState(4);
  const [gameSetup, setGameSetup] = useState<GameSetup | null>(null);
  const [userPath, setUserPath] = useState<Position[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(50);
  const [maxTime, setMaxTime] = useState(50);
  const [streak, setStreak] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [failureReason, setFailureReason] = useState<string>('');
  const [bestScore, setBestScore] = useState(0);
  const [userRank, setUserRank] = useState<any>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showFadedObstacles, setShowFadedObstacles] = useState(false);
  const [userStats, setUserStats] = useState<any>(null);
  const [maxGridSize, setMaxGridSize] = useState(6);
  const [currentUserRank, setCurrentUserRank] = useState<UserRank | null>(null);
  const [showPromotion, setShowPromotion] = useState(false);
  const [promotionData, setPromotionData] = useState<any>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const sessionId = useRef(Date.now().toString());

  // Sound effects
  const playSound = useCallback((type: 'draw' | 'success' | 'fail' | 'complete') => {
    if (!soundEnabled) {return;}
    
    let audioFile = '';
    
    switch (type) {
      case 'draw':
        audioFile = '/sounds/clickon tile.wav';
        break;
      case 'success':
        audioFile = '/sounds/lvl completion.wav';
        break;
      case 'fail':
        audioFile = '/sounds/lvl lost.wav';
        break;
      case 'complete':
        // Determine if player achieved 70% or greater
        const successRate = (successfulRounds / currentRound) * 100;
        audioFile = successRate >= 70 ? '/sounds/lvl completion.wav' : '/sounds/lvl lost.wav';
        break;
    }
    
    const audio = new Audio(audioFile);
    audio.volume = 0.5;
    audio.play().catch(err => console.log('Audio play failed:', err));
  }, [soundEnabled, successfulRounds, currentRound]);

  // Fetch user's best score and leaderboard
  const fetchUserStats = useCallback(async () => {
    if (!session?.user) {return;}
    
    try {
      const [statsRes, leaderboardRes] = await Promise.all([
        fetch('/api/games/session?gameId=perilous-path'),
        fetch('/api/games/leaderboard?gameId=perilous-path&limit=10'),
      ]);
      
      const statsData = await statsRes.json();
      const leaderboardData = await leaderboardRes.json();
      
      if (statsData.success && statsData.stats) {
        setBestScore(statsData.stats.bestScore || 0);
        setUserStats(statsData.stats);
        
        // Calculate adaptive grid size
        const gamesCompleted = statsData.stats.gamesCompleted || 0;
        const lastSuccessRate = statsData.stats.lastSuccessRate || 0;
        const adaptiveSize = getAdaptiveGridSize(gamesCompleted, lastSuccessRate);
        setMaxGridSize(adaptiveSize);
        
        // Set current rank
        if (statsData.stats.currentRank) {
          setCurrentUserRank(statsData.stats.currentRank);
        } else {
          // Calculate initial rank
          const totalWins = statsData.stats.totalWins || 0;
          const overallWinRate = statsData.stats.overallWinRate || 0;
          const rank = calculateRank(totalWins, overallWinRate);
          setCurrentUserRank(rank);
        }
      }
      
      if (leaderboardData.success) {
        setLeaderboard(leaderboardData.leaderboard);
        setUserRank(leaderboardData.userRank);
      }
    } catch (error) {
      console.error('Failed to fetch user stats:', error);
    }
  }, [session]);

  useEffect(() => {
    fetchUserStats();
    loadProgress();
  }, [fetchUserStats]);

  // Load saved progress
  const loadProgress = async () => {
    if (!session?.user) {return;}
    
    try {
      const response = await fetch('/api/games/progress?game=perilous-path');
      if (response.ok) {
        const data = await response.json();
        if (data.round > 1) {
          // Resume from saved progress
          setCurrentRound(data.round);
          setTotalScore(data.score || 0);
          setSuccessfulRounds(data.data?.successfulRounds || 0);
          setStreak(data.streak || 0);
          setRoundScores(data.data?.roundScores || []);
        }
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (gamePhase === 'playing' && timeRemaining > 0 && !isPaused) {
      timerRef.current = setTimeout(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (gamePhase === 'playing' && timeRemaining === 0 && !isPaused) {
      handleFailure('Time ran out!');
    }
    
    return () => {
      if (timerRef.current) {clearTimeout(timerRef.current);}
    };
  }, [gamePhase, timeRemaining, isPaused]);

  // Start new round
  const startRound = () => {
    const config = getNextLevelConfig(currentRound, maxGridSize);
    setGridSize(config.gridSize);
    setObstacleCount(config.obstacleCount);
    setMaxTime(config.timeLimit);
    setTimeRemaining(config.timeLimit);
    
    const setup = generateGameSetup(config.gridSize, config.obstacleCount);
    setGameSetup(setup);
    setUserPath([]);
    setFailureReason('');
    setShowFadedObstacles(false);
    setGamePhase('preview');
    
    // After 2 seconds, hide obstacles and show balls
    setTimeout(() => {
      setGamePhase('ballsAppearing');
      // After 0.5 seconds, allow playing
      setTimeout(() => {
        setGamePhase('playing');
      }, 500);
    }, 2000);
  };

  // Start new game
  const startGame = () => {
    setCurrentRound(1);
    setTotalScore(0);
    setRoundScores([]);
    setSuccessfulRounds(0);
    setStreak(0);
    sessionId.current = Date.now().toString();
    startRound();
  };

  // Handle mouse down on tile
  const handleTileMouseDown = (position: Position) => {
    if (gamePhase !== 'playing' || !gameSetup) {return;}
    
    if (position.row === gameSetup.startBall.row && position.col === gameSetup.startBall.col) {
      setIsDrawing(true);
      setUserPath([position]);
      playSound('draw');
    }
  };

  // Handle mouse enter on tile
  const handleTileMouseEnter = (position: Position) => {
    if (!isDrawing || gamePhase !== 'playing' || !gameSetup) {return;}
    
    if (userPath.length > 0) {
      const lastPos = userPath[userPath.length - 1];
      const rowDiff = Math.abs(position.row - lastPos.row);
      const colDiff = Math.abs(position.col - lastPos.col);
      
      if ((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)) {
        if (!userPath.some(p => p.row === position.row && p.col === position.col)) {
          const newPath = [...userPath, position];
          setUserPath(newPath);
          playSound('draw');
          
          // Check if hit an obstacle
          const hitObstacle = gameSetup.obstacles.some(
            obs => obs.row === position.row && obs.col === position.col
          );
          
          if (hitObstacle) {
            // Hit obstacle - end turn immediately
            setIsDrawing(false);
            handleFailure('Hit an obstacle!');
            return;
          }
          
          // Check if reached end ball
          if (position.row === gameSetup.endBall.row && position.col === gameSetup.endBall.col) {
            setIsDrawing(false);
            validateAndFinish(newPath);
          }
        }
      }
    }
  };

  // Stop drawing
  useEffect(() => {
    const handleMouseUp = () => {
      if (isDrawing) {
        setIsDrawing(false);
      }
    };
    
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, [isDrawing]);

  // Validate and finish round
  const validateAndFinish = (path: Position[]) => {
    if (!gameSetup) {return;}
    
    const validation = validateUserPath(
      path,
      gameSetup.obstacles,
      gameSetup.startBall,
      gameSetup.endBall
    );
    
    if (validation.valid) {
      handleSuccess(path);
    } else {
      handleFailure(validation.reason || 'Invalid path');
    }
  };

  // Handle success
  const handleSuccess = async (path: Position[]) => {
    if (!gameSetup) {return;}
    
    playSound('complete');
    setGamePhase('success');
    setShowFadedObstacles(true); // Show faded obstacles briefly
    
    const earnedScore = calculateScore(
      currentRound,
      timeRemaining,
      maxTime,
      path.length,
      gameSetup.validPath.length
    );
    
    const newTotalScore = totalScore + earnedScore;
    const newRoundScores = [...roundScores, earnedScore];
    const newSuccessfulRounds = successfulRounds + 1;
    const newStreak = streak + 1;
    
    setTotalScore(newTotalScore);
    setRoundScores(newRoundScores);
    setSuccessfulRounds(newSuccessfulRounds);
    setStreak(newStreak);
    
    // Confetti
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF6D5A', '#ff8a75', '#ff4d35'],
    });
    
    // Save session progress and game progress
    if (session?.user) {
      try {
        const [sessionResponse, progressResponse] = await Promise.all([
          fetch('/api/games/session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sessionId: sessionId.current,
              gameId: 'perilous-path',
              totalScore: newTotalScore,
              roundsCompleted: currentRound,
              roundScores: newRoundScores,
              successfulRounds: newSuccessfulRounds,
              streak: newStreak,
              completed: currentRound === MAX_ROUNDS,
            }),
          }),
          fetch('/api/games/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              game: 'perilous-path',
              round: currentRound === MAX_ROUNDS ? 1 : currentRound + 1,
              score: newTotalScore,
              streak: newStreak,
              data: {
                successfulRounds: newSuccessfulRounds,
                roundScores: newRoundScores,
              },
            }),
          }),
        ]);
        
        const data = await sessionResponse.json();
        
        // Check for promotion
        if (data.promotion && currentRound === MAX_ROUNDS) {
          setPromotionData(data.promotion);
        }
      } catch (error) {
        console.error('Failed to save session:', error);
      }
    }
    
    // Check if game is complete
    if (currentRound === MAX_ROUNDS) {
      setTimeout(async () => {
        await fetchUserStats();
        
        // Show promotion animation if promoted
        if (promotionData) {
          setShowPromotion(true);
        } else {
          setGamePhase('complete');
        }
      }, 2000); // Show faded obstacles for 2 seconds
    } else {
      // Advance to next round after showing obstacles
      setTimeout(() => {
        setCurrentRound(currentRound + 1);
        startRound();
      }, 2000); // Show faded obstacles for 2 seconds
    }
  };

  // Handle failure
  const handleFailure = (reason: string) => {
    playSound('fail');
    setGamePhase('failure');
    setFailureReason(reason);
    setShowFadedObstacles(true); // Show faded obstacles to reveal mistakes
    setStreak(0);
    
    // Wait 3 seconds then move to next round
    setTimeout(() => {
      if (currentRound < MAX_ROUNDS) {
        setCurrentRound(currentRound + 1);
        startRound();
      } else {
        // Game complete
        setGamePhase('complete');
      }
    }, 3000);
  };

  // Retry round
  const retryRound = () => {
    startRound();
  };

  // Reset all progress
  const handleResetProgress = async () => {
    if (!session?.user) {return;}
    
    try {
      await fetch('/api/games/session?gameId=perilous-path', {
        method: 'DELETE',
      });
      
      setBestScore(0);
      setMaxGridSize(6);
      setShowResetConfirm(false);
      await fetchUserStats();
    } catch (error) {
      console.error('Failed to reset progress:', error);
    }
  };

  // Play again after completion
  const playAgain = () => {
    startGame();
  };

  // Back to menu
  const backToMenu = () => {
    router.push('/games');
  };

  // Show game summary
  if (gamePhase === 'complete') {
    return (
      <GameSummary
        totalScore={totalScore}
        roundScores={roundScores}
        userRank={userRank}
        bestScore={bestScore}
        isNewBest={totalScore > bestScore}
        onPlayAgain={playAgain}
        onBackToMenu={backToMenu}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-1 sm:mb-2">Path Hunter</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Round {currentRound} of {MAX_ROUNDS}</p>
          {maxGridSize > 6 && (
            <p className="text-xs sm:text-sm text-primary mt-1">
              Advanced Mode: Up to {maxGridSize}×{maxGridSize} grids unlocked!
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {/* Main Game Area */}
          <div className="lg:col-span-2">
            {/* Stats Bar */}
            <div className="bg-card backdrop-blur rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 mb-3 sm:mb-4 md:mb-6 border border-border shadow-sm">
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Round</div>
                    <div className="text-sm sm:text-lg md:text-xl font-bold text-foreground">{currentRound}/{MAX_ROUNDS}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Score</div>
                    <div className="text-sm sm:text-lg md:text-xl font-bold text-foreground truncate">{totalScore}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Time</div>
                    <div className={`text-sm sm:text-lg md:text-xl font-bold ${timeRemaining < 10 ? 'text-destructive' : 'text-foreground'}`}>
                      {timeRemaining}s
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Streak</div>
                    <div className="text-sm sm:text-lg md:text-xl font-bold text-foreground">{streak}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:gap-2 col-span-3 sm:col-span-1 justify-center sm:justify-start">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Best</div>
                    <div className="text-sm sm:text-lg md:text-xl font-bold text-foreground truncate">{bestScore}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Game Grid */}
            <div className="bg-card backdrop-blur rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 border border-border shadow-sm">
              {gamePhase === 'idle' ? (
                <div className="text-center py-20">
                  <Target className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Hunt?</h2>
                  <p className="text-muted-foreground mb-2 max-w-md mx-auto">
                    Navigate through 50 challenging levels across 7 tiers of difficulty!
                  </p>
                  {bestScore > 0 && (
                    <p className="text-sm text-primary mb-6">
                      Your Best Score: {bestScore.toLocaleString()}
                    </p>
                  )}
                  <motion.button
                    onClick={startGame}
                    className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold text-lg flex items-center gap-2 mx-auto hover:shadow-lg hover:shadow-primary/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="w-6 h-6" />
                    Start Game
                  </motion.button>
                </div>
              ) : (
                <>
                  {/* Phase Indicator */}
                  <div className="text-center mb-2 sm:mb-3 md:mb-4 px-2">
                    <AnimatePresence mode="wait">
                      {gamePhase === 'preview' && (
                        <motion.div
                          key="preview"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="text-primary font-semibold text-sm sm:text-base md:text-lg"
                        >
                          Memorize the obstacles... ({gridSize}×{gridSize} grid, {obstacleCount} obstacles)
                        </motion.div>
                      )}
                      {gamePhase === 'ballsAppearing' && (
                        <motion.div
                          key="ballsAppearing"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="text-accent font-semibold text-sm sm:text-base md:text-lg"
                        >
                          Get ready...
                        </motion.div>
                      )}
                      {gamePhase === 'playing' && (
                        <motion.div
                          key="playing"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="text-accent font-semibold text-xs sm:text-sm md:text-base lg:text-lg"
                        >
                          <span className="hidden sm:inline">Draw your path! (Click and drag from green to blue)</span>
                          <span className="sm:hidden">Draw from green to blue!</span>
                        </motion.div>
                      )}
                      {gamePhase === 'success' && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-primary font-bold text-base sm:text-xl md:text-2xl flex items-center justify-center gap-1 sm:gap-2"
                        >
                          <Trophy className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
                          <span className="hidden sm:inline">Round Complete! +{roundScores[roundScores.length - 1]} points</span>
                          <span className="sm:hidden">+{roundScores[roundScores.length - 1]} pts!</span>
                        </motion.div>
                      )}
                      {gamePhase === 'failure' && (
                        <motion.div
                          key="failure"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-destructive font-bold text-base sm:text-xl md:text-2xl flex items-center justify-center gap-1 sm:gap-2"
                        >
                          <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
                          <span className="truncate">{failureReason}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Grid */}
                  {gameSetup && (
                    <Grid
                      gridSize={gridSize}
                      obstacles={gameSetup.obstacles}
                      startBall={gameSetup.startBall}
                      endBall={gameSetup.endBall}
                      userPath={userPath}
                      onTileMouseDown={handleTileMouseDown}
                      onTileMouseEnter={handleTileMouseEnter}
                      disabled={gamePhase !== 'playing'}
                      showObstacles={gamePhase === 'preview'}
                      showFadedObstacles={showFadedObstacles}
                      showBalls={gamePhase !== 'preview'}
                    />
                  )}

                  {/* Action Buttons */}
                  {gamePhase === 'failure' && (
                    <div className="flex justify-center gap-4 mt-6">
                      <motion.button
                        onClick={retryRound}
                        className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/50"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <RotateCcw className="w-5 h-5" />
                        Try Again
                      </motion.button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Controls */}
            <div className="mt-4 flex justify-between items-center">
              <div className="flex gap-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-3 bg-card rounded-xl border border-border hover:border-primary/50 transition-all"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-5 h-5 text-primary" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
                {(gamePhase === 'preview' || gamePhase === 'ballsAppearing' || gamePhase === 'playing' || gamePhase === 'success' || gamePhase === 'failure') && (
                  <button
                    onClick={() => setIsPaused(true)}
                    className="px-4 py-2 bg-card text-foreground rounded-xl border border-border hover:border-primary/50 transition-all text-sm font-semibold"
                  >
                    Pause
                  </button>
                )}
              </div>
              {session?.user && bestScore > 0 && (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="px-4 py-2 bg-card text-foreground rounded-xl border border-border hover:border-destructive/50 transition-all text-sm"
                >
                  Reset Progress
                </button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rank Display */}
            {currentUserRank && session?.user && (
              <RankDisplay rank={currentUserRank} showProgress={true} />
            )}
            
            {/* Round Progress */}
            <div className="bg-card backdrop-blur rounded-xl p-6 border border-border shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">Round Progress</h3>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: MAX_ROUNDS }).map((_, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold ${
                      i < successfulRounds
                        ? 'bg-primary text-primary-foreground'
                        : i === currentRound - 1
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="mt-4 text-sm text-muted-foreground text-center">
                Success Rate: {successfulRounds}/{currentRound - 1 || 1} ({Math.round((successfulRounds / (currentRound - 1 || 1)) * 100)}%)
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-card backdrop-blur rounded-xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground">Top Players</h3>
                </div>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {leaderboard.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-4">
                    No scores yet. Be the first!
                  </p>
                ) : (
                  leaderboard.map((entry, index) => (
                    <div
                      key={entry.userId}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        index === 0
                          ? 'bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30'
                          : 'bg-secondary/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            index === 0
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-foreground'
                          }`}
                        >
                          {entry.rank}
                        </div>
                        <div>
                          <div className="text-foreground font-semibold text-sm">
                            {entry.userName}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-primary font-bold">{entry.score}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetConfirm(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full">
                <h3 className="text-xl font-bold text-foreground mb-2">Reset Progress?</h3>
                <p className="text-muted-foreground mb-6">
                  This will clear your best score and all game history. This action cannot be undone.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/80"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleResetProgress}
                    className="flex-1 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg font-semibold hover:bg-destructive/90"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Pause Menu */}
      <AnimatePresence>
        {isPaused && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full">
                <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Game Paused</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => setIsPaused(false)}
                    className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all"
                  >
                    Resume Game
                  </button>
                  <button
                    onClick={() => {
                      setIsPaused(false);
                      setShowHowToPlay(true);
                    }}
                    className="w-full px-6 py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold hover:bg-secondary/80 transition-all"
                  >
                    How to Play
                  </button>
                  <button
                    onClick={() => {
                      setIsPaused(false);
                      startGame();
                    }}
                    className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-xl font-semibold hover:bg-accent/80 transition-all"
                  >
                    Restart Game
                  </button>
                  <button
                    onClick={() => {
                      setIsPaused(false);
                      setGamePhase('idle');
                      setCurrentRound(1);
                      setTotalScore(0);
                      setRoundScores([]);
                      setSuccessfulRounds(0);
                      setStreak(0);
                    }}
                    className="w-full px-6 py-3 bg-destructive text-destructive-foreground rounded-xl font-semibold hover:bg-destructive/90 transition-all"
                  >
                    Exit to Menu
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* How to Play Modal */}
      <AnimatePresence>
        {showHowToPlay && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHowToPlay(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-card border border-border rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold text-foreground mb-4">How to Play</h2>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h3 className="font-bold text-foreground mb-2">🎯 Objective</h3>
                    <p>Draw a path from the green ball to the blue ball without hitting any obstacles!</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">📝 How to Play</h3>
                    <ol className="list-decimal list-inside space-y-1">
                      <li>Memorize obstacle positions during the 2-second preview</li>
                      <li>Wait for the green (start) and blue (end) balls to appear</li>
                      <li>Click/touch the green ball and drag to draw your path</li>
                      <li>Move only up, down, left, or right (no diagonals)</li>
                      <li>Reach the blue ball without hitting obstacles</li>
                    </ol>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">⚠️ Important Rules</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li><strong>Hit an obstacle = Turn over!</strong> (3 second wait)</li>
                      <li>Complete 12 rounds to finish the game</li>
                      <li>Maintain 70%+ success rate to advance ranks</li>
                      <li>Faster completion = Higher score</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">💡 Tips</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Focus during the preview - obstacles disappear!</li>
                      <li>Plan your route before drawing</li>
                      <li>Balls are always far apart for maximum challenge</li>
                      <li>There's always at least one valid path</li>
                    </ul>
                  </div>
                </div>
                <button
                  onClick={() => setShowHowToPlay(false)}
                  className="w-full mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Promotion Animation */}
      {promotionData && promotionData.newTier && (
        <PromotionAnimation
          isOpen={showPromotion}
          rank={promotionData.newTier}
          subTier={promotionData.newSubTier || 0}
          onComplete={() => {
            setShowPromotion(false);
            setGamePhase('complete');
          }}
        />
      )}
    </div>
  );
}
