
import React from 'react';
import { useApp } from '../store';
import { Shield, AlertTriangle, Trash2, Check, ExternalLink } from 'lucide-react';
import { Button } from '../components/UI';

export const AdminPanel: React.FC = () => {
  const { items, deleteItem, updateItem } = useApp();
  const reportedItems = items.filter(i => i.isReported);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Shield className="text-blue-600" size={32} />
            Admin Panel
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Review reported items and maintain community safety.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-red-50 px-4 py-2 rounded-2xl border border-red-100 flex flex-col">
              <span className="text-[10px] font-bold text-red-400 uppercase">Reported</span>
              <span className="text-xl font-bold text-red-600">{reportedItems.length}</span>
           </div>
           <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100 flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Total Items</span>
              <span className="text-xl font-bold text-slate-600">{items.length}</span>
           </div>
        </div>
      </header>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <AlertTriangle size={20} className="text-red-500" />
          Flagged Listings
        </h2>
        
        {reportedItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {reportedItems.map(item => (
              <div key={item.id} className="bg-white border-2 border-red-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-6">
                <img src={item.images[0]} className="w-24 h-24 rounded-2xl object-cover shadow-sm" alt="" />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-red-600 px-2 py-0.5 bg-red-50 rounded-lg">REPORTED</span>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2 italic">"{item.description}"</p>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase">
                    <span>By User {item.userId}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                </div>
                <div className="flex md:flex-col gap-2 justify-center">
                  <Button 
                    variant="primary" 
                    className="!bg-green-600 !hover:bg-green-700 !shadow-none"
                    onClick={() => updateItem(item.id, { isReported: false })}
                  >
                    <Check size={18} />
                    Approve
                  </Button>
                  <Button 
                    variant="danger" 
                    className="!shadow-none"
                    onClick={() => deleteItem(item.id)}
                  >
                    <Trash2 size={18} />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
             <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} />
             </div>
             <p className="font-bold text-slate-800">Clean Slate!</p>
             <p className="text-sm text-slate-500 mt-1">No items currently require moderation.</p>
          </div>
        )}
      </div>
    </div>
  );
};
