/**
 * Query keys for TanStack Query
 * @module lib/query/keys
 *
 * Centralized query key management for cache invalidation.
 * Each key follows a hierarchical pattern: ['feature', 'sub-feature', identifier]
 */

/**
 * Base query key factory
 */
export const queryKeys = {
  /**
   * Medical feature keys
   */
  medical: {
    all: ['medical'] as const,
    categories: () => [...queryKeys.medical.all, 'categories'] as const,
    standards: () => [...queryKeys.medical.all, 'standards'] as const,
  },

  /**
   * Recruitment feature keys
   */
  recruitment: {
    all: ['recruitment'] as const,
    announcements: () => [...queryKeys.recruitment.all, 'announcements'] as const,
    byId: (id: string) => [...queryKeys.recruitment.all, 'announcement', id] as const,
  },

  /**
   * FAQ feature keys
   */
  faq: {
    all: ['faq'] as const,
    categories: () => [...queryKeys.faq.all, 'categories'] as const,
    questions: (categoryId?: string) =>
      [...queryKeys.faq.all, 'questions', categoryId ?? 'all'] as const,
  },

  /**
   * Gallery feature keys
   */
  gallery: {
    all: ['gallery'] as const,
    images: () => [...queryKeys.gallery.all, 'images'] as const,
    byCategory: (category: string) => [...queryKeys.gallery.all, 'images', category] as const,
  },

  /**
   * Contact feature keys
   */
  contact: {
    all: ['contact'] as const,
    options: () => [...queryKeys.contact.all, 'options'] as const,
  },

  /**
   * Content feature keys
   */
  content: {
    all: ['content'] as const,
    valourItems: () => [...queryKeys.content.all, 'valour'] as const,
    quote: () => [...queryKeys.content.all, 'quote'] as const,
    quickActions: () => [...queryKeys.content.all, 'quickActions'] as const,
  },

  /**
   * Navigation feature keys
   */
  navigation: {
    all: ['navigation'] as const,
    announcements: () => [...queryKeys.navigation.all, 'announcements'] as const,
    menuItems: () => [...queryKeys.navigation.all, 'menuItems'] as const,
  },

  /**
   * User/Auth keys
   */
  auth: {
    all: ['auth'] as const,
    currentUser: () => [...queryKeys.auth.all, 'currentUser'] as const,
    profile: () => [...queryKeys.auth.all, 'profile'] as const,
  },
} as const;

/**
 * Helper to invalidate all queries matching a pattern
 */
export type QueryKey = ReturnType<
  | typeof queryKeys.medical.categories
  | typeof queryKeys.medical.standards
  | typeof queryKeys.recruitment.announcements
  | typeof queryKeys.recruitment.byId
  | typeof queryKeys.faq.categories
  | typeof queryKeys.faq.questions
  | typeof queryKeys.gallery.images
  | typeof queryKeys.gallery.byCategory
  | typeof queryKeys.contact.options
  | typeof queryKeys.content.valourItems
  | typeof queryKeys.content.quote
  | typeof queryKeys.content.quickActions
  | typeof queryKeys.navigation.announcements
  | typeof queryKeys.navigation.menuItems
  | typeof queryKeys.auth.currentUser
  | typeof queryKeys.auth.profile
>;
