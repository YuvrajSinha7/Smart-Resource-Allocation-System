'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Bell, 
  Settings, 
  LogOut, 
  User, 
  ShieldAlert, 
  Menu, 
  X,
  Activity
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (!storedUser || !token) {
      router.push('/auth/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/auth/login');
  };

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: `/dashboard/${user?.role?.toLowerCase()}` },
    { name: 'Tasks', icon: <ClipboardList size={20} />, path: '/dashboard/tasks' },
    { name: 'Analytics', icon: <Activity size={20} />, path: '/dashboard/analytics' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/dashboard/settings' },
  ];

  if (!user) return null;

  return (
    <div className="flex h-screen bg-background text-white overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="glass border-r border-white/5 flex flex-col z-40 relative h-full transition-all duration-300"
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 invisible'}`}>
            <div className="w-10 h-10 bg-premium-gradient rounded-xl flex items-center justify-center">
              <ShieldAlert size={20} />
            </div>
            <span className="font-bold text-lg tracking-tight">SmartSystem</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.path}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                pathname === item.path 
                  ? 'bg-primary/20 text-primary border border-primary/20 shadow-lg shadow-primary/5' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              {sidebarOpen && <span className="font-medium">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className={`flex items-center gap-3 p-4 rounded-2xl bg-slate-900/50 mb-4 transition-all ${sidebarOpen ? '' : 'justify-center'}`}>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center shrink-0">
               <User size={20} className="text-slate-400" />
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <p className="font-bold truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate">{user.role}</p>
              </div>
            )}
          </div>
          <button 
            onClick={handleLogout}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all ${sidebarOpen ? '' : 'justify-center'}`}
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 glass-header px-8 flex items-center justify-between border-b border-white/5 shrink-0 z-30">
          <div>
            <h2 className="text-xl font-bold">Welcome back, {user.name} 👋</h2>
            <p className="text-sm text-slate-500">{new Date().toDateString()}</p>
          </div>

          <div className="flex items-center gap-4">
             <div className="relative">
                <button className="p-3 bg-slate-900/50 rounded-2xl border border-white/5 hover:border-white/20 transition-all relative group">
                   <Bell size={20} className="text-slate-400 group-hover:text-white" />
                   {notifications > 0 && (
                     <span className="absolute top-2 right-2 w-4 h-4 bg-accent rounded-full border-2 border-background text-[10px] font-bold flex items-center justify-center">
                       {notifications}
                     </span>
                   )}
                </button>
             </div>
             
             {user.role === 'Hospital' && (
                <button className="bg-red-500/20 text-red-500 px-6 py-2.5 rounded-2xl font-bold border border-red-500/30 hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/10">
                   SOS EMERGENCY
                </button>
             )}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Background decorative blurs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[120px] rounded-full -z-10" />
      </main>
    </div>
  );
}
