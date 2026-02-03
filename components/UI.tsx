
import React from 'react';
import { CATEGORIES, STATUS_COLORS } from '../constants';
import { LostFoundItem } from '../types';
import { MapPin, Calendar, Tag, ChevronRight, Bookmark } from 'lucide-react';

export const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  type?: 'button' | 'submit';
  disabled?: boolean;
}> = ({ children, onClick, className = '', variant = 'primary', type = 'button', disabled }) => {
  const variants = {
    primary: 'bg-blue-900 text-white shadow-[0_12px_24px_-8px_rgba(30,58,138,0.4)] hover:bg-blue-800 border border-blue-800/20',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300',
    outline: 'bg-transparent text-blue-900 border-2 border-blue-900 hover:bg-blue-50',
    ghost: 'bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800',
    danger: 'bg-red-500 text-white hover:bg-red-600 shadow-[0_12px_24px_-8px_rgba(239,68,68,0.4)]',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${variants[variant]} ${className}`}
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
      className="group relative bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_24px_60px_-16px_rgba(30,58,138,0.15)] transition-all duration-500 overflow-hidden cursor-pointer flex flex-col h-full hover:-translate-y-2"
    >
      <div className="relative h-52 overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
        <img 
          src={item.images[0]} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Card Overlay Badges */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
          <div className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg backdrop-blur-md ${STATUS_COLORS[item.status]} border border-white/20`}>
            {item.status}
          </div>
        </div>

        <button className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/80 backdrop-blur-md rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors shadow-sm">
          <Bookmark size={18} />
        </button>

        <div className="absolute bottom-4 right-4 z-20 bg-white shadow-xl p-2 rounded-xl text-slate-600 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {cat?.icon}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1 bg-gradient-to-b from-white to-slate-50/30">
        <div className="flex items-center gap-2 mb-2">
           <span className="text-[10px] font-black text-blue-600/50 uppercase tracking-widest">{item.category}</span>
        </div>
        <h3 className="text-xl font-black text-slate-900 line-clamp-1 mb-2 group-hover:text-blue-800 transition-colors tracking-tight">
          {item.title}
        </h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-6 leading-relaxed flex-1 font-medium italic opacity-80">
          "{item.description}"
        </p>
        
        <div className="space-y-3 pt-5 mt-auto border-t border-slate-100/80">
          <div className="flex items-center gap-3 text-slate-400 group-hover:text-slate-600 transition-colors">
            <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center">
              <MapPin size={14} className="flex-shrink-0" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-tight truncate">{item.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-400 group-hover:text-slate-600 transition-colors">
              <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center">
                <Calendar size={14} className="flex-shrink-0" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-tight">{item.date}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
              <ChevronRight size={18} strokeWidth={3} />
            </div>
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
  const styles = "w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-blue-100/50 focus:border-blue-900 outline-none transition-all duration-300 text-slate-800 font-bold placeholder:text-slate-300 placeholder:font-medium text-sm";
  
  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>}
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
