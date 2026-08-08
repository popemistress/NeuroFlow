/**
 * Game Logic for Perilous Path
 * Obstacle-based path drawing game where users draw paths between two balls avoiding obstacles
 */

import { logger } from './logger';

export interface Position {
  row: number;
  col: number;
}

export interface GameState {
  level: number;
  score: number;
  gridSize: number;
  obstacleCount: number;
  lives: number;
  streak: number;
}

export interface GameSession {
  sessionId: string;
  userId: string;
  totalScore: number;
  roundsCompleted: number;
  roundScores: number[];
  successfulRounds: number;
  totalGamesCompleted: number;
  startedAt: Date;
  completedAt?: Date;
  bestScore?: number;
}

export const MAX_ROUNDS = 50;

/**
 * Calculate adaptive grid size based on user's performance history
 */
export function getAdaptiveGridSize(totalGamesCompleted: number, successRate: number): number {
  // First 12 rounds: max 6x6
  if (totalGamesCompleted === 0) {
    return 6;
  }
  
  // After each successful game (>70% success), can increase by 1
  // But only if they were successful enough
  if (successRate >= 0.7) {
    return Math.min(6 + totalGamesCompleted, 10); // Cap at 10x10
  }
  
  return 6; // Default to 6x6 if not successful enough
}

export interface GameSetup {
  obstacles: Position[];
  startBall: Position;
  endBall: Position;
  validPath: Position[];
}

/**
 * Generate game setup with obstacles and two balls
 * Balls are placed at maximum distance (opposite corners or edges)
 * Obstacles are strategically placed near balls to increase difficulty
 * Always ensures a valid path exists
 */
export function generateGameSetup(gridSize: number, obstacleCount: number): GameSetup {
  logger.log(`\n=== GENERATING GAME: ${gridSize}x${gridSize} grid, ${obstacleCount} obstacles ===`);
  
  const maxAttempts = 50;
  let bestSetup: GameSetup | null = null;
  let bestObstacleCount = 0;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    // Place balls at opposite sides with randomization
    const { startBall, endBall } = placeMaxDistanceBalls(gridSize);
    logger.log(`Attempt ${attempt + 1}: Balls at (${startBall.row},${startBall.col}) → (${endBall.row},${endBall.col})`);
    
    // First, find the optimal path without obstacles
    const optimalPath = findPath(startBall, endBall, [], gridSize);
    
    if (optimalPath.length === 0) {
      logger.log('  ✗ No path found even without obstacles, retrying...');
      continue;
    }
    
    logger.log(`  Optimal path length: ${optimalPath.length}`);
    
    // Create protected path cells (don't place obstacles here initially)
    const pathSet = new Set(optimalPath.map(p => `${p.row},${p.col}`));
    
    // Generate obstacles avoiding the main path
    const obstacles = generateObstaclesWithPath(
      gridSize,
      obstacleCount,
      startBall,
      endBall,
      pathSet
    );
    
    logger.log(`  Generated ${obstacles.length} obstacles`);
    
    // Verify path still exists with obstacles
    const validPath = findPath(startBall, endBall, obstacles, gridSize);
    
    // Path must have at least 3 cells (start, middle, end) to be valid
    if (validPath.length >= 3) {
      // Check path complexity - count direction changes
      const directionChanges = countDirectionChanges(validPath);
      const maxConsecutive = getMaxConsecutiveMoves(validPath);
      
      // Require more turns on larger grids
      const minDirectionChanges = Math.max(2, Math.floor(gridSize * 0.8));
      const maxAllowedConsecutive = Math.min(3, Math.floor(gridSize / 2));
      
      logger.log(`  ✓ Valid path: ${validPath.length} cells, ${directionChanges} turns, max consecutive: ${maxConsecutive}`);
      
      // Track best setup
      if (obstacles.length > bestObstacleCount) {
        bestObstacleCount = obstacles.length;
        bestSetup = { obstacles, startBall, endBall, validPath };
      }
      
      // Require reasonable path length
      const minPathLength = Math.max(3, Math.floor(gridSize * 1.3));
      
      // Accept if we have enough obstacles, valid path length, and sufficient turns
      if (obstacles.length >= Math.floor(obstacleCount * 0.5) && 
          validPath.length >= minPathLength &&
          directionChanges >= minDirectionChanges &&
          maxConsecutive <= maxAllowedConsecutive) {
        logger.log(`✓✓✓ SUCCESS! ${obstacles.length}/${obstacleCount} obstacles, path: ${validPath.length} cells, ${directionChanges} turns\n`);
        return { obstacles, startBall, endBall, validPath };
      } else if (directionChanges < minDirectionChanges) {
        logger.log(`  ✗ Not enough turns (${directionChanges}/${minDirectionChanges})`);
      } else if (maxConsecutive > maxAllowedConsecutive) {
        logger.log(`  ✗ Too many consecutive moves (${maxConsecutive}/${maxAllowedConsecutive})`);
      }
    } else {
      logger.log(`  ✗ Invalid path (length: ${validPath.length})`);
    }
  }
  
  // Use best setup found
  if (bestSetup && bestSetup.obstacles.length > 0) {
    logger.log(`⚠ Using best setup found: ${bestSetup.obstacles.length} obstacles\n`);
    return bestSetup;
  }
  
  // Final fallback: Simple setup with guaranteed path
  logger.log('⚠⚠ Using fallback setup');
  const { startBall, endBall } = placeMaxDistanceBalls(gridSize);
  const optimalPath = findPath(startBall, endBall, [], gridSize);
  const pathSet = new Set(optimalPath.map(p => `${p.row},${p.col}`));
  
  const obstacles = generateObstaclesWithPath(
    gridSize,
    Math.max(3, Math.floor(obstacleCount * 0.3)),
    startBall,
    endBall,
    pathSet
  );
  
  const validPath = findPath(startBall, endBall, obstacles, gridSize);
  logger.log(`Fallback: ${obstacles.length} obstacles, path: ${validPath.length} cells\n`);
  
  return { obstacles, startBall, endBall, validPath };
}

