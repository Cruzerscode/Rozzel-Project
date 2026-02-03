
import React from 'react';
import { useApp } from '../store';
import { CATEGORIES, STATUS_COLORS } from '../constants';
import { Button } from '../components/UI';
import { ChevronLeft, MapPin, Calendar, Share2, AlertTriangle, MessageSquare, Info, ShieldCheck } from 'lucide-react';

export const ItemDetail: React.FC<{ itemId: string; onBack: () => void; onChat: (chatId: string) => void }> = ({ itemId, onBack, onChat }) => {
  const { items, currentUser, getChat, reportItem } = useApp();
  const item = items.find(i => i.id === itemId);

  if (!item) return <div className="p-8">Item not found.</div>;

  const cat = CATEGORIES.find(c => c.label === item.category);
  const isOwner = currentUser?.id === item.userId;

  const handleChat = () => {
    if (!currentUser) return;
    const chat = getChat(item.id, item.userId);
    onChat(chat.id);
  };

  return (
    <div className="min-h-screen bg-white md:bg-transparent animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="max-w-4xl mx-auto md:p-8">
        <div className="flex items-center justify-between p-4 md:p-0 mb-6 sticky top-0 md:relative bg-white/90 backdrop-blur-md md:bg-transparent z-10 border-b md:border-none">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
              <Share2 size={20} />
            </button>
            <button onClick={() => { reportItem(item.id); alert('Reported successfully'); }} className="p-2 hover:bg-red-50 rounded-full transition-colors text-red-500">
              <AlertTriangle size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-0 pb-24 md:pb-8">
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg border border-slate-100 group cursor-zoom-in">
              <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {item.images.map((img, idx) => (
                <div key={idx} className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 border-slate-100">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${STATUS_COLORS[item.status]}`}>
                  {item.status}
                </span>
                <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${cat?.color}`}>
                  {cat?.icon} {item.category}
                </span>
              </div>
              
              <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">
                {item.title}
              </h1>
              
              <div className="flex items-center gap-6 py-2 border-y border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <MapPin size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Location</span>
                    <span className="text-sm font-semibold text-slate-700">{item.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                    <Calendar size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Date</span>
                    <span className="text-sm font-semibold text-slate-700">{item.date}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Info size={18} className="text-blue-500" />
                Description
              </h3>
              <p className="text-slate-600 leading-relaxed bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                {item.description}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-100 bg-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={`https://i.pravatar.cc/100?u=${item.userId}`} alt="Poster" className="w-12 h-12 rounded-full object-cover" />
                  <div className="absolute -bottom-1 -right-1 bg-green-500 w-3.5 h-3.5 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Posted By</p>
                  <p className="font-bold text-slate-800">User {item.userId.split('-')[1]}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
                <ShieldCheck size={14} />
                Verified
              </div>
            </div>

            {!isOwner && (
              <div className="fixed md:relative bottom-0 left-0 right-0 p-4 bg-white md:bg-transparent border-t md:border-none z-30">
                <Button onClick={handleChat} className="w-full !py-4 text-lg !rounded-2xl shadow-xl shadow-blue-100">
                  <MessageSquare size={20} />
                  Chat with {item.status === 'lost' ? 'Finder' : 'Owner'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
