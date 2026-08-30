import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, UserPlus, LogIn, Lock, Mail, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication: just redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col justify-center items-center p-4 md:p-6">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-bright/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-cyan/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-background to-background pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-glassWhite/50 backdrop-blur-xl rounded-full border border-border shadow-[0_0_40px_rgba(37,99,235,0.15)]">
            <Network className="text-primary w-10 h-10" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-navy tracking-tight mb-2">
            TRUST<span className="text-primary">MESH</span>
          </h1>
          <p className="text-muted text-sm font-medium">
            {isLogin ? "Welcome back to your financial identity" : "Reconstruct your financial trust"}
          </p>
        </div>

        <GlassCard className="p-8">
          <div className="flex gap-4 mb-8 p-1 bg-glassBlue/50 rounded-lg border border-border">
            <button 
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${isLogin ? 'bg-white text-primary shadow-sm' : 'text-muted hover:text-navy'}`}
              onClick={() => setIsLogin(true)}
            >
              Log In
            </button>
            <button 
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${!isLogin ? 'bg-white text-primary shadow-sm' : 'text-muted hover:text-navy'}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <AnimatePresence mode="popLayout">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input 
                      type="text" 
                      placeholder="Meera Sharma" 
                      className="w-full bg-white/50 border border-border rounded-lg pl-10 pr-4 py-2.5 text-navy focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
                      required={!isLogin}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1">Email or Phone</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  type="text" 
                  placeholder="meera@example.com" 
                  className="w-full bg-white/50 border border-border rounded-lg pl-10 pr-4 py-2.5 text-navy focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider">Password</label>
                {isLogin && <a href="#" className="text-xs text-primary font-medium hover:underline">Forgot?</a>}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-white/50 border border-border rounded-lg pl-10 pr-4 py-2.5 text-navy focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full mt-6 px-4 py-3 bg-primary text-white rounded-lg font-semibold shadow-md shadow-primary/30 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              {isLogin ? (
                <>Log In <LogIn size={18} /></>
              ) : (
                <>Create Account <UserPlus size={18} /></>
              )}
            </button>
            
            <p className="text-center mt-4 text-xs text-muted flex items-center justify-center gap-1">
              For demo purposes, <span className="font-semibold text-navy">any credentials</span> will work.
            </p>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
}
