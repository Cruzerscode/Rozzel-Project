
import React, { useState, useMemo } from 'react';
import { useApp } from '../store';
import { ItemCard } from '../components/UI';
import { CATEGORIES, AAU_LOCATIONS } from '../constants';
import { Search, Filter, SlidersHorizontal, MapPin, X, LayoutGrid } from 'lucide-react';
import { Category, ItemStatus } from '../types';

export const SearchPage: React.FC<{ onSelectItem: (id: string) => void }> = ({ onSelectItem }) => {
  const { items } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<ItemStatus | 'All'>('All');
  const [selectedLocation, setSelectedLocation] = useState<string | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;
      const matchesLocation = selectedLocation === 'All' || item.location === selectedLocation;
      return matchesSearch && matchesCategory && matchesStatus && matchesLocation;
    });
  }, [items, search, selectedCategory, selectedStatus, selectedLocation]);

  return (
    <div className="flex flex-col h-screen bg-slate-50/50">
      {/* Sticky Filter Header */}
      <header className="bg-white border-b border-slate-200 p-4 md:p-6 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-800 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Find ID cards, books, gadgets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-800 outline-none transition-all font-medium text-slate-800"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3.5 rounded-2xl border transition-all flex items-center gap-2 ${
                showFilters ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-800'
              }`}
            >
              <SlidersHorizontal size={22} />
              <span className="hidden sm:inline font-bold">Filters</span>
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all border ${
                selectedCategory === 'All' ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'
              }`}
            >
              All Items
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all border ${
                  selectedCategory === cat.label ? 'bg-blue-800 text-white border-blue-800' : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Expanded Filters Overlay */}
        {showFilters && (
          <div className="mt-4 p-6 bg-slate-50 border border-slate-200 rounded-3xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-black text-blue-900 flex items-center gap-2 text-lg">
                <Filter size={20} />
                Advanced Registry Filters
              </h3>
              <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">AAU Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100 appearance-none font-bold text-slate-700"
                  >
                    <option value="All">Everywhere in Ekpoma</option>
                    {AAU_LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Item Status</label>
                <div className="flex flex-wrap gap-2">
                  {['All', 'lost', 'found', 'recovered'].map(status => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status as any)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-black capitalize border transition-all ${
                        selectedStatus === status ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
              <button 
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStatus('All');
                  setSelectedLocation('All');
                  setSearch('');
                }}
                className="text-sm font-bold text-red-500 hover:text-red-600 px-4 py-2"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Results Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <LayoutGrid size={22} className="text-blue-600" />
              Registry Results
              <span className="text-sm font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">
                {filteredItems.length} items
              </span>
            </h2>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map(item => (
                <ItemCard key={item.id} item={item} onClick={() => onSelectItem(item.id)} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm px-6">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
                 <Search size={48} />
              </div>
              <h3 className="text-2xl font-black text-blue-900 tracking-tight">No Items Found</h3>
              <p className="text-slate-500 max-w-sm mt-3 font-medium text-lg">
                Try searching for something else or broaden your filters. Someone might have listed it differently!
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
