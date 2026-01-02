/**
 * MongoDB Database Initialization Script
 * Creates the neuroflow database with all required collections and indexes
 */

const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://dbuser:1P%4055W0rd@localhost:27017/neuroflow?authSource=admin';

async function initializeDatabase() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    console.log('Connecting to MongoDB...');
    await client.connect();
    console.log('✓ Connected to MongoDB');
    
    const db = client.db('neuroflow');
    
    // Create collections with validation
    console.log('\nCreating collections...');
    
    // Users collection
    try {
      await db.createCollection('users', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['name', 'email', 'provider', 'createdAt', 'updatedAt'],
            properties: {
              name: { bsonType: 'string', minLength: 2, maxLength: 100 },
              email: { bsonType: 'string' },
              password: { bsonType: 'string' },
              image: { bsonType: 'string' },
              provider: { enum: ['credentials', 'google'] },
              googleId: { bsonType: 'string' },
              emailVerified: { bsonType: 'date' },
              role: { enum: ['user', 'admin'] },
              membership: { bsonType: 'object' },
              payments: { bsonType: 'array' },
              credits: { bsonType: 'object' },
              createdAt: { bsonType: 'date' },
              updatedAt: { bsonType: 'date' }
            }
          }
        }
      });
      console.log('✓ Created users collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - users collection already exists');
      } else {
        throw err;
      }
    }
    
    // Palaces collection
    try {
      await db.createCollection('palaces', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['userId', 'name', 'matterportLink', 'createdAt', 'updatedAt'],
            properties: {
              userId: { bsonType: 'objectId' },
              name: { bsonType: 'string', minLength: 1, maxLength: 200 },
              matterportLink: { bsonType: 'string' },
              imgSrc: { bsonType: 'string' },
              folderId: { bsonType: ['string', 'null'] },
              rooms: { bsonType: 'array' },
              createdAt: { bsonType: 'date' },
              updatedAt: { bsonType: 'date' }
            }
          }
        }
      });
      console.log('✓ Created palaces collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - palaces collection already exists');
      } else {
        throw err;
      }
    }
    
    // Palace folders collection
    try {
      await db.createCollection('palace_folders', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['userId', 'name', 'color', 'createdAt'],
            properties: {
              userId: { bsonType: 'objectId' },
              name: { bsonType: 'string' },
              color: { bsonType: 'string' },
              parentId: { bsonType: ['string', 'null'] },
              createdAt: { bsonType: 'date' }
            }
          }
        }
      });
      console.log('✓ Created palace_folders collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - palace_folders collection already exists');
      } else {
        throw err;
      }
    }
    
    // Game scores collection
    try {
      await db.createCollection('game_scores');
      console.log('✓ Created game_scores collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - game_scores collection already exists');
      } else {
        throw err;
      }
    }
    
    // Game sessions collection
    try {
      await db.createCollection('gameSessions');
      console.log('✓ Created gameSessions collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - gameSessions collection already exists');
      } else {
        throw err;
      }
    }
    
    // Game user stats collection
    try {
      await db.createCollection('gameUserStats');
      console.log('✓ Created gameUserStats collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - gameUserStats collection already exists');
      } else {
        throw err;
      }
    }
    
    // Game progress collection
    try {
      await db.createCollection('game_progress');
      console.log('✓ Created game_progress collection');
    } catch (err) {
      if (err.code === 48) {
        console.log('  - game_progress collection already exists');
      } else {
        throw err;
      }
    }
    
    // Create indexes
    console.log('\nCreating indexes...');
    
    // Users indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    console.log('✓ Created unique index on users.email');
    
    await db.collection('users').createIndex({ googleId: 1 }, { unique: true, sparse: true });
    console.log('✓ Created unique sparse index on users.googleId');
    
    await db.collection('users').createIndex({ provider: 1 });
    console.log('✓ Created index on users.provider');
    
    await db.collection('users').createIndex({ role: 1 });
    console.log('✓ Created index on users.role');
    
    await db.collection('users').createIndex({ 'membership.status': 1 });
    console.log('✓ Created index on users.membership.status');
    
    // Palaces indexes
    await db.collection('palaces').createIndex({ userId: 1 });
    console.log('✓ Created index on palaces.userId');
    
    await db.collection('palaces').createIndex({ userId: 1, createdAt: -1 });
    console.log('✓ Created compound index on palaces.userId and createdAt');
    
    await db.collection('palaces').createIndex({ folderId: 1 });
    console.log('✓ Created index on palaces.folderId');
    
    // Palace folders indexes
    await db.collection('palace_folders').createIndex({ userId: 1 });
    console.log('✓ Created index on palace_folders.userId');
    
    await db.collection('palace_folders').createIndex({ userId: 1, parentId: 1 });
    console.log('✓ Created compound index on palace_folders.userId and parentId');
    
    // Game scores indexes
    await db.collection('game_scores').createIndex({ userId: 1 });
    console.log('✓ Created index on game_scores.userId');
    
    await db.collection('game_scores').createIndex({ gameId: 1, score: -1 });
    console.log('✓ Created compound index on game_scores.gameId and score');
    
    await db.collection('game_scores').createIndex({ sessionId: 1 });
    console.log('✓ Created index on game_scores.sessionId');
    
    // Game sessions indexes
    await db.collection('gameSessions').createIndex({ sessionId: 1 }, { unique: true });
    console.log('✓ Created unique index on gameSessions.sessionId');
    
    await db.collection('gameSessions').createIndex({ userId: 1, gameId: 1 });
    console.log('✓ Created compound index on gameSessions.userId and gameId');
    
    // Game user stats indexes
    await db.collection('gameUserStats').createIndex({ userId: 1, gameId: 1 }, { unique: true });
    console.log('✓ Created unique compound index on gameUserStats.userId and gameId');
    
    await db.collection('gameUserStats').createIndex({ gameId: 1, bestScore: -1 });
    console.log('✓ Created compound index on gameUserStats.gameId and bestScore');
    
    // Game progress indexes
    await db.collection('game_progress').createIndex({ email: 1, game: 1 }, { unique: true });
    console.log('✓ Created unique compound index on game_progress.email and game');
    
    console.log('\n✅ Database initialization completed successfully!');
    console.log('\nCollections created:');
    const collections = await db.listCollections().toArray();
    collections.forEach(col => console.log(`  - ${col.name}`));
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  } finally {
    await client.close();
    console.log('\n✓ Connection closed');
  }
}

// Run initialization
initializeDatabase();
