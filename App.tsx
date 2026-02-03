
import React, { useState } from 'react';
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
import { GraduationCap, Sparkles, ShieldCheck, Zap } from 'lucide-react';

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
      {/* Dynamic Background Graphics */}
      <div className="absolute top-0 left-0 w-full h-2 bg-blue-900 z-50"></div>
      <div className="absolute top-2 left-0 w-full h-1 bg-amber-500 z-50"></div>
      
      {/* Floating Blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute top-1/2 -right-48 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      <div className="absolute -bottom-48 left-1/4 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px]"></div>

      {/* Floating Academic Icons */}
      <div className="absolute top-20 left-[15%] text-blue-900/10 animate-float hidden md:block">
        <GraduationCap size={120} strokeWidth={1} />
      </div>
      <div className="absolute bottom-20 right-[15%] text-amber-500/10 animate-float delay-700 hidden md:block" style={{ animationDelay: '1s' }}>
        <Sparkles size={100} strokeWidth={1} />
      </div>
      <div className="absolute top-1/2 left-[5%] text-indigo-900/5 animate-float hidden lg:block" style={{ animationDuration: '6s' }}>
        <ShieldCheck size={80} strokeWidth={1} />
      </div>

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
            The Official Smart Hub for <br/>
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
            {isLogin && (
              <p className="text-center text-[10px] font-black text-slate-400 cursor-pointer hover:text-blue-900 uppercase tracking-widest transition-colors">
                Need Help Accessing?
              </p>
            )}
          </div>
        </form>

        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 opacity-50">
            <ShieldCheck className="text-blue-900" size={16} />
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
              Secured Student Network
            </p>
          </div>
          <p className="text-[10px] text-blue-900/30 font-black uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="h-px w-8 bg-current"></span>
            Knowledge and Service
            <span className="h-px w-8 bg-current"></span>
          </p>
        </div>
      </div>
    </div>
  );
};

const MainContent: React.FC = () => {
  const [view, setView] = useState('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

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
        return <Dashboard 
                onSelectItem={handleSelectItem} 
                onGoToSearch={() => setView('search')} 
              />;
      case 'search':
        return <SearchPage onSelectItem={handleSelectItem} />;
      case 'post':
        return <PostItem onSuccess={() => setView('home')} onBack={() => setView('home')} />;
      case 'itemDetail':
        return <ItemDetail 
                itemId={selectedItemId!} 
                onBack={() => setView('home')} 
                onChat={handleSelectChat} 
              />;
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
    <div className="flex flex-col md:flex-row min-h-screen">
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
