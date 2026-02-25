import mongoose from 'mongoose';
import { MONGODB_URL } from '../config';

const connectOptions: mongoose.ConnectOptions = {
  autoCreate: true,
  retryReads: true,
  retryWrites: true,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
};

const connectMongodb = () => {
  console.log('Attempting to connect to MongoDB...');
  return mongoose.connect(MONGODB_URL, connectOptions)
    .then(() => {
      console.log('✓ MongoDB connection successful');
      return mongoose.connection;
    })
    .catch((error) => {
      console.error('✗ MongoDB connection failed:', error.message);
      throw error;
    });
};

export default connectMongodb;
