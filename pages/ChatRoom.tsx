import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../store';
import { ChevronLeft, Send, Image as ImageIcon, CheckCheck, MoreVertical, Phone, Video, Bot, User } from 'lucide-react';
import { Button } from '../components/UI';

export const ChatRoom: React.FC<{ chatId: string; onBack: () => void }> = ({ chatId, onBack }) => {
  const { messages, chats, sendMessage, currentUser, items, isAiTyping } = useApp();
  const [text, setText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chat = chats.find(c => c.id === chatId);
  const item = items.find(i => i.id === chat?.itemId) || (chat?.itemId === 'system' ? { title: 'Campus Support', status: 'found', images: ['https://api.dicebear.com/7.x/bottts/svg?seed=AAU'] } : null);
  const chatMessages = messages.filter(m => m.chatId === chatId);
  const otherParticipantId = chat?.participants.find(p => p !== currentUser?.id);
  const isAssistantChat = otherParticipantId === 'aau-assistant';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAiTyping]);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(chatId, text);
    setText('');
  };

  if (!chat || !item) return <div className="p-8">Chat not found.</div>;

  return (
    <div className="flex flex-col h-screen bg-slate-50 animate-in fade-in duration-300">
      <header className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-200 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
             <div className="relative">
                {isAssistantChat ? (
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 border border-amber-200">
                    <Bot size={24} />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 border border-blue-200">
                    <User size={20} />
                  </div>
                )}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
             </div>
             <div className="flex flex-col">
               <span className="font-bold text-slate-800 text-sm">
                 {isAssistantChat ? 'AAU Assistant' : `Campus Member`}
               </span>
               <span className="text-[10px] text-green-600 font-bold uppercase tracking-tight">
                 {isAiTyping ? 'Typing...' : 'Online'}
               </span>
             </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"><Phone size={20} /></button>
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"><Video size={20} /></button>
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"><MoreVertical size={20} /></button>
        </div>
      </header>

      <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center gap-3">
        {item.images?.[0] && <img src={item.images[0]} className="w-10 h-10 rounded-lg object-cover" alt="" />}
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold text-blue-500 uppercase">Regarding</p>
          <p className="text-xs font-bold text-slate-700 truncate">{item.title}</p>
        </div>
        <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${item.status === 'lost' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
          {item.status}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        <div className="flex justify-center my-6">
          <span className="px-3 py-1 bg-slate-200/50 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Security tip: Never share financial details
          </span>
        </div>
        
        {chatMessages.map((msg) => {
          const isMe = msg.senderId === currentUser?.id;
          const isAi = msg.senderId === 'aau-assistant';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] space-y-1 ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`px-4 py-2.5 rounded-2xl text-sm shadow-sm leading-relaxed ${
                  isMe 
                    ? 'bg-blue-900 text-white rounded-tr-none' 
                    : isAi 
                      ? 'bg-amber-50 text-blue-900 rounded-tl-none border border-amber-200'
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                }`}>
                  {msg.text}
                </div>
                <div className={`flex items-center gap-1 px-1 ${isMe ? 'flex-row-reverse' : ''}`}>
                  <span className="text-[9px] font-medium text-slate-400">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {isMe && <CheckCheck size={12} className="text-blue-500" />}
                </div>
              </div>
            </div>
          );
        })}
        {isAiTyping && (
          <div className="flex justify-start">
            <div className="bg-amber-50 border border-amber-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition-colors">
            <ImageIcon size={20} />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Type your message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!text.trim() || isAiTyping}
            className="p-3 bg-blue-900 text-white rounded-xl shadow-lg shadow-blue-200 active:scale-95 disabled:opacity-50 transition-all"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};