
export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  coverPhoto?: string;
  bio?: string;
  location?: string;
  joinedAt: string;
};

export type ItemStatus = 'lost' | 'found' | 'recovered';

export type Category = 'Electronics' | 'Documents' | 'ID Cards' | 'Textbooks' | 'Clothing' | 'Keys' | 'Wallet' | 'Other';

export type LostFoundItem = {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: string;
  date: string;
  status: ItemStatus;
  images: string[];
  userId: string;
  createdAt: string;
  isReported?: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  imageUrl?: string;
  timestamp: string;
  read: boolean;
};

export type Chat = {
  id: string;
  itemId: string;
  participants: string[]; // User IDs
  lastMessage?: string;
  lastMessageTime?: string;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'match' | 'message' | 'system';
  relatedId?: string; // ItemId or ChatId
  read: boolean;
  createdAt: string;
};
