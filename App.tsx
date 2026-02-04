
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './store';
import { BottomNav, Sidebar } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { SearchPage } from './pages/SearchPage';
import { ItemDetail } from './pages/ItemDetail';
import { ChatList } from './pages/ChatList';
import { ChatRoom } from './pages/ChatRoom';
import { PostItem } from './pages/PostItem';
import { Profile } from './pages/Profile';
import { AdminPanel } from './pages/AdminPanel';
import { Button, Input } from './components/UI';
import { GraduationCap, Zap, Activity, Terminal, ShieldAlert, X, MapPin } from 'lucide-react';

const SafetyNotice: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
    <div className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95">
      <div className="p-8 bg-amber-50 border-b border-amber-100 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
          <ShieldAlert size={28} />
        </div>
        <div>
          <h2 className="text-xl font-black text-amber-900 tracking-tight">Safety Guidelines</h2>
          <p className="text-amber-700/80 text-xs font-bold uppercase tracking-widest">Campus Protocol</p>
        </div>
      </div>
      <div className="p-8 space-y-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 font-black text-xs">1</div>
            <p className="text-sm text-slate-600 font-medium">Always meet in <span className="text-slate-900 font-bold">well-lit, public campus areas</span> like the Main Gate or Faculty Quarters.</p>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 font-black text-xs">2</div>
            <p className="text-sm text-slate-600 font-medium">Bring a <span className="text-slate-900 font-bold">fellow student</span> along for exchanges whenever possible.</p>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 font-black text-xs">3</div>
            <p className="text-sm text-slate-600 font-medium">Verify the item matches the description <span className="text-slate-900 font-bold">before</span> finalizing the recovery.</p>
          </div>
        </div>
        <Button onClick={onClose} className="w-full !py-4 !bg-blue-900 !rounded-2xl shadow-xl shadow-blue-900/10">
          I Understand, Stay Safe
        </Button>
      </div>
    </div>
  </div>
);

