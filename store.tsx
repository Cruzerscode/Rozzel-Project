
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { User, LostFoundItem, Chat, Message, Notification, Category } from './types';
import { ApiService } from './lib/api';
// Fix: Import GenerateContentResponse to ensure proper typing of AI responses
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

interface DBLog {
  id: string;
  operation: string;
  collection: string;
  timestamp: string;
  latency: number;
}

interface AppContextType {
  currentUser: User | null;
  items: LostFoundItem[];
  chats: Chat[];
  messages: Message[];
  notifications: Notification[];
  apiError: string | null;
  login: (email: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => void;
  addItem: (item: Partial<LostFoundItem>) => void;
  updateItem: (itemId: string, updates: Partial<LostFoundItem>) => void;
  deleteItem: (itemId: string) => void;
  markAsRecovered: (itemId: string) => Promise<void>;
  getChat: (itemId: string, otherUserId: string) => Promise<Chat>;
  sendMessage: (chatId: string, text: string, imageUrl?: string) => Promise<void>;
  markNotificationRead: (id: string) => void;
  reportItem: (itemId: string) => void;
  getChatSuggestions: (chatId: string) => Promise<string[]>;
  isAdmin: boolean;
  isSynced: boolean;
  isWriting: boolean;
  dbLatency: number;
  dbLogs: DBLog[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

async function retryGeminiCall<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let delay = 2000;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      const isRateLimit = error?.message?.includes('429') || error?.status === 429;
      if (!isRateLimit || i === maxRetries - 1) throw error;
      console.warn(`Gemini Rate Limit (429). Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; 
    }
  }
  throw new Error('Max retries reached');
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [items, setItems] = useState<LostFoundItem[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSynced, setIsSynced] = useState(true);
  const [isWriting, setIsWriting] = useState(false);
  const [dbLatency, setDbLatency] = useState(12);
  const [dbLogs, setDbLogs] = useState<DBLog[]>([]);

  const pollInterval = useRef<any>(null);

  const addLog = useCallback((operation: string, collection: string, latency: number) => {
    const newLog: DBLog = {
      id: Math.random().toString(36).substring(2, 11),
      operation,
      collection,
      timestamp: new Date().toISOString(),
      latency
    };
    setDbLogs(prev => [newLog, ...prev].slice(0, 15));
  }, []);

  const syncAllData = useCallback(async (silent = false) => {
    if (!silent) setIsSynced(false);
    const startTime = performance.now();
    try {
      const remoteItems = await ApiService.getItems();
      setItems(remoteItems);
      setApiError(null);
      
      if (currentUser) {
        const userChats = await ApiService.getChats(currentUser.id);
        setChats(userChats);
        
        const allMessages: Message[] = [];
        for (const chat of userChats) {
          const chatMsgs = await ApiService.getMessages(chat.id);
          allMessages.push(...chatMsgs);
        }
        setMessages(allMessages);
      }

      const latency = Math.round(performance.now() - startTime);
      setDbLatency(latency);
      addLog('SYNC', 'registry_cache', latency);
    } catch (e: any) {
      setApiError(e.message);
    } finally {
      if (!silent) setIsSynced(true);
    }
  }, [currentUser, addLog]);

  useEffect(() => {
    const savedUser = localStorage.getItem('aau_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('aau_user');
      }
    }
    syncAllData();
    pollInterval.current = setInterval(() => syncAllData(true), 12000);
    return () => clearInterval(pollInterval.current);
  }, [syncAllData]);

  const login = async (email: string) => {
    const name = email.split('@')[0].toUpperCase();
    const user = { 
      id: `user-${email.replace(/[^a-zA-Z0-9]/g, '')}`, 
      name, email, 
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`, 
      joinedAt: new Date().toISOString() 
    };
    setCurrentUser(user);
    localStorage.setItem('aau_user', JSON.stringify(user));
    addLog('AUTH', 'users', 15);
    setTimeout(() => syncAllData(), 500);
  };

  const signup = async (name: string, email: string) => {
    const user = { 
      id: `user-${Date.now()}`, 
      name, email, 
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`, 
      joinedAt: new Date().toISOString() 
    };
    setCurrentUser(user);
    localStorage.setItem('aau_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aau_user');
  };

  const addItem = async (itemData: Partial<LostFoundItem>) => {
    if (!currentUser) return;
    setIsWriting(true);
    try {
      const newItem: LostFoundItem = {
        id: `item-${Date.now()}`,
        title: itemData.title || '',
        description: itemData.description || '',
        category: itemData.category || 'Other',
        location: itemData.location || 'Main Gate',
        date: itemData.date || new Date().toISOString().split('T')[0],
        status: itemData.status || 'lost',
        images: itemData.images?.length ? itemData.images : [`https://api.dicebear.com/7.x/shapes/svg?seed=${Date.now()}`],
        userId: currentUser.id,
        createdAt: new Date().toISOString(),
      };
      await ApiService.saveItem(newItem);
      setItems(prev => [newItem, ...prev]);
      addLog('CREATE', 'registry', 45);
    } finally {
      setIsWriting(false);
    }
  };

