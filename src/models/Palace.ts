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
 * A single mnemonic "station" (locus) within a palace — the structured
 * replacement for the old client-only format that flattened stations into
 * one delimiter-joined string (`title\n\ndescription\n\nAnchor Idea: x`
 * joined by `\n\n\n`) and had to be re-parsed by splitting on those same
 * delimiters every time the palace was viewed. Storing this as real fields
 * means station data can be validated, edited, and rendered without ever
 * round-tripping through string parsing.
 */
export interface IPalaceStation {
  title: string;
  description: string;
  anchorIdea?: string;
  imageUrl?: string; // Optional external image URL for this station
}

/**
 * Palace Model Interface
 * Represents a memory palace in the database. A palace is either (or both):
 * - A Matterport 3D tour (matterportLink + rooms), or
 * - A mnemonic "loci" palace built from structured stations (stations + type)
 */
export interface IPalace {
  _id?: ObjectId;
  userId: ObjectId; // Reference to the user who owns this palace
  name: string;
  matterportLink?: string;
  imgSrc?: string;
  folderId?: string | null; // Reference to folder for organization
  rooms?: IPalaceRoom[]; // List of rooms with support image counts (Matterport tours)
  stations?: IPalaceStation[]; // Structured mnemonic stations (loci-method palaces)
  type?: string; // e.g. "House", "Library", "Museum", "Custom"
  createdAt: Date;
  updatedAt: Date;
  // Soft-delete marker. Present only while a palace is in the trash; a TTL
  // index on this field purges it permanently 30 days after deletion. Never
  // set on a live palace, and never queried without an explicit intent to
  // include trashed items.
  deletedAt?: Date;
}

/**
 * A snapshot of a palace's content taken immediately before an overwriting
 * PUT, so an accidental or bad edit can be recovered. Pruned by TTL after
 * 30 days — this is a recovery window, not permanent version history.
 */
export interface IPalaceHistory {
  _id?: ObjectId;
  palaceId: ObjectId;
  userId: ObjectId;
  snapshot: Omit<IPalace, '_id' | 'userId'>;
  snapshotAt: Date;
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
 * Collection names in MongoDB
 */
export const PALACES_COLLECTION = 'palaces';
export const PALACE_FOLDERS_COLLECTION = 'palace_folders';
export const PALACE_HISTORY_COLLECTION = 'palace_history';
