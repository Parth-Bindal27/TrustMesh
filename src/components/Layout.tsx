import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Network, Activity, Home, Shield, History, Sliders, LogOut, Menu, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useMode } from '../context/ModeContext';
import { DecisionIntelligenceFab } from './DecisionIntelligenceFab';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/evidence', label: 'Evidence Mesh', icon: Network },
  { path: '/trust', label: 'Trust Vector', icon: Shield },
  { path: '/stress', label: 'Stress Simulator', icon: Activity },
  { path: '/liquidity', label: 'Liquidity Engine', icon: Sliders },
  { path: '/escalator', label: 'Credit Escalator', icon: History },
  { path: '/timeline', label: 'Trust Timeline', icon: History },
  { path: '/settings', label: 'Consent Center', icon: LogOut },
];

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLender, toggleMode } = useMode();

  // Exclude Layout on Landing and Auth pages
  if (location.pathname === '/' || location.pathname === '/auth' || location.pathname === '/credit-request') {
    return (
      <>
        <Outlet />
        {location.pathname !== '/' && location.pathname !== '/auth' && <DecisionIntelligenceFab />}
      </>
    );
  }

  const closeMenu = () => setMobileMenuOpen(false);

  const ModeSwitch = () => (
    <div className="flex items-center gap-2 px-4 py-3 bg-glassBlue/30 rounded-xl border border-border mx-4 mb-4">
      <span className={`text-xs font-semibold ${!isLender ? 'text-primary' : 'text-muted'}`}>BORROWER</span>
      <button onClick={toggleMode} className="text-primary hover:text-primary-dark transition-colors">
        {isLender ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
      </button>
      <span className={`text-xs font-semibold ${isLender ? 'text-primary' : 'text-muted'}`}>LENDER</span>
    </div>
  );

  const SidebarContent = () => (
    <>
      <div className="p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-navy tracking-tight">
            TRUST<span className="text-primary">MESH</span>
          </h1>
          <p className="text-xs text-muted mt-1 font-medium tracking-wider">INFRASTRUCTURE</p>
        </div>
        <button className="md:hidden text-navy" onClick={closeMenu}>
          <X size={24} />
        </button>
      </div>

      <ModeSwitch />

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={closeMenu}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium",
              isActive 
                ? "bg-primary text-white shadow-md shadow-primary/20" 
                : "text-text hover:bg-glassBlue hover:text-primary"
            )}
          >
            <item.icon size={20} className={cn("transition-colors")} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-glassBlue/50 border border-border">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
            MS
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate">Meera Sharma</p>
            <p className="text-xs text-muted truncate">{isLender ? 'Applicant' : 'Demo Mode'}</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans text-text relative">
      
      {/* Mobile Top Navbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-[20px] border-b border-border z-30 flex items-center justify-between px-4 shadow-sm">
        <h1 className="text-xl font-bold text-navy tracking-tight">
          TRUST<span className="text-primary">MESH</span>
        </h1>
        <button onClick={() => setMobileMenuOpen(true)} className="p-2 text-navy rounded-md hover:bg-glassBlue">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-navy/20 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 left-0 w-72 bg-white/90 backdrop-blur-2xl border-r border-border flex flex-col z-50 md:hidden shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="hidden md:flex w-64 bg-white/60 backdrop-blur-[20px] border-r border-white/75 shadow-[4px_0_24px_rgba(30,80,160,0.03)] flex-col z-20 shrink-0"
      >
        <SidebarContent />
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto overflow-x-hidden pt-16 md:pt-0">
        {/* Subtle background ambient orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-lavender/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="p-4 md:p-8 relative z-10 max-w-7xl mx-auto min-h-full">
          <Outlet />
        </div>
      </main>

      <DecisionIntelligenceFab />
    </div>
  );
}
