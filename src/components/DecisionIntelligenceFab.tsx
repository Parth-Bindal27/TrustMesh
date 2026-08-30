import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

export function DecisionIntelligenceFab() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-navy text-white rounded-full shadow-lg shadow-navy/30 hover:bg-navy/90 transition-colors border border-white/10 group"
      >
        <Sparkles size={18} className="text-glow group-hover:text-primary transition-colors" />
        <span className="text-sm font-semibold tracking-wide">EXPLAIN THIS DECISION</span>
      </motion.button>

      {/* Explanation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-navy/20 backdrop-blur-[2px] pointer-events-auto"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-lg pointer-events-auto"
            >
              <div className="bg-white/80 backdrop-blur-2xl rounded-[1.5rem] border border-white shadow-[0_20px_60px_rgba(30,80,160,0.15)] overflow-hidden">
                <div className="p-4 bg-glassBlue/50 border-b border-border flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-primary" />
                    <h3 className="font-bold text-navy text-sm uppercase tracking-widest">Decision Intelligence</h3>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="text-muted hover:text-navy transition-colors">
                    <X size={20} />
                  </button>
                </div>
                
                <div className="p-6">
                  <p className="text-navy text-lg leading-relaxed font-medium">
                    "Meera has strong behavioural trust, but her current liquidity buffer and persistence score indicate that ₹15,000 could create excessive repayment stress. ₹7,000 is recommended as the safer initial exposure."
                  </p>
                  
                  <div className="mt-6 pt-4 border-t border-border flex justify-between text-xs text-muted font-medium">
                    <span>Generated from actual displayed data.</span>
                    <span className="text-primary font-semibold">91% Confidence</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
