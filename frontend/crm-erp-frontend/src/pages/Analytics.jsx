import React from 'react';
import { 
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { TrendingUp, Users, Target } from 'lucide-react';

const Analytics = () => {
  const salesData = [
    { name: 'Jan', sales: 4000, leads: 2400 },
    { name: 'Feb', sales: 3000, leads: 1398 },
    { name: 'Mar', sales: 2000, leads: 9800 },
    { name: 'Apr', sales: 2780, leads: 3908 },
    { name: 'May', sales: 1890, leads: 4800 },
    { name: 'Jun', sales: 2390, leads: 3800 },
  ];

  const sourceData = [
    { name: 'Direct', value: 400 },
    { name: 'Referral', value: 300 },
    { name: 'Social', value: 300 },
    { name: 'Ads', value: 200 },
  ];

  const COLORS = ['#c9a96e', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        {/* UPDATED HEADING */}
        <h1 className="text-3xl font-serif font-bold text-vault-gold tracking-wide">Performance Analytics</h1>
        
        <div className="flex space-x-3">
          <select className="bg-vault-card border border-vault-border text-vault-muted text-sm rounded p-2.5 focus:border-vault-gold outline-none">
            <option>Last 30 Days</option>
            <option>Last Quarter</option>
            <option>Year to Date</option>
          </select>
          <button className="text-black bg-vault-gold hover:bg-white font-semibold rounded text-sm px-5 py-2.5 transition-colors">
            Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-vault-card p-6 rounded-xl border border-vault-border hover:border-vault-gold transition-colors flex items-center">
          <div className="p-3 rounded bg-vault-bg border border-vault-border text-vault-gold mr-4">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-vault-muted uppercase tracking-wider">Net Growth</p>
            <p className="text-2xl font-serif text-white">+24.5%</p>
          </div>
        </div>
        <div className="bg-vault-card p-6 rounded-xl border border-vault-border hover:border-vault-gold transition-colors flex items-center">
          <div className="p-3 rounded bg-vault-bg border border-vault-border text-emerald-400 mr-4">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-vault-muted uppercase tracking-wider">New Customers</p>
            <p className="text-2xl font-serif text-white">842</p>
          </div>
        </div>
        <div className="bg-vault-card p-6 rounded-xl border border-vault-border hover:border-vault-gold transition-colors flex items-center">
          <div className="p-3 rounded bg-vault-bg border border-vault-border text-orange-400 mr-4">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-vault-muted uppercase tracking-wider">Conversion Rate</p>
            <p className="text-2xl font-serif text-white">12.8%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-vault-card p-6 rounded-xl border border-vault-border">
          <h3 className="text-lg font-serif text-white mb-6">Revenue vs Leads</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#666'}} />
                <Tooltip contentStyle={{backgroundColor: '#111', borderColor: '#333', color: '#fff'}} />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="#c9a96e" strokeWidth={3} dot={{r: 4}} activeDot={{r: 8}} />
                <Line type="monotone" dataKey="leads" stroke="#10B981" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-vault-card p-6 rounded-xl border border-vault-border">
          <h3 className="text-lg font-serif text-white mb-6">Traffic Sources</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#111', borderColor: '#333', color: '#fff'}} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;