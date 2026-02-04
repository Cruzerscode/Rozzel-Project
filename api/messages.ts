
import { connectToDatabase } from '../lib/mongodb';

export default async function handler(req: any, res: any) {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('messages');

    if (req.method === 'GET') {
      const { chatId } = req.query;
      if (!chatId) return res.status(400).json({ error: 'chatId is required' });
      
      const messages = await collection.find({ chatId }).sort({ timestamp: 1 }).toArray();
      return res.status(200).json(messages);
    }

    if (req.method === 'POST') {
      const msg = req.body;
      if (!msg || !msg.chatId || !msg.text) {
        return res.status(400).json({ error: 'Message missing required fields' });
      }

      await collection.insertOne(msg);
      
      // Update last message in the associated chat record
      await db.collection('chats').updateOne(
        { id: msg.chatId },
        { $set: { lastMessage: msg.text, lastMessageTime: msg.timestamp } }
      );
      
      return res.status(201).json({ success: true });
    }

    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (error: any) {
    console.error('Serverless API Error (Messages):', error.message);
    return res.status(500).json({ error: error.message });
  }
}
