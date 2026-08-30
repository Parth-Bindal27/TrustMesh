import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle, Search, Activity, Network, FileText, ArrowRight, X } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useNavigate } from 'react-router-dom';
import { useMode } from '../context/ModeContext';

const steps = [
  { id: 'identity', label: 'Identity verified', icon: Search },
  { id: 'evidence', label: 'Evidence collected', icon: Network },
  { id: 'cashflow', label: 'Cash-flow analysed', icon: FileText },
  { id: 'payment', label: 'Payment behaviour analysed', icon: CheckCircle },
  { id: 'persistence', label: 'Persistence evaluated', icon: Activity },
  { id: 'shock', label: 'Shock tested', icon: ShieldAlert },
  { id: 'liquidity', label: 'Liquidity protected', icon: ShieldAlert },
];

export default function CreditRequest() {
  const navigate = useNavigate();
  const { isLender } = useMode();
  
  const [requestedAmount, setRequestedAmount] = useState('15000');
  const [purpose, setPurpose] = useState('Working Capital');
  const [status, setStatus] = useState<'input' | 'analyzing' | 'decision'>('input');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    if (status === 'analyzing') {
      const interval = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(interval);
            setTimeout(() => setStatus('decision'), 800);
            return prev;
          }
          return prev + 1;
        });
      }, 600);
      return () => clearInterval(interval);
    }
  }, [status]);

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-4">
      <AnimatePresence mode="wait">
        
        {/* INPUT STATE */}
        {status === 'input' && (
          <motion.div 
            key="input"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-lg"
          >
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-navy tracking-tight">Request Credit</h1>
              <button onClick={() => navigate('/dashboard')} className="text-muted hover:text-navy">
                <X size={24} />
              </button>
            </div>
            
            <GlassCard className="p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">How much do you need?</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy font-bold text-xl">₹</span>
                    <input 
                      type="number" 
                      value={requestedAmount}
                      onChange={(e) => setRequestedAmount(e.target.value)}
                      className="w-full bg-white/50 border border-white/60 rounded-xl pl-10 pr-4 py-4 text-navy font-bold text-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Purpose</label>
                  <select 
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full bg-white/50 border border-white/60 rounded-xl px-4 py-4 text-navy font-medium text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                  >
                    <option>Inventory</option>
                    <option>Emergency</option>
                    <option>Working Capital</option>
                    <option>Vehicle / Work Asset</option>
                    <option>Education</option>
                    <option>Other</option>
                  </select>
                </div>

                <button 
                  onClick={() => setStatus('analyzing')}
                  className="w-full mt-4 px-4 py-4 bg-primary text-white rounded-xl font-bold shadow-[0_8px_24px_rgba(37,99,235,0.3)] hover:bg-primary-dark transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  RUN TRUSTMESH ANALYSIS <ArrowRight size={20} />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* ANALYZING STATE */}
        {status === 'analyzing' && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-md text-center"
          >
            <div className="mb-8">
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-navy">Evaluating Request</h2>
              <p className="text-muted mt-2">Reconstructing trust from behavioural evidence...</p>
            </div>

            <GlassCard className="p-6 text-left space-y-4">
              {steps.map((step, idx) => {
                const isActive = idx === currentStepIndex;
                const isComplete = idx < currentStepIndex;
                const StepIcon = step.icon;

                return (
                  <div key={step.id} className={`flex items-center gap-4 transition-all duration-300 ${isActive || isComplete ? 'opacity-100' : 'opacity-30'}`}>
                    <div className={`p-2 rounded-full ${isComplete ? 'bg-emerald-100 text-emerald-600' : isActive ? 'bg-primary/20 text-primary animate-pulse' : 'bg-glassBlue text-muted'}`}>
                      {isComplete ? <CheckCircle size={18} /> : <StepIcon size={18} />}
                    </div>
                    <span className={`font-semibold ${isComplete ? 'text-emerald-700' : isActive ? 'text-primary' : 'text-muted'}`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </GlassCard>
          </motion.div>
        )}

        {/* DECISION STATE */}
        {status === 'decision' && (
          <motion.div 
            key="decision"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-8">
              <h1 className="text-xs font-bold text-primary tracking-widest uppercase mb-2">TrustMesh Recommendation</h1>
              <h2 className="text-3xl font-bold text-navy tracking-tight">APPROVE WITH LIMIT</h2>
            </div>
            
            <GlassCard className="p-0 overflow-hidden border-2 border-primary/30">
              <div className="bg-glassBlue p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/60">
                <div>
                  <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Safe Exposure</p>
                  <p className="text-5xl font-bold text-navy">₹7,000</p>
                </div>
                
                <div className="flex gap-6">
                  <div>
                    <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Requested</p>
                    <p className="text-xl font-bold text-navy/60 strike">₹{requestedAmount}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Confidence</p>
                    <p className="text-xl font-bold text-emerald-600">91%</p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/40">
                <div>
                  <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                    <CheckCircle size={14} className="text-emerald-500" />
                    Why this decision?
                  </h4>
                  <ul className="space-y-3 text-sm text-navy font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">+</span>
                      14 months consistent inflows
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">+</span>
                      Strong payment discipline
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">+</span>
                      6 years business continuity
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                    <ShieldAlert size={14} className="text-warning" />
                    Limiting Factors
                  </h4>
                  <ul className="space-y-3 text-sm text-navy/70 font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-warning font-bold">-</span>
                      Moderate resilience under severe shocks
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-warning font-bold">-</span>
                      Persistence under new credit is still developing
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="p-6 border-t border-white/60 bg-white/60 flex flex-col sm:flex-row justify-end gap-4">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-2.5 rounded-lg text-sm font-semibold text-navy hover:bg-glassBlue transition-colors"
                >
                  Close
                </button>
                {isLender && (
                  <button className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold shadow-md shadow-primary/30 hover:bg-primary-dark transition-all">
                    APPROVE ₹7,000
                  </button>
                )}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
