import { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { trustVector } from '../data/mockData';
import { ShieldAlert, ArrowRight, Activity, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GuidedTour } from '../components/GuidedTour';
import { useMode } from '../context/ModeContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { isLender } = useMode();
  const navigate = useNavigate();
  const [simulatedCounterfactual, setSimulatedCounterfactual] = useState(false);

  return (
    <div className="space-y-8">
      <GuidedTour />
      
      <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy tracking-tight">
            {isLender ? "Applicant Overview" : "My Trust Profile"}
          </h1>
          <p className="text-muted mt-1 font-medium">Dynamic Trust Infrastructure</p>
        </div>
      </header>

      {/* HERO SECTION - TRUST ≠ SAFE EXPOSURE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard variant="blue" className="p-8 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-bright/10 rounded-full blur-[60px] -mr-20 -mt-20 pointer-events-none" />
          
          <div>
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Trust Profile</h2>
            <div className="flex items-baseline gap-3">
              <span className="text-6xl md:text-7xl font-bold text-navy">{trustVector.overallScore}</span>
              <span className="text-2xl text-muted font-medium">/ 100</span>
            </div>
            <p className="text-sm font-semibold text-emerald-600 mt-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              HIGH BEHAVIOURAL TRUST
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/40">
            <p className="text-sm text-navy/80 font-medium leading-relaxed">
              Behavioural trust answers whether someone appears reliable based on evidence. Safe exposure answers how much financial risk is appropriate today.
            </p>
          </div>
        </GlassCard>

        <GlassCard className="p-8 relative overflow-hidden flex flex-col justify-between min-h-[300px] border-l-4 border-l-cyan">
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan/10 rounded-full blur-[60px] -mr-20 -mb-20 pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold tracking-widest text-muted uppercase">Safe Credit Exposure</h2>
              <ShieldAlert size={20} className="text-cyan" />
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl md:text-6xl font-bold text-navy">₹{trustVector.safeCurrentExposure.toLocaleString()}</span>
            </div>
            <p className="text-sm font-semibold text-muted mt-2">
              Currently safe to consider
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-between bg-glassBlue/30 p-4 rounded-xl border border-white/50">
            <div>
              <p className="text-xs text-muted font-bold uppercase mb-1">Requested Exposure</p>
              <p className="text-xl font-bold text-navy">₹15,000</p>
            </div>
            
            <button 
              onClick={() => navigate('/credit-request')}
              className="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-lg font-semibold shadow-[0_8px_20px_rgba(37,99,235,0.25)] hover:bg-primary-dark transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              CHECK REQUEST <ArrowRight size={18} />
            </button>
          </div>
        </GlassCard>
      </div>

      {/* COUNTERFACTUAL SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-sm font-bold tracking-widest text-navy uppercase mb-4 pl-2">What would make ₹15,000 safe?</h3>
        
        <GlassCard className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-border pb-6 md:pb-0 md:pr-6 flex flex-col justify-center">
              <p className="text-sm text-muted font-medium mb-1">Current Limit</p>
              <p className="text-2xl font-bold text-navy mb-4">₹7,000</p>
              
              <AnimatePresence mode="wait">
                {simulatedCounterfactual ? (
                  <motion.div
                    key="safe"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg"
                  >
                    <p className="text-xs font-bold text-emerald-800 uppercase mb-1">New Limit</p>
                    <p className="text-xl font-bold text-emerald-700">₹15,000</p>
                    <p className="text-xs text-emerald-600 mt-1">Status: SAFE TO CONSIDER</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="target"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 bg-glassBlue/50 border border-border rounded-lg"
                  >
                    <p className="text-xs font-bold text-muted uppercase mb-1">Target Limit</p>
                    <p className="text-xl font-bold text-navy/50">₹15,000</p>
                    <p className="text-xs text-muted mt-1">Requires evidence below</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="md:col-span-2 flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/60 bg-white/40 hover:bg-white/60 transition-colors">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <Activity size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-navy">Increase Liquidity Buffer</p>
                    <p className="text-xs text-muted">+ ₹4,000 required</p>
                  </div>
                  {!simulatedCounterfactual && (
                    <button 
                      onClick={() => setSimulatedCounterfactual(true)}
                      className="px-3 py-1.5 bg-white text-primary text-xs font-bold rounded-md shadow-sm border border-border hover:shadow flex items-center gap-1"
                    >
                      <Plus size={14} /> Simulate
                    </button>
                  )}
                  {simulatedCounterfactual && (
                    <span className="text-xs font-bold text-emerald-600 px-3 py-1.5 bg-emerald-100 rounded-md">Simulated</span>
                  )}
                </div>

                <div className="flex items-center gap-4 px-4">
                  <div className="flex-1 h-px bg-border"></div>
                  <span className="text-xs font-bold text-muted uppercase">OR</span>
                  <div className="flex-1 h-px bg-border"></div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/60 bg-white/40 hover:bg-white/60 transition-colors opacity-70">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <Activity size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-navy">Behavioural Persistence</p>
                    <p className="text-xs text-muted">+ 60 days required</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* SIGNATURE VISUAL */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-navy rounded-[1.5rem] p-6 text-white shadow-xl flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/4 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-6 z-10 shrink-0">
          <div className="text-center">
            <p className="text-xs font-bold text-glow/70 tracking-widest uppercase mb-1">Trust</p>
            <p className="text-3xl font-bold text-white">{trustVector.overallScore}<span className="text-lg text-white/50">/100</span></p>
          </div>
          <div className="text-2xl font-light text-white/30">≠</div>
          <div className="text-center">
            <p className="text-xs font-bold text-cyan/70 tracking-widest uppercase mb-1">Safe Exposure</p>
            <p className="text-3xl font-bold text-white">₹7,000</p>
          </div>
        </div>

        <div className="z-10 md:border-l md:border-white/10 md:pl-8">
          <p className="text-sm text-white/80 max-w-lg leading-relaxed">
            This is a key differentiator. While {isLender ? "the applicant's" : "your"} behavioural trust is strong ({trustVector.overallScore}), persistence under credit exposure needs to be developed before safely matching the maximum potential exposure.
          </p>
        </div>
      </motion.div>

    </div>
  );
}
