import React from 'react';

import { Inter } from 'next/font/google';

import { FluentThemeProvider } from '@/lib/fluent';
import { QueryProvider } from '@/lib/query';

import './globals.css';

/**
 * Inter font configuration
 */
const inter = Inter({ subsets: ['latin'] });

/**
 * Root layout metadata
 */
export const metadata = {
  title: 'Military Recruitment Portal',
  description: 'Join the elite forces - Serve your nation with pride',
};

/**
 * Props for the RootLayout component
 */
interface RootLayoutProps {
  readonly children: React.ReactNode;
}

/**
 * Root layout component
 *
 * Wraps the entire application with global providers.
 *
 * @param {RootLayoutProps} props - Component props
 * @returns {JSX.Element} The root layout
 */
export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryProvider>
          <FluentThemeProvider>
            {children}
          </FluentThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
