import { useState, useEffect, useCallback, useRef } from 'react';

export interface TilePosition {
  row: number;
  col: number;
}

export interface GameState {
  gridSize: number;
  highlightedTiles: TilePosition[];
  selectedTiles: TilePosition[];
  phase: 'idle' | 'showing' | 'input' | 'feedback' | 'complete';
  round: number;
  score: number;
  lives: number;
  displayTime: number;
  tilesCount: number;
  isCorrect: boolean | null;
}

export interface GameStats {
  totalRounds: number;
  correctRounds: number;
  accuracy: number;
  highestRound: number;
  totalScore: number;
}

const INITIAL_GRID_SIZE = 4;
const INITIAL_TILES_COUNT = 3;
const INITIAL_DISPLAY_TIME = 1500;
const MAX_GRID_SIZE = 6;
const INITIAL_LIVES = 3;

export function useMemoryScrapeEngine() {
  const [gameState, setGameState] = useState<GameState>({
    gridSize: INITIAL_GRID_SIZE,
    highlightedTiles: [],
    selectedTiles: [],
    phase: 'idle',
    round: 0,
    score: 0,
    lives: INITIAL_LIVES,
    displayTime: INITIAL_DISPLAY_TIME,
    tilesCount: INITIAL_TILES_COUNT,
    isCorrect: null,
  });

  const [stats, setStats] = useState<GameStats>({
    totalRounds: 0,
    correctRounds: 0,
    accuracy: 0,
    highestRound: 0,
    totalScore: 0,
  });

  const phaseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Generate random tile positions
  const generateRandomTiles = useCallback((gridSize: number, count: number): TilePosition[] => {
    const tiles: TilePosition[] = [];
    const usedPositions = new Set<string>();

    while (tiles.length < count) {
      const row = Math.floor(Math.random() * gridSize);
      const col = Math.floor(Math.random() * gridSize);
      const key = `${row}-${col}`;

      if (!usedPositions.has(key)) {
        tiles.push({ row, col });
        usedPositions.add(key);
      }
    }

    return tiles;
  }, []);

  // Start a new round
  const startRound = useCallback(() => {
    const newRound = gameState.round + 1;
    const highlightedTiles = generateRandomTiles(gameState.gridSize, gameState.tilesCount);

    setGameState(prev => ({
      ...prev,
      round: newRound,
      highlightedTiles,
      selectedTiles: [],
      phase: 'showing',
      isCorrect: null,
    }));

    // After display time, switch to input phase
    phaseTimerRef.current = setTimeout(() => {
      setGameState(prev => ({
        ...prev,
        phase: 'input',
      }));
    }, gameState.displayTime);
  }, [gameState.gridSize, gameState.tilesCount, gameState.displayTime, gameState.round, generateRandomTiles]);

  // Check if two tiles are equal
  const tilesEqual = (t1: TilePosition, t2: TilePosition): boolean => {
    return t1.row === t2.row && t1.col === t2.col;
  };

  // Check if tile is in array
  const tileInArray = (tile: TilePosition, array: TilePosition[]): boolean => {
    return array.some(t => tilesEqual(t, tile));
  };

  // Handle tile click
  const handleTileClick = useCallback((row: number, col: number) => {
    if (gameState.phase !== 'input') {return;}

    const clickedTile: TilePosition = { row, col };
    
    // Check if already selected
    if (tileInArray(clickedTile, gameState.selectedTiles)) {return;}

    const newSelectedTiles = [...gameState.selectedTiles, clickedTile];
    
    // Check if this tile should be highlighted
    const isCorrectTile = tileInArray(clickedTile, gameState.highlightedTiles);

    if (!isCorrectTile) {
      // Wrong tile - lose a life
      setGameState(prev => ({
        ...prev,
        selectedTiles: newSelectedTiles,
        phase: 'feedback',
        isCorrect: false,
        lives: prev.lives - 1,
      }));

      // Show feedback then check if game over
      phaseTimerRef.current = setTimeout(() => {
        setGameState(prev => {
          if (prev.lives <= 0) {
            return { ...prev, phase: 'complete' };
          } else {
            // Retry same round
            return { ...prev, phase: 'idle' };
          }
        });
      }, 1500);

      return;
    }

    // Correct tile
    setGameState(prev => ({
      ...prev,
      selectedTiles: newSelectedTiles,
    }));

    // Check if all tiles found
    if (newSelectedTiles.length === gameState.highlightedTiles.length) {
      // Round complete!
      const basePoints = 100;
      const roundBonus = gameState.round * 10;
      const speedBonus = Math.floor((gameState.displayTime / 100) * 5);
      const sizeBonus = gameState.gridSize * 20;
      const roundScore = basePoints + roundBonus + speedBonus + sizeBonus;

      setGameState(prev => ({
        ...prev,
        phase: 'feedback',
        isCorrect: true,
        score: prev.score + roundScore,
      }));

      setStats(prev => ({
        ...prev,
        totalRounds: prev.totalRounds + 1,
        correctRounds: prev.correctRounds + 1,
        accuracy: ((prev.correctRounds + 1) / (prev.totalRounds + 1)) * 100,
        highestRound: Math.max(prev.highestRound, gameState.round),
        totalScore: prev.totalScore + roundScore,
      }));

      // Progress to next round
      phaseTimerRef.current = setTimeout(() => {
        setGameState(prev => {
          const newState = { ...prev, phase: 'idle' as const };

          // Increase difficulty every 3 rounds
          if (gameState.round % 3 === 0) {
            // Increase grid size
            if (prev.gridSize < MAX_GRID_SIZE) {
              newState.gridSize = prev.gridSize + 1;
            }
            // Increase tiles count
            newState.tilesCount = Math.min(prev.tilesCount + 1, (newState.gridSize * newState.gridSize) / 2);
            // Decrease display time (min 500ms)
            newState.displayTime = Math.max(500, prev.displayTime - 100);
          }

          return newState;
        });
      }, 1500);
    }
  }, [gameState]);

  // Start new game
  const startGame = useCallback(() => {
    setGameState({
      gridSize: INITIAL_GRID_SIZE,
      highlightedTiles: [],
      selectedTiles: [],
      phase: 'idle',
      round: 0,
      score: 0,
      lives: INITIAL_LIVES,
      displayTime: INITIAL_DISPLAY_TIME,
      tilesCount: INITIAL_TILES_COUNT,
      isCorrect: null,
    });

    setStats({
      totalRounds: 0,
      correctRounds: 0,
      accuracy: 0,
      highestRound: 0,
      totalScore: 0,
    });
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (phaseTimerRef.current) {
        clearTimeout(phaseTimerRef.current);
      }
    };
  }, []);

  return {
    gameState,
    stats,
    startGame,
    startRound,
    handleTileClick,
    tileInArray,
  };
}
