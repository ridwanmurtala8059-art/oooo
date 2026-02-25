/**
 * MongoDB Connection Test
 * Run with: npx ts-node test-mongodb.ts
 * This script validates your MongoDB connection without starting the full bot
 */

require('dotenv').config();
import mongoose from 'mongoose';
import { MONGODB_URL } from './src/config';

const testMongodbConnection = async () => {
  console.log('\n🔍 MongoDB Connection Test\n');
  console.log('Connection String:', MONGODB_URL.replace(/:[^:]*@/, ':****@'));
  
  try {
    console.log('\n⏳ Attempting to connect...');
    
    const connection = await mongoose.connect(MONGODB_URL, {
      autoCreate: true,
      retryReads: true,
      retryWrites: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✅ MongoDB Connection Successful!');
    console.log(`   Host: ${connection.connection.host}`);
    console.log(`   Database: ${connection.connection.db?.databaseName}`);
    console.log(`   State: ${connection.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    
    // List all collections
    const collections = await connection.connection.db?.listCollections().toArray();
    console.log(`\n📦 Collections Found: ${collections?.length || 0}`);
    if (collections && collections.length > 0) {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Test completed successfully!\n');
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ MongoDB Connection Failed!');
    console.error('Error:', error instanceof Error ? error.message : String(error));
    console.error('\n⚠️  Troubleshooting Tips:');
    console.error('   1. Verify MONGODB_URL in .env file');
    console.error('   2. Check MongoDB username and password (special chars need URL encoding)');
    console.error('   3. Ensure IP address is whitelisted in MongoDB Atlas');
    console.error('   4. Check your internet connection');
    console.error('   5. Verify the database name exists\n');
    process.exit(1);
  }
};

testMongodbConnection();
