import { ObjectId } from 'mongodb';

export interface GameScore {
  _id?: ObjectId;
  userId: string;
  userEmail: string;
  userName: string;
  gameId: string;
  score: number;
  level: number;
  stars: number;
  streak: number;
  badges: string[];
  completedAt: Date;
  sessionId: string;
}

export interface GameSession {
  _id?: ObjectId;
  userId: string;
  userEmail: string;
  gameId: string;
  startedAt: Date;
  endedAt?: Date;
  totalScore: number;
  highestLevel: number;
  totalGames: number;
  averageStars: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  userEmail: string;
  score: number;
  level: number;
  stars: number;
  completedAt: Date;
}
