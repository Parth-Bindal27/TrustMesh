import { GlassCard } from '../components/GlassCard';
import { LogOut, CheckCircle, ShieldCheck, Database, Key } from 'lucide-react';
import { motion } from 'framer-motion';

const consentSources = [
  { name: 'Primary Bank Account', purpose: 'Cash-flow & Capacity assessment', lastAccessed: 'Today', status: 'ACTIVE' },
  { name: 'Supplier Payments Network', purpose: 'Business Continuity verification', lastAccessed: '2 days ago', status: 'ACTIVE' },
  { name: 'Utility Billing', purpose: 'Address & Payment Discipline', lastAccessed: '1 week ago', status: 'ACTIVE' },
  { name: 'Telecom Usage Data', purpose: 'Alternative identity verification', lastAccessed: 'Never', status: 'REVOKED' },
];

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-navy tracking-tight flex items-center gap-3">
          <LogOut className="text-primary" size={32} />
          Consent Center
        </h1>
        <p className="text-muted mt-1 font-medium">Privacy as a first-class feature</p>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-navy rounded-[1.25rem] p-6 md:p-8 text-white shadow-xl mb-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent pointer-events-none -mr-20 -mt-20" />
        
        <h2 className="text-xl font-bold text-white mb-2 relative z-10">
          TRUSTMESH does not need your entire financial life.
        </h2>
        <p className="text-white/80 max-w-2xl relative z-10 font-medium">
          It requests only the evidence required for the specific decision. Your data is minimized, cross-verified, and revocable at any time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 relative z-10 border-t border-white/20 pt-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Database size={16} className="text-primary" />
              <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Data Minimization</span>
            </div>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1"><CheckCircle size={14} /> ACTIVE</span>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck size={16} className="text-primary" />
              <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Consistency</span>
            </div>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1"><CheckCircle size={14} /> VERIFIED</span>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Key size={16} className="text-primary" />
              <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Consent</span>
            </div>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1"><CheckCircle size={14} /> REVOCABLE</span>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        {consentSources.map((source, i) => (
          <GlassCard key={i} className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:border-primary/30">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-navy text-lg">{source.name}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                  source.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                }`}>
                  {source.status}
                </span>
              </div>
              <p className="text-sm text-navy/70 font-medium mb-1"><span className="text-muted">Purpose:</span> {source.purpose}</p>
              <p className="text-xs text-muted font-medium"><span className="uppercase tracking-wider">Last Accessed:</span> {source.lastAccessed}</p>
            </div>
            
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white text-primary border border-border shadow-sm rounded-lg text-sm font-bold hover:bg-glassBlue transition-colors flex-1 md:flex-none">
                VIEW DATA
              </button>
              <button 
                disabled={source.status === 'REVOKED'}
                className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors flex-1 md:flex-none ${
                  source.status === 'REVOKED' ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed' : 'bg-white text-danger border-danger/30 hover:bg-danger/10'
                }`}
              >
                {source.status === 'REVOKED' ? 'REVOKED' : 'REVOKE'}
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
