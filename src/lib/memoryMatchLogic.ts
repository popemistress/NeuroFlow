/**
 * Memory Match Shift Game Logic
 * Inspired by PEAK's "Partial Match" game
 */

export interface Symbol {
  id: string;
  shapeType: string;
  color: string;
  rotation: number; // 0, 90, 180, 270 degrees
}

export interface GameState {
  level: number;
  score: number;
  streak: number;
  multiplier: number;
  displayTime: number;
  symbolPoolSize: number;
}

export type MatchType = 'yes' | 'no';

// Tetris-style block shapes (9 unique shapes from the image)
export type ShapeType = 
  | 'horizontal-2'  // Two blocks horizontal
  | 'l-shape'       // L-shaped (3 blocks)
  | 'square-4'      // 2x2 square
  | 't-shape'       // T-shaped (4 blocks)
  | 'z-shape-left'  // Z-shaped left
  | 'z-shape-right' // Z-shaped right
  | 'l-reverse'     // Reverse L-shape
  | 'vertical-2'    // Two blocks vertical
  | 'l-small';      // Small L (3 blocks)

const SHAPE_TYPES: ShapeType[] = [
  'horizontal-2',
  'l-shape',
  'square-4',
  't-shape',
  'z-shape-left',
  'z-shape-right',
  'l-reverse',
  'vertical-2',
  'l-small',
];

// Color options for shapes (vibrant colors)
const COLORS = [
  '#ef4444', // red
  '#22c55e', // green
  '#3b82f6', // blue
  '#eab308', // yellow
  '#a855f7', // purple
  '#f97316', // orange
  '#ec4899', // pink
  '#14b8a6', // teal
  '#06b6d4', // cyan
  '#84cc16', // lime
];

/**
 * Initialize game state
 */
export function initializeGame(): GameState {
  return {
    level: 1,
    score: 0,
    streak: 0,
    multiplier: 1,
    displayTime: 2000,
    symbolPoolSize: 6,
  };
}

/**
 * Generate a single random symbol
 */
export function generateSymbol(poolSize: number): Symbol {
  const availableShapes = SHAPE_TYPES.slice(0, Math.min(poolSize, SHAPE_TYPES.length));
  const shapeType = availableShapes[Math.floor(Math.random() * availableShapes.length)];
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const rotations = [0, 90, 180, 270];
  const rotation = rotations[Math.floor(Math.random() * rotations.length)];
  
  return {
    id: `${shapeType}-${Date.now()}-${Math.random()}`,
    shapeType,
    color,
    rotation,
  };
}

/**
 * Create a modified symbol based on match type
 * Yes = same shape, No = different shape (color and rotation are randomized)
 */
export function createModifiedSymbol(
  original: Symbol,
  matchType: MatchType,
  poolSize: number
): Symbol {
  console.log('🎲 Creating shape:', { 
    originalShape: original.shapeType, 
    intendedMatch: matchType,
    poolSize 
  });
  
  // Randomize color and rotation for all shapes
  const newColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  const rotations = [0, 90, 180, 270];
  const newRotation = rotations[Math.floor(Math.random() * rotations.length)];
  
  if (matchType === 'yes') {
    // Same shape, but randomized color and rotation
    const result = { 
      ...original, 
      id: `${original.shapeType}-${Date.now()}-${Math.random()}`,
      color: newColor,
      rotation: newRotation,
    };
    console.log('✅ Created YES match:', result.shapeType);
    return result;
  }
  
  // No match - different shape with randomized color and rotation
  const availableShapes = SHAPE_TYPES.slice(0, Math.min(poolSize, SHAPE_TYPES.length));
  
  let newShape = availableShapes[Math.floor(Math.random() * availableShapes.length)];
  let attempts = 0;
  while (newShape === original.shapeType && availableShapes.length > 1 && attempts < 10) {
    newShape = availableShapes[Math.floor(Math.random() * availableShapes.length)];
    attempts++;
  }
  
  console.log('❌ Created NO match:', { 
    original: original.shapeType, 
    new: newShape,
    different: newShape !== original.shapeType 
  });
  
  return {
    id: `${newShape}-${Date.now()}-${Math.random()}`,
    shapeType: newShape,
    color: newColor,
    rotation: newRotation,
  };
}

/**
 * Determine actual match type between two symbols
 * Returns 'yes' only if shapes match (color and rotation are ignored)
 */
export function determineMatchType(symbol1: Symbol, symbol2: Symbol): MatchType {
  const shapeMatch = symbol1.shapeType === symbol2.shapeType;
  
  // Only check if shapes match, ignore color and rotation
  if (shapeMatch) {
    return 'yes';
  }
  
  // Different shape = 'no'
  return 'no';
}

/**
 * Calculate points for correct answer
 */
export function calculatePoints(
  isCorrect: boolean,
  currentStreak: number,
  level: number
): { points: number; newStreak: number; multiplier: number } {
  if (!isCorrect) {
    return {
      points: 0,
      newStreak: 0,
      multiplier: 1,
    };
  }
  
  const newStreak = currentStreak + 1;
  const multiplier = Math.min(Math.floor(newStreak / 3) + 1, 5); // Max 5x multiplier
  const basePoints = 10 + (level * 2);
  const points = basePoints * multiplier;
  
  return {
    points,
    newStreak,
    multiplier,
  };
}

/**
 * Update difficulty based on performance
 */
export function updateDifficulty(state: GameState, correctAnswers: number): GameState {
  const newState = { ...state };
  
  // Increase level every 5 correct answers
  if (correctAnswers > 0 && correctAnswers % 5 === 0) {
    newState.level++;
    
    // Decrease display time (min 500ms)
    if (newState.displayTime > 500 && newState.level % 2 === 0) {
      newState.displayTime = Math.max(500, newState.displayTime - 200);
    }
    
    // Increase symbol pool (max 9 shapes)
    if (newState.symbolPoolSize < 9 && newState.level % 3 === 0) {
      newState.symbolPoolSize = Math.min(9, newState.symbolPoolSize + 1);
    }
  }
  
  return newState;
}

/**
 * Generate a new round with random match type
 */
export function generateRound(state: GameState, previousSymbol?: Symbol): {
  currentSymbol: Symbol;
  correctAnswer: MatchType;
} {
  // If no previous symbol, generate a random one
  if (!previousSymbol) {
    return {
      currentSymbol: generateSymbol(state.symbolPoolSize),
      correctAnswer: 'yes', // Placeholder, not used for first symbol
    };
  }
  
  // Randomly choose match type: yes or no (50/50)
  const matchTypes: MatchType[] = ['yes', 'no'];
  const correctAnswer = matchTypes[Math.floor(Math.random() * matchTypes.length)];
  
  const currentSymbol = createModifiedSymbol(previousSymbol, correctAnswer, state.symbolPoolSize);
  
  return {
    currentSymbol,
    correctAnswer,
  };
}

/**
 * Calculate stars based on score and level
 */
export function calculateStars(score: number, level: number): number {
  const scoreThreshold = level * 100;
  
  if (score >= scoreThreshold * 3) {return 3;}
  if (score >= scoreThreshold * 2) {return 2;}
  if (score >= scoreThreshold) {return 1;}
  return 0;
}
