
import React from 'react';
import { useApp } from '../store';
import { CATEGORIES, STATUS_COLORS } from '../constants';
import { Button } from '../components/UI';
import { 
  ChevronLeft, 
  MapPin, 
  Calendar, 
  Share2, 
  AlertTriangle, 
  MessageSquare, 
  Info, 
  ShieldCheck, 
  User, 
  Clock,
  HandHelping,
  UserCheck
} from 'lucide-react';

export const ItemDetail: React.FC<{ itemId: string; onBack: () => void; onChat: (chatId: string) => void }> = ({ itemId, onBack, onChat }) => {
  const { items, currentUser, getChat, reportItem } = useApp();
  const item = items.find(i => i.id === itemId);

  if (!item) return <div className="p-8 font-bold text-center">Item not found.</div>;

  const cat = CATEGORIES.find(c => c.label === item.category);
  const isOwner = currentUser?.id === item.userId;

  const handleChat = () => {
    if (!currentUser) return;
    const chat = getChat(item.id, item.userId);
    onChat(chat.id);
  };

  // Logic for the unique action button
  const getActionButtonConfig = () => {
    if (item.status === 'lost') {
      return {
        label: "I found this!",
        icon: <HandHelping size={20} />,
        subtext: "Connect with the student who lost this",
        color: "bg-blue-900"
      };
    } else {
      return {
        label: "This is mine!",
        icon: <UserCheck size={20} />,
        subtext: "Message the student who found this",
        color: "bg-emerald-600"
      };
    }
  };

  const config = getActionButtonConfig();

  return (
    <div className="min-h-screen bg-slate-50/30 animate-in fade-in slide-in-from-right-4 duration-300 pb-20 md:pb-8">
      <div className="max-w-5xl mx-auto md:p-8">
        {/* Navigation Header */}
        <div className="flex items-center justify-between p-4 md:px-0 mb-4 sticky top-0 bg-white/80 backdrop-blur-xl md:bg-transparent z-40 border-b md:border-none">
          <button onClick={onBack} className="p-2.5 bg-white shadow-sm hover:shadow-md border border-slate-100 rounded-xl transition-all active:scale-90 text-slate-600">
            <ChevronLeft size={22} />
          </button>
          <div className="flex gap-2">
            <button className="p-2.5 bg-white shadow-sm border border-slate-100 rounded-xl transition-all hover:text-blue-600 active:scale-90 text-slate-600">
              <Share2 size={18} />
            </button>
            <button onClick={() => { reportItem(item.id); alert('Thanks for keeping the campus safe. Report submitted!'); }} className="p-2.5 bg-white shadow-sm border border-slate-100 rounded-xl transition-all hover:text-red-500 active:scale-90 text-red-400">
              <AlertTriangle size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
          {/* Left Column: Images */}
          <div className="space-y-4 px-4 md:px-0">
            <div className="relative group aspect-square rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
              <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl backdrop-blur-md ${STATUS_COLORS[item.status]} border border-white/20`}>
                  {item.status}
                </span>
              </div>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-4 pt-2 no-scrollbar">
              {item.images.map((img, idx) => (
                <div key={idx} className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden flex-shrink-0 border-4 border-white shadow-md active:scale-95 transition-transform cursor-pointer">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Info & Actions */}
          <div className="space-y-8 px-4 md:px-0">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                 <span className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${cat?.color} shadow-sm`}>
                   {cat?.icon} {item.category}
                 </span>
                 <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] flex items-center gap-1">
                   <Clock size={12} />
                   Fresh Listing
                 </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                {item.title}
              </h1>
              
              <div className="grid grid-cols-2 gap-3 py-6 border-y border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100/50">
                    <MapPin size={18} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Location</span>
                    <span className="text-xs md:text-sm font-bold text-slate-700 truncate">{item.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shadow-sm border border-purple-100/50">
                    <Calendar size={18} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Seen On</span>
                    <span className="text-xs md:text-sm font-bold text-slate-700 truncate">{item.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION BUTTON - MOVED HIGHER FOR MOBILE ACCESS */}
            {!isOwner && (
              <div className="animate-in slide-in-from-top-2 duration-500">
                <div className="space-y-3">
                  <Button 
                    onClick={handleChat} 
                    className={`w-full !py-5 text-base md:text-lg !rounded-2xl shadow-xl shadow-blue-900/10 transform hover:scale-[1.02] transition-all active:scale-95 !border-none ${config.color} !text-white`}
                  >
                    {config.icon}
                    <span>{config.label}</span>
                  </Button>
                  <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                    {config.subtext}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="text-lg font-black text-blue-900 flex items-center gap-2 tracking-tight">
                <Info size={18} className="text-blue-500" />
                What's the gist?
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm italic font-medium whitespace-pre-wrap">
                "{item.description}"
              </p>
            </div>

            <div className="p-5 rounded-[2rem] border-2 border-white bg-white/50 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border-2 border-white shadow-sm">
                    <User size={24} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white shadow-sm"></div>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verified Student</p>
                  <p className="font-black text-slate-800 tracking-tight">Campus Colleague</p>
                </div>
              </div>
              <div className="hidden xs:flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-wider">
                <ShieldCheck size={14} />
                Trusted
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
