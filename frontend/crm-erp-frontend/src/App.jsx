import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Inventory from './pages/Inventory';
import Emails from './pages/Emails';
import Login from './pages/Login';
import Register from './pages/Register';

// Helper to protect routes
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  // If NO token, force them to Register first
  if (!token) {
    return <Navigate to="/register" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        
        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/register" replace />} />

        {/* Dashboard Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="crm" element={<CRM />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="emails" element={<Emails />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;