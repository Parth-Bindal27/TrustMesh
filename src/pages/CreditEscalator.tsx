import { GlassCard } from '../components/GlassCard';
import { History, CheckCircle, Circle, Lock, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';

const escalatorLevels = [
  {
    level: "L1",
    name: "START",
    amount: "₹5,000",
    status: "completed",
    requirements: ["Identity verified", "Basic cash flow established"],
    missing: [],
  },
  {
    level: "L2",
    name: "PROVE",
    amount: "₹10,000",
    status: "active",
    requirements: ["30 days payment discipline", "Supplier verification"],
    missing: [],
  },
  {
    level: "L3",
    name: "GRADUATE",
    amount: "₹15,000",
    status: "locked",
    requirements: ["60 days consistency", "Maintained liquidity buffer", "Successful repayment behaviour"],
    missing: ["+ 45 days consistency needed", "+ ₹4,000 buffer required"],
    estimatedPath: "2-3 months based on current behaviour"
  },
  {
    level: "L4",
    name: "EXPAND",
    amount: "₹20,000+",
    status: "locked",
    requirements: ["6+ months flawless persistence", "Strong resilience rating"],
    missing: ["L3 completion required first"],
    estimatedPath: "6+ months"
  }
];

export default function CreditEscalator() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-navy tracking-tight flex items-center justify-center gap-3 uppercase">
          <History className="text-primary" size={32} />
          Credit Escalator
        </h1>
        <p className="text-muted mt-2 font-medium">Exposure must be earned through sustained evidence.</p>
      </header>

      <div className="relative py-8">
        {/* Vertical Track Line */}
        <div className="absolute left-8 md:left-1/2 top-12 bottom-12 w-1 bg-border -translate-x-1/2 rounded-full overflow-hidden">
          <div className="w-full h-1/2 bg-primary"></div>
        </div>

        <div className="space-y-12 relative z-10">
          {escalatorLevels.map((level, i) => (
            <motion.div 
              key={level.level}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              
              {/* Card */}
              <div className={`w-full md:w-[calc(50%-3rem)] ${i % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                <GlassCard className={`p-6 relative overflow-hidden transition-all ${
                  level.status === 'completed' ? 'border-emerald-200 bg-emerald-50/50' : 
                  level.status === 'active' ? 'border-primary/50 shadow-lg shadow-primary/10' : 
                  'border-white/40 opacity-70'
                }`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-muted mb-1 block">{level.name}</span>
                      <h3 className="text-2xl font-bold text-navy">{level.amount}</h3>
                    </div>
                    {level.status === 'completed' && <CheckCircle className="text-emerald-500" size={24} />}
                    {level.status === 'active' && <Unlock className="text-primary" size={24} />}
                    {level.status === 'locked' && <Lock className="text-muted" size={24} />}
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-navy uppercase tracking-wider mb-2">Requirements</p>
                    <ul className="space-y-1.5">
                      {level.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-navy/80">
                          {level.status === 'locked' ? (
                            <Circle size={14} className="text-muted shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          )}
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {level.missing.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-xs font-bold text-warning-700 uppercase tracking-wider mb-2">Missing Evidence</p>
                      <ul className="space-y-1">
                        {level.missing.map((miss, idx) => (
                          <li key={idx} className="text-sm text-warning-700 font-medium">{miss}</li>
                        ))}
                      </ul>
                      {level.estimatedPath && (
                        <p className="text-xs text-muted mt-3 italic">Est. path: {level.estimatedPath}</p>
                      )}
                    </div>
                  )}
                </GlassCard>
              </div>

              {/* Center Node */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-4 border-background z-20 shrink-0 shadow-sm"
                   style={{ backgroundColor: level.status === 'completed' ? '#10B981' : level.status === 'active' ? '#2563EB' : '#E2E8F0' }}>
                <span className={`font-bold text-sm ${level.status === 'locked' ? 'text-slate-400' : 'text-white'}`}>{level.level}</span>
              </div>
              
              {/* Empty Space for Grid Alignment */}
              <div className="hidden md:block md:w-[calc(50%-3rem)]"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
