'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TileProps {
  index: number;
  isObstacle: boolean;
  isStartBall: boolean;
  isEndBall: boolean;
  isInUserPath: boolean;
  onMouseDown: () => void;
  onMouseEnter: () => void;
  disabled: boolean;
  showObstacles: boolean;
  showFadedObstacles: boolean;
}

export default function Tile({
  index,
  isObstacle,
  isStartBall,
  isEndBall,
  isInUserPath,
  onMouseDown,
  onMouseEnter,
  disabled,
  showObstacles,
  showFadedObstacles,
}: TileProps) {
  // Determine tile state for styling
  const getTileStyle = () => {
    if (isStartBall) {
      return 'bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/50 border-green-300';
    }
    if (isEndBall) {
      return 'bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/50 border-blue-300';
    }
    if (showObstacles && isObstacle) {
      return 'bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/50 border-red-400';
    }
    if (showFadedObstacles && isObstacle) {
      return 'bg-gradient-to-br from-red-500/30 to-rose-600/30 border-red-400/30';
    }
    if (isInUserPath) {
      return 'bg-gradient-to-br from-primary to-accent shadow-md shadow-primary/30 border-primary';
    }
    return 'bg-card hover:bg-muted/50 border-border';
  };

  // Handle touch events for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    onMouseDown();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    if (element && element !== e.currentTarget) {
      // Trigger enter on the tile we're touching
      onMouseEnter();
    }
  };

  return (
    <motion.div
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      className={cn(
        'aspect-square rounded-md sm:rounded-lg border sm:border-2 transition-all duration-150 relative touch-none',
        getTileStyle(),
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-crosshair',
        'select-none'
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: index * 0.01 }}
    >
      {/* Ball indicators */}
      {isStartBall && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <div className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white/90 shadow-lg" />
        </motion.div>
      )}
      {isEndBall && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <div className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white/90 shadow-lg" />
        </motion.div>
      )}
      
      {/* Pulsing effect for obstacles during preview */}
      {showObstacles && isObstacle && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-red-400"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}
      
      {/* Faded obstacle indicator */}
      {showFadedObstacles && isObstacle && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-red-400/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  );
}
