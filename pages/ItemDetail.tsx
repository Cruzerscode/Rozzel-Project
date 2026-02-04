
import React, { useState } from 'react';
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
  UserCheck,
  Loader2,
  ChevronRight,
  Inbox,
  CheckCircle2
} from 'lucide-react';

export const ItemDetail: React.FC<{ itemId: string; onBack: () => void; onChat: (chatId: string) => void }> = ({ itemId, onBack, onChat }) => {
  const { items, currentUser, getChat, reportItem, chats, markAsRecovered } = useApp();
  const [isStartingChat, setIsStartingChat] = useState(false);
  const [isProcessingRecovery, setIsProcessingRecovery] = useState(false);
  
  const item = items.find(i => i.id === itemId);

  if (!item) return <div className="p-8 font-bold text-center">Item not found.</div>;

  const cat = CATEGORIES.find(c => c.label === item.category);
  const isOwner = currentUser?.id === item.userId;
  const relatedChats = chats.filter(c => c.itemId === item.id);

  const handleChat = async () => {
    if (!currentUser || isStartingChat) return;
    setIsStartingChat(true);
    try {
      const chat = await getChat(item.id, item.userId);
      onChat(chat.id);
    } catch (error) {
      alert("Error starting chat.");
    } finally {
      setIsStartingChat(false);
    }
  };

  const handleRecovery = async () => {
    if (!confirm("Is this item safely back with its owner? This will update the status for everyone.")) return;
    setIsProcessingRecovery(true);
    await markAsRecovered(item.id);
    setIsProcessingRecovery(false);
  };

  const getActionButtonConfig = () => {
    if (item.status === 'recovered') return null;
    if (item.status === 'lost') {
      return {
        label: isStartingChat ? "Connecting..." : "I found this!",
        icon: isStartingChat ? <Loader2 size={20} className="animate-spin" /> : <HandHelping size={20} />,
        subtext: "Help this colleague get their item back",
        color: "bg-blue-900"
      };
    } else {
      return {
        label: isStartingChat ? "Connecting..." : "This is mine!",
        icon: isStartingChat ? <Loader2 size={20} className="animate-spin" /> : <UserCheck size={20} />,
        subtext: "Connect with the person who found this",
        color: "bg-emerald-600"
      };
    }
  };

  const config = getActionButtonConfig();

  return (
    <div className="min-h-screen bg-slate-50/30 animate-in fade-in slide-in-from-right-4 duration-300 pb-20 md:pb-8">
      <div className="max-w-5xl mx-auto md:p-8">
        <div className="flex items-center justify-between p-4 md:px-0 mb-4 sticky top-0 bg-white/80 backdrop-blur-xl md:bg-transparent z-40 border-b md:border-none">
          <button onClick={onBack} className="p-2.5 bg-white shadow-sm hover:shadow-md border border-slate-100 rounded-xl transition-all active:scale-90 text-slate-600">
            <ChevronLeft size={22} />
          </button>
          <div className="flex gap-2">
            <button className="p-2.5 bg-white shadow-sm border border-slate-100 rounded-xl transition-all hover:text-blue-600 active:scale-90 text-slate-600">
              <Share2 size={18} />
            </button>
            {!isOwner && (
              <button onClick={() => { reportItem(item.id); alert('Report submitted!'); }} className="p-2.5 bg-white shadow-sm border border-slate-100 rounded-xl transition-all hover:text-red-500 active:scale-90 text-red-400">
                <AlertTriangle size={18} />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
          <div className="space-y-4 px-4 md:px-0">
            <div className="relative group aspect-square rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
              <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-6 left-6">
                <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl backdrop-blur-md ${STATUS_COLORS[item.status]} border border-white/20`}>
                  {item.status}
                </span>
              </div>
              {item.status === 'recovered' && (
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center">
                  <div className="bg-blue-900 text-white px-6 py-3 rounded-2xl flex items-center gap-2 shadow-2xl font-black uppercase text-xs tracking-widest animate-in zoom-in">
                    <CheckCircle2 size={20} className="text-emerald-400" />
                    Case Closed
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8 px-4 md:px-0">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                 <span className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${cat?.color} shadow-sm`}>
                   {cat?.icon} {item.category}
                 </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                {item.title}
              </h1>
              
              <div className="grid grid-cols-2 gap-3 py-6 border-y border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <MapPin size={18} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Location</span>
                    <span className="text-xs font-bold text-slate-700 truncate">{item.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                    <Calendar size={18} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Date</span>
                    <span className="text-xs font-bold text-slate-700 truncate">{item.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {isOwner ? (
              <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
                 {item.status !== 'recovered' && (
                   <Button 
                    onClick={handleRecovery}
                    disabled={isProcessingRecovery}
                    className="w-full !bg-blue-900 !py-4 text-sm !rounded-2xl shadow-lg"
                   >
                     {isProcessingRecovery ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={18} />}
                     Mark as Successfully Recovered
                   </Button>
                 )}

                 <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                       <Inbox size={20} className="text-blue-600" />
                       Claim Inquiries
                    </h3>
                 </div>
                 
                 {relatedChats.length > 0 ? (
                   <div className="space-y-3">
                     {relatedChats.map(chat => (
                       <div 
                         key={chat.id}
                         onClick={() => onChat(chat.id)}
                         className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-200 transition-all cursor-pointer group"
                       >
                         <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                            <User size={20} />
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-800">Campus Colleague</p>
                            <p className="text-xs text-slate-500 truncate italic">{chat.lastMessage || "New inquiry..."}</p>
                         </div>
                         <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-600" />
                       </div>
                     ))}
                   </div>
                 ) : (
                   <div className="bg-slate-50 border border-dashed border-slate-200 p-8 rounded-3xl text-center">
                      <MessageSquare size={32} className="mx-auto text-slate-300 mb-2" />
                      <p className="text-sm font-bold text-slate-500">No inquiries yet.</p>
                   </div>
                 )}
              </div>
            ) : (
              config && (
                <div className="animate-in slide-in-from-top-2 duration-500">
                  <Button 
                    onClick={handleChat} 
                    disabled={isStartingChat}
                    className={`w-full !py-5 text-base !rounded-2xl shadow-xl ${config.color} !text-white !border-none`}
                  >
                    {config.icon}
                    <span>{config.label}</span>
                  </Button>
                  <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 italic">
                    {config.subtext}
                  </p>
                </div>
              )
            )}

            <div className="space-y-4">
              <h3 className="text-lg font-black text-blue-900 flex items-center gap-2">
                <Info size={18} className="text-blue-500" />
                Details
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed bg-white p-6 rounded-[2rem] border border-slate-100 italic font-medium">
                "{item.description}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
