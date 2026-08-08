'use client';

import { motion } from 'framer-motion';
import { Trophy, TrendingUp } from 'lucide-react';
import { UserRank, getRankTier, getRankDisplayName, getProgressToNextRank, getRankColor } from '@/lib/ranks';

interface RankDisplayProps {
  rank: UserRank;
  compact?: boolean;
  showProgress?: boolean;
}

export default function RankDisplay({ rank, compact = false, showProgress = true }: RankDisplayProps) {
  const tier = getRankTier(rank.currentTier);
  const displayName = getRankDisplayName(rank);
  const progress = getProgressToNextRank(rank);

  if (!tier) {return null;}

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{
            background: `linear-gradient(135deg, ${tier.colorHex}, ${adjustColor(tier.colorHex, -30)})`,
            boxShadow: `0 0 10px ${getRankColor(tier.tier, 0.5)}`,
          }}
        >
          {tier.tier}
        </div>
        <div>
          <div className="text-sm font-bold text-foreground">{displayName}</div>
          <div className="text-xs text-muted-foreground">
            {rank.totalWins} wins • {Math.round(rank.winRate * 100)}%
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold relative"
            style={{
              background: `linear-gradient(135deg, ${tier.colorHex}, ${adjustColor(tier.colorHex, -30)})`,
              boxShadow: `0 0 20px ${getRankColor(tier.tier, 0.4)}`,
            }}
          >
            {/* Pulsing ring for high tiers */}
            {tier.tier >= 9 && (
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: `3px solid ${tier.colorHex}` }}
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.6, 0.2, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
            <Trophy className="w-8 h-8" />
          </div>
          
          <div>
            <h3
              className="text-2xl font-bold"
              style={{ color: tier.colorHex }}
            >
              {tier.name}
            </h3>
            <p className="text-lg text-muted-foreground">
              Tier {tier.subTiers[rank.currentSubTier]}
            </p>
          </div>
        </div>

        {/* Win rate badge */}
        <div className="text-right">
          <div className="text-3xl font-bold text-foreground">
            {Math.round(rank.winRate * 100)}%
          </div>
          <div className="text-sm text-muted-foreground">Win Rate</div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground italic mb-4 border-l-4 pl-3" style={{ borderColor: tier.colorHex }}>
        {tier.description}
      </p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-foreground">{rank.totalWins}</div>
          <div className="text-xs text-muted-foreground">Total Wins</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-foreground">{rank.totalGames}</div>
          <div className="text-xs text-muted-foreground">Games Played</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold" style={{ color: tier.colorHex }}>
            {tier.tier}
          </div>
          <div className="text-xs text-muted-foreground">Rank Tier</div>
        </div>
      </div>

      {/* Progress to next rank */}
      {showProgress && progress.nextRank && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              <span>Progress to {progress.nextRank.name}</span>
            </div>
            <span className="text-sm font-semibold text-foreground">
              {progress.current} / {progress.needed}
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${tier.colorHex}, ${progress.nextRank.colorHex})`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress.percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {Math.round(progress.percentage)}% complete
          </p>
        </div>
      )}

      {/* Max rank message */}
      {!progress.nextRank && (
        <div className="text-center p-4 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-lg">
          <p className="text-sm font-semibold" style={{ color: tier.colorHex }}>
            🏆 Maximum Rank Achieved! 🏆
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            You've reached the pinnacle of Mind Mastery
          </p>
        </div>
      )}
    </div>
  );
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
