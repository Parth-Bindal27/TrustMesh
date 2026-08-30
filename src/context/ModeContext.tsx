import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Mode = 'borrower' | 'lender';

interface ModeContextType {
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
  isLender: boolean;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('borrower');

  const toggleMode = () => setMode(prev => prev === 'borrower' ? 'lender' : 'borrower');

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode, isLender: mode === 'lender' }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}
