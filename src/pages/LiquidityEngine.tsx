import { GlassCard } from '../components/GlassCard';
import { Sliders, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMode } from '../context/ModeContext';

export default function LiquidityEngine() {
  const { isLender } = useMode();
  const emergencyNeed = 15000;
  
  const sources = [
    { name: 'Emergency Reserve', amount: 7000, type: 'internal', color: 'bg-emerald-500' },
    { name: 'Expected Inflow (Next 7 days)', amount: 3000, type: 'internal', color: 'bg-emerald-400' },
    { name: 'Safe Discretionary Reduction', amount: 2000, type: 'internal', color: 'bg-emerald-300' },
    { name: 'Low-Cost External Liquidity', amount: 1500, type: 'external', color: 'bg-primary' },
  ];

  const totalSourced = sources.reduce((acc, curr) => acc + curr.amount, 0);
  const gap = emergencyNeed - totalSourced;
  const preventedBorrowing = emergencyNeed - 1500; // External liquidity used

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-navy tracking-tight flex items-center gap-3 uppercase">
          <Sliders className="text-primary" size={32} />
          Liquidity Decision Engine
        </h1>
        <p className="text-muted mt-1 font-medium">What is the least-damaging way for {isLender ? "this person" : "you"} to survive this shock?</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <GlassCard className="p-6 md:p-8">
            <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-6">Scenario Orchestration</h3>
            
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold text-navy">Emergency Shock</span>
              <span className="text-2xl font-bold text-danger">₹{emergencyNeed.toLocaleString()}</span>
            </div>

            <div className="space-y-4">
              {sources.map((source, i) => (
                <motion.div 
                  key={source.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl border border-white/60 bg-white/40 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${source.color}`} />
                    <span className="font-semibold text-navy text-sm">{source.name}</span>
                  </div>
                  <span className="font-bold text-navy">₹{source.amount.toLocaleString()}</span>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-between p-4 rounded-xl border border-warning/30 bg-warning/10"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle size={16} className="text-warning" />
                  <span className="font-semibold text-warning-700 text-sm">Remaining Gap</span>
                </div>
                <span className="font-bold text-warning-700">₹{gap.toLocaleString()}</span>
              </motion.div>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6 flex flex-col justify-center">
          <GlassCard variant="blue" className="p-8 text-center relative overflow-hidden border-2 border-primary/30">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent pointer-events-none" />
            
            <ShieldCheck size={48} className="text-primary mx-auto mb-6" />
            
            <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-4">Least-Damaging Path</h2>
            
            <p className="text-3xl font-bold text-navy mb-8">
              "Do NOT borrow ₹{emergencyNeed.toLocaleString()}."
            </p>
            
            <div className="p-4 bg-white/60 rounded-xl border border-white">
              <p className="text-emerald-700 font-bold text-lg leading-tight">
                TRUSTMESH prevented ₹{preventedBorrowing.toLocaleString()} of unnecessary high-cost borrowing.
              </p>
            </div>
            
            <p className="text-xs text-navy/70 font-medium mt-6">
              Core principle: Minimize financial damage, not maximize credit utilization.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
