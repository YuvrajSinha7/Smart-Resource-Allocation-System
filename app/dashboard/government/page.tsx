'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  Globe, 
  Users, 
  ShieldCheck, 
  AlertCircle,
  TrendingUp,
  Download
} from 'lucide-react';

const DATA = [
  { name: 'Mon', completed: 45, urgent: 12 },
  { name: 'Tue', completed: 52, urgent: 18 },
  { name: 'Wed', completed: 48, urgent: 15 },
  { name: 'Thu', completed: 61, urgent: 22 },
  { name: 'Fri', completed: 55, urgent: 19 },
  { name: 'Sat', completed: 40, urgent: 10 },
  { name: 'Sun', completed: 35, urgent: 8 },
];

export default function GovernmentDashboard() {
  const stats = [
    { label: 'Total Volunteers', value: '12,450', trend: '+12%', icon: <Users />, color: 'text-primary' },
    { label: 'Active Tasks', value: '342', trend: '+5%', icon: <TrendingUp />, color: 'text-emerald-400' },
    { label: 'Critical Alerts', value: '14', trend: '-2%', icon: <AlertCircle />, color: 'text-red-400' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
         <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
               <Globe className="text-primary" />
               National Resource Monitoring
            </h1>
            <p className="text-slate-400">Macro-level system overview and regional performance.</p>
         </div>
         <button className="flex items-center gap-2 px-6 py-2.5 glass rounded-xl text-sm font-bold border-white/10 hover:bg-white/5">
            <Download size={18} />
            Export Data
         </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                   <div className={`p-4 rounded-2xl bg-white/5 ${stat.color}`}>
                      {stat.icon}
                   </div>
                   <span className={`text-sm font-bold ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                      {stat.trend}
                   </span>
                </div>
                <p className="text-4xl font-black mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
             </div>
             {/* Background Pattern */}
             <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                {stat.icon && <div className="scale-[5]">{stat.icon}</div>}
             </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Completion Trends */}
         <div className="glass p-8 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-8">Task Completion Trends</h3>
            <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DATA}>
                     <defs>
                        <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                           <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                     <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                     <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff' }}
                     />
                     <Area type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorComp)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Urgency Breakdown */}
         <div className="glass p-8 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-8">Urgent vs Normal Tasks</h3>
            <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DATA}>
                     <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                     <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                     <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                     />
                     <Bar dataKey="urgent" fill="#ef4444" radius={[4, 4, 0, 0]} />
                     <Bar dataKey="completed" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* Regional Activity */}
      <div className="glass rounded-3xl border border-white/5 p-8">
         <h3 className="text-xl font-bold mb-6">Live Regional Activity</h3>
         <div className="space-y-4">
            {[
              { region: 'North Zone', status: 'High Activity', color: 'bg-emerald-500' },
              { region: 'West Zone', status: 'Moderate', color: 'bg-yellow-500' },
              { region: 'South Zone', status: 'Critical (Flood Alert)', color: 'bg-red-500' },
              { region: 'East Zone', status: 'Normal', color: 'bg-emerald-500' },
            ].map((r, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-white/5">
                 <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${r.color} animate-pulse`} />
                    <span className="font-bold">{r.region}</span>
                 </div>
                 <span className="text-sm font-medium text-slate-400">{r.status}</span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
