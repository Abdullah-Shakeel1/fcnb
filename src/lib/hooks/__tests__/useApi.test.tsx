/**
 * API hooks tests
 * @module lib/hooks/__tests__/useApi
 */

import React from 'react';

import { renderHook, waitFor } from '@testing-library/react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useApiQuery } from '../useApi';

// Mock the API client
jest.mock('@/lib/api', () => ({
  get: jest.fn(),
}));

import { get } from '@/lib/api';

describe('useApi hooks', () => {
  const createWrapper = () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });

    const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    return Wrapper;
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('useApiQuery', () => {
    it('fetches data successfully', async () => {
      const mockData = [{ id: 1, name: 'Test' }];
      (get as jest.Mock).mockResolvedValueOnce(mockData);

      const { result } = renderHook(() => useApiQuery(['test'], '/test'), {
        wrapper: createWrapper(),
      });

      // Initially loading
      expect(result.current.isLoading).toBe(true);

      // Wait for success
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(result.current.data).toEqual(mockData);
      expect(get).toHaveBeenCalledWith('/test', undefined);
    });

    it('handles error state', async () => {
      const error = { code: 'ERROR', message: 'Failed to fetch' };
      (get as jest.Mock).mockRejectedValueOnce(error);

      const { result } = renderHook(() => useApiQuery(['test'], '/test'), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isError).toBe(true));

      expect(result.current.error).toEqual(error);
    });
  });
});
