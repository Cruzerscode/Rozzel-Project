
import React, { useState, useRef } from 'react';
import { useApp } from '../store';
import { Button, Input } from '../components/UI';
import { CATEGORIES, AAU_LOCATIONS } from '../constants';
import { Camera, MapPin, Calendar, ChevronLeft, Check, X, Info } from 'lucide-react';
import { Category, ItemStatus } from '../types';

export const PostItem: React.FC<{ onSuccess: () => void; onBack: () => void }> = ({ onSuccess, onBack }) => {
  const { addItem } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other' as Category,
    location: AAU_LOCATIONS[0],
    date: new Date().toISOString().split('T')[0],
    status: 'lost' as ItemStatus,
  });
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      addItem({
        ...formData,
        images: images.length > 0 ? images : undefined
      });
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 1500);
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-white animate-in zoom-in-95 duration-300">
        <div className="text-center space-y-6 max-w-sm">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 shadow-xl shadow-green-50 ring-8 ring-green-50">
            <Check size={40} md:size={48} strokeWidth={3} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Post is live!</h2>
            <p className="text-slate-500 font-medium leading-relaxed px-4">The community can now see your report. Let's get it home!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8 animate-in slide-in-from-bottom-8 duration-500 pb-28 md:pb-8">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-90">
          <ChevronLeft size={20} className="text-slate-600" />
        </button>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Help a colleague out</h1>
          <p className="text-slate-500 text-sm font-medium">Lend a hand—share the details below.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100/80 rounded-2xl border border-slate-200/50">
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, status: 'lost' }))}
            className={`py-3.5 rounded-xl font-bold text-sm transition-all ${
              formData.status === 'lost' ? 'bg-white text-red-600 shadow-md translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            I Lost Item
          </button>
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, status: 'found' }))}
            className={`py-3.5 rounded-xl font-bold text-sm transition-all ${
              formData.status === 'found' ? 'bg-white text-green-600 shadow-md translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            I Found Item
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Snap some photos</label>
              <span className="text-[10px] font-bold text-blue-500 flex items-center gap-1">
                <Info size={12} />
                Helps identify faster
              </span>
            </div>
            
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImageChange}
            />
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-video rounded-[2rem] bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group overflow-hidden active:scale-[0.99]"
            >
               <Camera size={40} md:size={48} strokeWidth={1.5} className="group-hover:scale-110 transition-transform text-slate-300 group-hover:text-blue-400" />
               <span className="mt-4 font-black text-sm text-slate-500 group-hover:text-blue-600">Snap or Upload</span>
               <p className="text-[10px] font-bold opacity-60 mt-1 uppercase tracking-widest italic">Clear shots please!</p>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 animate-in fade-in duration-500">
                {images.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group border border-slate-100 shadow-sm">
                    <img src={img} className="w-full h-full object-cover" alt="" />
                    <button 
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 p-1.5 bg-red-500/90 text-white rounded-full shadow-lg transition-all active:scale-75"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Input
            label="What is the item?"
            placeholder="e.g., Pink Calculator, GST 102 Textbook"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            required
          />

          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Pick a Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, category: cat.label }))}
                  className={`flex flex-col items-center justify-center p-3 md:p-4 rounded-2xl border transition-all gap-2 ${
                    formData.category === cat.label 
                      ? 'bg-blue-900 border-blue-900 text-white shadow-lg translate-y-[-2px]' 
                      : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50 active:scale-95'
                  }`}
                >
                  <span className={formData.category === cat.label ? 'text-white' : ''}>{cat.icon}</span>
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-tight">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="space-y-2">
               <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Where did it happen?</label>
               <div className="relative">
                 <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <select
                   required
                   value={formData.location}
                   onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                   className="w-full pl-11 pr-4 py-4 bg-slate-50/50 border-2 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-900 outline-none transition-all appearance-none cursor-pointer font-bold text-slate-700 text-sm"
                 >
                   {AAU_LOCATIONS.map(loc => (
                     <option key={loc} value={loc}>{loc}</option>
                   ))}
                 </select>
               </div>
             </div>
             <div className="space-y-2">
               <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">When exactly?</label>
               <div className="relative">
                 <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input
                   type="date"
                   required
                   value={formData.date}
                   onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                   className="w-full pl-11 pr-4 py-4 bg-slate-50/50 border-2 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-900 outline-none transition-all font-bold text-slate-700 text-sm"
                 />
               </div>
             </div>
          </div>

          <Input
            label="Give us the gist"
            placeholder="e.g., Left my wallet at LTS 2 during MTH 101. It has my ID inside. Please help!"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            multiline
            required
          />
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full !py-5 text-base md:text-lg !rounded-2xl shadow-xl shadow-blue-900/10 mt-6 active:scale-95">
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Broadcasting...</span>
            </div>
          ) : (
            <span>Publish to Campus</span>
          )}
        </Button>
      </form>
    </div>
  );
};
