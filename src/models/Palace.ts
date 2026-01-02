import { ObjectId } from 'mongodb';

/**
 * Room Interface
 * Represents a room within a palace with support image count
 */
export interface IPalaceRoom {
  name: string;
  supportImageCount: number;
}

/**
 * Palace Model Interface
 * Represents a virtual memory palace in the database
 */
export interface IPalace {
  _id?: ObjectId;
  userId: ObjectId; // Reference to the user who owns this palace
  name: string;
  matterportLink: string;
  imgSrc?: string;
  folderId?: string | null; // Reference to folder for organization
  rooms?: IPalaceRoom[]; // List of rooms with support image counts
  createdAt: Date;
  updatedAt: Date;
}

export interface IPalaceFolder {
  _id?: ObjectId;
  userId: ObjectId;
  name: string;
  color: string;
  parentId?: string | null; // Reference to parent folder for nesting
  createdAt: Date;
}

/**
 * Palace Schema Validation
 * Defines the structure and constraints for palace documents
 */
export const PalaceSchema = {
  userId: { type: 'objectId', required: true },
  name: { type: 'string', required: true, minLength: 1, maxLength: 200 },
  matterportLink: { type: 'string', required: true },
  imgSrc: { type: 'string' },
  createdAt: { type: 'date', default: () => new Date() },
  updatedAt: { type: 'date', default: () => new Date() },
};

/**
 * Collection names in MongoDB
 */
export const PALACES_COLLECTION = 'palaces';
export const PALACE_FOLDERS_COLLECTION = 'palace_folders';
