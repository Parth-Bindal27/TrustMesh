import { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Activity, AlertTriangle, ArrowRight, ShieldCheck, TrendingDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function StressSimulator() {
  const navigate = useNavigate();
  const [incomeDrop, setIncomeDrop] = useState(0);
  const [expense, setExpense] = useState(0);
  const [requestedCredit, setRequestedCredit] = useState(0);
  
  const baseIncome = 25000;
  
  const baseExpenses = 18000;
  
  const projectedIncome = baseIncome * (1 - incomeDrop / 100);
  
  // Shock severity calculation incorporating the credit repayment burden (assuming 10% monthly repayment for simplicity)
  const creditBurden = requestedCredit * 0.1;
  const totalMonthlyOutflow = baseExpenses + expense + creditBurden;
  const liquidityImpact = projectedIncome - totalMonthlyOutflow;
  
  const shockSeverity = expense + creditBurden + (baseIncome - projectedIncome);
  const safeExposure = Math.max(0, 20000 - shockSeverity);
  const recoveryTime = Math.max(0, Math.ceil(Math.abs(liquidityImpact) / 2000));

  let status: 'GREEN' | 'AMBER' | 'RED' = 'GREEN';
  if (liquidityImpact < -5000) {
    status = 'RED';
  } else if (liquidityImpact < 0) {
    status = 'AMBER';
  }

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-navy tracking-tight flex items-center gap-3 uppercase">
          <Activity className="text-primary" size={32} />
          What if life goes wrong?
        </h1>
        <p className="text-muted mt-1 font-medium">Dynamic stress testing and shock simulation</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <GlassCard className="p-6 md:p-8 space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-navy text-sm uppercase tracking-wider">Income Drop</label>
              <span className="text-primary font-bold">{incomeDrop}%</span>
            </div>
            <input 
              type="range" 
              min="0" max="50" step="10" 
              value={incomeDrop}
              onChange={(e) => setIncomeDrop(Number(e.target.value))}
              className="w-full h-2 bg-glassBlue border border-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-muted mt-2 font-bold">
              <span>0%</span><span>50%</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-navy text-sm uppercase tracking-wider">Emergency Expense</label>
              <span className="text-primary font-bold">₹{expense.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="0" max="25000" step="5000" 
              value={expense}
              onChange={(e) => setExpense(Number(e.target.value))}
              className="w-full h-2 bg-glassBlue border border-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-muted mt-2 font-bold">
              <span>₹0</span><span>₹25,000</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-navy text-sm uppercase tracking-wider">Requested Credit</label>
              <span className="text-primary font-bold">₹{requestedCredit.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="0" max="25000" step="5000" 
              value={requestedCredit}
              onChange={(e) => setRequestedCredit(Number(e.target.value))}
              className="w-full h-2 bg-glassBlue border border-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-muted mt-2 font-bold">
              <span>₹0</span><span>₹25,000</span>
            </div>
          </div>
          
          <div className="bg-glassBlue/50 p-4 rounded-xl border border-white/60 shadow-sm">
            <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2">Simulation Baseline</h4>
            <ul className="text-sm text-muted font-medium space-y-2">
              <li className="flex justify-between"><span>Base Monthly Income:</span> <span>₹25,000</span></li>
              <li className="flex justify-between"><span>Base Monthly Expenses:</span> <span>₹18,000</span></li>
              <li className="flex justify-between border-t border-white/60 pt-2 text-navy">
                <span>Current Liquidity Buffer:</span> <span className="font-bold">₹7,000</span>
              </li>
            </ul>
          </div>
        </GlassCard>

        {/* Results */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div 
              key={status}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-6 md:p-8 rounded-[1.25rem] border shadow-lg ${
                status === 'GREEN' ? 'bg-emerald-50 border-emerald-200' :
                status === 'AMBER' ? 'bg-warning/10 border-warning/30' :
                'bg-danger/10 border-danger/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                {status === 'GREEN' && <ShieldCheck className="text-emerald-600" size={28} />}
                {status === 'AMBER' && <AlertTriangle className="text-warning" size={28} />}
                {status === 'RED' && <TrendingDown className="text-danger" size={28} />}
                <h3 className={`text-xl font-bold uppercase tracking-tight ${
                  status === 'GREEN' ? 'text-emerald-700' :
                  status === 'AMBER' ? 'text-warning' :
                  'text-danger'
                }`}>
                  {status === 'GREEN' ? 'Can Absorb' :
                   status === 'AMBER' ? 'Financial Stress' :
                   'Debt Spiral Risk'}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                    status === 'GREEN' ? 'text-emerald-700/70' :
                    status === 'AMBER' ? 'text-warning/70' :
                    'text-danger/70'
                  }`}>Shock Severity</p>
                  <p className="text-3xl font-bold text-navy">₹{shockSeverity.toLocaleString()}</p>
                </div>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                    status === 'GREEN' ? 'text-emerald-700/70' :
                    status === 'AMBER' ? 'text-warning/70' :
                    'text-danger/70'
                  }`}>Liquidity Impact</p>
                  <p className="text-3xl font-bold text-navy">
                    {liquidityImpact > 0 ? '+' : ''}₹{liquidityImpact.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                    status === 'GREEN' ? 'text-emerald-700/70' :
                    status === 'AMBER' ? 'text-warning/70' :
                    'text-danger/70'
                  }`}>Safe Exposure</p>
                  <p className="text-xl font-bold text-navy">₹{safeExposure.toLocaleString()}</p>
                </div>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                    status === 'GREEN' ? 'text-emerald-700/70' :
                    status === 'AMBER' ? 'text-warning/70' :
                    'text-danger/70'
                  }`}>Est. Recovery</p>
                  <p className="text-xl font-bold text-navy">{recoveryTime > 0 ? `${recoveryTime} months` : 'Immediate'}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <GlassCard variant="blue" className="p-6 md:p-8 text-center">
            <h4 className="font-bold text-navy text-lg mb-2">Need to handle a shock?</h4>
            <p className="text-sm text-muted font-medium mb-6">
              Minimize financial damage rather than maximizing credit utilization.
            </p>
            <button 
              onClick={() => navigate('/liquidity')}
              className="w-full px-6 py-3 bg-white text-primary border border-white/60 rounded-xl font-semibold shadow-sm hover:shadow-md hover:bg-glassBlue transition-all flex items-center justify-center gap-2"
            >
              RUN LIQUIDITY ENGINE <ArrowRight size={18} />
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
