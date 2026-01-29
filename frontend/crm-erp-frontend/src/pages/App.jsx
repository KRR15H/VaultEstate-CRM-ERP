import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Inventory from './pages/Inventory';
import Emails from './pages/Emails';
import Login from './pages/Login';
import Register from './pages/Register';

// Guard: Protects dashboard, kicks strangers to Register
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    // CRITICAL FIX: Redirect to Register, NOT Login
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
        
        {/* Default Catch-All: Send to Register */}
        <Route path="*" element={<Navigate to="/register" replace />} />

        {/* Protected Dashboard Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="crm" element={<CRM />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="emails" element={<Emails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;