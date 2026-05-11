'use client';

import React, { useCallback } from 'react';

import { Button, Tooltip } from '@fluentui/react-components';
import {
  DarkThemeFilled,
  LightThemeFilled,
  SettingsCogMultipleFilled,
} from '@fluentui/react-icons';

import { useAppStore } from '@/lib/store';

type ThemeMode = 'light' | 'dark' | 'system';

/**
 * Theme toggle button component
 * Cycles through light, dark, and system themes
 *
 * @returns {JSX.Element} Theme toggle button
 */
export const ThemeToggle: React.FC = (): JSX.Element => {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  const cycleTheme = useCallback((): void => {
    const themeOrder: ThemeMode[] = ['light', 'dark', 'system'];
    const currentIndex = themeOrder.indexOf(theme);
    const nextTheme = themeOrder[(currentIndex + 1) % themeOrder.length];
    setTheme(nextTheme);
  }, [theme, setTheme]);

  const getIcon = (): JSX.Element => {
    switch (theme) {
      case 'light':
        return <LightThemeFilled />;
      case 'dark':
        return <DarkThemeFilled />;
      case 'system':
      default:
        return <SettingsCogMultipleFilled />;
    }
  };

  const getTooltip = (): string => {
    switch (theme) {
      case 'light':
        return 'Light mode (click to switch)';
      case 'dark':
        return 'Dark mode (click to switch)';
      case 'system':
      default:
        return 'System preference (click to switch)';
    }
  };

  return (
    <Tooltip content={getTooltip()} relationship="label">
      <Button
        appearance="transparent"
        icon={getIcon()}
        onClick={cycleTheme}
        aria-label={`Current theme: ${theme}. Click to cycle themes.`}
      />
    </Tooltip>
  );
};

export default ThemeToggle;
