/**
 * Recruitment feature hooks
 * @module features/recruitment/hooks
 *
 * Data fetching and mutation hooks for recruitment-related operations.
 */

import { useQuery } from '@tanstack/react-query';

import { useApiQuery } from '@/lib/hooks';
import { queryKeys } from '@/lib/query';

import type { RecruitmentAnnouncement, RecruitmentResponse } from '../types/recruitment.types';

/**
 * Hook to fetch all recruitment announcements
 *
 * @returns {UseQueryResult<RecruitmentAnnouncement[], ApiError>} Query result
 */
export const useRecruitmentAnnouncements = () => {
  return useApiQuery<RecruitmentAnnouncement[]>(
    queryKeys.recruitment.announcements(),
    '/recruitment/announcements'
  );
};

/**
 * Hook to fetch a specific recruitment announcement by ID
 *
 * @param {string} id - Announcement ID
 * @param {boolean} enabled - Whether to enable the query
 * @returns {UseQueryResult<RecruitmentAnnouncement, ApiError>} Query result
 */
export const useRecruitmentAnnouncementById = (id: string | undefined, enabled = true) => {
  return useApiQuery<RecruitmentAnnouncement>(
    queryKeys.recruitment.byId(id ?? ''),
    `/recruitment/announcements/${id}`,
    undefined,
    { enabled: Boolean(id) && enabled }
  );
};

/**
 * Hook to fetch recruitment stats/counters
 *
 * @returns {UseQueryResult<RecruitmentResponse, ApiError>} Query result
 */
export const useRecruitmentStats = () => {
  return useQuery<RecruitmentResponse>({
    queryKey: [...queryKeys.recruitment.all, 'stats'],
    queryFn: async () => {
      // Simulated API response - replace with actual endpoint
      return {
        announcements: [],
        totalCount: 0,
        lastUpdated: new Date().toISOString(),
      };
    },
    // Use stale data for 5 minutes
    staleTime: 5 * 60 * 1000,
  });
};