/**
 * Place balls at maximum distance from each other
 * Completely random positions with maximum Manhattan distance
 */
function placeMaxDistanceBalls(gridSize: number): { startBall: Position; endBall: Position } {
  const maxPossibleDistance = (gridSize - 1) * 2;
  const candidates: Array<{ startBall: Position; endBall: Position; distance: number }> = [];
  
  // Generate many random pairs
  for (let attempt = 0; attempt < 200; attempt++) {
    const startBall: Position = {
      row: Math.floor(Math.random() * gridSize),
      col: Math.floor(Math.random() * gridSize),
    };
    
    const endBall: Position = {
      row: Math.floor(Math.random() * gridSize),
      col: Math.floor(Math.random() * gridSize),
    };
    
    // Calculate Manhattan distance
    const distance = Math.abs(startBall.row - endBall.row) + Math.abs(startBall.col - endBall.col);
    
    // Keep ALL pairs with any distance for 100% randomization
    if (distance > 0) {
      candidates.push({ startBall, endBall, distance });
    }
  }
  
  // If we have candidates, pick one randomly from the best ones
  if (candidates.length > 0) {
    // Sort by distance (highest first)
    candidates.sort((a, b) => b.distance - a.distance);
    
    // Take top 20% of candidates (or at least 5)
    const topCandidates = candidates.slice(0, Math.max(5, Math.floor(candidates.length * 0.2)));
    
    // Randomly pick from top candidates for variety
    const chosen = topCandidates[Math.floor(Math.random() * topCandidates.length)];
    
    logger.log(`Balls placed: (${chosen.startBall.row},${chosen.startBall.col}) → (${chosen.endBall.row},${chosen.endBall.col}), distance: ${chosen.distance}/${maxPossibleDistance}`);
    
    return { startBall: chosen.startBall, endBall: chosen.endBall };
  }
  
  // Fallback: random corners
  const corners = [
    { row: 0, col: 0 },
    { row: 0, col: gridSize - 1 },
    { row: gridSize - 1, col: 0 },
    { row: gridSize - 1, col: gridSize - 1 },
  ];
  
  const start = corners[Math.floor(Math.random() * 4)];
  let end = corners[Math.floor(Math.random() * 4)];
  
  // Ensure different corners
  while (start.row === end.row && start.col === end.col) {
    end = corners[Math.floor(Math.random() * 4)];
  }
  
  logger.log(`Balls placed (fallback): (${start.row},${start.col}) → (${end.row},${end.col})`);
  
  return { startBall: start, endBall: end };
}

