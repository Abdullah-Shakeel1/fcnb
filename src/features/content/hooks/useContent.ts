/**
 * Content feature hooks
 * @module features/content/hooks
 *
 * Data fetching hooks for content sections.
 */

import { useQuery } from '@tanstack/react-query';

import { useApiQuery } from '@/lib/hooks';
import { queryKeys } from '@/lib/query';

import type { QuickAction, QuoteSectionProps, ValourItem } from '../types/content.types';

/**
 * Hook to fetch life of valour items
 *
 * @returns {UseQueryResult<ValourItem[], ApiError>} Query result
 */
export const useValourItems = () => {
  return useApiQuery<ValourItem[]>(queryKeys.content.valourItems(), '/content/valour');
};

/**
 * Hook to fetch daily quote
 *
 * @returns {UseQueryResult<string, ApiError>} Query result
 */
export const useDailyQuote = () => {
  return useQuery<QuoteSectionProps>({
    queryKey: queryKeys.content.quote(),
    queryFn: async () => {
      // Static data fallback - replace with API endpoint
      return {
        quote:
          'Nations who love and sacrifice for their countries, live forever.',
      };
    },
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
  });
};

/**
 * Hook to fetch quick actions
 *
 * @returns {UseQueryResult<QuickAction[], ApiError>} Query result
 */
export const useQuickActions = () => {
  return useApiQuery<QuickAction[]>(queryKeys.content.quickActions(), '/content/actions');
};
