
import { connectToDatabase } from '../lib/mongodb';

export default async function handler(req: any, res: any) {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('items');

    if (req.method === 'GET') {
      const items = await collection.find({}).sort({ createdAt: -1 }).toArray();
      return res.status(200).json(items);
    }

    if (req.method === 'POST') {
      const newItem = req.body;
      if (!newItem || typeof newItem !== 'object') {
        return res.status(400).json({ error: 'Invalid item data provided.' });
      }
      await collection.insertOne({
        ...newItem,
        createdAt: new Date().toISOString()
      });
      return res.status(201).json({ success: true });
    }

    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  } catch (error: any) {
    console.error('Serverless API Error (Items):', error.message);
    return res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
}