/**
 * Generate obstacles strategically placed near balls and along likely paths
 * Ensures obstacles create challenging but solvable puzzles
 */
/**
 * Generate obstacles while preserving at least one valid path
 */
/**
 * Count the number of direction changes in a path
 * More changes = more complex, winding path
 */
function countDirectionChanges(path: Position[]): number {
  if (path.length < 2) {return 0;}
  
  let changes = 0;
  let prevDirection: string | null = null;
  
  for (let i = 1; i < path.length; i++) {
    const rowDiff = path[i].row - path[i - 1].row;
    const colDiff = path[i].col - path[i - 1].col;
    
    // Determine direction (up, down, left, right)
    let currentDirection: string;
    if (rowDiff === -1) {currentDirection = 'up';}
    else if (rowDiff === 1) {currentDirection = 'down';}
    else if (colDiff === -1) {currentDirection = 'left';}
    else if (colDiff === 1) {currentDirection = 'right';}
    else {continue;} // Skip if no movement
    
    if (prevDirection !== null && currentDirection !== prevDirection) {
      changes++;
    }
    
    prevDirection = currentDirection;
  }
  
  return changes;
}

/**
 * Get the maximum number of consecutive moves in the same direction
 * Lower is better - forces more turns
 */
function getMaxConsecutiveMoves(path: Position[]): number {
  if (path.length < 2) {return 0;}
  
  let maxConsecutive = 1;
  let currentConsecutive = 1;
  let prevDirection: string | null = null;
  
  for (let i = 1; i < path.length; i++) {
    const rowDiff = path[i].row - path[i - 1].row;
    const colDiff = path[i].col - path[i - 1].col;
    
    // Determine direction
    let currentDirection: string;
    if (rowDiff === -1) {currentDirection = 'up';}
    else if (rowDiff === 1) {currentDirection = 'down';}
    else if (colDiff === -1) {currentDirection = 'left';}
    else if (colDiff === 1) {currentDirection = 'right';}
    else {continue;}
    
    if (prevDirection === currentDirection) {
      currentConsecutive++;
      maxConsecutive = Math.max(maxConsecutive, currentConsecutive);
    } else {
      currentConsecutive = 1;
    }
    
    prevDirection = currentDirection;
  }
  
  return maxConsecutive;
}

/**
 * Check if adding this obstacle would create a chain longer than allowed
 * Checks vertical and diagonal connections
 */
function getChainLength(cell: Position, obstacles: Position[], visited: Set<string> = new Set()): number {
  const key = `${cell.row},${cell.col}`;
  
  if (visited.has(key)) {return 0;}
  visited.add(key);
  
  let maxChain = 1;
  
  // Check all 8 directions (vertical, diagonal - horizontal already blocked)
  const directions = [
    { row: -1, col: 0 },   // up
    { row: 1, col: 0 },    // down
    { row: -1, col: -1 },  // up-left diagonal
    { row: -1, col: 1 },   // up-right diagonal
    { row: 1, col: -1 },   // down-left diagonal
    { row: 1, col: 1 },    // down-right diagonal
  ];
  
  for (const dir of directions) {
    const neighbor = obstacles.find(obs => 
      obs.row === cell.row + dir.row && 
      obs.col === cell.col + dir.col
    );
    
    if (neighbor) {
      const chainLength = 1 + getChainLength(neighbor, obstacles, visited);
      maxChain = Math.max(maxChain, chainLength);
    }
  }
  
  return maxChain;
}

