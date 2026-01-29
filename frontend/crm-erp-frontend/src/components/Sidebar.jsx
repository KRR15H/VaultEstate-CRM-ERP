import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, KanbanSquare, PieChart, Settings, LogOut, Building2, Home, Mail } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: KanbanSquare, label: 'Pipeline', path: '/crm' },
    { icon: Home, label: 'Inventory', path: '/inventory' },
    { icon: Mail, label: 'Emails', path: '/emails' }, // <--- NEW EMAIL TAB
    { icon: PieChart, label: 'Analytics', path: '/analytics' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="h-screen w-64 bg-vault-card text-vault-muted flex flex-col fixed left-0 top-0 border-r border-vault-border z-20">
      {/* Brand */}
      <div className="h-20 flex items-center px-6 border-b border-vault-border">
        <Building2 className="w-6 h-6 text-vault-gold mr-3" />
        <span className="font-serif font-bold text-xl text-white tracking-widest">VaultEstate</span>
      </div>

      <nav className="flex-1 py-8 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-300 group ${
                isActive
                  ? 'bg-vault-gold text-black font-semibold shadow-[0_0_15px_rgba(201,169,110,0.3)]'
                  : 'text-vault-muted hover:text-vault-gold hover:bg-white/5'
              }`
            }
          >
            <item.icon className={`w-5 h-5 mr-3 ${({ isActive }) => isActive ? 'text-black' : ''}`} />
            <span className="text-sm tracking-wide">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-vault-border">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-3 text-sm text-vault-muted hover:text-red-400 transition-colors rounded-lg hover:bg-white/5"
        >
          <LogOut className="w-4 h-4 mr-3" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;