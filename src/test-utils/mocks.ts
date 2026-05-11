/**
 * Test mocks and fixtures
 * @module test-utils/mocks
 *
 * Provides mock data and mock functions for testing.
 */

import type { FAQCategory } from '@/features/faq/types/faq.types';
import type { GalleryImage } from '@/features/gallery/types/gallery.types';
import type { MedicalCategory } from '@/features/medical/types/medical.types';
import type { RecruitmentAnnouncement } from '@/features/recruitment/types/recruitment.types';
import type { ValourItem } from '@/features/content/types/content.types';
import type { ContactOption } from '@/features/contact/types/contact.types';

/**
 * Mock recruitment announcements
 */
export const mockRecruitmentAnnouncements: readonly RecruitmentAnnouncement[] = [
  {
    id: 1,
    title: 'Soldier General Duty',
    badge: 'OPEN',
    image: '/gallery/fc1.jpg',
    description: 'General duty positions available nationwide',
  },
  {
    id: 2,
    title: 'Medical Corps Officer',
    badge: 'NEW',
    image: '/gallery/fc2.jpg',
    description: 'Medical officer positions for qualified professionals',
  },
];

/**
 * Mock medical categories
 */
export const mockMedicalCategories: readonly MedicalCategory[] = [
  {
    id: 1,
    title: 'Height Requirements',
    description: 'Minimum height standards for different roles',
    image: '/gallery/fc1.jpg',
  },
  {
    id: 2,
    title: 'Vision Standards',
    description: 'Eye sight requirements and allowed corrections',
    image: '/gallery/fc2.jpg',
  },
];

/**
 * Mock FAQ categories
 */
export const mockFAQCategories: readonly FAQCategory[] = [
  {
    id: 1,
    title: 'Eligibility',
    image: '/gallery/fc1.jpg',
  },
  {
    id: 2,
    title: 'Registration',
    image: '/gallery/fc2.jpg',
  },
];

/**
 * Mock gallery images
 */
export const mockGalleryImages: readonly GalleryImage[] = [
  { id: 1, src: '/gallery/fc1.jpg', alt: 'Training exercise', caption: 'Training' },
  { id: 2, src: '/gallery/fc2.jpg', alt: 'Parade ceremony', caption: 'Ceremony' },
  { id: 3, src: '/gallery/fc3.jpg', alt: 'Field operations', caption: 'Operations' },
];

/**
 * Mock valour items
 */
export const mockValourItems: readonly ValourItem[] = [
  {
    id: 1,
    title: 'COMBAT OPERATIONS',
    image: '/gallery/fc2.jpg',
    description: 'Engage in strategic military operations',
  },
  {
    id: 2,
    title: 'TRAINING & DEVELOPMENT',
    image: '/gallery/fc3.jpg',
    description: 'Continuous learning and skill enhancement',
  },
];

/**
 * Mock contact options (icons omitted for test data)
 */
export const mockContactOptions: readonly Omit<ContactOption, 'icon'>[] = [
  {
    id: 1,
    title: 'Email Us',
    description: 'Send us your queries',
  },
  {
    id: 2,
    title: 'Contact Us',
    description: 'Call our helpline',
  },
];

/**
 * Mock API response wrapper
 */
export const createMockApiResponse = <T,>(data: T) => ({
  data,
  success: true,
  message: 'Success',
});

/**
 * Mock API error
 */
export const createMockApiError = (message = 'An error occurred') => ({
  code: 'ERROR',
  message,
  details: {},
});