  const markAsRecovered = async (itemId: string) => {
    setIsWriting(true);
    try {
      const updatedItems = items.map(item => 
        item.id === itemId ? { ...item, status: 'recovered' as const } : item
      );
      setItems(updatedItems);
      // In simulated API, we would persist this:
      const itemsToSave = JSON.parse(localStorage.getItem('aau_foundit_v2_items') || '[]');
      const idx = itemsToSave.findIndex((i: any) => i.id === itemId);
      if (idx !== -1) {
        itemsToSave[idx].status = 'recovered';
        localStorage.setItem('aau_foundit_v2_items', JSON.stringify(itemsToSave));
      }
      addLog('RECOVER', 'registry', 20);
    } finally {
      setIsWriting(false);
    }
  };

  const getChat = async (itemId: string, otherUserId: string): Promise<Chat> => {
    if (!currentUser) throw new Error('Auth required');
    const chat = await ApiService.getChat(itemId, currentUser.id, otherUserId);
    setChats(prev => {
      const exists = prev.some(c => c.id === chat.id);
      return exists ? prev : [chat, ...prev];
    });
    return chat;
  };

  const sendMessage = async (chatId: string, text: string, imageUrl?: string) => {
    if (!currentUser) return;
    const msg: Message = { 
      id: `msg-${Date.now()}`, 
      chatId, senderId: currentUser.id, 
      text, imageUrl, 
      timestamp: new Date().toISOString(), read: false 
    };
    // Optimistic update
    setMessages(prev => [...prev, msg]);
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, lastMessage: text, lastMessageTime: msg.timestamp } : c));
    
    await ApiService.sendMessage(msg);
    addLog('PUSH', 'messages', 35);
  };

  const getChatSuggestions = async (chatId: string): Promise<string[]> => {
    const chat = chats.find(c => c.id === chatId);
    const item = items.find(i => i.id === chat?.itemId);
    const chatMsgs = messages.filter(m => m.chatId === chatId).slice(-5);
    if (!chat || !item) return ["Hello!", "Where can we meet?"];
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `AAU Ekpoma student chat about ${item.status} ${item.title} at ${item.location}. 
      Last msgs: ${chatMsgs.map(m => m.text).join(' | ')}. 
      Return 3 short Nigerian student-style polite replies. New lines only.`;
      // Fix: Explicitly type the result of retryGeminiCall as GenerateContentResponse to fix 'property text does not exist on type unknown'
      const response = await retryGeminiCall<GenerateContentResponse>(() => ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      }));
      return (response.text || "").split('\n').filter(s => s.trim()).slice(0, 3);
    } catch (e) {
      return ["Can we meet at Main Gate?", "Thank you!", "I'm coming now."];
    }
  };

  const updateItem = (id: string, updates: Partial<LostFoundItem>) => setItems(p => p.map(i => i.id === id ? {...i, ...updates} : i));
  const deleteItem = (id: string) => setItems(p => p.filter(i => i.id !== id));
  const markNotificationRead = (id: string) => setNotifications(p => p.map(n => n.id === id ? {...n, read: true} : n));
  const reportItem = (id: string) => updateItem(id, { isReported: true });

  return (
    <AppContext.Provider value={{ 
      currentUser, items, chats, messages, notifications, apiError,
      login, logout, signup, updateProfile: (u) => setCurrentUser(p => p ? {...p, ...u} : p), 
      addItem, updateItem, deleteItem, markAsRecovered, getChat, sendMessage, 
      markNotificationRead, reportItem, getChatSuggestions,
      isAdmin: currentUser?.email.includes('admin') || false,
      isSynced, isWriting, dbLatency, dbLogs
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp missing');
  return context;
};
