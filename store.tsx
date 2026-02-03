import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, LostFoundItem, Chat, Message, Notification, ItemStatus, Category } from './types';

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
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_ITEMS: LostFoundItem[] = [
  {
    id: '1',
    title: 'School Fees Receipt - 2023/2024',
    description: 'Found a signed school fees clearance receipt near the University Library.',
    category: 'Documents',
    location: 'Main Library, AAU',
    date: '2024-03-15',
    status: 'found',
    images: ['https://picsum.photos/seed/receipt/400/400'],
    userId: 'user-2',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Samsung Galaxy A54',
    description: 'Black phone lost during the GS 101 lecture at LTS 1.',
    category: 'Electronics',
    location: 'LTS 1 (Lecture Theatre Science)',
    date: '2024-03-14',
    status: 'lost',
    images: ['https://picsum.photos/seed/phonesamsung/400/400'],
    userId: 'user-3',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Bundle of Faculty Keys',
    description: 'Keys with a "Law" keychain found near the Faculty of Law gate.',
    category: 'Keys',
    location: 'Faculty of Law Gate',
    date: '2024-03-10',
    status: 'found',
    images: ['https://picsum.photos/seed/aaukeys/400/400'],
    userId: 'user-4',
    createdAt: new Date().toISOString(),
  }
];

const INITIAL_USERS: User[] = [
  { 
    id: 'admin-1', 
    name: 'AAU Admin', 
    email: 'admin@aau.edu.ng', 
    avatar: 'https://i.pravatar.cc/150?u=aauadmin', 
    joinedAt: '2023-01-01',
    bio: 'Official Lost & Found Moderation for AAU Ekpoma.',
    location: 'Administrative Block'
  },
  { 
    id: 'user-2', 
    name: 'Osas Ighodaro', 
    email: 'osas@student.aau.edu.ng', 
    avatar: 'https://i.pravatar.cc/150?u=osas', 
    joinedAt: '2023-05-10',
    bio: '300 Level Law Student.',
    location: 'Medical Hostel'
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [items, setItems] = useState<LostFoundItem[]>(INITIAL_ITEMS);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('foundit_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string) => {
    const user = INITIAL_USERS.find(u => u.email === email) || {
      id: `user-${Date.now()}`,
      name: email.split('@')[0].toUpperCase(),
      email: email,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      joinedAt: new Date().toISOString()
    };
    setCurrentUser(user);
    localStorage.setItem('foundit_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('foundit_user');
  };

  const signup = async (name: string, email: string) => {
    const user: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      joinedAt: new Date().toISOString()
    };
    setCurrentUser(user);
    localStorage.setItem('foundit_user', JSON.stringify(user));
  };

  const updateProfile = (updates: Partial<User>) => {
    setCurrentUser(prev => {
      if (!prev) return null;
      const newUser = { ...prev, ...updates };
      localStorage.setItem('foundit_user', JSON.stringify(newUser));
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
      location: item.location || 'AAU Campus',
      date: item.date || new Date().toISOString().split('T')[0],
      status: item.status || 'lost',
      images: item.images && item.images.length > 0 ? item.images : [`https://picsum.photos/seed/${Date.now()}/400/400`],
      userId: currentUser.id,
      createdAt: new Date().toISOString(),
    };
    setItems(prev => [newItem, ...prev]);
  };

  const updateItem = (itemId: string, updates: Partial<LostFoundItem>) => {
    setItems(prev => prev.map(item => item.id === itemId ? { ...item, ...updates } : item));
  };

  const deleteItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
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
    setChats(prev => [...prev, newChat]);
    return newChat;
  };

  const sendMessage = (chatId: string, text: string, imageUrl?: string) => {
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
    setMessages(prev => [...prev, msg]);
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, lastMessage: text, lastMessageTime: msg.timestamp } : c));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const reportItem = (itemId: string) => {
    updateItem(itemId, { isReported: true });
  };

  const isAdmin = currentUser?.email.includes('admin') || false;

  return (
    <AppContext.Provider value={{ 
      currentUser, items, chats, messages, notifications, 
      login, logout, signup, updateProfile, addItem, updateItem, deleteItem,
      getChat, sendMessage, markNotificationRead, reportItem,
      isAdmin 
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