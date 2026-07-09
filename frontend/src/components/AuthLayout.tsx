import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Sparkles, Users } from 'lucide-react';
import BentoCard from './BentoCard';
import ThemeToggle from './ThemeToggle';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8F8F5] dark:bg-[#121212] flex flex-col lg:flex-row">
      {/* Left Panel - Brand & Bento Cards */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[55%] flex-col p-8 relative overflow-hidden">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div 
            className="w-10 h-10 rounded-lg bg-[#F4C430] border-2 border-neutral-900 flex items-center justify-center" 
            style={{ boxShadow: '3px 3px 0px #0A0A0A' }}
          >
            <Zap size={20} className="text-neutral-900" strokeWidth={2} />
          </div>
          <span className="font-serif text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Flowspace
          </span>
        </div>

        {/* Bento Grid */}
        <div className="flex-1 grid grid-cols-2 gap-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.24 }}
          >
            <BentoCard
              title="Lightning Fast"
              description="Built for speed. Every interaction feels instant and snappy."
              icon={<Zap size={28} strokeWidth={1.5} />}
              accent="mustard"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.24 }}
          >
            <BentoCard
              title="Secure by Default"
              description="Enterprise-grade security with end-to-end encryption."
              icon={<Shield size={28} strokeWidth={1.5} />}
              accent="mint"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.24 }}
          >
            <BentoCard
              title="Smart Automation"
              description="AI-powered workflows that learn and adapt to your needs."
              icon={<Sparkles size={28} strokeWidth={1.5} />}
              accent="sky"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.24 }}
          >
            <BentoCard
              title="Team Collaboration"
              description="Work together seamlessly with real-time sync."
              icon={<Users size={28} strokeWidth={1.5} />}
              accent="pink"
            />
          </motion.div>
        </div>

        {/* Theme Toggle */}
        <div className="absolute top-8 right-8">
          <ThemeToggle />
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="flex-1 lg:w-[45%] flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="lg:hidden mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-lg bg-[#F4C430] border-2 border-neutral-900 flex items-center justify-center" 
                  style={{ boxShadow: '3px 3px 0px #0A0A0A' }}
                >
                  <Zap size={20} className="text-neutral-900" strokeWidth={2} />
                </div>
                <span className="font-serif text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  Flowspace
                </span>
              </div>
              <ThemeToggle />
            </div>
          </div>

          {/* Auth Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="bg-white dark:bg-neutral-900 border-2 border-neutral-900 dark:border-neutral-100 rounded-xl p-8 sm:p-12"
            style={{ boxShadow: '4px 4px 0px #0A0A0A' }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}