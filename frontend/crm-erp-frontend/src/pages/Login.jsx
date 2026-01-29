import React, { useState } from 'react';
import { Building2, ArrowRight, Loader2, Lock } from 'lucide-react';
import api from '../api/axios';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/token', new URLSearchParams({
        username: formData.email, password: formData.password
      }));
      localStorage.setItem('token', res.data.access_token);
      window.location.href = '/'; 
    } catch (err) {
      setError('Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-black font-sans">
      <div className="hidden lg:flex w-1/2 relative bg-zinc-900 justify-center items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-50 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-2a4d9f7990bc?q=80&w=2070&auto=format&fit=crop')" }} />
        <div className="relative z-20 text-center animate-in fade-in zoom-in duration-1000">
            <div className="w-20 h-20 bg-vault-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"><Building2 className="w-10 h-10 text-black" /></div>
            <h1 className="text-5xl font-serif font-bold text-white tracking-wide">Welcome Back</h1>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-vault-bg">
         <div className="w-full max-w-md space-y-8 animate-in slide-in-from-bottom-10 fade-in duration-700">
            <div>
                <h2 className="text-3xl font-bold text-white">Sign In</h2>
                <p className="text-vault-muted mt-2">Access your dashboard.</p>
            </div>

            {error && <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm flex items-center"><Lock className="w-4 h-4 mr-2"/>{error}</div>}

            <form onSubmit={handleLogin} className="space-y-6">
                <input type="email" placeholder="Email" required value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-4 text-white focus:border-vault-gold outline-none" />
                <input type="password" placeholder="Password" required value={formData.password} onChange={(e)=>setFormData({...formData, password: e.target.value})} className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-4 text-white focus:border-vault-gold outline-none" />
                
                <button type="submit" disabled={loading} className="w-full py-4 bg-vault-gold hover:bg-white text-black font-bold rounded-xl transition-all shadow-lg flex items-center justify-center transform hover:scale-[1.02]">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Enter Vault <ArrowRight className="ml-2 w-5 h-5" /></>}
                </button>
            </form>
         </div>
      </div>
    </div>
  );
};
export default Login;