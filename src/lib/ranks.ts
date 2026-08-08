/**
 * Ranking System for Perilous Path
 * 12-tier Mind & Memory Mastery progression
 */

export interface RankTier {
  tier: number;
  name: string;
  color: string;
  colorHex: string;
  requiredWins: number;
  winRateThreshold: number;
  description: string;
  promotionAnimation: string;
  subTiers: string[];
}

export interface UserRank {
  currentTier: number;
  currentSubTier: number; // 0 = I, 1 = II, 2 = III
  totalWins: number;
  totalGames: number;
  winRate: number;
  lastPromotion?: Date;
}

export const RANK_TIERS: RankTier[] = [
  {
    tier: 1,
    name: "Beginner Mind",
    color: "Bronze",
    colorHex: "#CD7F32",
    requiredWins: 2,
    winRateThreshold: 0.7,
    description: "You've taken your first step into mastering memory. Every recall strengthens your path.",
    promotionAnimation: "Bronze particles swirl into the air as a glowing neuron lights up",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 2,
    name: "Focus Initiate",
    color: "Copper",
    colorHex: "#B87333",
    requiredWins: 5,
    winRateThreshold: 0.7,
    description: "Your concentration deepens, connections strengthen, and memory recall sharpens.",
    promotionAnimation: "A flash of copper light radiates outward as a memory grid forms behind the rank badge",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 3,
    name: "Cognitive Adept",
    color: "Silver",
    colorHex: "#C0C0C0",
    requiredWins: 10,
    winRateThreshold: 0.7,
    description: "Thought patterns align; your mind adapts faster with each challenge.",
    promotionAnimation: "Silver neurons pulse across the screen forming the Adept insignia",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 4,
    name: "Recall Strategist",
    color: "Gold",
    colorHex: "#FFD700",
    requiredWins: 25,
    winRateThreshold: 0.7,
    description: "You've mastered pattern recall and strategic insight.",
    promotionAnimation: "Golden light bursts into a rotating ring around your avatar, announcing your new rank",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 5,
    name: "Thought Architect",
    color: "Emerald",
    colorHex: "#50C878",
    requiredWins: 35,
    winRateThreshold: 0.7,
    description: "You now build complex memory structures and visualize patterns effortlessly.",
    promotionAnimation: "Emerald circuits form a glowing geometric brain, signaling mastery",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 6,
    name: "Insight Tactician",
    color: "Sapphire",
    colorHex: "#0F52BA",
    requiredWins: 50,
    winRateThreshold: 0.7,
    description: "Your cognitive reflexes rival the best; insight and precision drive every move.",
    promotionAnimation: "Blue energy flows through neuron lines, crystallizing into your rank emblem",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 7,
    name: "Memory Veteran",
    color: "Amethyst",
    colorHex: "#9966CC",
    requiredWins: 70,
    winRateThreshold: 0.7,
    description: "Years of focus have sharpened your retention; you recall what others forget.",
    promotionAnimation: "Amethyst light pulses from a fractal pattern, revealing your title",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 8,
    name: "Mind Guardian",
    color: "Crimson",
    colorHex: "#DC143C",
    requiredWins: 85,
    winRateThreshold: 0.7,
    description: "Your mind stands as a fortress of mental clarity and discipline.",
    promotionAnimation: "A crimson aura radiates around a glowing neuron sigil, locking into place",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 9,
    name: "Visionary",
    color: "Platinum",
    colorHex: "#E5E4E2",
    requiredWins: 100,
    winRateThreshold: 0.7,
    description: "Your thoughts transcend limits — you see patterns beyond perception.",
    promotionAnimation: "Platinum shards converge into a lens flare that morphs into your title",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 10,
    name: "Mastermind",
    color: "Diamond",
    colorHex: "#B9F2FF",
    requiredWins: 125,
    winRateThreshold: 0.7,
    description: "Your mind executes flawless precision — you've reached cognitive perfection.",
    promotionAnimation: "Diamond particles spiral and reform as neurons fire in perfect sync",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 11,
    name: "Neuro Sage",
    color: "Obsidian",
    colorHex: "#0B0C10",
    requiredWins: 150,
    winRateThreshold: 0.7,
    description: "A sage of cognition — where wisdom, memory, and mastery meet.",
    promotionAnimation: "Obsidian energy engulfs the screen as neural pathways illuminate in a spiral",
    subTiers: ["I", "II", "III"],
  },
  {
    tier: 12,
    name: "Grand Master of Mind",
    color: "Prismatic",
    colorHex: "#FFFFFF",
    requiredWins: 200,
    winRateThreshold: 0.7,
    description: "You are one with thought itself — every memory, every insight, transcends limitation.",
    promotionAnimation: "A blinding prismatic explosion forms a glowing neural crown as ethereal music signals your ascension",
    subTiers: ["I", "II", "III"],
  },
];

