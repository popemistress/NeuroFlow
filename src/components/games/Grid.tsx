'use client';

import { motion } from 'framer-motion';
import Tile from './Tile';
import { Position } from '@/lib/gameLogic';

interface GridProps {
  gridSize: number;
  obstacles: Position[];
  startBall: Position;
  endBall: Position;
  userPath: Position[];
  onTileMouseDown: (position: Position) => void;
  onTileMouseEnter: (position: Position) => void;
  disabled: boolean;
  showObstacles: boolean;
  showFadedObstacles: boolean;
  showBalls: boolean;
}

export default function Grid({
  gridSize,
  obstacles,
  startBall,
  endBall,
  userPath,
  onTileMouseDown,
  onTileMouseEnter,
  disabled,
  showObstacles,
  showFadedObstacles,
  showBalls,
}: GridProps) {
  // Check if a position is an obstacle
  const isObstacle = (row: number, col: number): boolean => {
    return obstacles.some((pos) => pos.row === row && pos.col === col);
  };

  // Check if a position is the start ball (only show if showBalls is true)
  const isStartBall = (row: number, col: number): boolean => {
    return showBalls && startBall.row === row && startBall.col === col;
  };

  // Check if a position is the end ball (only show if showBalls is true)
  const isEndBall = (row: number, col: number): boolean => {
    return showBalls && endBall.row === row && endBall.col === col;
  };

  // Check if a position is in user's drawn path
  const isInUserPath = (row: number, col: number): boolean => {
    return userPath.some((pos) => pos.row === row && pos.col === col);
  };

  // Generate grid tiles
  const tiles = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const index = row * gridSize + col;
      tiles.push(
        <Tile
          key={`${row}-${col}`}
          index={index}
          isObstacle={isObstacle(row, col)}
          isStartBall={isStartBall(row, col)}
          isEndBall={isEndBall(row, col)}
          isInUserPath={isInUserPath(row, col)}
          onMouseDown={() => onTileMouseDown({ row, col })}
          onMouseEnter={() => onTileMouseEnter({ row, col })}
          disabled={disabled}
          showObstacles={showObstacles}
          showFadedObstacles={showFadedObstacles}
        />
      );
    }
  }

  return (
    <motion.div
      className="w-full max-w-xl mx-auto p-2 sm:p-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="grid gap-0.5 sm:gap-1 md:gap-1.5"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          maxWidth: '100%',
          aspectRatio: '1/1',
        }}
        onMouseLeave={() => {}} // Prevent drawing outside grid
        onTouchEnd={() => {}} // Prevent drawing outside grid on mobile
      >
        {tiles}
      </div>
    </motion.div>
  );
}
