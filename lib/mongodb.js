
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
let cachedClient = null;
let cachedDb = null;

/**
 * Connects to the MongoDB database using a cached connection if available.
 * Designed for Vercel/Serverless environments to prevent multiple connections.
 */
export async function connectToDatabase() {
  if (!uri) {
    console.error('CRITICAL: MONGODB_URI is not defined in environment variables.');
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local or Vercel dashboard.');
  }

  // If we have a cached connection, use it!
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    const opts = {
      connectTimeoutMS: 10000, // 10 seconds timeout
    };

    const client = await MongoClient.connect(uri, opts);
    const db = client.db(); // Connects to the default db in your URI

    cachedClient = client;
    cachedDb = db;

    console.log('Successfully connected to MongoDB Cluster.');
    return { client, db };
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    throw new Error(`Failed to connect to database: ${error.message}`);
  }
}
