
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, LostFoundItem, Chat, Message, Notification, Category } from './types';
import { GoogleGenAI } from "@google/genai";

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
  isAiTyping: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const ASSISTANT_USER: User = {
  id: 'aau-assistant',
  name: 'AAU Campus Assistant',
  email: 'assistant@aau.edu.ng',
  avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AAU',
  joinedAt: new Date().toISOString(),
  bio: 'Your AI companion for finding lost items on the Ekpoma campus.',
  location: 'Everywhere in AAU'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [items, setItems] = useState<LostFoundItem[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('aau_user');
    const savedItems = localStorage.getItem('aau_items');
    const savedChats = localStorage.getItem('aau_chats');
    const savedMessages = localStorage.getItem('aau_messages');

    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedItems) setItems(JSON.parse(savedItems));
    if (savedChats) setChats(JSON.parse(savedChats));
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  useEffect(() => {
    localStorage.setItem('aau_items', JSON.stringify(items));
    localStorage.setItem('aau_chats', JSON.stringify(chats));
    localStorage.setItem('aau_messages', JSON.stringify(messages));
  }, [items, chats, messages]);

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
    setTimeout(() => initAssistantChat(user.id), 500);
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
    setTimeout(() => initAssistantChat(user.id), 500);
  };

  const initAssistantChat = (userId: string) => {
    setChats(prev => {
      const exists = prev.find(c => c.participants.includes('aau-assistant') && c.participants.includes(userId));
      if (exists) return prev;
      
      const newChat: Chat = {
        id: `chat-ai-${Date.now()}`,
        itemId: 'system',
        participants: [userId, 'aau-assistant'],
        lastMessage: 'Greatest AAUites! How can I help you today?',
        lastMessageTime: new Date().toISOString()
      };
      
      const firstMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        chatId: newChat.id,
        senderId: 'aau-assistant',
        text: 'Greatest AAUites! I am your Campus Assistant. Lost your ID card at LTS? Or misplaced a textbook at Emaudo? I can guide you on the recovery process in Ekpoma.',
        timestamp: new Date().toISOString(),
        read: false
      };
      
      setMessages(m => [...m, firstMsg]);
      return [newChat, ...prev];
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aau_user');
  };

  const updateProfile = (updates: Partial<User>) => {
    setCurrentUser(prev => {
      if (!prev) return null;
      const newUser = { ...prev, ...updates };
      localStorage.setItem('aau_user', JSON.stringify(newUser));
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

    setMessages(prev => [...prev, msg]);
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, lastMessage: text, lastMessageTime: msg.timestamp } : c));

    const chat = chats.find(c => c.id === chatId);
    if (chat?.participants.includes('aau-assistant')) {
      handleAiResponse(chatId, text);
    }
  };

  const handleAiResponse = async (chatId: string, userText: string) => {
    setIsAiTyping(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: `You are the AAU Foundit Assistant for Ambrose Alli University (AAU), Ekpoma. 
          Help students find lost items like Identity Cards, Textbooks, and Phones.
          Campus Context:
          - 'Main Campus' has LTS, Law, Engineering, and the Library.
          - 'Emaudo' is the old site.
          - 'Jerusalem' is a student residential village nearby.
          Terminology: Use slang like 'Greatest AAUites!', 'Sharp sharp', 'How far?', 'No wahala'.
          Process: If someone found an item, advise them to keep it safe and message the owner. If they lost something, suggest checking security at the specific faculty gate.
          Current Items: ${JSON.stringify(items.map(i => ({title: i.title, loc: i.location, status: i.status})))}`,
        }
      });

      const aiText = response.text || "Small network issue in Ekpoma. Greatest AAUites, try again!";
      
      const aiMsg: Message = {
        id: `msg-ai-resp-${Date.now()}`,
        chatId,
        senderId: 'aau-assistant',
        text: aiText,
        timestamp: new Date().toISOString(),
        read: false
      };

      setMessages(prev => [...prev, aiMsg]);
      setChats(prev => prev.map(c => c.id === chatId ? { ...c, lastMessage: aiText, lastMessageTime: aiMsg.timestamp } : c));
    } catch (error) {
      console.error("Gemini Error:", error);
    } finally {
      setIsAiTyping(false);
    }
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
      isAdmin, isAiTyping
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
