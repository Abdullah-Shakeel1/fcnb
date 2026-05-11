/**
 * Performance monitoring utilities
 * @module lib/performance/utils
 *
 * Web Vitals tracking and performance measurement helpers.
 */

import { onCLS, onFCP, onFID, onLCP, onTTFB, type Metric } from 'web-vitals';

/**
 * Performance metric names
 */
export type PerformanceMetricName = 'CLS' | 'FCP' | 'FID' | 'LCP' | 'TTFB';

/**
 * Performance metric with value
 */
export interface PerformanceMetric {
  readonly name: PerformanceMetricName;
  readonly value: number;
  readonly rating: 'good' | 'needs-improvement' | 'poor';
  readonly delta: number;
  readonly id: string;
  readonly navigationType: string;
}

/**
 * Web Vitals thresholds (Chrome UX Report data)
 */
const thresholds: Record<PerformanceMetricName, { good: number; poor: number }> = {
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  FID: { good: 100, poor: 300 },
  LCP: { good: 2500, poor: 4000 },
  TTFB: { good: 800, poor: 1800 },
};

/**
 * Get rating based on metric value
 *
 * @param {PerformanceMetricName} name - Metric name
 * @param {number} value - Metric value
 * @returns {'good' | 'needs-improvement' | 'poor'} Rating
 */
const getRating = (
  name: PerformanceMetricName,
  value: number
): 'good' | 'needs-improvement' | 'poor' => {
  const threshold = thresholds[name];
  if (value <= threshold.good) return 'good';
  if (value >= threshold.poor) return 'poor';
  return 'needs-improvement';
};

/**
 * Report metric to analytics (placeholder)
 * Replace with your analytics service (GA4, Datadog, etc.)
 *
 * @param {PerformanceMetric} metric - Performance metric
 */
const reportMetric = (metric: PerformanceMetric): void => {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('[Web Vitals]', metric.name, metric.value, metric.rating);
  }

  // Send to analytics in production
  if (process.env.NODE_ENV === 'production' && typeof window !== 'undefined') {
    // Example: gtag('event', 'web_vitals', { ... });
    // Or: sendBeacon('/api/analytics', JSON.stringify(metric));
  }
};

/**
 * Initialize Web Vitals tracking
 * Call this once in your app entry point
 */
export const initWebVitals = (): void => {
  if (typeof window === 'undefined') return;

  const handleMetric = (metric: Metric): void => {
    const perfMetric: PerformanceMetric = {
      name: metric.name as PerformanceMetricName,
      value: metric.value,
      rating: getRating(metric.name as PerformanceMetricName, metric.value),
      delta: metric.delta,
      id: metric.id,
      navigationType: metric.navigationType,
    };

    reportMetric(perfMetric);
  };

  // Core Web Vitals
  onCLS(handleMetric);
  onFCP(handleMetric);
  onFID(handleMetric);
  onLCP(handleMetric);
  onTTFB(handleMetric);
};

/**
 * Measure component render time
 * Usage: const end = measureRender('ComponentName'); ... end();
 *
 * @param {string} componentName - Name of component being measured
 * @returns {Function} End measurement function
 */
export const measureRender = (componentName: string): (() => void) => {
  if (typeof performance === 'undefined') return () => {};

  const startMark = `${componentName}-render-start`;
  const endMark = `${componentName}-render-end`;
  const measureName = `${componentName}-render-time`;

  performance.mark(startMark);

  return () => {
    performance.mark(endMark);
    performance.measure(measureName, startMark, endMark);

    const measure = performance.getEntriesByName(measureName)[0];
    if (measure && process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log(`[Performance] ${componentName} rendered in ${measure.duration.toFixed(2)}ms`);
    }

    // Cleanup
    performance.clearMarks(startMark);
    performance.clearMarks(endMark);
    performance.clearMeasures(measureName);
  };
};

/**
 * Debounce function for performance
 *
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Debounce delay in ms
 * @returns {Function} Debounced function
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Throttle function for performance
 *
 * @param {Function} fn - Function to throttle
 * @param {number} limit - Throttle limit in ms
 * @returns {Function} Throttled function
 */
export const throttle = <T extends (...args: unknown[]) => void>(
  fn: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

/**
 * Check if IntersectionObserver is supported
 */
export const supportsIntersectionObserver = typeof IntersectionObserver !== 'undefined';

/**
 * Check if requestIdleCallback is supported
 */
export const supportsRequestIdleCallback = typeof requestIdleCallback !== 'undefined';

/**
 * Schedule work during browser idle time
 *
 * @param {Function} callback - Work to schedule
 * @param {number} timeout - Timeout in ms
 */
export const scheduleIdleWork = (callback: () => void, timeout = 2000): void => {
  if (supportsRequestIdleCallback) {
    requestIdleCallback(callback, { timeout });
  } else {
    setTimeout(callback, 1);
  }
};

/**
 * Preload critical resources
 *
 * @param {string[]} urls - URLs to preload
 * @param {'image' | 'script' | 'style' | 'font'} as - Resource type
 */
export const preloadResources = (
  urls: string[],
  as: 'image' | 'script' | 'style' | 'font' = 'image'
): void => {
  if (typeof document === 'undefined') return;

  urls.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = url;
    link.as = as;
    if (as === 'font') {
      link.crossOrigin = 'anonymous';
    }
    document.head.appendChild(link);
  });
};
