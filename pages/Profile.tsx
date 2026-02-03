
import React, { useState, useRef } from 'react';
import { useApp } from '../store';
import { Button, Input, ItemCard } from '../components/UI';
import { 
  LogOut, 
  Settings, 
  Bell, 
  Shield, 
  Heart, 
  HelpCircle, 
  ChevronRight, 
  Edit3, 
  Camera, 
  MapPin, 
  Check, 
  X,
  Plus,
  Grid,
  History,
  Bookmark,
  User as UserIcon,
  Image as ImageIcon
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { currentUser, logout, items, updateProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'history'>('posts');
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    bio: currentUser?.bio || '',
    location: currentUser?.location || '',
    avatar: currentUser?.avatar || '',
    coverPhoto: currentUser?.coverPhoto || ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const directCoverInputRef = useRef<HTMLInputElement>(null);

  const myItems = items.filter(i => i.userId === currentUser?.id);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'coverPhoto') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setFormData(prev => ({ ...prev, [type]: result }));
      // If uploading directly from banner (not in modal), save immediately
      if (!isEditing && type === 'coverPhoto') {
        updateProfile({ ...currentUser, coverPhoto: result });
      }
    };
    reader.readAsDataURL(file);
  };

  const ProfileStat = ({ value, label }: { value: string | number, label: string }) => (
    <div className="text-center group cursor-pointer">
      <p className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{value}</p>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] animate-in fade-in duration-500 pb-24">
      {/* Header Banner */}
      <div className="relative h-60 md:h-80 w-full overflow-hidden bg-slate-200 group/banner">
        {currentUser?.coverPhoto ? (
          <img src={currentUser.coverPhoto} className="w-full h-full object-cover" alt="Cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-900 to-blue-700 opacity-90" />
        )}
        <div className="absolute inset-0 bg-black/10 group-hover/banner:bg-black/20 transition-colors" />
        
        {/* Banner Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-3 z-20">
          <input 
            ref={directCoverInputRef} 
            type="file" 
            hidden 
            accept="image/*" 
            onChange={(e) => handleImageUpload(e, 'coverPhoto')} 
          />
          <button 
            onClick={() => directCoverInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white font-bold text-sm shadow-xl hover:bg-white/40 transition-all active:scale-95"
          >
            <Camera size={18} />
            <span className="hidden sm:inline">Change Cover</span>
          </button>
          <button 
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-900 font-bold text-sm shadow-xl hover:bg-white transition-all active:scale-95"
          >
            <Edit3 size={18} />
            <span className="hidden sm:inline">Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Profile Info Overlay */}
      <div className="max-w-5xl mx-auto px-6 -mt-16 relative z-10">
        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200 border border-slate-100">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Avatar */}
            <div className="relative -mt-24 md:-mt-28">
              <div className="p-1.5 bg-white rounded-full shadow-2xl">
                {currentUser?.avatar ? (
                  <img 
                    src={currentUser.avatar} 
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-slate-50" 
                    alt="Avatar" 
                  />
                ) : (
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-blue-50 border-4 border-slate-50 flex items-center justify-center text-blue-200">
                    <UserIcon size={64} />
                  </div>
                )}
              </div>
              <div className="absolute bottom-4 right-2 bg-blue-600 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg">
                <Shield size={14} fill="currentColor" />
              </div>
            </div>

            {/* Basic Info & Stats */}
            <div className="flex-1 space-y-4 text-center md:text-left w-full">
              <div className="space-y-1">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">{currentUser?.name}</h1>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest w-fit mx-auto md:mx-0">
                    <Shield size={12} />
                    Active Member
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-500">
                  <span className="flex items-center gap-1.5 text-sm font-semibold">
                    <MapPin size={16} className="text-blue-500" />
                    {currentUser?.location || 'AAU Campus'}
                  </span>
                  <span className="text-slate-300 hidden md:block">•</span>
                  <span className="text-sm font-semibold italic">Joined {new Date(currentUser?.joinedAt || '').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
              </div>
              
              <p className="text-slate-600 leading-relaxed max-w-2xl font-medium mx-auto md:mx-0">
                {currentUser?.bio || "No bio yet. Tell the community a bit about yourself!"}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-8 pt-4">
                <ProfileStat value={myItems.length} label="Posts" />
                <ProfileStat value="0" label="Recovered" />
                <ProfileStat value="100" label="Karma" />
              </div>

              {/* Mobile Logout Button (visible only on mobile) */}
              <div className="lg:hidden mt-8">
                <Button 
                  onClick={logout} 
                  variant="secondary" 
                  className="w-full !py-3.5 !text-red-500 !border-red-50 !bg-red-50/50 hover:!bg-red-50 !rounded-2xl"
                >
                  <LogOut size={18} />
                  Sign Out of Portal
                </Button>
              </div>
            </div>

            {/* Action Buttons Desktop (hidden on mobile) */}
            <div className="hidden lg:flex flex-col gap-3 min-w-[160px]">
              <Button onClick={logout} variant="secondary" className="!text-red-500 !border-red-50 !bg-red-50/50 hover:!bg-red-50 !rounded-xl">
                <LogOut size={18} />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="max-w-5xl mx-auto px-6 mt-8">
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`px-6 py-4 flex items-center gap-2 font-bold text-sm transition-all relative whitespace-nowrap ${
              activeTab === 'posts' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Grid size={18} />
            My Posts
            {activeTab === 'posts' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('saved')}
            className={`px-6 py-4 flex items-center gap-2 font-bold text-sm transition-all relative whitespace-nowrap ${
              activeTab === 'saved' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Bookmark size={18} />
            Saved
            {activeTab === 'saved' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-6 py-4 flex items-center gap-2 font-bold text-sm transition-all relative whitespace-nowrap ${
              activeTab === 'history' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <History size={18} />
            Recent Activity
            {activeTab === 'history' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full" />}
          </button>
        </div>

        {activeTab === 'posts' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myItems.length > 0 ? (
              myItems.map(item => (
                <ItemCard key={item.id} item={item} onClick={() => {}} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Plus size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">No items listed yet</h3>
                <p className="text-slate-500 mt-1 max-w-xs mx-auto">Start helping your community by listing items you've found or lost.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-2xl font-black text-slate-900">Edit Profile</h2>
              <button onClick={() => setIsEditing(false)} className="p-2.5 hover:bg-white rounded-full transition-all text-slate-400 hover:text-slate-600 shadow-sm">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Media</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Profile Picture</p>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="relative aspect-square rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all overflow-hidden group"
                    >
                      {formData.avatar ? (
                        <img src={formData.avatar} className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" alt="" />
                      ) : (
                        <Camera size={24} className="text-slate-300" />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <Camera size={24} className="text-blue-600" />
                      </div>
                    </div>
                    <input ref={fileInputRef} type="file" hidden accept="image/*" onChange={(e) => handleImageUpload(e, 'avatar')} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Cover Banner</p>
                    <div 
                      onClick={() => coverInputRef.current?.click()}
                      className="relative aspect-video rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all overflow-hidden group"
                    >
                      {formData.coverPhoto ? (
                        <img src={formData.coverPhoto} className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" alt="" />
                      ) : (
                        <ImageIcon size={24} className="text-slate-300" />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <Camera size={24} className="text-blue-600" />
                      </div>
                    </div>
                    <input ref={coverInputRef} type="file" hidden accept="image/*" onChange={(e) => handleImageUpload(e, 'coverPhoto')} />
                  </div>
                </div>
              </div>

              <Input 
                label="Full Name" 
                value={formData.name} 
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} 
                required 
              />
              <Input 
                label="Location" 
                placeholder="Where are you based?"
                value={formData.location} 
                onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))} 
              />
              <Input 
                label="Bio" 
                multiline 
                placeholder="Tell us about yourself..."
                value={formData.bio} 
                onChange={e => setFormData(prev => ({ ...prev, bio: e.target.value }))} 
              />

              <div className="pt-6 flex gap-3">
                <Button variant="secondary" className="flex-1" onClick={() => setIsEditing(false)}>Cancel</Button>
                <Button type="submit" className="flex-1 !bg-blue-600">Save Changes</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
