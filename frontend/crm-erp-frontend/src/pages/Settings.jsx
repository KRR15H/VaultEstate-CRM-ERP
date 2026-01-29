import React, { useState } from 'react';
import { User, Bell, Lock, Shield, Save } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="max-w-4xl mx-auto">
      {/* UPDATED HEADING */}
      <h1 className="text-3xl font-serif font-bold text-vault-gold tracking-wide mb-8">Settings</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-vault-card rounded-xl border border-vault-border overflow-hidden">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center px-4 py-4 text-sm font-medium transition-colors ${
                activeTab === 'profile'
                  ? 'bg-vault-gold/10 text-vault-gold border-l-4 border-vault-gold'
                  : 'text-vault-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <User className="w-4 h-4 mr-3" />
              My Profile
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center px-4 py-4 text-sm font-medium transition-colors ${
                activeTab === 'notifications'
                  ? 'bg-vault-gold/10 text-vault-gold border-l-4 border-vault-gold'
                  : 'text-vault-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <Bell className="w-4 h-4 mr-3" />
              Notifications
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center px-4 py-4 text-sm font-medium transition-colors ${
                activeTab === 'security'
                  ? 'bg-vault-gold/10 text-vault-gold border-l-4 border-vault-gold'
                  : 'text-vault-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4 mr-3" />
              Security
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="bg-vault-card rounded-xl border border-vault-border p-8 shadow-lg">
              <h2 className="text-xl font-serif text-white mb-6">Profile Information</h2>
              <div className="space-y-6">
                <div className="flex items-center space-x-6 mb-6">
                  <div className="h-20 w-20 rounded-full bg-vault-bg border border-vault-gold flex items-center justify-center text-vault-gold text-2xl font-bold shadow-[0_0_15px_rgba(201,169,110,0.2)]">
                    AU
                  </div>
                  <button className="px-4 py-2 bg-transparent border border-vault-muted rounded text-sm font-medium text-vault-muted hover:text-white hover:border-white transition-colors">
                    Change Avatar
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-vault-muted mb-2">First Name</label>
                    <input 
                      type="text" 
                      defaultValue="Admin" 
                      className="w-full px-4 py-2.5 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold focus:ring-1 focus:ring-vault-gold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-vault-muted mb-2">Last Name</label>
                    <input 
                      type="text" 
                      defaultValue="User" 
                      className="w-full px-4 py-2.5 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold focus:ring-1 focus:ring-vault-gold outline-none transition-all"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-vault-muted mb-2">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue="admin@vaultestate.com" 
                      className="w-full px-4 py-2.5 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold focus:ring-1 focus:ring-vault-gold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button className="flex items-center px-6 py-2.5 bg-vault-gold text-black rounded hover:bg-white font-semibold transition-colors">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;