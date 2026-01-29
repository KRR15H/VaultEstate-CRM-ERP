import React, { useEffect, useState } from 'react';
import { TrendingUp, Users, DollarSign, Activity, Download, Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_revenue: 0,
    active_leads: 0,
    conversion_rate: 0,
    pipeline_value: 0
  });
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false); // State for button spinner

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/stats');
      setStats(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to load stats", error);
      setLoading(false);
    }
  };

  // --- THE NEW DOWNLOAD FUNCTION ---
  const handleDownloadReport = async () => {
    setDownloading(true);
    try {
      const response = await api.get('/dashboard/report/download', {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Executive_Report.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed", error);
      alert("Failed to download report");
    } finally {
      setDownloading(false);
    }
  };

  // Mock data for the chart
  const data = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 2000 },
    { name: 'Apr', revenue: 2780 },
    { name: 'May', revenue: 1890 },
    { name: 'Jun', revenue: 2390 },
  ];

  if (loading) return <div className="text-white p-10">Loading Dashboard...</div>;

  return (
    <div className="space-y-8">
      {/* HEADER WITH DOWNLOAD BUTTON */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif font-bold text-vault-gold tracking-wide">Executive Overview</h1>
          <p className="text-vault-muted mt-2">Welcome back, Admin.</p>
        </div>
        <button 
          onClick={handleDownloadReport}
          disabled={downloading}
          className="bg-vault-gold text-black px-6 py-2 rounded font-bold hover:bg-white transition-colors flex items-center shadow-lg"
        >
          {downloading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
          {downloading ? "Generating..." : "Download Report"}
        </button>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-vault-card p-6 rounded-xl border border-vault-border shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-vault-muted uppercase tracking-wider mb-1">Total Revenue</p>
              <h3 className="text-2xl font-serif text-white">₹{(stats.total_revenue / 100000).toFixed(2)}L</h3>
            </div>
            <div className="p-2 bg-vault-bg rounded-lg border border-vault-border">
              <DollarSign className="w-5 h-5 text-vault-gold" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-400">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+12.5% vs last month</span>
          </div>
        </div>

        <div className="bg-vault-card p-6 rounded-xl border border-vault-border shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-vault-muted uppercase tracking-wider mb-1">Active Leads</p>
              <h3 className="text-2xl font-serif text-white">{stats.active_leads}</h3>
            </div>
            <div className="p-2 bg-vault-bg rounded-lg border border-vault-border">
              <Users className="w-5 h-5 text-vault-gold" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-400">
             <TrendingUp className="w-3 h-3 mr-1" />
             <span>+5 new today</span>
          </div>
        </div>

        <div className="bg-vault-card p-6 rounded-xl border border-vault-border shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-vault-muted uppercase tracking-wider mb-1">Conversion</p>
              <h3 className="text-2xl font-serif text-white">{stats.conversion_rate}%</h3>
            </div>
            <div className="p-2 bg-vault-bg rounded-lg border border-vault-border">
              <Activity className="w-5 h-5 text-vault-gold" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-400">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>Top tier performance</span>
          </div>
        </div>

        <div className="bg-vault-card p-6 rounded-xl border border-vault-border shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-vault-muted uppercase tracking-wider mb-1">Pipeline</p>
              <h3 className="text-2xl font-serif text-white">₹{(stats.pipeline_value / 100000).toFixed(2)}L</h3>
            </div>
            <div className="p-2 bg-vault-bg rounded-lg border border-vault-border">
              <TrendingUp className="w-5 h-5 text-vault-gold" />
            </div>
          </div>
           <div className="mt-4 flex items-center text-xs text-emerald-400">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>Projected Growth</span>
          </div>
        </div>
      </div>

      {/* CHART SECTION */}
      <div className="bg-vault-card p-8 rounded-xl border border-vault-border shadow-lg">
        <h3 className="text-xl font-serif text-white mb-6">Revenue Trends</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
              <XAxis dataKey="name" stroke="#666" tick={{fill: '#888'}} />
              <YAxis stroke="#666" tick={{fill: '#888'}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#C9A96E', color: '#fff' }}
                cursor={{fill: 'rgba(201, 169, 110, 0.1)'}}
              />
              <Bar dataKey="revenue" fill="#C9A96E" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;