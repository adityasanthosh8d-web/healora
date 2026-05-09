import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [screen, setScreen]   = useState('splash');
  const [role, setRole]       = useState(null);
  const [isSOS, setIsSOS]     = useState(false);
  const [isAGMode, setIsAGMode] = useState(false);

  const navigate = useCallback((scr) => setScreen(scr), []);

  const reset = useCallback(() => {
    setScreen('splash');
    setRole(null);
    setIsSOS(false);
    setIsAGMode(false);
  }, []);

  const triggerSOS   = useCallback(() => setIsSOS(true),  []);
  const cancelSOS    = useCallback(() => setIsSOS(false), []);
  const toggleAGMode = useCallback(() => setIsAGMode(p => !p), []);

  return (
    <AppContext.Provider value={{
      screen, navigate,
      role, setRole,
      isSOS, triggerSOS, cancelSOS,
      isAGMode, toggleAGMode,
      reset,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
