import React, { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { evidenceNodes, meeraProfile } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, X, CheckCircle, ShieldCheck } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export default function EvidenceMesh() {
  const { isLender } = useMode();
  const [selectedNode, setSelectedNode] = useState<typeof evidenceNodes[0] | null>(null);

  // Position nodes in a circle around the center
  const radius = 220; // Slightly smaller to fit UI elements
  
  return (
    <div className="space-y-6 h-full relative">
      <header className="mb-4 relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy tracking-tight">Evidence Mesh</h1>
          <p className="text-muted mt-1">{isLender ? "Consented behavioural evidence graph" : "Your verified financial behaviour"}</p>
        </div>
        
        {/* Anti-gaming Banner */}
        <div className="bg-glassBlue/50 border border-primary/20 p-4 rounded-xl flex gap-3 max-w-sm backdrop-blur-md shadow-sm">
          <ShieldCheck size={24} className="text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-1">Anti-Gaming Active</h4>
            <p className="text-xs text-navy/80 leading-relaxed font-medium">
              Trust may improve quickly when behaviour improves. Exposure increases slowly because sustained behaviour matters more than short-term optimisation.
            </p>
          </div>
        </div>
      </header>

      {/* Network Visualization */}
      <GlassCard className="relative w-full h-[600px] flex items-center justify-center overflow-hidden border-white/80">
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-[450px] h-[450px] rounded-full border border-primary border-dashed animate-[spin_60s_linear_infinite]" />
        </div>

        {/* Center Node */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute z-20"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-navy to-primary-dark flex flex-col items-center justify-center text-white shadow-[0_0_40px_rgba(37,99,235,0.3)] border-4 border-white">
            <span className="font-bold text-xl">{meeraProfile.avatarInitials}</span>
            <span className="text-[10px] text-white/80 uppercase tracking-widest mt-1">Identity</span>
          </div>
        </motion.div>

        {/* Orbiting Nodes */}
        {evidenceNodes.map((node, i) => {
          const angle = (i / evidenceNodes.length) * 2 * Math.PI - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <React.Fragment key={node.id}>
              {/* Connecting Line */}
              <motion.svg 
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <line 
                  x1="50%" y1="50%" 
                  x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`} 
                  stroke="rgba(37,99,235,0.3)" 
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </motion.svg>
              
              {/* Node */}
              <motion.button
                onClick={() => setSelectedNode(node)}
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{ opacity: 1, x, y }}
                transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute z-10 group"
                style={{ marginLeft: -80, marginTop: -40, width: 160, height: 80 }}
              >
                <GlassCard className="h-full w-full flex flex-col justify-center items-center p-3 text-center cursor-pointer hover:border-primary/50 hover:bg-glassBlue transition-all shadow-md group-hover:shadow-lg bg-white/80 backdrop-blur-xl">
                  <span className="text-xs font-bold text-navy mb-1 leading-tight">{node.title}</span>
                  <div className="flex items-center justify-between w-full mt-1 px-1">
                    <span className="text-[10px] font-semibold text-muted">{node.dimension}</span>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-100">
                      <CheckCircle size={10} />
                      {node.confidence}%
                    </div>
                  </div>
                </GlassCard>
              </motion.button>
            </React.Fragment>
          );
        })}
      </GlassCard>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedNode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNode(null)}
              className="absolute inset-0 bg-navy/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-lg w-full"
            >
              <GlassCard className="p-0 overflow-hidden shadow-2xl border-white/80">
                <div className="bg-glassBlue p-6 border-b border-border flex justify-between items-center">
                  <div className="flex items-center gap-3 text-navy">
                    <Network size={24} className="text-primary" />
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{selectedNode.title}</h3>
                      <p className="text-xs text-muted font-medium">{selectedNode.time}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedNode(null)} className="text-muted hover:text-navy transition-colors">
                    <X size={20} />
                  </button>
                </div>
                
                <div className="p-6 bg-white/60 space-y-6">
                  
                  {/* Evidence Health Row */}
                  <div className="flex justify-between items-center bg-white/80 p-4 rounded-xl border border-white">
                    <div>
                      <span className="text-[10px] text-muted uppercase tracking-wider block font-bold mb-1">Signal Strength</span>
                      <span className="font-bold text-navy text-lg">{selectedNode.confidence}%</span>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <div>
                      <span className="text-[10px] text-muted uppercase tracking-wider block font-bold mb-1">Consistency</span>
                      <span className="font-bold text-emerald-600 text-sm flex items-center gap-1"><CheckCircle size={14}/> STRONG</span>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <div>
                      <span className="text-[10px] text-muted uppercase tracking-wider block font-bold mb-1">Contradictions</span>
                      <span className="font-bold text-navy text-lg">0</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-xs font-bold text-muted uppercase tracking-wider block mb-3">Interpretation</span>
                    <p className="text-sm font-medium text-navy leading-relaxed bg-white/50 p-4 rounded-xl border border-white">
                      "{selectedNode.title === 'Cash-flow Rhythm' ? '14 months of consistent verified inflows.' : 
                        selectedNode.title === 'Supplier Activity' ? 'Regular payments to 3 main suppliers verified.' :
                        'Evidence verified across multiple secondary sources without contradiction.'}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Dimension</span>
                      <span className="font-bold text-primary">{selectedNode.dimension}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block text-right">Source Type</span>
                      <span className="font-bold text-navy">Consented API</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
