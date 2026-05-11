/**
 * Gallery feature domain types
 * @module features/gallery/types
 */

/**
 * Represents a gallery image item
 */
export interface GalleryImage {
  readonly id: number;
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

/**
 * Props for the ImageGallery component
 */
export interface ImageGalleryProps {
  readonly images?: readonly GalleryImage[];
  readonly title?: string;
  readonly subtitle?: string;
}

/**
 * API response for gallery images
 */
export interface GalleryResponse {
  readonly images: GalleryImage[];
  readonly totalCount: number;
}
