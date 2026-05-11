/**
 * Gallery feature hooks
 * @module features/gallery/hooks
 *
 * Data fetching hooks for gallery images.
 */

import { useApiQuery } from '@/lib/hooks';
import { queryKeys } from '@/lib/query';

import type { GalleryImage, GalleryResponse } from '../types/gallery.types';

/**
 * Hook to fetch all gallery images
 *
 * @returns {UseQueryResult<GalleryImage[], ApiError>} Query result
 */
export const useGalleryImages = () => {
  return useApiQuery<GalleryImage[]>(queryKeys.gallery.images(), '/gallery/images');
};

/**
 * Hook to fetch gallery images by category
 *
 * @param {string} category - Image category
 * @returns {UseQueryResult<GalleryImage[], ApiError>} Query result
 */
export const useGalleryByCategory = (category: string | undefined) => {
  return useApiQuery<GalleryImage[]>(
    queryKeys.gallery.byCategory(category ?? ''),
    `/gallery/categories/${category}/images`,
    undefined,
    { enabled: Boolean(category) }
  );
};

/**
 * Hook to fetch gallery data with metadata
 *
 * @returns {UseQueryResult<GalleryResponse, ApiError>} Query result
 */
export const useGalleryData = () => {
  return useApiQuery<GalleryResponse>(queryKeys.gallery.all, '/gallery');
};