const AuthScreen: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { login, signup } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      login(email);
    } else {
      signup(name, email);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-blue-900 z-50"></div>
      <div className="absolute top-2 left-0 w-full h-1 bg-amber-500 z-50"></div>
      
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(30,58,138,0.15)] border border-white/50 z-10 animate-in zoom-in-95 duration-700">
        <div className="flex flex-col items-center mb-10">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-900 to-amber-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-900 to-blue-700 flex items-center justify-center text-amber-400 font-black text-4xl shadow-xl shadow-blue-900/20 mb-6 transform -rotate-3 border border-amber-400/20 transition-transform group-hover:rotate-0 group-hover:scale-110">
              AAU
            </div>
          </div>
          <h1 className="text-4xl font-black text-blue-900 tracking-tighter text-center">Foundit Ekpoma</h1>
          <p className="text-slate-500 font-medium text-center mt-3 text-sm leading-relaxed max-w-[240px]">
            The Official Real-time Hub for <br/>
            <span className="text-blue-800 font-bold inline-flex items-center gap-1">
              <GraduationCap size={14} /> Ambrose Alli University
            </span>
          </p>
        </div>

        <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mb-8 border border-slate-200/50">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${isLogin ? 'bg-white text-blue-900 shadow-md translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'}`}
          > Portal Login </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${!isLogin ? 'bg-white text-blue-900 shadow-md translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'}`}
          > Register </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <Input label="Full Name" placeholder="e.g. Osas Ighodaro" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}
          <Input label="University Email" type="email" placeholder="name@student.aau.edu.ng" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <div className="space-y-4 pt-4">
            <Button type="submit" className="w-full !py-4.5 text-lg !rounded-2xl !bg-blue-900 hover:!bg-blue-800 shadow-xl transition-all active:scale-95 group">
              <span>{isLogin ? 'Enter Portal' : 'Join the Community'}</span>
              <Zap size={18} className="text-amber-400 group-hover:scale-125 transition-transform" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MainContent: React.FC = () => {
  const [view, setView] = useState('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [showSafety, setShowSafety] = useState(false);
  const { dbLatency, dbLogs, apiError } = useApp();

  useEffect(() => {
    // Show safety notice once per session
    const seen = sessionStorage.getItem('aau_safety_seen');
    if (!seen) {
      setShowSafety(true);
      sessionStorage.setItem('aau_safety_seen', 'true');
    }
  }, []);

  const handleSelectItem = (id: string) => { setSelectedItemId(id); setView('itemDetail'); };
  const handleSelectChat = (id: string) => { setSelectedChatId(id); setView('chatRoom'); };

  const renderView = () => {
    switch (view) {
      case 'home': return <Dashboard onSelectItem={handleSelectItem} onGoToSearch={() => setView('search')} />;
      case 'search': return <SearchPage onSelectItem={handleSelectItem} />;
      case 'post': return <PostItem onSuccess={() => setView('home')} onBack={() => setView('home')} />;
      case 'itemDetail': return <ItemDetail itemId={selectedItemId!} onBack={() => setView('home')} onChat={handleSelectChat} />;
      case 'chats': return <ChatList onSelectChat={handleSelectChat} />;
      case 'chatRoom': return <ChatRoom chatId={selectedChatId!} onBack={() => setView('chats')} />;
      case 'profile': return <Profile />;
      case 'admin': return <AdminPanel />;
      default: return <Dashboard onSelectItem={handleSelectItem} onGoToSearch={() => setView('search')} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen relative">
      {showSafety && <SafetyNotice onClose={() => setShowSafety(false)} />}
      
      {/* Connectivity Badge */}
      <div className="hidden lg:flex fixed bottom-6 left-72 z-40 flex-col gap-3 w-64 pointer-events-none">
         <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
               <Terminal size={14} className="text-amber-500" />
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Network Pulse</span>
            </div>
            <div className="space-y-2 overflow-hidden h-24">
               {dbLogs.map(log => (
                 <div key={log.id} className="flex items-start gap-2 animate-in slide-in-from-left-2 duration-300">
                    <span className="text-[8px] font-bold text-green-500 font-mono mt-0.5">[{log.operation}]</span>
                    <span className="text-[9px] font-bold text-slate-300 truncate font-mono flex-1">{log.collection}</span>
                 </div>
               ))}
               {apiError && <span className="text-[9px] text-red-400 italic">Offline: Using Local Persistence</span>}
            </div>
         </div>

         <div className="flex items-center gap-3 px-4 py-2 bg-white/95 backdrop-blur-md rounded-full border border-slate-200 shadow-xl pointer-events-auto">
            <div className={`w-2.5 h-2.5 rounded-full ${apiError ? 'bg-amber-500' : 'bg-green-500 animate-pulse'}`}></div>
            <div className="flex items-center gap-4">
               <div className="flex flex-col">
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">Server</span>
                 <span className="text-[10px] font-bold text-slate-800">{apiError ? 'Local Mode' : 'AAU-Registry-01'}</span>
               </div>
               {!apiError && (
                 <>
                   <div className="w-px h-6 bg-slate-200"></div>
                   <div className="flex items-center gap-1.5 text-slate-400">
                      <Activity size={12} className="text-blue-500" />
                      <span className="text-[10px] font-bold">{dbLatency}ms</span>
                   </div>
                 </>
               )}
            </div>
         </div>
      </div>

      <Sidebar currentView={view} setView={setView} />
      <main className="flex-1 pb-20 md:pb-0 overflow-x-hidden"> {renderView()} </main>
      <BottomNav currentView={view} setView={setView} />
    </div>
  );
};

const App: React.FC = () => { return (<AppProvider><AppContent /></AppProvider>); };
const AppContent: React.FC = () => {
  const { currentUser } = useApp();
  return currentUser ? <MainContent /> : <AuthScreen />;
};

export default App;
