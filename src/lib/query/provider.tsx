'use client';

import React, { useState } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

/**
 * Props for the QueryProvider
 */
interface QueryProviderProps {
  readonly children: React.ReactNode;
}

/**
 * Query Provider Component
 *
 * Wraps the application with TanStack Query's QueryClientProvider.
 * Configures default options for stale time, caching, and retries.
 *
 * @param {QueryProviderProps} props - Component props
 * @returns {JSX.Element} Provider wrapper
 */
export const QueryProvider: React.FC<QueryProviderProps> = ({
  children,
}: QueryProviderProps): JSX.Element => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Data stays fresh for 5 minutes
            staleTime: 5 * 60 * 1000,
            // Cache data for 10 minutes
            gcTime: 10 * 60 * 1000,
            // Retry failed requests 2 times
            retry: 2,
            // Exponential backoff for retries
            retryDelay: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 30000),
            // Don't refetch on window focus by default (can be overridden per query)
            refetchOnWindowFocus: false,
            // Don't refetch on reconnect by default
            refetchOnReconnect: false,
          },
          mutations: {
            // Retry mutations once
            retry: 1,
            retryDelay: 1000,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Devtools only in development */}
      {process.env.NODE_ENV === 'development' && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
};

export default QueryProvider;
