'use client';

import React, { useEffect, useState } from 'react';

import { FluentProvider, teamsLightTheme } from '@fluentui/react-components';

import { useAppStore } from '@/lib/store';

import { militaryLightTheme, militaryDarkTheme } from './theme';

/**
 * Props for the FluentThemeProvider
 */
interface FluentThemeProviderProps {
  readonly children: React.ReactNode;
}

/**
 * Fluent UI Theme Provider
 *
 * Wraps children with FluentProvider and manages theme switching
 * based on Zustand store state.
 *
 * @param {FluentThemeProviderProps} props - Component props
 * @returns {JSX.Element} Provider wrapper
 */
export const FluentThemeProvider: React.FC<FluentThemeProviderProps> = ({
  children,
}: FluentThemeProviderProps): JSX.Element => {
  const theme = useAppStore((state) => state.theme);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Determine which theme to use
  const fluentTheme = React.useMemo(() => {
    if (theme === 'system') {
      // Check system preference
      if (typeof window !== 'undefined') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return prefersDark ? militaryDarkTheme : militaryLightTheme;
      }
      return teamsLightTheme;
    }
    return theme === 'dark' ? militaryDarkTheme : militaryLightTheme;
  }, [theme]);

  // Prevent hydration issues
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <FluentProvider theme={fluentTheme}>
      {children}
    </FluentProvider>
  );
};

export default FluentThemeProvider;
