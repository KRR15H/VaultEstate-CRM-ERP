import React, { useState } from 'react';
// SAFE ICONS: Using Loader2 because we know it works in your CRM page
import { Mail, Send, Plus, Loader2, User, CheckCircle } from 'lucide-react';

const Emails = () => {
  const [activeTab, setActiveTab] = useState('compose'); 
  const [sendToAll, setSendToAll] = useState(false);
  const [status, setStatus] = useState('idle'); 

  // Form State
  const [formData, setFormData] = useState({
    to: '',
    from: 'admin@vaultestate.com',
    subject: '',
    body: '',
    signature: 'Best Regards,\n\nVaultEstate Sales Team\n123 Business District\n+91 98765 43210'
  });

  // Sidebar Menu Data
  const menuItems = [
    { id: 'inbox', label: 'All Inboxes', count: 12 },
    { id: 'unread', label: 'Unread', count: 5 },
    { id: 'sent', label: 'Sent Mails', count: 0 },
    { id: 'drafts', label: 'Drafts', count: 2 },
  ];

  const handleSend = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate Network Delay
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData(prev => ({ ...prev, to: '', subject: '', body: '' }));
      }, 3000);
    }, 2000);
  };

  return (
    <div className="flex h-[calc(100vh-140px)] gap-6 overflow-hidden">
      
      {/* --- 1. NESTED SIDEBAR --- */}
      <div className="w-64 flex-shrink-0 flex flex-col gap-2">
        {/* Compose Button */}
        <button 
          onClick={() => setActiveTab('compose')}
          className={`flex items-center justify-center p-4 rounded-xl font-bold text-lg mb-4 transition-all duration-300 shadow-lg ${
            activeTab === 'compose' 
              ? 'bg-vault-gold text-black translate-x-1' 
              : 'bg-vault-card text-white hover:bg-vault-gold hover:text-black'
          }`}
        >
          <Plus className="w-5 h-5 mr-3" /> Compose New
        </button>

        {/* Menu Items */}
        <div className="bg-vault-card border border-vault-border rounded-xl overflow-hidden">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between p-4 text-sm font-medium transition-colors border-l-2 ${
                activeTab === item.id 
                  ? 'bg-white/5 border-vault-gold text-vault-gold' 
                  : 'border-transparent text-vault-muted hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3 opacity-70" />
                {item.label}
              </div>
              {item.count > 0 && (
                <span className="bg-vault-bg border border-vault-border text-xs px-2 py-0.5 rounded-full">
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* User Info */}
        <div className="mt-auto bg-vault-card border border-vault-border rounded-xl p-4 flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-vault-gold to-yellow-200 flex items-center justify-center text-black font-bold text-xs mr-3">
            VE
          </div>
          <div>
            <div className="text-white text-sm font-medium">VaultEstate Admin</div>
            <div className="text-vault-muted text-xs">admin@vaultestate.com</div>
          </div>
        </div>
      </div>

      {/* --- 2. MAIN CONTENT AREA --- */}
      <div className="flex-1 bg-vault-card border border-vault-border rounded-xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Top Bar */}
        <div className="h-16 border-b border-vault-border flex items-center px-8 bg-vault-bg/50 backdrop-blur-sm">
          <h2 className="text-xl font-serif text-white tracking-wide flex items-center">
            {activeTab === 'compose' ? (
              <> <Plus className="w-5 h-5 mr-3 text-vault-gold" /> New Message </>
            ) : (
              <> <Mail className="w-5 h-5 mr-3 text-vault-muted" /> {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} </>
            )}
          </h2>
        </div>

        {/* CONTENT SWITCHER */}
        {activeTab === 'compose' ? (
          <div className="flex-1 overflow-y-auto p-8 relative">
            
            {/* --- PROFESSIONAL COMPOSE FORM --- */}
            <form onSubmit={handleSend} className="max-w-3xl mx-auto space-y-6">
              
              {/* FROM */}
              <div className="group relative">
                <label className="absolute -top-2.5 left-4 bg-vault-card px-2 text-xs text-vault-gold font-bold uppercase tracking-wider">From</label>
                <input 
                  type="text" 
                  value={formData.from}
                  readOnly
                  className="w-full px-6 py-4 bg-vault-bg border border-vault-border rounded-lg text-vault-muted cursor-not-allowed"
                />
              </div>

              {/* TO */}
              <div className="group relative">
                <label className="absolute -top-2.5 left-4 bg-vault-card px-2 text-xs text-vault-gold font-bold uppercase tracking-wider">To</label>
                <div className="flex items-center bg-vault-bg border border-vault-border rounded-lg pr-4 focus-within:border-vault-gold transition-colors">
                  <input 
                    type="text" 
                    placeholder={sendToAll ? "All Clients (245 recipients)" : "Enter recipient email..."}
                    disabled={sendToAll}
                    value={sendToAll ? '' : formData.to}
                    onChange={(e) => setFormData({...formData, to: e.target.value})}
                    className="flex-1 px-6 py-4 bg-transparent text-white outline-none placeholder:text-vault-muted/50 disabled:cursor-not-allowed"
                  />
                  <button 
                    type="button"
                    onClick={() => setSendToAll(!sendToAll)}
                    className={`flex items-center px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                      sendToAll 
                        ? 'bg-vault-gold text-black shadow-[0_0_10px_rgba(201,169,110,0.5)]' 
                        : 'bg-white/5 text-vault-muted hover:text-white'
                    }`}
                  >
                    <User className="w-3 h-3 mr-2" />
                    {sendToAll ? 'Sent to All' : 'Select All'}
                  </button>
                </div>
              </div>

              {/* SUBJECT */}
              <div className="group relative">
                <label className="absolute -top-2.5 left-4 bg-vault-card px-2 text-xs text-vault-gold font-bold uppercase tracking-wider">Subject</label>
                <input 
                  type="text" 
                  placeholder="Enter email subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-6 py-4 bg-vault-bg border border-vault-border rounded-lg text-white outline-none focus:border-vault-gold transition-colors placeholder:text-vault-muted/50"
                />
              </div>

              {/* BODY + SIGNATURE */}
              <div className="group relative">
                <label className="absolute -top-2.5 left-4 bg-vault-card px-2 text-xs text-vault-gold font-bold uppercase tracking-wider">Message Body</label>
                <div className="w-full bg-vault-bg border border-vault-border rounded-lg overflow-hidden focus-within:border-vault-gold transition-colors flex flex-col">
                  {/* Text Area */}
                  <textarea 
                    rows="8"
                    placeholder="Write your professional message here..."
                    value={formData.body}
                    onChange={(e) => setFormData({...formData, body: e.target.value})}
                    className="w-full px-6 py-4 bg-transparent text-white outline-none resize-none placeholder:text-vault-muted/50 font-sans"
                  />
                  
                  {/* Signature Block */}
                  <div className="px-6 py-4 bg-black/20 border-t border-vault-border/50">
                    <label className="text-[10px] text-vault-muted uppercase tracking-widest mb-1 block">Signature</label>
                    <textarea 
                      rows="3"
                      value={formData.signature}
                      onChange={(e) => setFormData({...formData, signature: e.target.value})}
                      className="w-full bg-transparent text-vault-gold/80 text-sm font-serif italic outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* ACTION BAR */}
              <div className="flex items-center justify-end pt-4">
                 <button 
                  type="submit" 
                  disabled={status === 'sending' || status === 'success'}
                  className={`px-8 py-3 rounded-lg font-bold text-sm tracking-widest uppercase flex items-center transition-all duration-300 ${
                    status === 'success' 
                      ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                      : 'bg-vault-gold text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                  }`}
                >
                  {status === 'sending' && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                  {status === 'success' && <CheckCircle className="w-4 h-4 mr-2" />}
                  {status === 'idle' && <Send className="w-4 h-4 mr-2" />}
                  
                  {status === 'sending' ? 'Sending...' : status === 'success' ? 'Email Sent' : 'Send Message'}
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* --- PLACEHOLDER FOR INBOX/SENT/DRAFTS --- */
          <div className="flex-1 flex flex-col items-center justify-center text-vault-muted">
            <div className="w-16 h-16 bg-vault-bg rounded-full flex items-center justify-center mb-4 border border-vault-border">
              <Mail className="w-8 h-8 opacity-50" />
            </div>
            <p className="text-lg font-serif">Folder is empty</p>
            <p className="text-sm opacity-50">No messages in {activeTab}</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Emails;