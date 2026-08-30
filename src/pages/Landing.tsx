
import { motion } from 'framer-motion';
import { Network, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col justify-center items-center text-center p-6">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-bright/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-cyan/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-background to-background pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-4xl w-full"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-glassWhite/50 backdrop-blur-xl rounded-full border border-border shadow-[0_0_40px_rgba(37,99,235,0.15)]">
            <Network className="text-primary w-12 h-12" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-navy mb-6 tracking-tight">
          TRUST<span className="text-primary">MESH</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-text font-medium mb-4">
          Dynamic Trust Infrastructure <br className="hidden md:block"/> for the Credit-Invisible
        </p>

        <p className="text-lg md:text-xl text-muted font-light mb-12 italic">
          “No credit history doesn't mean no financial history.”
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => navigate('/auth')}
            className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all flex items-center gap-2 hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            EXPLORE TRUST PROFILE <ArrowRight size={20} />
          </button>
          
          <button 
            onClick={() => navigate('/stress')}
            className="px-8 py-4 bg-glassWhite/80 backdrop-blur-md text-navy border border-border rounded-xl font-semibold shadow-sm hover:bg-white transition-all flex items-center gap-2 hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            <Activity size={20} className="text-primary" /> RUN STRESS TEST
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-24 z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full text-left"
      >
        <div className="p-6 bg-glassWhite/60 backdrop-blur-md rounded-2xl border border-border">
          <ShieldCheck className="text-primary mb-3" size={28} />
          <h3 className="font-semibold text-navy text-lg mb-2">Evidence Mesh</h3>
          <p className="text-muted text-sm leading-relaxed">Reconstructs financial trust from consented behavioural evidence instead of traditional credit scores.</p>
        </div>
        <div className="p-6 bg-glassWhite/60 backdrop-blur-md rounded-2xl border border-border">
          <Activity className="text-bright mb-3" size={28} />
          <h3 className="font-semibold text-navy text-lg mb-2">Stress Tested</h3>
          <p className="text-muted text-sm leading-relaxed">Evaluates whether trust persists over time and under stress to determine the safest level of financial exposure.</p>
        </div>
        <div className="p-6 bg-glassWhite/60 backdrop-blur-md rounded-2xl border border-border">
          <Network className="text-cyan mb-3" size={28} />
          <h3 className="font-semibold text-navy text-lg mb-2">Liquidity Engine</h3>
          <p className="text-muted text-sm leading-relaxed">Calculates the least-damaging intervention during a financial shock to optimize for resilience.</p>
        </div>
      </motion.div>
    </div>
  );
}
