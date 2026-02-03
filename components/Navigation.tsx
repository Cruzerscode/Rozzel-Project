import React from 'react';
import { Home, Search, PlusCircle, MessageSquare, User, Shield } from 'lucide-react';
import { useApp } from '../store';

interface NavProps {
  currentView: string;
  setView: (view: string) => void;
}

export const BottomNav: React.FC<NavProps> = ({ currentView, setView }) => {
  const { notifications, currentUser, isAdmin } = useApp();
  const unreadCount = notifications.filter(n => !n.read && n.userId === currentUser?.id).length;

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'post', icon: PlusCircle, label: 'Post' },
    { id: 'chats', icon: MessageSquare, label: 'Chat', badge: unreadCount },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  if (isAdmin) {
    navItems.splice(4, 0, { id: 'admin', icon: Shield, label: 'Admin' });
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 flex justify-around items-center z-50 md:hidden">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id)}
          className={`relative flex flex-col items-center p-2 transition-colors ${
            currentView === item.id ? 'text-blue-800' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <item.icon size={24} />
          <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          {item.badge ? (
            <span className="absolute top-1 right-1 bg-amber-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
              {item.badge}
            </span>
          ) : null}
        </button>
      ))}
    </nav>
  );
};

export const Sidebar: React.FC<NavProps> = ({ currentView, setView }) => {
  const { notifications, currentUser, isAdmin } = useApp();
  const unreadCount = notifications.filter(n => !n.read && n.userId === currentUser?.id).length;

  const navItems = [
    { id: 'home', icon: Home, label: 'Campus Dashboard' },
    { id: 'search', icon: Search, label: 'Find Items' },
    { id: 'post', icon: PlusCircle, label: 'Report Lost/Found' },
    { id: 'chats', icon: MessageSquare, label: 'Messages', badge: unreadCount },
    { id: 'profile', icon: StudentProfileIcon, label: 'My Portal' },
  ];

  if (isAdmin) {
    navItems.splice(4, 0, { id: 'admin', icon: Shield, label: 'Admin Panel' });
  }

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0 p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-900 to-blue-700 flex items-center justify-center text-amber-400 font-bold text-xl shadow-lg border border-amber-400/20">
          AAU
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-blue-900 leading-none">
            Foundit
          </span>
          <span className="text-[10px] font-bold text-amber-600 tracking-widest uppercase">
            Ekpoma
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              currentView === item.id 
                ? 'bg-blue-50 text-blue-800 font-semibold shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-blue-700'
            }`}
          >
            <item.icon size={20} />
            <span className="text-sm">{item.label}</span>
            {item.badge ? (
              <span className="ml-auto bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2">
          {currentUser?.avatar ? (
            <img src={currentUser.avatar} alt="Profile" className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-800" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 ring-2 ring-blue-800">
              <User size={20} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{currentUser?.name}</p>
            <p className="text-xs text-slate-500 truncate">{currentUser?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const StudentProfileIcon = User;