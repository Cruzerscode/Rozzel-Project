
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, LostFoundItem, Chat, Message, Notification, Category } from './types';
import { ApiService } from './lib/api';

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
  login: (email: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => void;
  addItem: (item: Partial<LostFoundItem>) => void;
  updateItem: (itemId: string, updates: Partial<LostFoundItem>) => void;
  deleteItem: (itemId: string) => void;
  getChat: (itemId: string, otherUserId: string) => Chat;
  sendMessage: (chatId: string, text: string, imageUrl?: string) => void;
  markNotificationRead: (id: string) => void;
  reportItem: (itemId: string) => void;
  isAdmin: boolean;
  isSynced: boolean;
  isWriting: boolean;
  dbLatency: number;
  dbLogs: DBLog[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);
const dbChannel = new BroadcastChannel('aau_foundit_db_sync');

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [items, setItems] = useState<LostFoundItem[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isSynced, setIsSynced] = useState(true);
  const [isWriting, setIsWriting] = useState(false);
  const [dbLatency, setDbLatency] = useState(12);
  const [dbLogs, setDbLogs] = useState<DBLog[]>([]);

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

  // Sync state with shared channel for multi-user/multi-tab experience
  const broadcastChange = useCallback((type: string, payload: any, operation: string) => {
    dbChannel.postMessage({ type, payload, senderId: window.name, operation });
  }, []);

  useEffect(() => {
    const init = async () => {
      setIsSynced(false);
      const startTime = performance.now();
      
      const savedUser = localStorage.getItem('aau_user');
      if (savedUser) setCurrentUser(JSON.parse(savedUser));
      
      const remoteItems = await ApiService.getItems();
      setItems(remoteItems);
      
      const savedChats = localStorage.getItem('aau_chats');
      if (savedChats) setChats(JSON.parse(savedChats));
      
      const savedMessages = localStorage.getItem('aau_messages');
      if (savedMessages) setMessages(JSON.parse(savedMessages));

      const latency = Math.round(performance.now() - startTime);
      setDbLatency(latency);
      addLog('GET_MANY', 'registry_items', latency);
      setIsSynced(true);
    };

    init();

    const handleMessage = (e: MessageEvent) => {
      const { type, payload, senderId, operation } = e.data;
      if (senderId === window.name) return;

      setIsSynced(false);
      const latency = Math.floor(Math.random() * 30) + 5;
      setDbLatency(latency);
      addLog(operation || 'SYNC', type.replace('DB_UPDATE_', '').toLowerCase(), latency);

      switch (type) {
        case 'DB_UPDATE_ITEMS': setItems(payload); break;
        case 'DB_UPDATE_CHATS': setChats(payload); break;
        case 'DB_UPDATE_MESSAGES': setMessages(payload); break;
      }
      setTimeout(() => setIsSynced(true), 800);
    };

    dbChannel.onmessage = handleMessage;
    window.name = `client_${Math.random().toString(36).substring(2, 7)}`;
    return () => { dbChannel.onmessage = null; };
  }, [addLog]);

  const login = async (email: string) => {
    const name = email.split('@')[0].toUpperCase();
    const user = {
      id: `user-${Date.now()}`,
      name: name,
      email: email,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      joinedAt: new Date().toISOString()
    };
    setCurrentUser(user);
    localStorage.setItem('aau_user', JSON.stringify(user));
    addLog('POST', 'auth/login', 42);
  };

  const signup = async (name: string, email: string) => {
    const user: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      joinedAt: new Date().toISOString()
    };
    setCurrentUser(user);
    localStorage.setItem('aau_user', JSON.stringify(user));
    addLog('POST', 'auth/register', 58);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aau_user');
    addLog('POST', 'auth/logout', 10);
  };

  const addItem = async (itemData: Partial<LostFoundItem>) => {
    if (!currentUser) return;
    setIsWriting(true);
    const newItem: LostFoundItem = {
      id: `item-${Date.now()}`,
      title: itemData.title || '',
      description: itemData.description || '',
      category: itemData.category || 'Other',
      location: itemData.location || 'Main Gate',
      date: itemData.date || new Date().toISOString().split('T')[0],
      status: itemData.status || 'lost',
      images: itemData.images && itemData.images.length > 0 ? itemData.images : ['https://api.dicebear.com/7.x/shapes/svg?seed=' + Date.now()],
      userId: currentUser.id,
      createdAt: new Date().toISOString(),
    };

    const success = await ApiService.saveItem(newItem);
    if (success) {
      const updated = [newItem, ...items];
      setItems(updated);
      broadcastChange('DB_UPDATE_ITEMS', updated, 'INSERT_ONE');
      addLog('INSERT', 'items', 85);
    }
    setIsWriting(false);
  };

  const updateItem = (itemId: string, updates: Partial<LostFoundItem>) => {
    const updated = items.map(item => item.id === itemId ? { ...item, ...updates } : item);
    setItems(updated);
    localStorage.setItem('aau_items', JSON.stringify(updated));
    broadcastChange('DB_UPDATE_ITEMS', updated, 'UPDATE_ONE');
    addLog('UPDATE', 'items', 34);
  };

  const deleteItem = (itemId: string) => {
    const updated = items.filter(item => item.id !== itemId);
    setItems(updated);
    localStorage.setItem('aau_items', JSON.stringify(updated));
    broadcastChange('DB_UPDATE_ITEMS', updated, 'DELETE_ONE');
    addLog('DELETE', 'items', 55);
  };

  const getChat = (itemId: string, otherUserId: string): Chat => {
    if (!currentUser) throw new Error('Auth required');
    const existing = chats.find(c => c.itemId === itemId && c.participants.includes(otherUserId) && c.participants.includes(currentUser.id));
    if (existing) return existing;

    const newChat: Chat = {
      id: `chat-${Date.now()}`,
      itemId,
      participants: [currentUser.id, otherUserId],
    };
    const updated = [...chats, newChat];
    setChats(updated);
    localStorage.setItem('aau_chats', JSON.stringify(updated));
    broadcastChange('DB_UPDATE_CHATS', updated, 'UPSERT_CHAT');
    addLog('UPSERT', 'conversations', 28);
    return newChat;
  };

  const sendMessage = async (chatId: string, text: string, imageUrl?: string) => {
    if (!currentUser) return;
    
    const msg: Message = {
      id: `msg-${Date.now()}`,
      chatId,
      senderId: currentUser.id,
      text,
      imageUrl,
      timestamp: new Date().toISOString(),
      read: false
    };

    await ApiService.sendMessage(msg);
    const updatedMsgs = [...messages, msg];
    setMessages(updatedMsgs);
    broadcastChange('DB_UPDATE_MESSAGES', updatedMsgs, 'PUSH_MESSAGE');

    const updatedChats = chats.map(c => c.id === chatId ? { ...c, lastMessage: text, lastMessageTime: msg.timestamp } : c);
    setChats(updatedChats);
    localStorage.setItem('aau_chats', JSON.stringify(updatedChats));
    broadcastChange('DB_UPDATE_CHATS', updatedChats, 'UPDATE_PREVIEW');
    addLog('WRITE', 'messages', 18);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const reportItem = (itemId: string) => {
    updateItem(itemId, { isReported: true });
  };

  return (
    <AppContext.Provider value={{ 
      currentUser, items, chats, messages, notifications, 
      login, logout, signup, updateProfile: (u) => setCurrentUser(p => p ? {...p, ...u} : p), 
      addItem, updateItem, deleteItem, getChat, sendMessage, 
      markNotificationRead, reportItem, isAdmin: currentUser?.email.includes('admin') || false,
      isSynced, isWriting, dbLatency, dbLogs
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
