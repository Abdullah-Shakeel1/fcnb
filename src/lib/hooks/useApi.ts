/**
 * Generic API hooks factory
 * @module lib/hooks/useApi
 *
 * Provides reusable hooks for common API operations using TanStack Query.
 */

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryKey,
  type UseMutationOptions,
  type UseQueryOptions,
} from '@tanstack/react-query';

import { get, post, put, patch, del, type ApiError, type RequestConfig } from '@/lib/api';

/**
 * Generic hook for GET requests
 *
 * @param {QueryKey} queryKey - Query key for caching
 * @param {string} url - API endpoint
 * @param {RequestConfig} config - Optional request config
 * @param {UseQueryOptions<T, ApiError>} options - Optional query options
 * @returns {UseQueryResult<T, ApiError>} Query result
 */
export const useApiQuery = <T,>(
  queryKey: QueryKey,
  url: string,
  config?: RequestConfig,
  options?: Omit<UseQueryOptions<T, ApiError, T>, 'queryKey' | 'queryFn'>
) => {
  return useQuery<T, ApiError>({
    queryKey,
    queryFn: () => get<T>(url, config),
    ...options,
  });
};

/**
 * Generic hook for POST mutations
 *
 * @param {string} url - API endpoint
 * @param {UseMutationOptions<T, ApiError, unknown>} options - Mutation options
 * @returns {UseMutationResult<T, ApiError, unknown>} Mutation result
 */
export const useApiMutation = <T, TVariables = unknown>(
  url: string,
  options?: UseMutationOptions<T, ApiError, TVariables>
) => {
  const queryClient = useQueryClient();

  return useMutation<T, ApiError, TVariables>({
    mutationFn: (variables: TVariables) => post<T>(url, variables),
    onSuccess: (...args) => {
      // Invalidate queries that might be affected by this mutation
      queryClient.invalidateQueries();
      options?.onSuccess?.(...args);
    },
    ...options,
  });
};

/**
 * Generic hook for PUT mutations
 *
 * @param {string} url - API endpoint (or function that returns url)
 * @param {UseMutationOptions<T, ApiError, { id: string; data: unknown }>} options - Mutation options
 * @returns {UseMutationResult<T, ApiError, { id: string; data: unknown }>} Mutation result
 */
export const useApiPut = <T, TData = unknown>(
  url: string | ((id: string) => string),
  options?: UseMutationOptions<T, ApiError, { id: string; data: TData }>
) => {
  const queryClient = useQueryClient();

  return useMutation<T, ApiError, { id: string; data: TData }>({
    mutationFn: ({ id, data }) => {
      const endpoint = typeof url === 'function' ? url(id) : `${url}/${id}`;
      return put<T>(endpoint, data);
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(...args);
    },
    ...options,
  });
};

/**
 * Generic hook for PATCH mutations
 *
 * @param {string} url - API endpoint (or function that returns url)
 * @param {UseMutationOptions<T, ApiError, { id: string; data: unknown }>} options - Mutation options
 * @returns {UseMutationResult<T, ApiError, { id: string; data: unknown }>} Mutation result
 */
export const useApiPatch = <T, TData = unknown>(
  url: string | ((id: string) => string),
  options?: UseMutationOptions<T, ApiError, { id: string; data: TData }>
) => {
  const queryClient = useQueryClient();

  return useMutation<T, ApiError, { id: string; data: TData }>({
    mutationFn: ({ id, data }) => {
      const endpoint = typeof url === 'function' ? url(id) : `${url}/${id}`;
      return patch<T>(endpoint, data);
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(...args);
    },
    ...options,
  });
};

/**
 * Generic hook for DELETE mutations
 *
 * @param {string} url - API endpoint (or function that returns url)
 * @param {UseMutationOptions<T, ApiError, string>} options - Mutation options
 * @returns {UseMutationResult<T, ApiError, string>} Mutation result
 */
export const useApiDelete = <T,>(
  url: string | ((id: string) => string),
  options?: UseMutationOptions<T, ApiError, string>
) => {
  const queryClient = useQueryClient();

  return useMutation<T, ApiError, string>({
    mutationFn: (id: string) => {
      const endpoint = typeof url === 'function' ? url(id) : `${url}/${id}`;
      return del<T>(endpoint);
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(...args);
    },
    ...options,
  });
};

/**
 * Mutation context for optimistic updates
 */
interface MutationContext<T> {
  readonly previousData: T | undefined;
}

/**
 * Hook for optimistic updates with automatic rollback
 *
 * @param {QueryKey} queryKey - Query key to optimistically update
 * @param {(variables: TVariables) => Promise<T>} mutationFn - Mutation function
 * @param {(variables: TVariables, previous: T) => T} optimisticUpdater - Update function
 * @returns {UseMutationResult<T, ApiError, TVariables>} Mutation result with optimistic update
 */
export const useOptimisticMutation = <T, TVariables = unknown>(
  queryKey: QueryKey,
  mutationFn: (variables: TVariables) => Promise<T>,
  optimisticUpdater?: (variables: TVariables, previous: T) => T
) => {
  const queryClient = useQueryClient();

  return useMutation<T, ApiError, TVariables, MutationContext<T>>({
    mutationFn,
    onMutate: async (variables: TVariables): Promise<MutationContext<T>> => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot previous value
      const previousData = queryClient.getQueryData<T>(queryKey);

      // Optimistically update
      if (optimisticUpdater && previousData !== undefined) {
        const newData = optimisticUpdater(variables, previousData);
        queryClient.setQueryData<T>(queryKey, newData);
      }

      // Return context with previous value for rollback
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      // Rollback on error
      if (context?.previousData !== undefined) {
        queryClient.setQueryData<T>(queryKey, context.previousData);
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey });
    },
  });
};
