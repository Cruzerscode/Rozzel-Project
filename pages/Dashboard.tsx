import React, { useState, useMemo } from 'react';
import { useApp } from '../store';
import { ItemCard, Button } from '../components/UI';
import { CATEGORIES } from '../constants';
import { Search, Filter, SlidersHorizontal, MapPin, X, GraduationCap } from 'lucide-react';
import { Category, ItemStatus } from '../types';

export const Dashboard: React.FC<{ onSelectItem: (id: string) => void }> = ({ onSelectItem }) => {
  const { items, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<ItemStatus | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase()) ||
                          item.location.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, search, selectedCategory, selectedStatus]);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">
            Greetings, {currentUser?.name.split(' ')[0]}! 🎓
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Knowledge and Service. Recover lost items across campus.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 overflow-hidden">
            {[1,2,3,4].map(i => (
              <img key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src={`https://i.pravatar.cc/100?u=aau${i}`} alt="" />
            ))}
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-800 ring-2 ring-white">+500</div>
          </div>
          <span className="text-xs font-semibold text-slate-400">Students online</span>
        </div>
      </header>

      <section className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl p-6 md:p-10 text-white relative overflow-hidden shadow-xl shadow-blue-900/20 border border-amber-400/10">
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-2 mb-4">
             <GraduationCap className="text-amber-400" size={24} />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">AAU Community Effort</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">Help fellow Students in Ekpoma</h2>
          <p className="text-blue-100 mb-6 text-sm md:text-base opacity-90">Did you find a phone at LTS? A wallet at the Library? Post it here to help a colleague today.</p>
          <div className="flex gap-4">
            <Button variant="secondary" className="!bg-amber-500 !text-white !border-none hover:!bg-amber-600">
              Campus Guide
            </Button>
          </div>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/3 bg-amber-400/5 -skew-x-12 translate-x-12 blur-3xl"></div>
        <div className="absolute bottom-0 right-10 opacity-10 hidden md:block">
            <MapPin size={180} />
        </div>
      </section>

      <div className="sticky top-0 z-20 bg-[#f8fafc]/95 backdrop-blur-md pt-2 pb-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-800 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search LTS, Library, Engineering block..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-800 outline-none transition-all"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3.5 rounded-2xl border transition-all ${
                showFilters ? 'bg-blue-800 text-white border-blue-800' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-800'
              }`}
            >
              <SlidersHorizontal size={22} />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'All' ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/10' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              All Items
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.label ? 'bg-blue-800 text-white shadow-lg shadow-blue-100' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 bg-white border border-slate-200 rounded-2xl shadow-xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-blue-900 flex items-center gap-2">
                <Filter size={18} />
                Campus Filters
              </h3>
              <button onClick={() => setShowFilters(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Item Status</label>
                <div className="flex gap-2">
                  {['All', 'lost', 'found', 'recovered'].map(status => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status as any)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition-all ${
                        selectedStatus === status ? 'bg-blue-50 border-blue-200 text-blue-800' : 'border-slate-100 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-blue-900">Recently Seen in Ekpoma</h2>
          <span className="text-sm font-medium text-blue-700 cursor-pointer hover:underline">See all</span>
        </div>
        
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <ItemCard key={item.id} item={item} onClick={() => onSelectItem(item.id)} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-200">
               <Search size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No matches found on campus</h3>
            <p className="text-slate-500 max-w-xs mt-2">Try searching with faculty names or specific halls.</p>
            <Button variant="outline" className="mt-6 border-blue-800 text-blue-800" onClick={() => { setSearch(''); setSelectedCategory('All'); setSelectedStatus('All'); }}>
              Reset Search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};