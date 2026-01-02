/**
 * MongoDB Database Abstraction Layer
 */

import { getDatabase as getMongoDatabase } from './mongodb';
import { ObjectId } from 'mongodb';

/**
 * Database operations interface
 */
export interface DatabaseOperations {
  // User operations
  findUser(email: string): Promise<any>;
  createUser(user: any): Promise<any>;
  updateUser(id: string, updates: any): Promise<void>;
  
  // Palace operations
  findPalacesByUserId(userId: string): Promise<any[]>;
  createPalace(palace: any): Promise<any>;
  
  // Game score operations
  createGameScore(score: any): Promise<any>;
  getLeaderboard(gameId: string, limit?: number): Promise<any[]>;
}

/**
 * MongoDB Database Manager
 */
class MongoDBManager implements DatabaseOperations {
  async findUser(email: string): Promise<any> {
    const db = await getMongoDatabase();
    return await db.collection('users').findOne({ email });
  }

  async createUser(user: any): Promise<any> {
    const db = await getMongoDatabase();
    const now = new Date();
    const newUser = {
      ...user,
      createdAt: now,
      updatedAt: now,
    };
    const result = await db.collection('users').insertOne(newUser);
    return { ...newUser, _id: result.insertedId };
  }

  async updateUser(id: string, updates: any): Promise<void> {
    const db = await getMongoDatabase();
    await db.collection('users').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  }

  async findPalacesByUserId(userId: string): Promise<any[]> {
    const db = await getMongoDatabase();
    return await db.collection('palaces')
      .find({ userId: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .toArray();
  }

  async createPalace(palace: any): Promise<any> {
    const db = await getMongoDatabase();
    const now = new Date();
    const newPalace = {
      ...palace,
      createdAt: now,
      updatedAt: now,
    };
    const result = await db.collection('palaces').insertOne(newPalace);
    return { ...newPalace, _id: result.insertedId };
  }

  async createGameScore(score: any): Promise<any> {
    const db = await getMongoDatabase();
    const result = await db.collection('game_scores').insertOne(score);
    return { ...score, _id: result.insertedId };
  }

  async getLeaderboard(gameId: string, limit = 10): Promise<any[]> {
    const db = await getMongoDatabase();
    return await db.collection('game_scores')
      .find({ gameId })
      .sort({ score: -1, completedAt: -1 })
      .limit(limit)
      .toArray();
  }
}


// Export singleton instance
export const db = new MongoDBManager();
export default db;
