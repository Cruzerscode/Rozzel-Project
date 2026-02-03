import React from 'react';
import { useApp } from '../store';
import { MessageSquare, Clock, ChevronRight, Search, Bot, User } from 'lucide-react';

export const ChatList: React.FC<{ onSelectChat: (id: string) => void }> = ({ onSelectChat }) => {
  const { chats, currentUser, items } = useApp();
  
  const userChats = chats.filter(c => c.participants.includes(currentUser?.id || ''));

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">Messages</h1>
        <p className="text-slate-500 mt-1 font-medium">Keep in touch with campus colleagues and the Assistant.</p>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search conversations..." 
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-800 outline-none transition-all"
        />
      </div>

      <div className="space-y-3">
        {userChats.length > 0 ? (
          userChats.map(chat => {
            const item = items.find(i => i.id === chat.itemId);
            const otherParticipantId = chat.participants.find(p => p !== currentUser?.id);
            const isAssistant = otherParticipantId === 'aau-assistant';
            
            return (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`group flex items-center gap-4 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer border ${
                  isAssistant ? 'bg-amber-50/30 border-amber-100 hover:border-amber-300' : 'bg-white border-slate-100 hover:border-blue-200'
                }`}
              >
                <div className="relative">
                  {isAssistant ? (
                    <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 ring-2 ring-amber-200">
                      <Bot size={28} />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 ring-2 ring-blue-50">
                      <User size={24} />
                    </div>
                  )}
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                      {isAssistant ? (
                        <>
                          <Bot size={16} className="text-amber-600" />
                          AAU Assistant
                        </>
                      ) : (
                        `Campus Member`
                      )}
                    </h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                      <Clock size={12} />
                      {chat.lastMessageTime ? new Date(chat.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Now'}
                    </span>
                  </div>
                  <p className={`text-sm font-semibold truncate ${isAssistant ? 'text-amber-700' : 'text-blue-700'}`}>
                    {chat.itemId === 'system' ? 'Campus Support' : (item?.title || 'General Chat')}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-1 italic">
                    {chat.lastMessage || "Start the conversation..."}
                  </p>
                </div>

                <div className={`transition-colors group-hover:translate-x-1 duration-200 ${isAssistant ? 'text-amber-300 group-hover:text-amber-500' : 'text-slate-300 group-hover:text-blue-500'}`}>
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
            <h3 className="text-xl font-bold text-slate-800">No messages yet</h3>
            <p className="text-slate-500 max-w-xs mt-2">When you contact a finder or owner, your conversations will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};