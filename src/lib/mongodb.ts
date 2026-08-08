import { MongoClient, Db } from 'mongodb';

if (!process.env.MONGODB_URI) {
  throw new Error('Please add your MongoDB URI to .env.local');
}

const uri = process.env.MONGODB_URI;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  const globalWithMongo = global as typeof globalThis & {
    _mongoClient?: MongoClient;
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options);
    globalWithMongo._mongoClient = client;
    globalWithMongo._mongoClientPromise = client.connect();
  }
  client = globalWithMongo._mongoClient!;
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise;

let indexesReady: Promise<void> | null = null;

// Helper function to get the database
export async function getDatabase(): Promise<Db> {
  const client = await clientPromise;
  const database = client.db();

  // Runs once per process (memoized), creating any indexes that don't
  // already exist. createIndex is idempotent, so this is safe to race
  // across concurrent cold-start requests.
  if (!indexesReady) {
    const { ensureIndexes } = await import('./ensure-indexes');
    indexesReady = ensureIndexes(database).catch((error) => {
      indexesReady = null; // allow retry on next call if it failed
      console.error('Failed to ensure MongoDB indexes:', error);
    });
  }
  await indexesReady;

  return database;
}

/**
 * Synchronous Db handle for callers (e.g. Better Auth's mongodb adapter)
 * that need a `Db` instance at module-init time. The MongoDB driver
 * connects lazily on first command, so this is safe to use immediately.
 */
export const db: Db = client.db();
