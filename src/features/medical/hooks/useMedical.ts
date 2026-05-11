/**
 * Medical feature hooks
 * @module features/medical/hooks
 *
 * Data fetching hooks for medical standards and categories.
 */

import { useApiQuery } from '@/lib/hooks';
import { queryKeys } from '@/lib/query';

import type { MedicalCategory, MedicalStandardsResponse } from '../types/medical.types';

/**
 * Hook to fetch all medical categories
 *
 * @returns {UseQueryResult<MedicalCategory[], ApiError>} Query result
 */
export const useMedicalCategories = () => {
  return useApiQuery<MedicalCategory[]>(queryKeys.medical.categories(), '/medical/categories');
};

/**
 * Hook to fetch medical standards data
 *
 * @returns {UseQueryResult<MedicalStandardsResponse, ApiError>} Query result
 */
export const useMedicalStandards = () => {
  return useApiQuery<MedicalStandardsResponse>(
    queryKeys.medical.standards(),
    '/medical/standards'
  );
};

/**
 * Hook to fetch a specific medical category by ID
 *
 * @param {number} id - Category ID
 * @returns {UseQueryResult<MedicalCategory, ApiError>} Query result
 */
export const useMedicalCategoryById = (id: number | undefined) => {
  return useApiQuery<MedicalCategory>(
    [...queryKeys.medical.all, 'category', id ?? ''],
    `/medical/categories/${id}`,
    undefined,
    { enabled: Boolean(id) }
  );
};