function generateObstaclesWithPath(
  gridSize: number,
  obstacleCount: number,
  startBall: Position,
  endBall: Position,
  protectedPath: Set<string>
): Position[] {
  const obstacles: Position[] = [];
  const occupiedPositions = new Set<string>();
  
  // Determine max chain length based on grid size
  let maxChainLength: number;
  if (gridSize <= 4) {
    maxChainLength = 1; // No chains on 4×4
  } else if (gridSize === 5) {
    maxChainLength = 2; // Max 2 connected on 5×5
  } else {
    maxChainLength = 3; // Max 3 connected on 6×6+
  }
  
  logger.log(`    Max chain length: ${maxChainLength}`);
  
  // Mark balls as occupied
  occupiedPositions.add(`${startBall.row},${startBall.col}`);
  occupiedPositions.add(`${endBall.row},${endBall.col}`);
  
  // Get all possible cells
  const allCells: Position[] = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const key = `${row},${col}`;
      if (!occupiedPositions.has(key)) {
        allCells.push({ row, col });
      }
    }
  }
  
  logger.log(`    Total cells available: ${allCells.length}`);
  logger.log(`    Protected path cells: ${protectedPath.size}`);
  
  // 100% RANDOM obstacle placement - complete shuffle
  for (let i = allCells.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allCells[i], allCells[j]] = [allCells[j], allCells[i]];
  }
  
  let blocked = 0;
  let skipped = 0;
  let horizontalViolations = 0;
  let chainViolations = 0;
  
  // Try to place obstacles - test path every 3 obstacles for performance
  for (const cell of allCells) {
    if (obstacles.length >= obstacleCount) {break;}
    
    const key = `${cell.row},${cell.col}`;
    
    // Protect 50% of path for balanced difficulty
    if (obstacles.length < obstacleCount * 0.5 && protectedPath.has(key)) {
      skipped++;
      continue;
    }
    
    // Check if there's an obstacle directly to the left or right (horizontal adjacency)
    // Vertical and diagonal adjacency is ALLOWED
    const hasObstacleLeft = obstacles.some(obs => 
      obs.row === cell.row && obs.col === cell.col - 1
    );
    const hasObstacleRight = obstacles.some(obs => 
      obs.row === cell.row && obs.col === cell.col + 1
    );
    
    if (hasObstacleLeft || hasObstacleRight) {
      // Skip this cell - would create horizontal adjacency
      horizontalViolations++;
      continue;
    }
    
    // Try placing obstacle temporarily to check chain length
    obstacles.push(cell);
    
    // Check if this creates a chain longer than allowed
    const chainLength = getChainLength(cell, obstacles);
    
    if (chainLength > maxChainLength) {
      // Chain too long! Remove this obstacle
      obstacles.pop();
      chainViolations++;
      continue;
    }
    
    // Only test path every 3 obstacles or on last obstacle
    const shouldTest = obstacles.length % 3 === 0 || obstacles.length >= obstacleCount;
    
    if (shouldTest) {
      // Verify path still exists
      const testPath = findPath(startBall, endBall, obstacles, gridSize);
      
      if (testPath.length === 0 || testPath.length < 3) {
        // Path blocked or invalid! Remove this obstacle
        obstacles.pop();
        blocked++;
      }
    }
  }
  
  logger.log(`    Placed: ${obstacles.length}/${obstacleCount}, Blocked: ${blocked}, Skipped: ${skipped}, Horizontal: ${horizontalViolations}, Chain: ${chainViolations}`);
  
  return obstacles;
}

