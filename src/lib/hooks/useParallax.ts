'use client';

import { useCallback } from 'react';

type DeviceMode = 'mobile' | 'tablet' | 'desktop';

interface ParallaxRegistration {
  readonly element: HTMLElement;
  readonly speed: number;
  readonly drift?: number;
  readonly observeInView?: boolean;
  readonly ariaHidden?: boolean;
}

interface MouseConfig {
  readonly maxX: number;
  readonly maxY: number;
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  readonly lerp: number;
}

interface Subscriber {
  readonly id: string;
  readonly element: HTMLElement;
  readonly speed: number;
  readonly drift: number;
  readonly observeInView: boolean;
  baseScrollY: number;
  inView: boolean;
  mouse: MouseConfig | null;
  willChangeTimeout: ReturnType<typeof setTimeout> | null;
}

interface ParallaxEngine {
  subscribers: Map<string, Subscriber>;
  intersectionObserver: IntersectionObserver | null;
  resizeTimer: ReturnType<typeof setTimeout> | null;
  rafId: number | null;
  scrollScheduled: boolean;
  lastScrollY: number;
  mode: DeviceMode;
  prefersReduced: boolean;
  cleanupMediaListeners: Array<() => void>;
  started: boolean;
}

const MOBILE_MAX_WIDTH = 767;
const TABLET_MAX_WIDTH = 1024;
const RESIZE_DEBOUNCE_MS = 150;
const WILL_CHANGE_RESET_MS = 120;
const DEFAULT_LERP = 0.08;

const engine: ParallaxEngine = {
  subscribers: new Map<string, Subscriber>(),
  intersectionObserver: null,
  resizeTimer: null,
  rafId: null,
  scrollScheduled: false,
  lastScrollY: 0,
  mode: 'desktop',
  prefersReduced: false,
  cleanupMediaListeners: [],
  started: false,
};

let idCounter = 0;

const getDeviceMode = (): DeviceMode => {
  if (window.innerWidth <= MOBILE_MAX_WIDTH) {
    return 'mobile';
  }
  if (window.innerWidth <= TABLET_MAX_WIDTH) {
    return 'tablet';
  }
  return 'desktop';
};

const getModeScale = (mode: DeviceMode): number => {
  if (mode === 'tablet') {
    return 0.5;
  }
  return 1;
};

const clearTransform = (subscriber: Subscriber): void => {
  subscriber.element.style.transform = '';
  subscriber.element.style.willChange = '';
  if (subscriber.willChangeTimeout) {
    clearTimeout(subscriber.willChangeTimeout);
    subscriber.willChangeTimeout = null;
  }
};

const updateSubscriberTransform = (subscriber: Subscriber): void => {
  const disabled = engine.prefersReduced || engine.mode === 'mobile';
  if (disabled || (subscriber.observeInView && !subscriber.inView)) {
    clearTransform(subscriber);
    return;
  }

  const modeScale = getModeScale(engine.mode);
  const scrollDelta = engine.lastScrollY - subscriber.baseScrollY;
  const scrollOffsetY = scrollDelta * (1 - subscriber.speed) * modeScale;
  const driftOffsetY = -scrollDelta * subscriber.drift * modeScale;

  let mouseX = 0;
  let mouseY = 0;
  if (subscriber.mouse && engine.mode === 'desktop') {
    subscriber.mouse.currentX +=
      (subscriber.mouse.targetX - subscriber.mouse.currentX) * subscriber.mouse.lerp;
    subscriber.mouse.currentY +=
      (subscriber.mouse.targetY - subscriber.mouse.currentY) * subscriber.mouse.lerp;
    mouseX = subscriber.mouse.currentX;
    mouseY = subscriber.mouse.currentY;
  }

  const translateX = mouseX;
  const translateY = scrollOffsetY + driftOffsetY + mouseY;

  subscriber.element.style.transform = `translate3d(${translateX.toFixed(3)}px, ${translateY.toFixed(
    3,
  )}px, 0px)`;
  subscriber.element.style.willChange = 'transform';

  if (subscriber.willChangeTimeout) {
    clearTimeout(subscriber.willChangeTimeout);
  }
  subscriber.willChangeTimeout = setTimeout(() => {
    subscriber.element.style.willChange = '';
    subscriber.willChangeTimeout = null;
  }, WILL_CHANGE_RESET_MS);
};

const runFrame = (): void => {
  engine.scrollScheduled = false;
  engine.rafId = null;
  engine.subscribers.forEach(updateSubscriberTransform);
};

const scheduleFrame = (): void => {
  if (engine.scrollScheduled) {
    return;
  }
  engine.scrollScheduled = true;
  engine.rafId = window.requestAnimationFrame(runFrame);
};

const recacheScrollBases = (): void => {
  engine.subscribers.forEach((subscriber) => {
    const rect = subscriber.element.getBoundingClientRect();
    subscriber.baseScrollY = window.scrollY + rect.top;
  });
  scheduleFrame();
};

const onScroll = (): void => {
  engine.lastScrollY = window.scrollY;
  scheduleFrame();
};

const onResize = (): void => {
  if (engine.resizeTimer) {
    clearTimeout(engine.resizeTimer);
  }
  engine.resizeTimer = setTimeout(() => {
    engine.mode = getDeviceMode();
    recacheScrollBases();
  }, RESIZE_DEBOUNCE_MS);
};

