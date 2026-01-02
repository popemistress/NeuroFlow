const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://dbuser:1P%4055W0rd@localhost:27017/neuroflow?authSource=admin';
const ADMIN_EMAIL = 'siteadmin@neuroacademy.io';

async function makeAdmin() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('neuroflow');
    const usersCollection = db.collection('users');
    
    // Check if user exists
    const user = await usersCollection.findOne({ email: ADMIN_EMAIL });
    
    if (!user) {
      console.log(`❌ User ${ADMIN_EMAIL} not found in database.`);
      console.log('Please create this account first by registering at the website.');
      return;
    }
    
    console.log(`Found user: ${user.name} (${user.email})`);
    console.log(`Current role: ${user.role || 'user'}`);
    
    // Update user to admin
    const result = await usersCollection.updateOne(
      { email: ADMIN_EMAIL },
      { 
        $set: { 
          role: 'admin',
          updatedAt: new Date()
        } 
      }
    );
    
    if (result.modifiedCount > 0) {
      console.log(`✅ Successfully granted admin role to ${ADMIN_EMAIL}`);
    } else {
      console.log(`ℹ️  User already has admin role`);
    }
    
    // Verify the update
    const updatedUser = await usersCollection.findOne({ email: ADMIN_EMAIL });
    console.log(`\nVerified role: ${updatedUser.role}`);
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await client.close();
  }
}

makeAdmin();