/**
 * Get cells in the area between start and end balls
 * This is where obstacles should be concentrated
 */
function getPathArea(start: Position, end: Position, gridSize: number): Position[] {
  const area: Position[] = [];
  
  const minRow = Math.min(start.row, end.row);
  const maxRow = Math.max(start.row, end.row);
  const minCol = Math.min(start.col, end.col);
  const maxCol = Math.max(start.col, end.col);
  
  // Expand the area slightly beyond direct path
  const expandBy = 1;
  const startRow = Math.max(0, minRow - expandBy);
  const endRow = Math.min(gridSize - 1, maxRow + expandBy);
  const startCol = Math.max(0, minCol - expandBy);
  const endCol = Math.min(gridSize - 1, maxCol + expandBy);
  
  for (let row = startRow; row <= endRow; row++) {
    for (let col = startCol; col <= endCol; col++) {
      area.push({ row, col });
    }
  }
  
  return area;
}

/**
 * A* pathfinding algorithm to find a valid path between start and end
 */
function findPath(
  start: Position,
  end: Position,
  obstacles: Position[],
  gridSize: number
): Position[] {
  const obstacleSet = new Set(obstacles.map(o => `${o.row},${o.col}`));
  const openSet: Position[] = [start];
  const cameFrom = new Map<string, Position>();
  const gScore = new Map<string, number>();
  const fScore = new Map<string, number>();
  const closedSet = new Set<string>();
  
  const startKey = `${start.row},${start.col}`;
  const endKey = `${end.row},${end.col}`;
  gScore.set(startKey, 0);
  fScore.set(startKey, heuristic(start, end));
  
  let iterations = 0;
  const maxIterations = gridSize * gridSize * 4;
  
  while (openSet.length > 0 && iterations < maxIterations) {
    iterations++;
    
    // Get node with lowest fScore
    let currentIndex = 0;
    let lowestF = fScore.get(`${openSet[0].row},${openSet[0].col}`) || Infinity;
    
    for (let i = 1; i < openSet.length; i++) {
      const f = fScore.get(`${openSet[i].row},${openSet[i].col}`) || Infinity;
      if (f < lowestF) {
        lowestF = f;
        currentIndex = i;
      }
    }
    
    const current = openSet[currentIndex];
    const currentKey = `${current.row},${current.col}`;
    
    // Check if we reached the end
    if (current.row === end.row && current.col === end.col) {
      const path = reconstructPath(cameFrom, current);
      return path;
    }
    
    // Remove current from openSet
    openSet.splice(currentIndex, 1);
    
    // Add to closed set
    closedSet.add(currentKey);
    
    const neighbors = getValidNeighbors(current, gridSize, obstacleSet);
    
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      
      // Skip if already evaluated
      if (closedSet.has(neighborKey)) {
        continue;
      }
      
      const tentativeGScore = (gScore.get(currentKey) || 0) + 1;
      
      // Discover a new node or find a better path
      const currentNeighborG = gScore.get(neighborKey) || Infinity;
      
      if (tentativeGScore < currentNeighborG) {
        cameFrom.set(neighborKey, current);
        gScore.set(neighborKey, tentativeGScore);
        fScore.set(neighborKey, tentativeGScore + heuristic(neighbor, end));
        
        // Add to openSet if not already there
        const inOpenSet = openSet.some(p => p.row === neighbor.row && p.col === neighbor.col);
        if (!inOpenSet) {
          openSet.push(neighbor);
        }
      }
    }
  }
  
  // No path found
  if (obstacles.length === 0) {
    logger.log(`    ⚠ A* FAILED even without obstacles! Start: (${start.row},${start.col}), End: (${end.row},${end.col}), Grid: ${gridSize}x${gridSize}, Iterations: ${iterations}`);
  }
  return [];
}

