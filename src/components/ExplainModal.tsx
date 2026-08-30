
import { motion, AnimatePresence } from 'framer-motion';
import { X, Network, Lightbulb } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface ExplainModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  reason: string;
  evidence: string[];
  confidence?: number;
}

export function ExplainModal({ isOpen, onClose, title, reason, evidence, confidence }: ExplainModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/30 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md"
          >
            <GlassCard className="p-0 overflow-hidden shadow-2xl border-white/60">
              <div className="bg-glassBlue px-6 py-4 border-b border-border flex justify-between items-center">
                <div className="flex items-center gap-2 text-navy">
                  <Lightbulb size={20} className="text-primary" />
                  <h3 className="font-bold text-lg">{title}</h3>
                </div>
                <button onClick={onClose} className="text-muted hover:text-navy transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6 bg-white/40">
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">Interpretation</h4>
                  <p className="text-navy font-medium leading-relaxed bg-white/50 p-4 rounded-xl border border-white/60 shadow-sm">
                    "{reason}"
                  </p>
                </div>

                <div className="mb-2">
                  <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Key Evidence</h4>
                  <ul className="space-y-3">
                    {evidence.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-navy">
                        <Network size={16} className="text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {confidence && (
                  <div className="mt-6 pt-4 border-t border-border flex justify-between items-center">
                    <span className="text-sm font-semibold text-muted">Confidence Score</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {confidence}% High
                    </span>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
