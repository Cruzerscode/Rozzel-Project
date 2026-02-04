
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
import { GraduationCap, Sparkles, ShieldCheck, Zap, Database, RefreshCcw, Wifi, Server, Activity, Terminal } from 'lucide-react';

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
      
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute top-1/2 -right-48 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>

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
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${isLogin ? 'bg-white text-blue-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Portal Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${!isLogin ? 'bg-white text-blue-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <Input 
                label="Full Name"
                placeholder="e.g. Osas Ighodaro"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <Input 
            label="University Email"
            type="email"
            placeholder="name@student.aau.edu.ng"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="space-y-4 pt-4">
            <Button type="submit" className="w-full !py-4.5 text-lg !rounded-2xl !bg-blue-900 hover:!bg-blue-800 shadow-[0_20px_40px_-12px_rgba(30,58,138,0.3)] transition-all active:scale-95 group">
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
  const { isSynced, isWriting, dbLatency, dbLogs } = useApp();
  const [showSync, setShowSync] = useState(false);

  useEffect(() => {
    if (!isSynced || isWriting) {
      setShowSync(true);
      if (isSynced && !isWriting) {
        const timer = setTimeout(() => setShowSync(false), 2000);
        return () => clearTimeout(timer);
      }
    } else {
      setShowSync(false);
    }
  }, [isSynced, isWriting]);

  const handleSelectItem = (id: string) => {
    setSelectedItemId(id);
    setView('itemDetail');
  };

  const handleSelectChat = (id: string) => {
    setSelectedChatId(id);
    setView('chatRoom');
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Dashboard onSelectItem={handleSelectItem} onGoToSearch={() => setView('search')} />;
      case 'search':
        return <SearchPage onSelectItem={handleSelectItem} />;
      case 'post':
        return <PostItem onSuccess={() => setView('home')} onBack={() => setView('home')} />;
      case 'itemDetail':
        return <ItemDetail itemId={selectedItemId!} onBack={() => setView('home')} onChat={handleSelectChat} />;
      case 'chats':
        return <ChatList onSelectChat={handleSelectChat} />;
      case 'chatRoom':
        return <ChatRoom chatId={selectedChatId!} onBack={() => setView('chats')} />;
      case 'profile':
        return <Profile />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <Dashboard onSelectItem={handleSelectItem} onGoToSearch={() => setView('search')} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen relative">
      {/* Real-time DB Sync Status Toast */}
      {showSync && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-500">
           <div className="bg-blue-950/90 backdrop-blur-xl text-white px-6 py-3 rounded-full flex items-center gap-4 shadow-2xl border border-white/20">
             <div className="relative">
                <RefreshCcw size={18} className={`animate-spin text-amber-400 ${isWriting ? 'duration-500' : 'duration-1000'}`} />
                <div className="absolute inset-0 bg-amber-400 blur-sm opacity-40 animate-pulse"></div>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                  {isWriting ? 'Committing to MongoDB' : 'Syncing AAU Registry'}
                </span>
                <span className="text-[9px] font-bold text-blue-200 mt-1 italic">
                  Cluster-01 Connection Active • {dbLatency}ms
                </span>
             </div>
           </div>
        </div>
      )}

      {/* Connectivity Badge & Activity Log */}
      <div className="hidden lg:flex fixed bottom-6 left-72 z-40 flex-col gap-3 w-64 pointer-events-none">
         {/* Live Terminal Snippet */}
         <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8">
            <div className="flex items-center gap-2 mb-3">
               <Terminal size={14} className="text-amber-500" />
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">AAU-DB Query Log</span>
            </div>
            <div className="space-y-2 overflow-hidden h-24">
               {dbLogs.map(log => (
                 <div key={log.id} className="flex items-start gap-2 animate-in slide-in-from-left-2 duration-300">
                    <span className="text-[8px] font-bold text-green-500 font-mono mt-0.5">[{log.operation}]</span>
                    <div className="flex flex-col">
                       <span className="text-[9px] font-bold text-slate-300 truncate font-mono">{log.collection}</span>
                       <span className="text-[7px] text-slate-500 font-mono">{log.latency}ms • {new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                 </div>
               ))}
               {dbLogs.length === 0 && <span className="text-[9px] text-slate-600 italic">Listening for database activity...</span>}
            </div>
         </div>

         <div className="flex items-center gap-3 px-4 py-2 bg-white/95 backdrop-blur-md rounded-full border border-slate-200 shadow-xl pointer-events-auto">
            <div className="relative">
               <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
               <div className="absolute inset-0 bg-green-500 blur-sm opacity-50 animate-ping"></div>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex flex-col">
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">Server</span>
                 <span className="text-[10px] font-bold text-green-600">Online • AAU-Node-01</span>
               </div>
               <div className="w-px h-6 bg-slate-200"></div>
               <div className="flex items-center gap-1.5 text-slate-400">
                  <Activity size={12} className="text-blue-500" />
                  <span className="text-[10px] font-bold">{dbLatency}ms</span>
               </div>
            </div>
         </div>
      </div>

      <Sidebar currentView={view} setView={setView} />
      <main className="flex-1 pb-20 md:pb-0 overflow-x-hidden">
        {renderView()}
      </main>
      <BottomNav currentView={view} setView={setView} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

const AppContent: React.FC = () => {
  const { currentUser } = useApp();
  return currentUser ? <MainContent /> : <AuthScreen />;
};

export default App;
