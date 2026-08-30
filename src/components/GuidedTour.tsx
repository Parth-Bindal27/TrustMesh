import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Check } from 'lucide-react';
import { GlassCard } from './GlassCard';

export function GuidedTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Show tour on first visit
    const hasSeenTour = localStorage.getItem('trustmesh_tour_seen');
    if (!hasSeenTour) {
      setTimeout(() => setIsOpen(true), 1500);
    }
  }, []);

  const closeTour = () => {
    setIsOpen(false);
    localStorage.setItem('trustmesh_tour_seen', 'true');
  };

  const steps = [
    {
      title: "Welcome to TrustMesh",
      content: "This dashboard reconstructs financial trust from behavioural evidence instead of a traditional credit score.",
      position: "bottom-10 right-10"
    },
    {
      title: "Trust ≠ Safe Exposure",
      content: "Notice how the Trust Vector is high (78), but the Safe Exposure is lower than the potential maximum. This is because we optimize for resilience and persistence.",
      position: "bottom-10 right-10"
    },
    {
      title: "Evidence & Simulation",
      content: "Explore the Evidence Mesh to see the connected data nodes, or run a Simulation to see how your trust dynamically updates.",
      position: "bottom-10 right-10"
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      closeTour();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className={`fixed z-50 p-4 max-w-sm ${steps[step].position}`}
        >
          <GlassCard className="p-0 overflow-hidden shadow-2xl border-primary/50">
            <div className="bg-primary px-4 py-3 text-white flex justify-between items-center">
              <h4 className="font-bold text-sm">Guided Tour ({step + 1}/{steps.length})</h4>
              <button onClick={closeTour} className="text-white/80 hover:text-white">
                <X size={16} />
              </button>
            </div>
            
            <div className="p-5 bg-glassWhite/90 backdrop-blur-xl">
              <h3 className="text-lg font-bold text-navy mb-2">{steps[step].title}</h3>
              <p className="text-sm text-muted mb-6 leading-relaxed">
                {steps[step].content}
              </p>
              
              <div className="flex justify-between items-center">
                <div className="flex gap-1.5">
                  {steps.map((_, i) => (
                    <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? 'w-4 bg-primary' : 'w-1.5 bg-border'}`} />
                  ))}
                </div>
                
                <button 
                  onClick={handleNext}
                  className="px-4 py-2 bg-primary text-white rounded-md text-sm font-semibold flex items-center gap-1 shadow-sm hover:bg-primary/90 transition-colors"
                >
                  {step === steps.length - 1 ? (
                    <>Finish <Check size={16} /></>
                  ) : (
                    <>Next <ChevronRight size={16} /></>
                  )}
                </button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
