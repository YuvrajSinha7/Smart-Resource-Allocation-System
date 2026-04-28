'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ClipboardCheck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Filter,
  Trophy,
  Zap,
  Target
} from 'lucide-react';

import { TaskSkeleton } from '@/components/Skeleton';
import toast from 'react-hot-toast';

export default function VolunteerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (retries = 3) => {
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const [tasksRes, recsRes, leaderRes] = await Promise.all([
        fetch('/api/tasks', { headers }),
        fetch('/api/tasks/recommendations', { headers }),
        fetch('/api/leaderboard', { headers })
      ]);

      if (!tasksRes.ok || !recsRes.ok || !leaderRes.ok) throw new Error('API Error');

      const [tasksData, recsData, leaderData] = await Promise.all([
        tasksRes.json(),
        recsRes.json(),
        leaderRes.json()
      ]);

      setTasks(tasksData.data || []);
      setRecommendations(recsData.data || []);
      setLeaderboard(leaderData.data || []);
    } catch (err) {
      if (retries > 0) {
        console.warn(`Fetch failed, retrying... (${retries} left)`);
        setTimeout(() => fetchData(retries - 1), 2000);
      } else {
        toast.error('Failed to load dashboard data after several attempts');
      }
    } finally {
      if (retries === 1 || retries === 0) setLoading(false);
    }
  };

  const handleApply = (taskTitle: string) => {
    toast.success(`Application sent for: ${taskTitle}`);
  };

  return (
    <div className="space-y-8">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Tasks Completed', value: '12', icon: <CheckCircle2 className="text-emerald-400" />, color: 'bg-emerald-500/10' },
          { label: 'Impact Score', value: '850', icon: <Zap className="text-yellow-400" />, color: 'bg-yellow-500/10' },
          { label: 'Rank', value: '#4', icon: <Trophy className="text-primary" />, color: 'bg-primary/10' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-3xl border border-white/5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-2xl font-bold">{stat.value}</span>
            </div>
            <p className="text-slate-400 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Task Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Target className="text-primary" />
              Recommended Tasks
            </h3>
            <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors bg-slate-900/50 px-4 py-2 rounded-xl">
              <Filter size={16} />
              Filter
            </button>
          </div>

          <div className="space-y-4">
            {loading ? (
               [1,2,3].map(i => <TaskSkeleton key={i} />)
            ) : tasks.length === 0 ? (
               <div className="text-center py-20 glass rounded-3xl">
                  <ClipboardCheck className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No tasks available nearby right now</p>
               </div>
            ) : (
              tasks.map((task: any) => (
                <motion.div
                  key={task._id}
                  whileHover={{ y: -2 }}
                  className="glass p-6 rounded-3xl border border-white/5 glass-hover group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{task.title}</h4>
                      <p className="text-sm text-slate-400 line-clamp-1">{task.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                      task.urgency === 'Urgent' ? 'bg-red-500/20 text-red-500' : 
                      task.urgency === 'Moderate' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-emerald-500/20 text-emerald-500'
                    }`}>
                      {task.urgency}
                    </span>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-slate-500 mb-6">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={16} />
                      {task.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={16} />
                      2 hours ago
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                          {task.creator?.organizationName?.[0] || 'O'}
                       </div>
                       <span className="text-xs font-medium text-slate-400">{task.creator?.organizationName || 'NGO Partner'}</span>
                    </div>
                    <button 
                      onClick={() => handleApply(task.title)}
                      className="bg-primary hover:bg-primary/80 px-6 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary/20"
                    >
                       Apply Now
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar Components */}
        <div className="space-y-8">
           {/* Smart Recommendations */}
           <div className="glass p-6 rounded-3xl border border-white/5">
              <h4 className="font-bold mb-6 flex items-center gap-2">
                 <Zap size={18} className="text-yellow-400" />
                 Smart Match
              </h4>
              <div className="space-y-4">
                {loading ? (
                  [1,2].map(i => <div key={i} className="h-20 bg-white/5 rounded-2xl animate-pulse" />)
                ) : recommendations.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">No perfect matches yet</p>
                ) : (
                  recommendations.map((rec: any) => (
                    <div key={rec._id} className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-sm font-bold truncate pr-2">{rec.title}</h4>
                        <span className="text-[10px] font-bold text-primary">{rec.matchScore}% Match</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                         <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: `${rec.matchScore}%` }} 
                            className="bg-primary h-full transition-all" 
                          />
                      </div>
                    </div>
                  ))
                )}
              </div>
           </div>

           {/* Leaderboard Preview */}
           <div className="glass p-6 rounded-3xl border border-white/5">
              <h4 className="font-bold mb-6 flex items-center gap-2">
                 <Trophy size={18} className="text-yellow-500" />
                 Impact Leaderboard
              </h4>
              <div className="space-y-4">
                {loading ? (
                   [1,2,3].map(i => <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse" />)
                ) : leaderboard.length === 0 ? (
                   <p className="text-sm text-slate-500 text-center py-4">Join missions to appear here!</p>
                ) : (
                  leaderboard.map((user: any, index: number) => (
                    <div key={user._id} className="flex items-center gap-3 p-2">
                      <span className={`text-xs font-black w-4 ${index === 0 ? 'text-yellow-500' : index === 1 ? 'text-slate-300' : 'text-orange-500'}`}>
                        #{index + 1}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                         {user.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold truncate">{user.name}</p>
                        <p className="text-[10px] text-slate-500">{user.region}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-black text-primary">{user.completedTasks}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
