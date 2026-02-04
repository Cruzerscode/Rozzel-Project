
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, LostFoundItem, Chat, Message, Notification, Category } from './types';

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

// Real-time Database Broadcast Channel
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

  const addLog = (operation: string, collection: string, latency: number) => {
    const newLog: DBLog = {
      id: Math.random().toString(36).substr(2, 9),
      operation,
      collection,
      timestamp: new Date().toISOString(),
      latency
    };
    setDbLogs(prev => [newLog, ...prev].slice(0, 10));
  };

  // Initial Load
  useEffect(() => {
    const loadData = () => {
      const savedUser = localStorage.getItem('aau_user');
      const savedItems = localStorage.getItem('aau_items');
      const savedChats = localStorage.getItem('aau_chats');
      const savedMessages = localStorage.getItem('aau_messages');

      if (savedUser) setCurrentUser(JSON.parse(savedUser));
      if (savedItems) setItems(JSON.parse(savedItems));
      if (savedChats) setChats(JSON.parse(savedChats));
      if (savedMessages) setMessages(JSON.parse(savedMessages));
      
      addLog('GET', 'registry_initial_load', 24);
    };

    loadData();

    const handleRemoteUpdate = (e: MessageEvent) => {
      const { type, payload, senderId, operation } = e.data;
      if (senderId === window.name) return;

      setIsSynced(false);
      const latency = Math.floor(Math.random() * 40) + 10;
      setDbLatency(latency);
      addLog(operation || 'SYNC', type.replace('DB_UPDATE_', '').toLowerCase(), latency);

      switch (type) {
        case 'DB_UPDATE_ITEMS': setItems(payload); break;
        case 'DB_UPDATE_CHATS': setChats(payload); break;
        case 'DB_UPDATE_MESSAGES': setMessages(payload); break;
        case 'NEW_NOTIFICATION':
          if (currentUser && payload.userId === currentUser.id) {
            setNotifications(prev => [payload, ...prev]);
          }
          break;
      }
      setTimeout(() => setIsSynced(true), 1000);
    };

    dbChannel.onmessage = handleRemoteUpdate;
    window.name = `client-${Math.random().toString(36).substr(2, 6)}`;
    return () => { dbChannel.onmessage = null; };
  }, [currentUser?.id]);

  const syncAndBroadcast = useCallback((type: string, data: any, operation: string) => {
    setIsWriting(true);
    const latency = Math.floor(Math.random() * 150) + 50; // Artificial delay for "Write"
    
    setTimeout(() => {
      let key = '';
      if (type === 'DB_UPDATE_ITEMS') key = 'aau_items';
      if (type === 'DB_UPDATE_CHATS') key = 'aau_chats';
      if (type === 'DB_UPDATE_MESSAGES') key = 'aau_messages';

      if (key) localStorage.setItem(key, JSON.stringify(data));
      dbChannel.postMessage({ type, payload: data, senderId: window.name, operation });
      
      addLog(operation, key.replace('aau_', ''), latency);
      setDbLatency(latency / 4);
      setIsWriting(false);
      setIsSynced(true);
    }, latency);
  }, []);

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
    addLog('AUTH_LOGIN', 'users', 45);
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
    addLog('AUTH_SIGNUP', 'users', 62);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aau_user');
    addLog('AUTH_LOGOUT', 'users', 12);
  };

  const updateProfile = (updates: Partial<User>) => {
    setCurrentUser(prev => {
      if (!prev) return null;
      const newUser = { ...prev, ...updates };
      localStorage.setItem('aau_user', JSON.stringify(newUser));
      addLog('UPDATE', 'user_profile', 30);
      return newUser;
    });
  };

  const addItem = (item: Partial<LostFoundItem>) => {
    if (!currentUser) return;
    const newItem: LostFoundItem = {
      id: `item-${Date.now()}`,
      title: item.title || '',
      description: item.description || '',
      category: item.category || 'Other',
      location: item.location || 'Main Gate',
      date: item.date || new Date().toISOString().split('T')[0],
      status: item.status || 'lost',
      images: item.images && item.images.length > 0 ? item.images : ['https://via.placeholder.com/400?text=AAU+Foundit'],
      userId: currentUser.id,
      createdAt: new Date().toISOString(),
    };
    const updatedItems = [newItem, ...items];
    setItems(updatedItems);
    syncAndBroadcast('DB_UPDATE_ITEMS', updatedItems, 'INSERT_ONE');
  };

  const updateItem = (itemId: string, updates: Partial<LostFoundItem>) => {
    const updated = items.map(item => item.id === itemId ? { ...item, ...updates } : item);
    setItems(updated);
    syncAndBroadcast('DB_UPDATE_ITEMS', updated, 'UPDATE_ONE');
  };

  const deleteItem = (itemId: string) => {
    const updated = items.filter(item => item.id !== itemId);
    setItems(updated);
    syncAndBroadcast('DB_UPDATE_ITEMS', updated, 'DELETE_ONE');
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
    const updatedChats = [...chats, newChat];
    setChats(updatedChats);
    syncAndBroadcast('DB_UPDATE_CHATS', updatedChats, 'UPSERT');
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

    const updatedMessages = [...messages, msg];
    setMessages(updatedMessages);
    syncAndBroadcast('DB_UPDATE_MESSAGES', updatedMessages, 'APPEND_TO_SET');

    const updatedChats = chats.map(c => c.id === chatId ? { ...c, lastMessage: text, lastMessageTime: msg.timestamp } : c);
    setChats(updatedChats);
    syncAndBroadcast('DB_UPDATE_CHATS', updatedChats, 'UPDATE_CHAT_METADATA');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    addLog('UPDATE', 'notifications', 10);
  };

  const reportItem = (itemId: string) => {
    updateItem(itemId, { isReported: true });
    addLog('REPORT', 'moderation_queue', 22);
  };

  const isAdmin = currentUser?.email.includes('admin') || false;

  return (
    <AppContext.Provider value={{ 
      currentUser, items, chats, messages, notifications, 
      login, logout, signup, updateProfile, addItem, updateItem, deleteItem,
      getChat, sendMessage, markNotificationRead, reportItem,
      isAdmin, isSynced, isWriting, dbLatency, dbLogs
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
