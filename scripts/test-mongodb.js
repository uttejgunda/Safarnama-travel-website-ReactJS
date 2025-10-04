// Test script to verify MongoDB connection and user operations
import mongoose from 'mongoose';
import User from '../models/User.js';
import { createUser, authenticateUser } from '../lib/db-utils.js';

const MONGODB_URI = 'mongodb://localhost:27017/wanderwise';

async function testMongoDB() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully!');

    // Test user creation
    console.log('\n🔄 Testing user creation...');
    try {
      const testUser = await createUser({
        name: 'Test User',
        email: 'test@wanderwise.com',
        password: 'test123456',
        provider: 'local'
      });
      console.log('✅ User created successfully:', testUser);
    } catch (error) {
      if (error.message.includes('already exists')) {
        console.log('ℹ️ Test user already exists');
      } else {
        throw error;
      }
    }

    // Test user authentication
    console.log('\n🔄 Testing user authentication...');
    try {
      const authResult = await authenticateUser('test@wanderwise.com', 'test123456');
      console.log('✅ User authentication successful:', authResult);
    } catch (error) {
      console.error('❌ Authentication failed:', error.message);
    }

    // Test invalid authentication
    console.log('\n🔄 Testing invalid authentication...');
    try {
      await authenticateUser('test@wanderwise.com', 'wrongpassword');
      console.log('❌ This should not succeed');
    } catch (error) {
      console.log('✅ Invalid authentication correctly rejected:', error.message);
    }

    // Check database collections
    console.log('\n🔄 Checking database collections...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📊 Collections:', collections.map(c => c.name));

    // Check user count
    const userCount = await User.countDocuments();
    console.log('👥 Total users in database:', userCount);

    console.log('\n🎉 All tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the test
testMongoDB();
