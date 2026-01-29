import React, { useEffect, useState } from 'react';
import { MapPin, Plus, Filter, Search, X, Trash2, Edit2, ChevronDown } from 'lucide-react';
import api from '../api/axios';

const Inventory = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering & Sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); 
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    type: 'Villa', 
    image_url: ''
  });

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    filterAndSort();
  }, [searchTerm, sortOrder, properties]);

  const fetchProperties = async () => {
    try {
      const res = await api.get('/properties/');
      setProperties(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to load inventory", error);
      setLoading(false);
    }
  };

  const filterAndSort = () => {
    let result = [...properties];
    if (searchTerm) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    switch (sortOrder) {
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'newest': result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)); break;
    }
    setFilteredProperties(result);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- ACTIONS ---

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      await api.delete(`/properties/${id}`);
      fetchProperties();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const openEditModal = (prop) => {
    setEditingId(prop.id);
    setFormData({
      title: prop.title,
      location: prop.location,
      price: prop.price,
      type: prop.type,
      image_url: prop.image_url || ''
    });
    setIsModalOpen(true);
  };

  // Direct Status Change on Tile
  const handleStatusChange = async (prop, newStatus) => {
    try {
      // Update UI immediately for snappiness
      const updatedProps = properties.map(p => p.id === prop.id ? {...p, status: newStatus} : p);
      setProperties(updatedProps);

      // Send to Backend
      await api.put(`/properties/${prop.id}`, {
        ...prop,
        status: newStatus,
        image_url: prop.image_url // Ensure image isn't lost
      });
    } catch (error) {
      console.error("Status update failed", error);
      fetchProperties(); // Revert on error
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) return;

    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      status: 'Available', // DEFAULT STATUS IS ALWAYS AVAILABLE ON CREATE
      image_url: formData.image_url || 'https://images.unsplash.com/photo-1600596542815-60c37c6525fa?auto=format&fit=crop&q=80'
    };

    try {
      if (editingId) {
        await api.put(`/properties/${editingId}`, payload);
      } else {
        await api.post('/properties/', payload);
      }
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ title: '', location: '', price: '', type: 'Villa', image_url: '' });
      fetchProperties();
    } catch (error) {
      console.error("Action failed", error);
      alert("Action failed. If this is a new feature, please DELETE your backend/crm_erp.db file and restart the backend server.");
    }
  };

  // Helper for Status Color
  const getStatusColor = (status) => {
    if (status === 'Sold') return 'border-red-500/50 text-red-400 bg-black/80';
    if (status === 'Unavailable') return 'border-gray-500/50 text-gray-400 bg-black/80';
    return 'border-emerald-500/50 text-emerald-400 bg-black/80'; // Available
  };

  return (
    <div className="space-y-8 relative pb-20">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-serif font-bold text-vault-gold tracking-wide">Property Inventory</h1>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-vault-muted" />
            <input 
              type="text" 
              placeholder="Search properties..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-vault-card border border-vault-border rounded text-white focus:border-vault-gold outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-vault-muted" />
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="pl-10 pr-8 py-2 bg-vault-card border border-vault-border rounded text-white focus:border-vault-gold outline-none appearance-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
            </select>
          </div>

          <button 
            onClick={() => { setEditingId(null); setFormData({ title: '', location: '', price: '', type: 'Villa', image_url: '' }); setIsModalOpen(true); }} 
            className="flex items-center px-6 py-2 bg-vault-gold text-black rounded font-bold hover:bg-white transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" /> Add Property
          </button>
        </div>
      </div>

      {/* GRID */}
      {loading ? (
        <div className="text-vault-muted text-center py-20">Loading inventory...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProperties.length === 0 && (
             <div className="col-span-full text-center py-20 text-vault-muted border border-dashed border-vault-border rounded-xl">
               No properties found.
             </div>
          )}
          {filteredProperties.map((prop) => (
            <div 
              key={prop.id} 
              className="group relative w-full aspect-square bg-vault-card border border-vault-border rounded-xl overflow-hidden hover:border-vault-gold transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.15)] flex flex-col"
            >
              {/* IMAGE (3/4 Height) */}
              <div className="h-[75%] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <img 
                  src={prop.image_url || "https://images.unsplash.com/photo-1600596542815-60c37c6525fa?auto=format&fit=crop&q=80"} 
                  alt={prop.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* --- DELETE BUTTON (Top Right) --- */}
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDelete(prop.id); }}
                  className="absolute top-4 right-4 z-40 p-2 bg-black/50 text-white hover:bg-red-600 hover:text-white rounded-full transition-colors backdrop-blur-md border border-white/10"
                  title="Delete Property"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* --- STATUS DROPDOWN (Top Left) --- */}
                <div className="absolute top-4 left-4 z-40">
                  <div className="relative group/status">
                    <select 
                      value={prop.status}
                      onChange={(e) => handleStatusChange(prop, e.target.value)}
                      className={`appearance-none pl-3 pr-8 py-1.5 text-xs font-bold uppercase tracking-wider rounded border cursor-pointer outline-none ${getStatusColor(prop.status)}`}
                    >
                      <option value="Available" className="bg-gray-900 text-emerald-400">Available</option>
                      <option value="Unavailable" className="bg-gray-900 text-gray-400">Unavailable</option>
                      <option value="Sold" className="bg-gray-900 text-red-400">Sold</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white pointer-events-none" />
                  </div>
                </div>

                {/* --- TYPE BADGE (Bottom Left of Image) --- */}
                <div className="absolute bottom-4 left-4 z-20">
                   <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded border border-white/20 text-white bg-black/40 backdrop-blur-md">
                    {prop.type}
                   </span>
                </div>
              </div>

              {/* DETAILS (1/4 Height) */}
              <div className="h-[25%] p-6 flex flex-col justify-between bg-vault-card relative z-20">
                <div className="flex justify-between items-start">
                  <div className="flex-1 mr-4">
                    <h3 className="text-2xl font-serif text-white group-hover:text-vault-gold transition-colors truncate w-full">
                      {prop.title}
                    </h3>
                    <div className="flex items-center text-sm text-vault-muted mt-1">
                      <MapPin className="w-4 h-4 mr-1 text-vault-gold" /> 
                      {prop.location}
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="text-xs text-vault-muted uppercase tracking-widest mb-1">Price</p>
                    <div className="flex items-center gap-2 group/price cursor-pointer" onClick={() => openEditModal(prop)}>
                        <p className="text-xl font-bold text-white group-hover/price:text-vault-gold transition-colors">
                            ₹{(prop.price / 100000).toFixed(2)}L
                        </p>
                        <Edit2 className="w-3 h-3 text-vault-muted group-hover/price:text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- MODAL (Create/Edit) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="bg-vault-card border border-vault-gold w-full max-w-lg rounded-xl shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-vault-border flex justify-between items-center">
              <h2 className="text-xl font-serif text-white">{editingId ? 'Edit Property' : 'Add New Property'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-vault-muted hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-vault-muted mb-1">Property Title</label>
                <input name="title" value={formData.title} onChange={handleInputChange} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none" required />
              </div>
              
              <div>
                <label className="block text-sm text-vault-muted mb-1">Image URL</label>
                <input name="image_url" value={formData.image_url} onChange={handleInputChange} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none" />
              </div>

              <div>
                <label className="block text-sm text-vault-muted mb-1">Location</label>
                <input name="location" value={formData.location} onChange={handleInputChange} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-vault-muted mb-1">Price (₹)</label>
                  <input name="price" type="number" value={formData.price} onChange={handleInputChange} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none" required />
                </div>
                <div>
                  <label className="block text-sm text-vault-muted mb-1">Type</label>
                  <select name="type" value={formData.type} onChange={handleInputChange} className="w-full px-4 py-2 bg-vault-bg border border-vault-border rounded text-white focus:border-vault-gold outline-none">
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Plot">Plot</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full py-3 bg-vault-gold text-black font-bold rounded hover:bg-white transition-colors mt-4">
                {editingId ? 'Update Listing' : 'Create Listing'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Inventory;