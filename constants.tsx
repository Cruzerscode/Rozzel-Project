
import React from 'react';
import { 
  Smartphone, 
  FileText, 
  Shirt, 
  PawPrint, 
  Key, 
  Wallet, 
  Package 
} from 'lucide-react';
import { Category } from './types';

export const CATEGORIES: { label: Category; icon: React.ReactNode; color: string }[] = [
  { label: 'Electronics', icon: <Smartphone size={20} />, color: 'bg-blue-100 text-blue-600' },
  { label: 'Documents', icon: <FileText size={20} />, color: 'bg-purple-100 text-purple-600' },
  { label: 'Clothing', icon: <Shirt size={20} />, color: 'bg-pink-100 text-pink-600' },
  { label: 'Pets', icon: <PawPrint size={20} />, color: 'bg-orange-100 text-orange-600' },
  { label: 'Keys', icon: <Key size={20} />, color: 'bg-yellow-100 text-yellow-600' },
  { label: 'Wallet', icon: <Wallet size={20} />, color: 'bg-green-100 text-green-600' },
  { label: 'Other', icon: <Package size={20} />, color: 'bg-gray-100 text-gray-600' },
];

export const STATUS_COLORS = {
  lost: 'bg-red-100 text-red-600',
  found: 'bg-green-100 text-green-600',
  recovered: 'bg-blue-100 text-blue-600',
};
