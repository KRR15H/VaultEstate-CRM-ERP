import React, { useState, useEffect } from 'react';
import { Bell, Search, User, X, Camera, Loader2 } from 'lucide-react';
import api from '../api/axios';

const Header = () => {
  const [user, setUser] = useState({ name: '', email: '', role: '', phone: '' });
  const [profileImage, setProfileImage] = useState(localStorage.getItem('user_avatar') || null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get('/users/me');
      const userData = {
        name: res.data.full_name,
        email: res.data.email,
        phone: res.data.phone || 'Not set',
        role: res.data.role.toUpperCase()
      };
      setUser(userData);
      setEditForm(userData);
    } catch (error) {
      console.error("Failed to fetch user");
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/users/me', { full_name: editForm.name, email: editForm.email, phone: editForm.phone });
      setUser(editForm);
      setIsProfileOpen(false);
    } catch (error) {
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
      localStorage.setItem('user_avatar', imageUrl);
    }
  };

  return (
    <header className="h-20 bg-vault-card border-b border-vault-border flex items-center justify-between px-8 z-10 relative">
        <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-vault-muted" />
            <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-vault-bg border border-vault-border rounded-full text-white focus:border-vault-gold outline-none text-sm transition-all focus:w-full" />
        </div>

        <div className="flex items-center gap-6 ml-auto">
            <div className="relative">
                <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-2 text-vault-muted hover:text-white">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                </button>
                {isNotifOpen && (
                    <div className="absolute right-0 top-12 w-80 bg-vault-card border border-vault-border rounded-xl shadow-2xl z-50 p-4">
                        <h3 className="text-white font-serif mb-2 border-b border-vault-border pb-2">Notifications</h3>
                        <div className="text-sm text-gray-300 py-2">🚀 Welcome to VaultEstate, {user.name}!</div>
                    </div>
                )}
            </div>

            <div onClick={() => setIsProfileOpen(true)} className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 pr-4 rounded-lg transition-colors border border-transparent hover:border-vault-border group">
                <div className="text-right hidden md:block">
                    <div className="text-sm font-bold text-white group-hover:text-vault-gold">{user.name}</div>
                    <div className="text-[10px] text-vault-gold tracking-wider uppercase opacity-80">{user.role}</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vault-gold to-yellow-600 p-[1px] overflow-hidden">
                    {profileImage ? (
                        <img src={profileImage} alt="Profile" className="w-full h-full object-cover rounded-full" />
                    ) : (
                        <div className="w-full h-full bg-vault-card flex items-center justify-center"><User className="w-5 h-5 text-vault-gold" /></div>
                    )}
                </div>
            </div>
        </div>

        {isProfileOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
                <div className="bg-vault-card border border-vault-gold w-full max-w-md rounded-xl shadow-2xl p-6 relative">
                    <button onClick={() => setIsProfileOpen(false)} className="absolute top-4 right-4 text-vault-muted hover:text-white"><X className="w-5 h-5" /></button>
                    <h2 className="text-xl font-serif text-white mb-6 flex items-center gap-2">Edit Profile</h2>
                    <form onSubmit={handleSaveProfile} className="space-y-4">
                        <div className="flex flex-col items-center mb-6">
                            <div className="w-24 h-24 rounded-full bg-zinc-800 border-2 border-vault-gold flex items-center justify-center overflow-hidden relative group cursor-pointer">
                                {profileImage ? <img src={profileImage} className="w-full h-full object-cover" /> : <User className="w-10 h-10 text-vault-muted" />}
                                <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center"><Camera className="w-6 h-6 text-white" /></div>
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                            </div>
                            <p className="text-[10px] text-vault-muted mt-2">Click to browse system</p>
                        </div>
                        <div><label className="text-xs text-vault-muted font-bold">Full Name</label><input value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none mt-1" /></div>
                        <div><label className="text-xs text-vault-muted font-bold">Email (Read Only)</label><input value={editForm.email} disabled className="w-full px-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-zinc-500 mt-1 cursor-not-allowed" /></div>
                        <div><label className="text-xs text-vault-muted font-bold">Phone Number</label><input value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none mt-1" /></div>
                        <button type="submit" disabled={saving} className="w-full py-3 bg-vault-gold text-black font-bold rounded hover:bg-white transition-colors mt-4 flex justify-center items-center">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}</button>
                    </form>
                </div>
            </div>
        )}
    </header>
  );
};
export default Header;