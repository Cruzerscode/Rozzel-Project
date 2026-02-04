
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
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }

  // If we have a cached connection, use it!
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // Set the connection options
  const opts = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  };

  const client = await MongoClient.connect(uri, opts);
  const db = client.db(); // Connects to the default db in your URI

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}
