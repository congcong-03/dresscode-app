import React, { createContext, useContext, useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Theme, themes } from '../theme';

const ThemeContext = createContext<Theme>(themes.white);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeName = useAppStore((s) => s.theme);
  const theme = useMemo(() => themes[themeName] ?? themes.white, [themeName]);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
