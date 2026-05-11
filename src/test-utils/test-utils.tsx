/**
 * Custom test utilities and render functions
 * @module test-utils
 *
 * Provides wrappers around RTL's render function with providers.
 */

import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react';

/**
 * Test query client configuration
 */
const createTestQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: 0,
        gcTime: 0,
        refetchOnWindowFocus: false,
      },
    },
  });

/**
 * Props for the AllTheProviders wrapper
 */
interface AllTheProvidersProps {
  readonly children: React.ReactNode;
}

/**
 * Provider wrapper for tests
 * Wraps children with necessary providers (QueryClient, etc.)
 */
const AllTheProviders: React.FC<AllTheProvidersProps> = ({ children }: AllTheProvidersProps): JSX.Element => {
  const queryClient = createTestQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

/**
 * Custom render function that wraps components with providers
 *
 * @param ui - React element to render
 * @param options - Additional render options
 * @returns Render result with all RTL utilities
 */
const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything from RTL
export { screen, waitFor, within, fireEvent, userEvent } from '@testing-library/react';

// Override render with custom render
export { customRender as render };

// Export AllTheProviders for custom usage
export { AllTheProviders };
