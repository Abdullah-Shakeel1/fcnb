/**
 * Navigation feature hooks
 * @module features/navigation/hooks
 *
 * Data fetching hooks for navigation and announcements.
 */

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query';

import type { MenuItem } from '@/components/layout/types/layout.types';

import type { Announcement } from '../types/navigation.types';

/**
 * Hook to fetch announcements for moving banner
 *
 * @returns {UseQueryResult<Announcement[], ApiError>} Query result
 */
export const useAnnouncements = () => {
  return useQuery<Announcement[]>({
    queryKey: queryKeys.navigation.announcements(),
    queryFn: async () => {
      // Static data fallback - replace with actual API
      return [
        {
          id: 1,
          text: 'REGISTRATION FOR FCNB LONG COURSE 152 IS NOW OPEN - LAST DATE TO APPLY: 31 DECEMBER 2024',
          priority: 'high',
        },
        {
          id: 2,
          text: 'FCNB MEDICAL CORPS RECRUITMENT DRIVE 2024 - APPLY ONLINE NOW',
          priority: 'high',
        },
        {
          id: 3,
          text: 'SOLDIER RECRUITMENT REGISTRATION EXTENDED - DON\'T MISS THIS OPPORTUNITY',
          priority: 'normal',
        },
        {
          id: 4,
          text: 'JOIN FCNB AS A COMMISSIONED OFFICER - SERVE WITH HONOR AND PRIDE',
          priority: 'normal',
        },
        {
          id: 5,
          text: 'NEW TRAINING CENTERS OPENED NATIONWIDE - FIND YOUR NEAREST CENTER',
          priority: 'normal',
        },
        {
          id: 6,
          text: 'FCNB ENGINEERING CORPS LOOKING FOR TALENTED ENGINEERS - APPLY TODAY',
          priority: 'normal',
        },
        {
          id: 7,
          text: 'SPECIAL RELAXATION IN AGE CRITERIA FOR 2024 RECRUITMENT DRIVE',
          priority: 'high',
        },
        {
          id: 8,
          text: 'JOIN THE ELITE FORCES OF FFCNB - BECOME PART OF SOMETHING GREATER',
          priority: 'normal',
        },
      ];
    },
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to fetch navigation menu items
 *
 * @returns {UseQueryResult<MenuItem[], ApiError>} Query result
 */
export const useMenuItems = () => {
  return useQuery<MenuItem[]>({
    queryKey: queryKeys.navigation.menuItems(),
    queryFn: async () => {
      // Static data fallback - replace with actual API
      return [
        { name: 'Home', href: '#home' },
        { name: 'Apply Online', href: '#apply' },
        { name: 'Registration Slip', href: '#registration' },
        { name: 'Eligibility', href: '#eligibility' },
        { name: 'Contact', href: '#contact' },
      ];
    },
    staleTime: 60 * 60 * 1000, // 1 hour
  });
};
