
import React from 'react';
import { CATEGORIES, STATUS_COLORS } from '../constants';
import { LostFoundItem } from '../types';
import { MapPin, Calendar, Tag, ChevronRight } from 'lucide-react';

export const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  type?: 'button' | 'submit';
  disabled?: boolean;
}> = ({ children, onClick, className = '', variant = 'primary', type = 'button', disabled }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-200 hover:from-blue-700 hover:to-indigo-700',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
    outline: 'bg-transparent text-blue-600 border-2 border-blue-600 hover:bg-blue-50',
    ghost: 'bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const ItemCard: React.FC<{
  item: LostFoundItem;
  onClick: () => void;
}> = ({ item, onClick }) => {
  const cat = CATEGORIES.find(c => c.label === item.category);

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col h-full"
    >
      <div className="relative h-44 overflow-hidden">
        <img 
          src={item.images[0]} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${STATUS_COLORS[item.status]}`}>
          {item.status}
        </div>
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-lg text-slate-600 shadow-sm">
          {cat?.icon}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 line-clamp-1 mb-1 group-hover:text-blue-600 transition-colors">
          {item.title}
        </h3>
        <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed flex-1">
          {item.description}
        </p>
        
        <div className="space-y-2 border-t border-slate-50 pt-4 mt-auto">
          <div className="flex items-center gap-2 text-slate-400">
            <MapPin size={14} className="flex-shrink-0" />
            <span className="text-[11px] truncate">{item.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400">
              <Calendar size={14} className="flex-shrink-0" />
              <span className="text-[11px]">{item.date}</span>
            </div>
            <span className="text-blue-600 group-hover:translate-x-1 transition-transform">
              <ChevronRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Input: React.FC<{
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  multiline?: boolean;
  className?: string;
}> = ({ label, type = 'text', placeholder, value, onChange, required, multiline, className = '' }) => {
  const styles = "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all duration-200 text-slate-800 placeholder:text-slate-400";
  
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && <label className="block text-sm font-semibold text-slate-700 ml-1">{label}</label>}
      {multiline ? (
        <textarea
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={4}
          className={styles}
        />
      ) : (
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={styles}
        />
      )}
    </div>
  );
};
