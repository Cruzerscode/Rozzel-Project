
import React from 'react';
import { 
  Smartphone, 
  FileText, 
  Shirt, 
  Key, 
  Wallet, 
  Package,
  Contact2,
  BookOpen
} from 'lucide-react';
import { Category } from './types';

export const CATEGORIES: { label: Category; icon: React.ReactNode; color: string }[] = [
  { label: 'Electronics', icon: <Smartphone size={20} />, color: 'bg-blue-100 text-blue-600' },
  { label: 'ID Cards', icon: <Contact2 size={20} />, color: 'bg-red-100 text-red-600' },
  { label: 'Textbooks', icon: <BookOpen size={20} />, color: 'bg-amber-100 text-amber-600' },
  { label: 'Documents', icon: <FileText size={20} />, color: 'bg-purple-100 text-purple-600' },
  { label: 'Clothing', icon: <Shirt size={20} />, color: 'bg-pink-100 text-pink-600' },
  { label: 'Keys', icon: <Key size={20} />, color: 'bg-yellow-100 text-yellow-600' },
  { label: 'Wallet', icon: <Wallet size={20} />, color: 'bg-green-100 text-green-600' },
  { label: 'Other', icon: <Package size={20} />, color: 'bg-gray-100 text-gray-600' },
];

export const STATUS_COLORS = {
  lost: 'bg-red-100 text-red-600',
  found: 'bg-green-100 text-green-600',
  recovered: 'bg-blue-100 text-blue-600',
};

export const AAU_LOCATIONS = [
  "Main Gate",
  "Administrative Block",
  "University Library",
  "Faculty of Physical Sciences",
  "Faculty of Life Sciences",
  "Faculty of Law",
  "Engineering Block (1000 Seat)",
  "Natural Science (LTS 1 & 2)",
  "Emaudo Campus (Old Site)",
  "Medical Hostel",
  "Igbinedion Hall",
  "Jerusalem (Students Village)",
  "Cordelia Agbazilo Hall",
  "Faculty of Arts",
  "Faculty of Social Sciences",
  "Faculty of Education",
  "Faculty of Management Sciences",
  "Shuttle Park",
  "University Health Center"
];
