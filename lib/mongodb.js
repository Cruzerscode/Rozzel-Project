
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
let cachedClient = null;
let cachedDb = null;

export async function connectToDatabase() {
  // If we have a cached connection, use it!
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // Note: In a real browser environment, this would require a proxy or a serverless function
  // to prevent leaking the URI and because the MongoDB Node driver isn't natively browser-compatible.
  // We provide the code here as the architectural foundation for the full-stack app.
  const client = await MongoClient.connect(uri);
  const db = client.db(); // Connects to the default db in your URI

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}
