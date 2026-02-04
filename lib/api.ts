
import { LostFoundItem, Chat, Message, User } from '../types';

/**
 * Mock API Service simulating backend endpoints
 * In a real production environment, these would be fetch calls to /api/*
 */
export const ApiService = {
  async getItems(): Promise<LostFoundItem[]> {
    await new Promise(r => setTimeout(r, 600)); // Network delay
    const data = localStorage.getItem('aau_items');
    return data ? JSON.parse(data) : [];
  },

  async saveItem(item: LostFoundItem): Promise<boolean> {
    await new Promise(r => setTimeout(r, 800));
    const items = await this.getItems();
    localStorage.setItem('aau_items', JSON.stringify([item, ...items]));
    return true;
  },

  async getMessages(chatId: string): Promise<Message[]> {
    await new Promise(r => setTimeout(r, 400));
    const data = localStorage.getItem('aau_messages');
    const allMessages: Message[] = data ? JSON.parse(data) : [];
    return allMessages.filter(m => m.chatId === chatId);
  },

  async sendMessage(msg: Message): Promise<boolean> {
    await new Promise(r => setTimeout(r, 300));
    const data = localStorage.getItem('aau_messages');
    const all: Message[] = data ? JSON.parse(data) : [];
    localStorage.setItem('aau_messages', JSON.stringify([...all, msg]));
    return true;
  }
};
