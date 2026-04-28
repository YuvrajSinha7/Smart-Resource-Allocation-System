'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Network, Zap, Cpu, ArrowRight, ChevronRight } from 'lucide-react';

const SCREENS = [
  {
    id: 1,
    title: "Connect Ecosystems",
    subtitle: "Bring volunteers, NGOs, hospitals, and government bodies into one unified platform.",
    icon: <Network className="w-16 h-16 text-primary" />,
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    id: 2,
    title: "Respond Faster",
    subtitle: "Enable real-time request handling and rapid response coordination in emergencies.",
    icon: <Zap className="w-16 h-16 text-yellow-400" />,
    gradient: "from-yellow-500/20 to-orange-500/20"
  },
  {
    id: 3,
    title: "Smart Allocation",
    subtitle: "Automatically match the right resources to the right needs with intelligent weighted logic.",
    icon: <Cpu className="w-16 h-16 text-emerald-400" />,
    gradient: "from-emerald-500/20 to-cyan-500/20"
  }
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (current < SCREENS.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push('/auth/login');
    }
  };

  const handleSkip = () => router.push('/auth/login');

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="max-w-md w-full text-center flex flex-col items-center"
        >
          <div className={`relative w-48 h-48 mb-12 flex items-center justify-center rounded-full bg-gradient-to-br ${SCREENS[current].gradient} glass shadow-2xl`}>
             <motion.div
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ duration: 3, repeat: Infinity }}
             >
               {SCREENS[current].icon}
             </motion.div>
          </div>

          <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">
            {SCREENS[current].title}
          </h2>
          
          <p className="text-slate-400 text-lg leading-relaxed mb-12 px-4">
            {SCREENS[current].subtitle}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-auto w-full max-w-md flex flex-col items-center gap-8 pb-12">
        {/* Progress Dots */}
        <div className="flex gap-2.5">
          {SCREENS.map((_, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                width: i === current ? 32 : 10,
                backgroundColor: i === current ? "var(--primary)" : "rgba(255,255,255,0.2)"
              }}
              className="h-2.5 rounded-full"
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="w-full grid grid-cols-2 gap-4">
          <button 
            onClick={handleSkip}
            className="text-slate-500 font-semibold hover:text-white transition-colors"
          >
            Skip
          </button>
          <button 
            onClick={handleNext}
            className="btn-premium flex items-center justify-center gap-2 group"
          >
            {current === SCREENS.length - 1 ? "Get Started" : "Next"}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Decorative background blur */}
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[150px] rounded-full -z-10" />
      <div className="fixed -bottom-24 -left-24 w-96 h-96 bg-secondary/10 blur-[150px] rounded-full -z-10" />
    </div>
  );
}