const ensureIntersectionObserver = (): void => {
  if (engine.intersectionObserver || typeof window.IntersectionObserver === 'undefined') {
    return;
  }

  engine.intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('data-parallax-id');
        if (!id) {
          return;
        }
        const subscriber = engine.subscribers.get(id);
        if (!subscriber) {
          return;
        }
        subscriber.inView = entry.isIntersecting;
        scheduleFrame();
      });
    },
    { root: null, rootMargin: '240px 0px', threshold: 0 },
  );
};

const ensureEngine = (): void => {
  if (engine.started) {
    return;
  }

  engine.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  engine.mode = getDeviceMode();
  engine.lastScrollY = window.scrollY;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const handleReducedMotionChange = (event: MediaQueryListEvent): void => {
    engine.prefersReduced = event.matches;
    scheduleFrame();
  };
  reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
  engine.cleanupMediaListeners.push(() =>
    reducedMotionQuery.removeEventListener('change', handleReducedMotionChange),
  );

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  engine.started = true;
};

const teardownEngineIfIdle = (): void => {
  if (engine.subscribers.size > 0 || !engine.started) {
    return;
  }

  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onResize);

  engine.cleanupMediaListeners.forEach((cleanup) => cleanup());
  engine.cleanupMediaListeners = [];

  if (engine.rafId !== null) {
    window.cancelAnimationFrame(engine.rafId);
    engine.rafId = null;
  }

  if (engine.resizeTimer) {
    clearTimeout(engine.resizeTimer);
    engine.resizeTimer = null;
  }

  if (engine.intersectionObserver) {
    engine.intersectionObserver.disconnect();
    engine.intersectionObserver = null;
  }

  engine.scrollScheduled = false;
  engine.started = false;
};

const createId = (): string => {
  idCounter += 1;
  return `parallax-${idCounter}`;
};

export interface MouseParallaxBinding {
  readonly subscriberId: string;
  readonly onMove: (clientX: number, clientY: number, bounds: DOMRectReadOnly) => void;
  readonly onLeave: () => void;
}

export interface UseParallaxApi {
  registerParallax: (registration: ParallaxRegistration) => {
    readonly id: string;
    readonly cleanup: () => void;
  };
  registerMouseParallax: (id: string, maxX: number, maxY: number) => MouseParallaxBinding;
}

export const useParallax = (): UseParallaxApi => {
  if (typeof window !== 'undefined') {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return {
        registerParallax: () => ({
          id: '',
          cleanup: () => undefined,
        }),
        registerMouseParallax: () => ({
          subscriberId: '',
          onMove: () => undefined,
          onLeave: () => undefined,
        }),
      };
    }
  }

  const registerParallax = useCallback(
    (
      registration: ParallaxRegistration,
    ): {
      readonly id: string;
      readonly cleanup: () => void;
    } => {
      const { element, speed, drift = 0, observeInView = true, ariaHidden = false } = registration;

      if (typeof window === 'undefined') {
        return {
          id: '',
          cleanup: () => undefined,
        };
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        element.style.transform = '';
        element.style.willChange = '';
        return {
          id: '',
          cleanup: () => undefined,
        };
      }

      ensureEngine();
      ensureIntersectionObserver();

      const id = createId();
      const rect = element.getBoundingClientRect();
      const subscriber: Subscriber = {
        id,
        element,
        speed,
        drift,
        observeInView,
        baseScrollY: window.scrollY + rect.top,
        inView: !observeInView,
        mouse: null,
        willChangeTimeout: null,
      };

      if (ariaHidden) {
        element.setAttribute('aria-hidden', 'true');
      }
      element.dataset.parallaxId = id;
      engine.subscribers.set(id, subscriber);

      if (observeInView && engine.intersectionObserver) {
        engine.intersectionObserver.observe(element);
      }

      scheduleFrame();

      const cleanup = (): void => {
        const existing = engine.subscribers.get(id);
        if (!existing) {
          return;
        }

        if (engine.intersectionObserver) {
          engine.intersectionObserver.unobserve(existing.element);
        }

        clearTransform(existing);
        delete existing.element.dataset.parallaxId;
        engine.subscribers.delete(id);
        teardownEngineIfIdle();
      };
      return { id, cleanup };
    },
    [],
  );

  const registerMouseParallax = useCallback(
    (id: string, maxX: number, maxY: number): MouseParallaxBinding => {
      const subscriber = engine.subscribers.get(id);
      if (!subscriber) {
        return {
          subscriberId: id,
          onMove: () => undefined,
          onLeave: () => undefined,
        };
      }

      subscriber.mouse = {
        maxX,
        maxY,
        targetX: 0,
        targetY: 0,
        currentX: 0,
        currentY: 0,
        lerp: DEFAULT_LERP,
      };

      const onMove = (clientX: number, clientY: number, bounds: DOMRectReadOnly): void => {
        const hasTouch = navigator.maxTouchPoints > 0;
        if (hasTouch || engine.mode !== 'desktop' || engine.prefersReduced || !subscriber.mouse) {
          return;
        }

        const normalizedX = ((clientX - bounds.left) / bounds.width) * 2 - 1;
        const normalizedY = ((clientY - bounds.top) / bounds.height) * 2 - 1;
        subscriber.mouse.targetX = normalizedX * subscriber.mouse.maxX;
        subscriber.mouse.targetY = normalizedY * subscriber.mouse.maxY;
        scheduleFrame();
      };

      const onLeave = (): void => {
        if (!subscriber.mouse) {
          return;
        }
        subscriber.mouse.targetX = 0;
        subscriber.mouse.targetY = 0;
        scheduleFrame();
      };

      return {
        subscriberId: id,
        onMove,
        onLeave,
      };
    },
    [],
  );

  return {
    registerParallax,
    registerMouseParallax,
  };
};

