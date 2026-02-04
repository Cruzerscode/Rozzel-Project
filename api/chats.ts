
import { connectToDatabase } from '../lib/mongodb';

export default async function handler(req: any, res: any) {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('chats');

    if (req.method === 'GET') {
      const { userId } = req.query;
      if (!userId) return res.status(400).json({ error: 'userId is required' });
      
      const chats = await collection.find({ participants: userId }).toArray();
      return res.status(200).json(chats);
    }

    if (req.method === 'POST') {
      const { itemId, user1, user2 } = req.body;
      if (!itemId || !user1 || !user2) {
        return res.status(400).json({ error: 'Missing chat initialization fields' });
      }
      
      const existing = await collection.findOne({
        itemId,
        participants: { $all: [user1, user2] }
      });

      if (existing) return res.status(200).json(existing);

      const newChat = {
        id: `chat-${Date.now()}`,
        itemId,
        participants: [user1, user2],
        createdAt: new Date().toISOString()
      };

      await collection.insertOne(newChat);
      return res.status(201).json(newChat);
    }

    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (error: any) {
    console.error('Serverless API Error (Chats):', error.message);
    return res.status(500).json({ error: error.message });
  }
}
