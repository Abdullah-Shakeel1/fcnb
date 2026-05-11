export const ROUTES = {
  HOME: '/',
  COURSES: {
    LIST: '/courses',
    ELIGIBILITY: (slug: string) => `/courses/${slug}/eligibility`,
  },
  APPLICATION: {
    FORM: (courseSlug: string) => `/application/${courseSlug}`,
  },
  TRACKING: '/tracking',
  ADMIN: {
    DASHBOARD: '/admin',
    COURSES: '/admin/courses',
    APPLICATIONS: '/admin/applications',
    TEST_CENTERS: '/admin/test-centers',
  },
} as const;

export const API_ROUTES = {
  COURSES: {
    LIST: '/api/courses',
    DETAIL: (slug: string) => `/api/courses/${slug}`,
    ELIGIBILITY: (slug: string) => `/api/courses/${slug}/eligibility`,
  },
  APPLICATIONS: {
    CREATE: '/api/applications',
    DETAIL: (id: string) => `/api/applications/${id}`,
    TRACK: '/api/applications/track',
  },
  TEST_CENTERS: {
    LIST: '/api/test-centers',
  },
  UPLOADS: {
    UPLOAD: '/api/uploads',
  },
} as const;
