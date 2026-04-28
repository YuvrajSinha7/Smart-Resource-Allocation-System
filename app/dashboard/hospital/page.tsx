'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Activity, 
  Users, 
  Thermometer, 
  AlertTriangle,
  Send,
  Droplets,
  Stethoscope
} from 'lucide-react';

import toast from 'react-hot-toast';

export default function HospitalDashboard() {
  const [beds, setBeds] = useState(24);
  const [isSOSActive, setIsSOSActive] = useState(false);

  const toggleSOS = async () => {
    const newState = !isSOSActive;
    setIsSOSActive(newState);
    
    if (newState) {
       toast.error('EMERGENCY SOS BROADCASTED', {
         duration: 5000,
         icon: '🚨',
       });
       // In a real app, call the API here
    } else {
       toast.success('Emergency Signal Resolved');
    }
  };

  const stats = [
    { label: 'Active Requests', value: '8', icon: <Activity className="text-primary" />, color: 'bg-primary/10' },
    { label: 'Blood Stock', value: 'O+', icon: <Droplets className="text-red-500" />, color: 'bg-red-500/10' },
    { label: 'Staff On Duty', value: '14', icon: <Users className="text-emerald-400" />, color: 'bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-8">
      {/* High Priority Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={toggleSOS}
            className={`p-8 rounded-3xl flex items-center justify-between transition-all ${
              isSOSActive 
                ? 'bg-red-500 text-white shadow-[0_0_40px_rgba(239,68,68,0.4)] animate-pulse' 
                : 'glass border-red-500/30 text-red-500 border-2'
            }`}
         >
            <div className="text-left">
               <h3 className="text-2xl font-black tracking-tighter uppercase mb-1">
                  {isSOSActive ? 'SOS BROADCASTING' : 'TRIGGER EMERGENCY SOS'}
               </h3>
               <p className={isSOSActive ? 'text-white/80' : 'text-slate-400'}>
                  {isSOSActive ? 'Broadcasted to all nearby agencies' : 'Instantly notify all volunteers & NGOs'}
               </p>
            </div>
            <AlertTriangle size={48} className={isSOSActive ? 'animate-bounce' : ''} />
         </motion.button>

         <div className="glass p-8 rounded-3xl flex flex-col justify-between border border-white/5">
            <div className="flex justify-between items-start">
               <div>
                  <h3 className="text-xl font-bold mb-1">Bed Availability</h3>
                  <p className="text-sm text-slate-400">Real-time capacity tracking</p>
               </div>
               <span className="text-4xl font-black text-primary">{beds}</span>
            </div>
            <div className="flex gap-4 mt-6">
               <button onClick={() => setBeds(b => Math.max(0, b - 1))} className="flex-1 py-3 bg-slate-900/50 rounded-2xl font-bold hover:bg-slate-800 transition-all border border-white/5">- Occupy</button>
               <button onClick={() => setBeds(b => b + 1)} className="flex-1 py-3 bg-primary/20 text-primary rounded-2xl font-bold hover:bg-primary/30 transition-all border border-primary/20">+ Release</button>
            </div>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
             <div className={`p-4 rounded-2xl ${stat.color}`}>
                {stat.icon}
             </div>
             <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
             </div>
          </div>
        ))}
      </div>

      {/* Quick Request Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 glass rounded-3xl border border-white/5 p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
               <Send size={20} className="text-primary" />
               Quick Resource Request
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 { label: 'Request Blood', icon: <Droplets />, count: '2 Units' },
                 { label: 'Medical Volunteers', icon: <Users />, count: '4 Needed' },
                 { label: 'Oxygen Supply', icon: <Activity />, count: 'High' },
                 { label: 'Emergency Surgery', icon: <Stethoscope />, count: 'Urgent' },
               ].map((req, i) => (
                 <button key={i} className="p-6 rounded-2xl border border-white/5 bg-slate-900/30 hover:bg-white/5 hover:border-white/20 transition-all text-left flex justify-between items-center group">
                    <div className="flex items-center gap-4">
                       <div className="text-slate-500 group-hover:text-primary transition-colors">{req.icon}</div>
                       <div>
                          <p className="font-bold">{req.label}</p>
                          <p className="text-xs text-slate-500">{req.count}</p>
                       </div>
                    </div>
                    <Plus size={18} className="text-slate-700 group-hover:text-primary" />
                 </button>
               ))}
            </div>
         </div>

         <div className="glass rounded-3xl border border-white/5 p-8 bg-premium-gradient/5">
            <h3 className="text-xl font-bold mb-6">Recent Alerts</h3>
            <div className="space-y-4">
               {[
                 { msg: '3 Volunteers responding to blood request', time: '2m ago', type: 'info' },
                 { msg: 'Oxygen supply scheduled for 4:00 PM', time: '15m ago', type: 'success' },
                 { msg: 'Critical: Bed capacity below 10%', time: '1h ago', type: 'warning' },
               ].map((alert, i) => (
                 <div key={i} className="flex gap-4 p-4 rounded-2xl bg-background/50 border border-white/5">
                    <div className="w-1.5 h-auto bg-primary rounded-full shrink-0" />
                    <div>
                       <p className="text-sm font-medium">{alert.msg}</p>
                       <p className="text-[10px] text-slate-500 uppercase mt-1">{alert.time}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
