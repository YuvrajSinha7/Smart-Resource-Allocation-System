'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Users, 
  Clock, 
  MapPin,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react';

import toast from 'react-hot-toast';

export default function NGODashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: '',
    urgency: 'Normal',
    location: '',
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/tasks', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading('Publishing request...');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newTask),
      });

      if (res.ok) {
        toast.success('Request published successfully!', { id: loadingToast });
        setIsModalOpen(false);
        fetchTasks();
        setNewTask({ title: '', description: '', category: '', urgency: 'Normal', location: '' });
      } else {
        toast.error('Failed to publish request', { id: loadingToast });
      }
    } catch (err) {
      toast.error('Something went wrong', { id: loadingToast });
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Request Management</h1>
          <p className="text-slate-400">Manage and track your active resource requests.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-premium flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Create New Request
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex gap-4 p-4 glass rounded-3xl border border-white/5">
        <div className="relative flex-1 group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
           <input 
             type="text" 
             placeholder="Search requests..." 
             className="w-full bg-slate-900/50 border-none rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-primary/50"
           />
        </div>
        <button className="px-6 py-3 bg-slate-900/50 rounded-2xl text-sm font-bold text-slate-400 hover:text-white transition-all border border-white/5">
           Status: All
        </button>
      </div>

      {/* Task List (Table Style) */}
      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-slate-900/30">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Request Details</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Urgency</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Volunteers</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              [1,2,3].map(i => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={5} className="px-6 py-8"><div className="h-4 bg-slate-800 rounded w-1/2" /></td>
                </tr>
              ))
            ) : tasks.length === 0 ? (
               <tr>
                 <td colSpan={5} className="px-6 py-20 text-center text-slate-500">
                    No requests found. Click "Create New Request" to get started.
                 </td>
               </tr>
            ) : (
              tasks.map((task: any) => (
                <tr key={task._id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-white mb-1">{task.title}</span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                         <MapPin size={12} /> {task.location}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      task.urgency === 'Urgent' ? 'bg-red-500/20 text-red-500' : 
                      task.urgency === 'Moderate' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-emerald-500/20 text-emerald-500'
                    }`}>
                      {task.urgency}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                       {task.status === 'Open' ? <Clock size={16} className="text-primary" /> : <CheckCircle size={16} className="text-emerald-400" />}
                       {task.status}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex -space-x-2">
                       {[1,2].map(i => (
                         <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px]">
                            U
                         </div>
                       ))}
                       <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-900 flex items-center justify-center text-[10px] text-slate-500">
                          +0
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
                       <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="max-w-xl w-full glass p-8 rounded-3xl relative z-10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">New Request</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-xl"><X /></button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Need Medical Volunteers for Relief Camp" 
                    required
                    value={newTask.title}
                    onChange={e => setNewTask({...newTask, title: e.target.value})}
                    className="w-full input-field"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Category</label>
                    <select 
                      className="w-full input-field bg-slate-900"
                      value={newTask.category}
                      onChange={e => setNewTask({...newTask, category: e.target.value})}
                    >
                      <option value="">Select...</option>
                      <option value="Medical">Medical</option>
                      <option value="Logistics">Logistics</option>
                      <option value="Food/Water">Food/Water</option>
                      <option value="Shelter">Shelter</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Urgency</label>
                    <select 
                      className="w-full input-field bg-slate-900"
                      value={newTask.urgency}
                      onChange={e => setNewTask({...newTask, urgency: e.target.value as any})}
                    >
                      <option value="Normal">Normal</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Location</label>
                  <input 
                    type="text" 
                    placeholder="City / Region" 
                    required
                    value={newTask.location}
                    onChange={e => setNewTask({...newTask, location: e.target.value})}
                    className="w-full input-field"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Description</label>
                  <textarea 
                    rows={3}
                    placeholder="Detailed description of requirements..."
                    required
                    value={newTask.description}
                    onChange={e => setNewTask({...newTask, description: e.target.value})}
                    className="w-full input-field resize-none"
                  />
                </div>

                <button type="submit" className="w-full btn-premium py-4">
                   Publish Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
