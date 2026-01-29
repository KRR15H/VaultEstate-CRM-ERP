import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
  return (
    <div className="flex h-screen bg-vault-bg font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 h-screen">
        <Header /> 
        {/* ADDED: animate-in for cool entry */}
        <div className="flex-1 overflow-y-auto p-8 relative scrollbar-thin scrollbar-thumb-vault-border scrollbar-track-transparent animate-in slide-in-from-bottom-6 fade-in duration-700">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
export default Layout;