/**
 * Contact feature hooks
 * @module features/contact/hooks
 *
 * Data fetching and mutation hooks for contact operations.
 */

import { useApiMutation, useApiQuery } from '@/lib/hooks';
import { queryKeys } from '@/lib/query';

import type { ContactFormData, ContactOption } from '../types/contact.types';

/**
 * Hook to fetch contact options
 *
 * @returns {UseQueryResult<ContactOption[], ApiError>} Query result
 */
export const useContactOptions = () => {
  return useApiQuery<ContactOption[]>(queryKeys.contact.options(), '/contact/options');
};

/**
 * Hook to submit contact form
 *
 * @returns {UseMutationResult<void, ApiError, ContactFormData>} Mutation result
 */
export const useContactFormSubmit = () => {
  return useApiMutation<void, ContactFormData>('/contact/submit');
};
