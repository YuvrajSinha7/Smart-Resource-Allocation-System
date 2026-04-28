'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Lock, Building, MapPin, Briefcase, ShieldCheck, ArrowRight } from 'lucide-react';

const ROLES = [
  { id: 'Volunteer', label: 'Volunteer', icon: <User className="w-5 h-5" /> },
  { id: 'NGO', label: 'NGO', icon: <Building className="w-5 h-5" /> },
  { id: 'Hospital', label: 'Hospital', icon: <Briefcase className="w-5 h-5" /> },
  { id: 'Government', label: 'Gov Body', icon: <ShieldCheck className="w-5 h-5" /> },
];

export default function SignupPage() {
  const [role, setRole] = useState('Volunteer');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    organizationName: '',
    region: '',
    skills: '',
    department: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Process skills if volunteer
    const processedData = {
      ...formData,
      role,
      skills: role === 'Volunteer' ? formData.skills.split(',').map(s => s.trim()) : [],
    };

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(processedData),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push(`/dashboard/${role.toLowerCase()}`);
      } else {
        setError(data.error || 'Signup failed');
      }
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    if (!formData.password) return 0;
    let strength = 0;
    if (formData.password.length > 6) strength += 33;
    if (/[A-Z]/.test(formData.password)) strength += 33;
    if (/[0-9]/.test(formData.password)) strength += 34;
    return strength;
  };

  return (
    <div className="min-h-screen py-12 px-6 flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full glass p-8 rounded-3xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-slate-400">Join the ecosystem and start coordinating.</p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {ROLES.map((r) => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all border ${
                role === r.id 
                  ? 'bg-primary/20 border-primary text-primary shadow-lg shadow-primary/10' 
                  : 'bg-slate-900/50 border-white/5 text-slate-400 hover:border-white/20'
              }`}
            >
              {r.icon}
              <span className="text-xs font-bold uppercase tracking-wider">{r.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
             <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full input-field pl-12"
                />
             </div>
             
             <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full input-field pl-12"
                />
             </div>

             <div className="space-y-2">
                <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full input-field pl-12"
                    />
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${getPasswordStrength()}%` }}
                        className={`h-full ${
                            getPasswordStrength() < 40 ? 'bg-red-500' : 
                            getPasswordStrength() < 80 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                    />
                </div>
             </div>
          </div>

          <div className="space-y-4">
             <AnimatePresence mode="wait">
                <motion.div
                  key={role}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                    <div className="relative group">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                          type="text"
                          placeholder="Region / City"
                          required
                          value={formData.region}
                          onChange={(e) => setFormData({...formData, region: e.target.value})}
                          className="w-full input-field pl-12"
                        />
                    </div>

                    {(role === 'NGO' || role === 'Hospital') && (
                        <div className="relative group">
                            <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                              type="text"
                              placeholder="Organization Name"
                              required
                              value={formData.organizationName}
                              onChange={(e) => setFormData({...formData, organizationName: e.target.value})}
                              className="w-full input-field pl-12"
                            />
                        </div>
                    )}

                    {role === 'Volunteer' && (
                        <div className="relative group">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                              type="text"
                              placeholder="Skills (comma separated)"
                              required
                              value={formData.skills}
                              onChange={(e) => setFormData({...formData, skills: e.target.value})}
                              className="w-full input-field pl-12"
                            />
                        </div>
                    )}

                    {role === 'Government' && (
                        <div className="relative group">
                            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                              type="text"
                              placeholder="Department"
                              required
                              value={formData.department}
                              onChange={(e) => setFormData({...formData, department: e.target.value})}
                              className="w-full input-field pl-12"
                            />
                        </div>
                    )}
                </motion.div>
             </AnimatePresence>
          </div>

          <div className="md:col-span-2 pt-4">
             {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
             <button
                type="submit"
                disabled={loading}
                className="w-full btn-premium flex items-center justify-center gap-2 h-14 text-lg"
             >
                {loading ? 'Creating Account...' : (
                    <>
                        Create Account
                        <ArrowRight className="w-5 h-5" />
                    </>
                )}
             </button>
          </div>
        </form>

        <p className="mt-8 text-center text-slate-500 text-sm">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-primary hover:underline font-bold">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
