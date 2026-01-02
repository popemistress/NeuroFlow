/**
 * Admin Setup Script
 * Run this script to grant admin access to a user
 * Usage: node scripts/setup-admin.js <email>
 */

const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '.env.local' });

async function setupAdmin(email) {
  if (!email) {
    console.error('❌ Error: Email is required');
    console.log('Usage: node scripts/setup-admin.js <email>');
    process.exit(1);
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error('❌ Error: MONGODB_URI not found in environment variables');
    process.exit(1);
  }

  const client = new MongoClient(mongoUri);

  try {
    console.log('🔌 Connecting to MongoDB...');
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db();
    const usersCollection = db.collection('users');

    // Find the user
    const user = await usersCollection.findOne({ email });

    if (!user) {
      console.error(`❌ Error: User with email "${email}" not found`);
      console.log('💡 Tip: Make sure the user has registered first');
      process.exit(1);
    }

    // Update user role to admin
    const result = await usersCollection.updateOne(
      { email },
      { 
        $set: { 
          role: 'admin',
          updatedAt: new Date()
        } 
      }
    );

    if (result.modifiedCount > 0) {
      console.log('✅ Success! Admin role granted to:', email);
      console.log('🎉 You can now access the admin panel at /admin');
    } else if (user.role === 'admin') {
      console.log('ℹ️  User already has admin role');
    } else {
      console.error('❌ Error: Failed to update user role');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await client.close();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Get email from command line arguments
const email = process.argv[2];
setupAdmin(email);
