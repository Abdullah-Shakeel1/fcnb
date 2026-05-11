/**
 * Performance utilities exports
 * @module lib/performance
 */

export {
  debounce,
  initWebVitals,
  measureRender,
  preloadResources,
  scheduleIdleWork,
  supportsIntersectionObserver,
  supportsRequestIdleCallback,
  throttle,
} from './utils';

export type { PerformanceMetric, PerformanceMetricName } from './utils';
