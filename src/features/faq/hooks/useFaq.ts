/**
 * FAQ feature hooks
 * @module features/faq/hooks
 *
 * Data fetching hooks for FAQ categories and questions.
 */

import { useApiQuery } from '@/lib/hooks';
import { queryKeys } from '@/lib/query';

import type { FAQCategory, FAQResponse } from '../types/faq.types';

/**
 * Hook to fetch all FAQ categories
 *
 * @returns {UseQueryResult<FAQCategory[], ApiError>} Query result
 */
export const useFaqCategories = () => {
  return useApiQuery<FAQCategory[]>(queryKeys.faq.categories(), '/faq/categories');
};

/**
 * Hook to fetch FAQ questions by category
 *
 * @param {string} categoryId - Category ID (optional for all questions)
 * @returns {UseQueryResult<FAQResponse, ApiError>} Query result
 */
export const useFaqByCategory = (categoryId?: string) => {
  return useApiQuery<FAQResponse>(
    queryKeys.faq.questions(categoryId),
    categoryId ? `/faq/categories/${categoryId}/questions` : '/faq/questions',
    undefined,
    { enabled: categoryId !== undefined }
  );
};

/**
 * Hook to fetch all FAQ questions
 *
 * @returns {UseQueryResult<FAQResponse, ApiError>} Query result
 */
export const useAllFaqQuestions = () => {
  return useApiQuery<FAQResponse>(queryKeys.faq.questions(), '/faq/questions');
};
