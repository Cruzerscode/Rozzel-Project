
import React, { useState } from 'react';
import { useApp } from '../store';
import { MessageSquare, Clock, ChevronRight, Search, User, Bell, CheckCircle2, Info } from 'lucide-react';

export const ChatList: React.FC<{ onSelectChat: (id: string) => void }> = ({ onSelectChat }) => {
  const { chats, currentUser, items, notifications } = useApp();
  const [activeTab, setActiveTab] = useState<'chats' | 'notifications'>('chats');
  
  const userChats = chats.filter(c => c.participants.includes(currentUser?.id || ''));
  const userNotifications = notifications.filter(n => n.userId === currentUser?.id || n.userId === 'all');

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">Inbox</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage your campus conversations.</p>
        </div>
        <div className="flex -space-x-3">
          {userChats.slice(0, 3).map((c, i) => (
             <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-blue-800 shadow-sm overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${c.id}`} alt="" />
             </div>
          ))}
        </div>
      </header>

      {/* Inbox Tabs */}
      <div className="flex p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/50">
        <button 
          onClick={() => setActiveTab('chats')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'chats' ? 'bg-white text-blue-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <MessageSquare size={18} />
          Direct Chats
          {userChats.length > 0 && <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">{userChats.length}</span>}
        </button>
        <button 
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'notifications' ? 'bg-white text-blue-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Bell size={18} />
          Alerts
          {userNotifications.filter(n => !n.read).length > 0 && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{userNotifications.filter(n => !n.read).length}</span>}
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder={`Search in ${activeTab}...`}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-800 outline-none transition-all font-medium"
        />
      </div>

      <div className="space-y-3">
        {activeTab === 'chats' ? (
          userChats.length > 0 ? (
            userChats.map(chat => {
              const item = items.find(i => i.id === chat.itemId);
              
              return (
                <div
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className="group flex items-center gap-4 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer border bg-white border-slate-100 hover:border-blue-200"
                >
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-blue-800 ring-2 ring-blue-50 overflow-hidden">
                      {item?.images[0] ? (
                        <img src={item.images[0]} className="w-full h-full object-cover" alt="" />
                      ) : (
                        <User size={24} />
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900 flex items-center gap-1.5 truncate">
                        {chat.itemId === 'system' ? 'AAU Support' : 'Campus Peer'}
                      </h3>
                      <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1 whitespace-nowrap">
                        <Clock size={12} />
                        {chat.lastMessageTime ? new Date(chat.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${item?.status === 'lost' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                        {item?.status}
                      </span>
                      <p className="text-xs font-bold truncate text-blue-700">
                        {item?.title || 'General Query'}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 italic">
                      {chat.lastMessage || "Start the conversation..."}
                    </p>
                  </div>

                  <div className="transition-colors group-hover:translate-x-1 duration-200 text-slate-300 group-hover:text-blue-500">
                    <ChevronRight size={20} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-blue-50 text-blue-200 rounded-full flex items-center justify-center mb-4">
                <MessageSquare size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">No chats yet</h3>
              <p className="text-slate-500 max-w-xs mt-2 font-medium">Reach out to someone who found your item or vice versa to start a chat.</p>
            </div>
          )
        ) : (
          /* Notifications Tab */
          userNotifications.length > 0 ? (
            userNotifications.map(notif => (
              <div key={notif.id} className={`flex items-start gap-4 p-5 rounded-2xl border transition-all ${notif.read ? 'bg-white border-slate-100 opacity-70' : 'bg-blue-50 border-blue-100 shadow-sm'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  notif.type === 'match' ? 'bg-green-100 text-green-600' : 
                  notif.type === 'message' ? 'bg-blue-100 text-blue-600' : 
                  'bg-amber-100 text-amber-600'
                }`}>
                  {notif.type === 'match' ? <CheckCircle2 size={20} /> : <Info size={20} />}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-slate-900 text-sm tracking-tight">{notif.title}</h4>
                    <span className="text-[9px] font-bold text-slate-400">{new Date(notif.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{notif.message}</p>
                  {!notif.read && (
                    <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-2 hover:underline">
                      Mark as Read
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-slate-50 text-slate-200 rounded-full flex items-center justify-center mb-4">
                <Bell size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">No alerts</h3>
              <p className="text-slate-500 max-w-xs mt-2 font-medium italic">We'll notify you here when we find a potential match for your lost items!</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};
