'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { RankTier } from '@/lib/ranks';
import { Trophy, Zap, Brain, Crown } from 'lucide-react';

interface PromotionAnimationProps {
  isOpen: boolean;
  rank: RankTier;
  subTier: number;
  onComplete: () => void;
}

export default function PromotionAnimation({
  isOpen,
  rank,
  subTier,
  onComplete,
}: PromotionAnimationProps) {
  const [showTitle, setShowTitle] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Trigger confetti
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      
      const colors = [rank.colorHex, '#FFFFFF', adjustColor(rank.colorHex, 40)];
      
      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({
          particleCount,
          spread: 70,
          origin: { y: 0.6 },
          colors,
          ticks: 200,
        });
      }, 250);

      // Show elements sequentially
      setTimeout(() => setShowTitle(true), 500);
      setTimeout(() => setShowDescription(true), 1500);
      setTimeout(() => onComplete(), 4000);

      return () => clearInterval(interval);
    } else {
      setShowTitle(false);
      setShowDescription(false);
    }
  }, [isOpen, rank, onComplete]);

  const subTierName = rank.subTiers[subTier] || 'I';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center"
          >
            {/* Rank-specific background animation */}
            <RankBackgroundAnimation rank={rank} />

            {/* Main content */}
            <div className="relative z-10 text-center px-4">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="mb-8"
              >
                <div
                  className="w-32 h-32 mx-auto rounded-full flex items-center justify-center relative"
                  style={{
                    background: `linear-gradient(135deg, ${rank.colorHex}, ${adjustColor(rank.colorHex, -30)})`,
                    boxShadow: `0 0 60px ${rank.colorHex}`,
                  }}
                >
                  {/* Pulsing ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `4px solid ${rank.colorHex}` }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 0.3, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  
                  {getRankIcon(rank.tier)}
                </div>
              </motion.div>

              {/* "PROMOTED!" text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-4"
              >
                <h2 className="text-2xl font-bold text-white/80 tracking-widest">
                  PROMOTED!
                </h2>
              </motion.div>

              {/* Rank title */}
              <AnimatePresence>
                {showTitle && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 150 }}
                  >
                    <h1
                      className="text-6xl font-bold mb-2"
                      style={{
                        color: rank.colorHex,
                        textShadow: `0 0 30px ${rank.colorHex}`,
                      }}
                    >
                      {rank.name}
                    </h1>
                    <p
                      className="text-3xl font-semibold mb-6"
                      style={{ color: adjustColor(rank.colorHex, 60) }}
                    >
                      {subTierName}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Description */}
              <AnimatePresence>
                {showDescription && (
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xl text-white/90 max-w-2xl mx-auto italic"
                  >
                    "{rank.description}"
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Rank-specific background animations
 */
function RankBackgroundAnimation({ rank }: { rank: RankTier }) {
  const particleCount = 20;
  
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Particles */}
      {Array.from({ length: particleCount }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: rank.colorHex,
            boxShadow: `0 0 10px ${rank.colorHex}`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Neural network lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.line
            key={i}
            x1={`${Math.random() * 100}%`}
            y1={`${Math.random() * 100}%`}
            x2={`${Math.random() * 100}%`}
            y2={`${Math.random() * 100}%`}
            stroke={rank.colorHex}
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 2,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </svg>

      {/* Rank-specific special effect */}
      {rank.tier === 12 && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          }}
          animate={{
            background: [
              'radial-gradient(circle, rgba(255,0,0,0.1) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(0,255,0,0.1) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(0,0,255,0.1) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(255,0,0,0.1) 0%, transparent 70%)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
    </div>
  );
}

/**
 * Get icon for rank tier
 */
function getRankIcon(tier: number) {
  const iconClass = "w-16 h-16 text-white";
  
  if (tier >= 12) {return <Crown className={iconClass} />;}
  if (tier >= 9) {return <Brain className={iconClass} />;}
  if (tier >= 5) {return <Zap className={iconClass} />;}
  return <Trophy className={iconClass} />;
}

/**
 * Adjust color brightness
 */
function adjustColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}
