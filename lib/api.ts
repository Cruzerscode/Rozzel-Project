
import { LostFoundItem, Chat, Message, User } from '../types';

/**
 * Production-ready API Service
 * Bridge between Frontend and Serverless MongoDB Backend.
 * Automatically falls back to LocalStorage if the server is unreachable.
 */
const STORAGE_KEYS = {
  ITEMS: 'aau_foundit_v2_items',
  CHATS: 'aau_foundit_v2_chats',
  MESSAGES: 'aau_foundit_v2_messages',
};

const SEED_DATA: LostFoundItem[] = [
  {
    id: 'seed-1',
    title: 'Silver Casio Calculator',
    description: 'Found on a desk in the Natural Science lecture hall after MTH 101. Has some stickers on the back.',
    category: 'Electronics',
    location: 'Natural Science (LTS 1 & 2)',
    date: new Date().toISOString().split('T')[0],
    status: 'found',
    images: ['https://images.unsplash.com/photo-1574607383476-f517f220d1c0?q=80&w=1000&auto=format&fit=crop'],
    userId: 'system',
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-2',
    title: 'Blue AAU Student ID Card',
    description: 'Belongs to OKOSUN AMEN. Found near the Shuttle Park. Please contact me to collect.',
    category: 'ID Cards',
    location: 'Shuttle Park',
    date: new Date().toISOString().split('T')[0],
    status: 'found',
    images: ['https://api.dicebear.com/7.x/shapes/svg?seed=idcard'],
    userId: 'system',
    createdAt: new Date(Date.now() - 3600000).toISOString()
  }
];

// Persistence Helpers
const getLocal = <T>(key: string): T | null => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

const saveLocal = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const ApiService = {
  async getItems(): Promise<LostFoundItem[]> {
    try {
      const res = await fetch('/api/items');
      if (!res.ok) throw new Error('Server issues');
      const data = await res.json();
      saveLocal(STORAGE_KEYS.ITEMS, data); // Sync local
      return data;
    } catch (e) {
      console.warn("Using local cache for items...");
      return getLocal<LostFoundItem[]>(STORAGE_KEYS.ITEMS) || SEED_DATA;
    }
  },

  async saveItem(item: LostFoundItem): Promise<boolean> {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      if (!res.ok) throw new Error('Failed to save to server');
      return true;
    } catch (e) {
      const items = getLocal<LostFoundItem[]>(STORAGE_KEYS.ITEMS) || [];
      items.unshift(item);
      saveLocal(STORAGE_KEYS.ITEMS, items);
      return true;
    }
  },

  async getChats(userId: string): Promise<Chat[]> {
    try {
      const res = await fetch(`/api/chats?userId=${userId}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      saveLocal(STORAGE_KEYS.CHATS, data);
      return data;
    } catch (e) {
      return getLocal<Chat[]>(STORAGE_KEYS.CHATS)?.filter(c => c.participants.includes(userId)) || [];
    }
  },

  async getMessages(chatId: string): Promise<Message[]> {
    try {
      const res = await fetch(`/api/messages?chatId=${chatId}`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      return getLocal<Message[]>(STORAGE_KEYS.MESSAGES)?.filter(m => m.chatId === chatId) || [];
    }
  },

  async sendMessage(msg: Message): Promise<boolean> {
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msg)
      });
      return res.ok;
    } catch (e) {
      const messages = getLocal<Message[]>(STORAGE_KEYS.MESSAGES) || [];
      messages.push(msg);
      saveLocal(STORAGE_KEYS.MESSAGES, messages);
      return true;
    }
  },

  async getChat(itemId: string, user1Id: string, user2Id: string): Promise<Chat> {
    try {
      const res = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, user1: user1Id, user2: user2Id })
      });
      return await res.json();
    } catch (e) {
      const chats = getLocal<Chat[]>(STORAGE_KEYS.CHATS) || [];
      let chat = chats.find(c => c.itemId === itemId && c.participants.includes(user1Id) && c.participants.includes(user2Id));
      if (!chat) {
        chat = { id: `chat-${Date.now()}`, itemId, participants: [user1Id, user2Id], lastMessageTime: new Date().toISOString() };
        chats.push(chat);
        saveLocal(STORAGE_KEYS.CHATS, chats);
      }
      return chat;
    }
  }
};