function heuristic(a: Position, b: Position): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

function reconstructPath(cameFrom: Map<string, Position>, current: Position): Position[] {
  const path = [current];
  let currentKey = `${current.row},${current.col}`;
  
  while (cameFrom.has(currentKey)) {
    current = cameFrom.get(currentKey)!;
    path.unshift(current);
    currentKey = `${current.row},${current.col}`;
  }
  
  return path;
}

/**
 * Get valid neighboring positions (4-directional, no diagonals for path drawing)
 */
function getValidNeighbors(pos: Position, gridSize: number, obstacles: Set<string>): Position[] {
  const neighbors: Position[] = [];
  const directions = [
    { row: -1, col: 0 },  // up
    { row: 1, col: 0 },   // down
    { row: 0, col: -1 },  // left
    { row: 0, col: 1 },   // right
  ];

  for (const dir of directions) {
    const newRow = pos.row + dir.row;
    const newCol = pos.col + dir.col;
    const key = `${newRow},${newCol}`;

    if (
      newRow >= 0 &&
      newRow < gridSize &&
      newCol >= 0 &&
      newCol < gridSize &&
      !obstacles.has(key)
    ) {
      neighbors.push({ row: newRow, col: newCol });
    }
  }

  return neighbors;
}

/**
 * Validate if user's drawn path is valid (no obstacles hit, connects start to end)
 */
export function validateUserPath(
  userPath: Position[],
  obstacles: Position[],
  startBall: Position,
  endBall: Position
): { valid: boolean; reason?: string } {
  if (userPath.length === 0) {
    return { valid: false, reason: 'No path drawn' };
  }

  // Check if path starts at start ball
  const firstPos = userPath[0];
  if (firstPos.row !== startBall.row || firstPos.col !== startBall.col) {
    return { valid: false, reason: 'Path must start at the green ball' };
  }

  // Check if path ends at end ball
  const lastPos = userPath[userPath.length - 1];
  if (lastPos.row !== endBall.row || lastPos.col !== endBall.col) {
    return { valid: false, reason: 'Path must end at the blue ball' };
  }

  // Check if path hits any obstacles
  const obstacleSet = new Set(obstacles.map(o => `${o.row},${o.col}`));
  for (const pos of userPath) {
    if (obstacleSet.has(`${pos.row},${pos.col}`)) {
      return { valid: false, reason: 'Path hit an obstacle!' };
    }
  }

  // Check if path is continuous (each step is adjacent)
  for (let i = 1; i < userPath.length; i++) {
    const prev = userPath[i - 1];
    const curr = userPath[i];
    const rowDiff = Math.abs(curr.row - prev.row);
    const colDiff = Math.abs(curr.col - prev.col);
    
    // Allow only orthogonal moves (no diagonals)
    if ((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)) {
      continue;
    } else {
      return { valid: false, reason: 'Path must be continuous (no diagonal moves)' };
    }
  }

  return { valid: true };
}

/**
 * Calculate score based on level, time, and path efficiency
 */
export function calculateScore(
  level: number,
  timeRemaining: number,
  maxTime: number,
  userPathLength: number,
  optimalPathLength: number
): number {
  const baseScore = level * 100;
  const timeBonus = Math.floor((timeRemaining / maxTime) * 50);
  
  // Efficiency bonus: shorter paths get more points
  const efficiency = optimalPathLength / userPathLength;
  const efficiencyBonus = Math.floor(efficiency * 100);
  
  return baseScore + timeBonus + efficiencyBonus;
}

/**
 * Calculate star rating (1-3 stars) based on performance
 */
export function calculateStars(timeRemaining: number, maxTime: number, mistakes: number): number {
  const timePercent = timeRemaining / maxTime;
  
  if (mistakes === 0 && timePercent > 0.7) {return 3;}
  if (mistakes === 0 && timePercent > 0.4) {return 2;}
  if (mistakes <= 1 && timePercent > 0.5) {return 2;}
  return 1;
}

