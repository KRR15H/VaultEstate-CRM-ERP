import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="h-20 bg-vault-bg/80 backdrop-blur-md border-b border-vault-border flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10">
      {/* Search */}
      <div className="relative w-96 group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-vault-muted group-focus-within:text-vault-gold transition-colors" />
        <input
          type="text"
          placeholder="Search properties, leads..."
          className="w-full pl-10 pr-4 py-2 bg-vault-card border border-vault-border rounded-full text-sm text-white focus:outline-none focus:border-vault-gold focus:ring-1 focus:ring-vault-gold transition-all placeholder-vault-muted"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-6">
        <button className="relative p-2 text-vault-muted hover:text-vault-gold transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-vault-gold rounded-full animate-pulse"></span>
        </button>
        
        <div className="flex items-center space-x-3 pl-6 border-l border-vault-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-vault-muted uppercase tracking-wider text-[10px]">Head of Sales</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-vault-card border border-vault-gold flex items-center justify-center">
             <UserCircle className="w-6 h-6 text-vault-gold" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;