import React, { useState } from 'react';
import { AppProvider, useApp } from './store';
import { BottomNav, Sidebar } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { ItemDetail } from './pages/ItemDetail';
import { ChatList } from './pages/ChatList';
import { ChatRoom } from './pages/ChatRoom';
import { PostItem } from './pages/PostItem';
import { Profile } from './pages/Profile';
import { AdminPanel } from './pages/AdminPanel';
import { Button, Input } from './components/UI';
import { GraduationCap } from 'lucide-react';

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
      {/* AAU Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-blue-900"></div>
      <div className="absolute top-2 left-0 w-full h-1 bg-amber-500"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-900/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl border border-slate-100 z-10 animate-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-900 to-blue-700 flex items-center justify-center text-amber-400 font-black text-3xl shadow-xl shadow-blue-900/10 mb-4 transform -rotate-3 border border-amber-400/20">
            AAU
          </div>
          <h1 className="text-3xl font-black text-blue-900 tracking-tight">Foundit Ekpoma</h1>
          <p className="text-slate-500 font-medium text-center mt-2 text-sm leading-relaxed">
            The Official Smart Lost & Found for <br/><span className="text-blue-700 font-bold">Ambrose Alli University</span>
          </p>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${isLogin ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500'}`}
          >
            Portal Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${!isLogin ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <Input 
              label="Full Name"
              placeholder="e.g. Osas Ighodaro"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <Input 
            label="University Email"
            type="email"
            placeholder="name@student.aau.edu.ng"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="space-y-4 pt-2">
            <Button type="submit" className="w-full !py-4 text-lg !rounded-2xl !bg-blue-900 hover:!bg-blue-800 shadow-xl shadow-blue-900/10 transition-all active:scale-95">
              {isLogin ? 'Enter Portal' : 'Create Student Profile'}
            </Button>
            {isLogin && (
              <p className="text-center text-[10px] font-bold text-slate-400 cursor-pointer hover:text-blue-900 uppercase tracking-widest">
                Need Help Accessing?
              </p>
            )}
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2">
          <GraduationCap className="text-blue-900/20" size={20} />
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Knowledge and Service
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
        return <Dashboard onSelectItem={handleSelectItem} />;
      case 'search':
        return <Dashboard onSelectItem={handleSelectItem} />;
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
        return <Dashboard onSelectItem={handleSelectItem} />;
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