/**
 * Calculate game configuration for the next level
 * Progressive difficulty from 4x4 to 8x8 across rounds
 */
export function getNextLevelConfig(
  currentRound: number,
  maxGridSize: number = 8
): {
  gridSize: number;
  obstacleCount: number;
  timeLimit: number;
} {
  // Progressive difficulty every 7 levels (7 tiers total for 50 rounds)
  // Tier 1 (Rounds 1-7): Novice - 4x4
  // Tier 2 (Rounds 8-14): Apprentice - 5x5
  // Tier 3 (Rounds 15-21): Skilled - 6x6
  // Tier 4 (Rounds 22-28): Expert - 7x7
  // Tier 5 (Rounds 29-35): Master - 8x8
  // Tier 6 (Rounds 36-42): Legend - 9x9
  // Tier 7 (Rounds 43-50): Grandmaster - 10x10
  
  const tier = Math.floor((currentRound - 1) / 7) + 1; // 1-7
  const levelInTier = ((currentRound - 1) % 7) + 1; // 1-7
  
  let gridSize: number;
  if (tier === 1) {
    gridSize = 4;
  } else if (tier === 2) {
    gridSize = 5;
  } else if (tier === 3) {
    gridSize = 6;
  } else if (tier === 4) {
    gridSize = 7;
  } else if (tier === 5) {
    gridSize = 8;
  } else if (tier === 6) {
    gridSize = 9;
  } else {
    gridSize = Math.min(10, maxGridSize);
  }
  
  // Progressive obstacle difficulty within each tier
  // Base obstacles increase with tier, plus progression within tier
  const tierBaseObstacles = Math.floor(gridSize * gridSize * (0.25 + tier * 0.03)); // 25% + 3% per tier
  const tierProgression = Math.floor(levelInTier * (gridSize * 0.4)); // Increases within tier
  const maxObstacles = Math.floor(gridSize * gridSize * 0.55); // Max 55% of grid for harder challenge
  
  // Minimum obstacles scale with grid size and tier
  const minObstacles = Math.max(4, Math.floor(gridSize * 1.2) + tier);
  
  const obstacleCount = Math.max(
    minObstacles,
    Math.min(tierBaseObstacles + tierProgression, maxObstacles)
  );
  
  // Time limit decreases with tier and level within tier
  const tierTimeBase = 55 - (tier * 3); // Base time decreases per tier
  const levelTimePenalty = Math.floor(levelInTier * 0.5); // Small penalty within tier
  const timeLimit = Math.max(18, tierTimeBase - levelTimePenalty);

  logger.log(`Round ${currentRound} (Tier ${tier}, Level ${levelInTier}): Grid ${gridSize}x${gridSize}, Obstacles: ${obstacleCount}, Time: ${timeLimit}s`);

  return { gridSize, obstacleCount, timeLimit };
}

/**
 * Check if player earned a badge
 */
export function checkBadges(gameState: GameState): string[] {
  const badges: string[] = [];

  if (gameState.level >= 5) {badges.push('Pathfinder');}
  if (gameState.level >= 10) {badges.push('Memory Master');}
  if (gameState.level >= 15) {badges.push('Grid Legend');}
  if (gameState.streak >= 5) {badges.push('Hot Streak');}
  if (gameState.streak >= 10) {badges.push('Unstoppable');}
  if (gameState.score >= 1000) {badges.push('High Scorer');}
  if (gameState.score >= 5000) {badges.push('Elite Player');}

  return badges;
}

/**
 * Position to index converter
 */
export function positionToIndex(pos: Position, gridSize: number): number {
  return pos.row * gridSize + pos.col;
}

/**
 * Index to position converter
 */
export function indexToPosition(index: number, gridSize: number): Position {
  return {
    row: Math.floor(index / gridSize),
    col: index % gridSize,
  };
}