/**
 * Calculate user's current rank based on wins and win rate
 */
export function calculateRank(totalWins: number, winRate: number): UserRank {
  // Must maintain 70%+ win rate
  if (winRate < 0.7) {
    // If below threshold, stay at current tier but don't advance
    const currentTier = getCurrentTierByWins(totalWins);
    return {
      currentTier: currentTier.tier,
      currentSubTier: 0,
      totalWins,
      totalGames: Math.round(totalWins / winRate),
      winRate,
    };
  }

  // Find highest tier they qualify for
  let qualifiedTier = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (totalWins >= tier.requiredWins && winRate >= tier.winRateThreshold) {
      qualifiedTier = tier;
    } else {
      break;
    }
  }

  // Calculate sub-tier based on progress to next tier
  const currentTierIndex = RANK_TIERS.findIndex(t => t.tier === qualifiedTier.tier);
  const nextTier = RANK_TIERS[currentTierIndex + 1];
  
  let subTier = 0;
  if (nextTier) {
    const winsInTier = totalWins - qualifiedTier.requiredWins;
    const winsNeededForNextTier = nextTier.requiredWins - qualifiedTier.requiredWins;
    const progress = winsInTier / winsNeededForNextTier;
    
    if (progress >= 0.66) {subTier = 2;} // III
    else if (progress >= 0.33) {subTier = 1;} // II
    else {subTier = 0;} // I
  } else {
    // Max tier - use wins beyond requirement
    const winsAboveMax = totalWins - qualifiedTier.requiredWins;
    if (winsAboveMax >= 100) {subTier = 2;}
    else if (winsAboveMax >= 50) {subTier = 1;}
    else {subTier = 0;}
  }

  return {
    currentTier: qualifiedTier.tier,
    currentSubTier: subTier,
    totalWins,
    totalGames: Math.round(totalWins / winRate),
    winRate,
  };
}

/**
 * Get current tier by wins (ignoring win rate for display purposes)
 */
function getCurrentTierByWins(totalWins: number): RankTier {
  let currentTier = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (totalWins >= tier.requiredWins) {
      currentTier = tier;
    } else {
      break;
    }
  }
  return currentTier;
}

/**
 * Get rank tier by tier number
 */
export function getRankTier(tier: number): RankTier | undefined {
  return RANK_TIERS.find(t => t.tier === tier);
}

/**
 * Check if user was promoted after a game
 */
export function checkPromotion(
  previousRank: UserRank,
  newRank: UserRank
): { promoted: boolean; newTier?: RankTier; newSubTier?: number } {
  // Check tier promotion
  if (newRank.currentTier > previousRank.currentTier) {
    return {
      promoted: true,
      newTier: getRankTier(newRank.currentTier),
      newSubTier: newRank.currentSubTier,
    };
  }
  
  // Check sub-tier promotion within same tier
  if (
    newRank.currentTier === previousRank.currentTier &&
    newRank.currentSubTier > previousRank.currentSubTier
  ) {
    return {
      promoted: true,
      newTier: getRankTier(newRank.currentTier),
      newSubTier: newRank.currentSubTier,
    };
  }

  return { promoted: false };
}

/**
 * Get rank display name with sub-tier
 */
export function getRankDisplayName(rank: UserRank): string {
  const tier = getRankTier(rank.currentTier);
  if (!tier) {return "Unranked";}
  
  const subTierName = tier.subTiers[rank.currentSubTier] || "I";
  return `${tier.name} ${subTierName}`;
}

/**
 * Get progress to next rank
 */
export function getProgressToNextRank(rank: UserRank): {
  current: number;
  needed: number;
  percentage: number;
  nextRank?: RankTier;
} {
  const currentTier = getRankTier(rank.currentTier);
  if (!currentTier) {
    return { current: 0, needed: RANK_TIERS[0].requiredWins, percentage: 0 };
  }

  const currentTierIndex = RANK_TIERS.findIndex(t => t.tier === rank.currentTier);
  const nextTier = RANK_TIERS[currentTierIndex + 1];

  if (!nextTier) {
    // Max rank
    return {
      current: rank.totalWins,
      needed: rank.totalWins,
      percentage: 100,
    };
  }

  const winsInCurrentTier = rank.totalWins - currentTier.requiredWins;
  const winsNeededForNext = nextTier.requiredWins - currentTier.requiredWins;
  const percentage = Math.min(100, (winsInCurrentTier / winsNeededForNext) * 100);

  return {
    current: rank.totalWins,
    needed: nextTier.requiredWins,
    percentage,
    nextRank: nextTier,
  };
}

/**
 * Get rank color with opacity
 */
export function getRankColor(tier: number, opacity: number = 1): string {
  const rankTier = getRankTier(tier);
  if (!rankTier) {return `rgba(205, 127, 50, ${opacity})`;}
  
  // Convert hex to rgba
  const hex = rankTier.colorHex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}
