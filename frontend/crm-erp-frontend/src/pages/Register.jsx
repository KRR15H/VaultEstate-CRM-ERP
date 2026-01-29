import React, { useState } from 'react';
import { ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    firstName: '', midName: '', lastName: '',
    email: '', phone: '',
    password: '', confirmPassword: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    const fullName = `${formData.firstName} ${formData.midName ? formData.midName + ' ' : ''}${formData.lastName}`;

    try {
      await api.post('/users/', {
        email: formData.email,
        password: formData.password,
        full_name: fullName,
        phone: formData.phone
      });
      navigate('/login');
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-black font-sans">
      <div className="hidden lg:flex w-5/12 relative bg-zinc-900 justify-center items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop')" }} />
        <div className="relative z-20 text-center px-12 animate-in fade-in zoom-in duration-1000">
            <h1 className="text-5xl font-serif font-bold text-white mb-4 tracking-wide drop-shadow-lg">VaultEstate</h1>
            <p className="text-xl text-zinc-300 font-light tracking-widest uppercase">Join the Elite</p>
        </div>
      </div>

      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 bg-vault-bg">
         <div className="w-full max-w-lg space-y-6 animate-in slide-in-from-bottom-10 fade-in duration-700">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
                <p className="text-vault-muted mt-2">Enter your details to begin.</p>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" /> {error}
                </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                    <input name="firstName" placeholder="First Name" required onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                    <input name="midName" placeholder="Mid" onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                    <input name="lastName" placeholder="Last Name" required onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <input name="email" type="email" placeholder="Email" required onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                    <input name="phone" placeholder="Phone" required onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <input name="password" type="password" placeholder="Password" required onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                    <input name="confirmPassword" type="password" placeholder="Confirm Password" required onChange={handleChange} className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-vault-gold outline-none" />
                </div>

                <button type="submit" disabled={loading} className="w-full py-4 bg-vault-gold hover:bg-white text-black font-bold rounded-xl transition-all shadow-lg flex items-center justify-center transform hover:scale-[1.02]">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Register <ArrowRight className="ml-2 w-5 h-5" /></>}
                </button>
            </form>

            <div className="text-center pt-4 border-t border-zinc-800">
                <p className="text-vault-muted text-sm">
                    Already a member? <Link to="/login" className="text-vault-gold hover:underline font-bold">Sign In</Link>
                </p>
            </div>
         </div>
      </div>
    </div>
  );
};
export default Register;