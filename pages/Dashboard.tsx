
import React from 'react';
import { useApp } from '../store';
import { ItemCard, Button } from '../components/UI';
import { CATEGORIES } from '../constants';
import { Search, GraduationCap, MapPin, Sparkles, Users, ArrowRight, TrendingUp, Zap, Clock, Bookmark } from 'lucide-react';

export const Dashboard: React.FC<{ onSelectItem: (id: string) => void; onGoToSearch: () => void }> = ({ onSelectItem, onGoToSearch }) => {
  const { items, currentUser } = useApp();
  
  const recentItems = items.slice(0, 4);
  const recoveredCount = items.filter(i => i.status === 'recovered').length;

  return (
    <div className="p-4 md:p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24 md:pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tight flex items-center gap-3">
            Hello, {currentUser?.name.split(' ')[0]}! 🎓
          </h1>
          <p className="text-slate-500 font-medium flex items-center gap-2 text-sm md:text-base">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            AAU Campus Registry is active • Ekpoma, Nigeria
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden ring-2 ring-slate-50">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="" />
              </div>
            ))}
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-blue-900 flex items-center justify-center text-[8px] md:text-[10px] font-bold text-white ring-2 ring-slate-50">
              +12
            </div>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Now</span>
            <span className="text-[10px] md:text-xs font-bold text-blue-800">Community active</span>
          </div>
        </div>
      </header>

      {/* Hero Section - Refined Conversational Text */}
      <section className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] md:rounded-[3rem] blur-xl opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-14 text-white overflow-hidden shadow-[0_24px_48px_-12px_rgba(30,58,138,0.25)]">
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 mb-6 md:mb-8 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
               <Zap className="text-amber-400" size={14} fill="currentColor" />
               <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-amber-200">Campus Watch</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 leading-tight tracking-tight">
              Ready to find your <br className="hidden md:block" /> missing item?
            </h2>
            <p className="text-blue-100/70 mb-8 md:mb-10 text-sm md:text-lg font-medium leading-relaxed max-w-md">
              The official hub for returning items to their owners. From ID cards to textbooks, let's help fellow students sharp-sharp!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onGoToSearch}
                className="!bg-amber-500 !text-blue-950 !border-none hover:!bg-amber-400 px-8 md:px-10 py-4 md:py-5 !rounded-xl md:!rounded-2xl flex items-center gap-3 shadow-xl shadow-amber-500/20 font-black text-sm md:text-base transition-all active:scale-95"
              >
                Start Searching
                <ArrowRight size={18} />
              </Button>
              <button className="px-6 py-4 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2 text-sm">
                <Bookmark size={16} />
                My Saved Matches
              </button>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 h-full w-2/3 pointer-events-none opacity-50 md:opacity-100">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-blue-500/10 rounded-full blur-[80px] md:blur-[100px] animate-pulse"></div>
          </div>
          <div className="absolute -bottom-12 -right-12 opacity-5 transform rotate-12 hidden lg:block">
              <GraduationCap size={400} />
          </div>
        </div>
      </section>

      {/* Stats Bar - Mobile Friendly Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {[
          { label: 'Community Hub', value: items.length, color: 'text-blue-600', bg: 'bg-blue-50', icon: MapPin, desc: 'Items reported' },
          { label: 'Lent a Hand', value: recoveredCount, color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckIcon, desc: 'Student success' },
          { label: 'Activeites', value: '5K+', color: 'text-purple-600', bg: 'bg-purple-50', icon: GraduationCap, desc: 'Student base' },
          { label: 'Safe Score', value: '98%', color: 'text-amber-600', bg: 'bg-amber-50', icon: TrendingUp, desc: 'Trust rating' },
        ].map((stat, i) => (
          <div key={i} className={`group p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] ${stat.bg} border border-white flex flex-col gap-2 md:gap-4 shadow-sm transition-all active:scale-98`}>
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-sm flex items-center justify-center ${stat.color}`}>
              <stat.icon size={20} className="md:size-[24px]" />
            </div>
            <div>
              <div className="flex flex-col">
                <p className={`text-2xl md:text-3xl font-black ${stat.color} tracking-tight`}>{stat.value}</p>
                <span className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
              </div>
              <p className="text-[9px] md:text-[11px] font-semibold text-slate-500/80 mt-0.5 line-clamp-1">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Discover More */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
               <Sparkles size={16} md:size={20} fill="currentColor" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-blue-900 tracking-tight">Need a quick find?</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {CATEGORIES.slice(0, 4).map(cat => (
            <button
              key={cat.label}
              onClick={onGoToSearch}
              className="group flex flex-col items-start p-4 md:p-6 bg-white rounded-[1.5rem] md:rounded-[2.25rem] border border-slate-100 shadow-sm hover:border-blue-200 transition-all text-left"
            >
              <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl mb-4 md:mb-6 ${cat.color} group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <div className="space-y-0.5">
                <span className="text-xs md:text-sm font-black text-slate-900 tracking-tight uppercase">{cat.label}</span>
                <p className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  Browse registry <ArrowRight size={8} />
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Fresh Activity - Mobile Grid Fixed */}
      <section className="space-y-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <Clock size={16} md:size={20} />
             </div>
             <h2 className="text-xl md:text-2xl font-black text-blue-900 tracking-tight">Fresh in Ekpoma</h2>
          </div>
          <button 
            onClick={onGoToSearch}
            className="text-xs font-black text-blue-600 uppercase tracking-widest flex items-center gap-1"
          >
            All <ArrowRight size={14} />
          </button>
        </div>
        
        {recentItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {recentItems.map(item => (
              <ItemCard key={item.id} item={item} onClick={() => onSelectItem(item.id)} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-[2rem] border border-slate-100 shadow-sm px-6">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-200">
               <MapPin size={32} />
            </div>
            <h3 className="text-lg font-black text-blue-900">The Campus is Clean!</h3>
            <p className="text-slate-500 max-w-xs mt-1 text-xs font-medium italic">No items reported recently. Knowledge and Service!</p>
          </div>
        )}
      </section>
    </div>
  );
};

const CheckIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
