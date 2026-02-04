
import { MongoClient, Db } from 'mongodb';

const uri = process.env.MONGODB_URI as string;
const options = {
  connectTimeoutMS: 15000, // 15s timeout for campus network stability
};

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

/**
 * Global connection singleton for MongoDB.
 * Ensures that we reuse the same connection across serverless function invocations.
 */
export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  if (!uri) {
    console.error("MONGODB_URI is missing from environment variables.");
    throw new Error('MONGODB_URI is not defined. Please add it to your environment variables.');
  }

  try {
    const client = new MongoClient(uri, options);
    await client.connect();
    
    // Automatically pick the DB name from the URI or default to 'aau_foundit'
    const dbName = uri.split('/').pop()?.split('?')[0] || 'aau_foundit';
    const db = client.db(dbName);

    cachedClient = client;
    cachedDb = db;

    console.log(`Connected to MongoDB: ${dbName}`);
    return { client, db };
  } catch (error: any) {
    console.error("Failed to connect to MongoDB:", error.message);
    throw new Error(`Database Connection Error: ${error.message}`);
  }
}
