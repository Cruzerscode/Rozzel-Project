
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../store';
// Fix: Added MessageSquare to imports
import { ChevronLeft, Send, Image as ImageIcon, CheckCheck, MoreVertical, Phone, Video, User, Sparkles, RefreshCw, Loader2, MessageSquare } from 'lucide-react';

export const ChatRoom: React.FC<{ chatId: string; onBack: () => void }> = ({ chatId, onBack }) => {
  const { messages, chats, sendMessage, currentUser, items, getChatSuggestions } = useApp();
  const [text, setText] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chat = chats.find(c => c.id === chatId);
  const item = items.find(i => i.id === chat?.itemId);
  const chatMessages = messages.filter(m => m.chatId === chatId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    if (chatId) fetchSuggestions();
  }, [chatId]);

  const fetchSuggestions = async () => {
    setLoadingSuggestions(true);
    try {
      const sugs = await getChatSuggestions(chatId);
      setSuggestions(sugs);
    } catch (e) {
      setSuggestions(["Is this still available?", "Where can we meet?", "Thanks!"]);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleSend = async (overrideText?: string) => {
    const messageToSend = overrideText || text;
    if (!messageToSend.trim() || isSending) return;
    
    setIsSending(true);
    const currentText = messageToSend;
    setText(''); // Clear input immediately for better flow
    
    try {
      await sendMessage(chatId, currentText);
      // Wait a bit before refreshing suggestions to let the conversation settle
      setTimeout(fetchSuggestions, 2000);
    } finally {
      setIsSending(false);
    }
  };

  if (!chat || !item) return <div className="p-8 text-center font-bold">Connecting to registry...</div>;

  return (
    <div className="flex flex-col h-screen bg-slate-50 animate-in fade-in duration-300">
      <header className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-200 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 border border-blue-200">
               <User size={20} />
             </div>
             <div className="flex flex-col">
               <span className="font-bold text-slate-800 text-sm">Campus Peer</span>
               <span className="text-[10px] text-green-600 font-bold uppercase">Online</span>
             </div>
          </div>
        </div>
      </header>

      <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center gap-3">
        {item.images?.[0] && <img src={item.images[0]} className="w-10 h-10 rounded-lg object-cover" alt="" />}
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold text-blue-500 uppercase">Regarding</p>
          <p className="text-xs font-bold text-slate-700 truncate">{item.title}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {chatMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-200">
              <MessageSquare size={32} />
            </div>
            <p className="text-sm font-bold text-slate-500">No messages yet.</p>
            <p className="text-xs text-slate-400 mt-1">Start the conversation about this {item.status} item.</p>
          </div>
        ) : (
          chatMessages.map((msg) => {
            const isMe = msg.senderId === currentUser?.id;
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] space-y-1 ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                    isMe ? 'bg-blue-900 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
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
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white border-t border-slate-200 p-4 space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-50 text-amber-500 flex-shrink-0">
            <Sparkles size={16} />
          </div>
          {loadingSuggestions ? (
            <div className="flex gap-2"><div className="h-8 w-24 bg-slate-100 rounded-full animate-pulse" /></div>
          ) : (
            <div className="flex gap-2">
              {suggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(sug)}
                  className="whitespace-nowrap px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-full text-[11px] font-bold text-slate-600 border border-slate-200"
                >
                  {sug}
                </button>
              ))}
              <button onClick={fetchSuggestions} className="p-1.5 text-slate-400 hover:text-blue-500"><RefreshCw size={14} /></button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-slate-100 text-slate-500 rounded-xl"><ImageIcon size={20} /></button>
          <div className="flex-1">
            <input
              type="text"
              placeholder="Type your message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm"
            />
          </div>
          <button 
            onClick={() => handleSend()}
            disabled={!text.trim() || isSending}
            className="p-3 bg-blue-900 text-white rounded-xl shadow-lg disabled:opacity-50"
          >
            {isSending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};
