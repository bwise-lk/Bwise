import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export const TECHNOLOGY_CURRENT_SPEED_PX_PER_SEC = 32;

export interface TechTrackHandle {
  step: (dtSeconds: number) => void;
}

interface UseTechnologyCurrentOptions {
  sectionRef: RefObject<HTMLElement | null>;
  isPaused: boolean;
  trackHandlesRef: RefObject<Record<'upper' | 'lower', TechTrackHandle | null>>;
}

/**
 * Coordinates a single shared requestAnimationFrame loop for both counterflow
 * technology tracks, suspending automatically when paused, offscreen, or hidden.
 */
export function useTechnologyCurrent({
  sectionRef,
  isPaused,
  trackHandlesRef,
}: UseTechnologyCurrentOptions): void {
  const [isIntersecting, setIsIntersecting] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.visibilityState === 'visible'
      : true
  );

  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsIntersecting(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        setIsIntersecting(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, [sectionRef]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsDocumentVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const shouldAnimate = !isPaused && isIntersecting && isDocumentVisible;

  useEffect(() => {
    if (!shouldAnimate) {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      return;
    }

    // Reset elapsed-time baseline on every restart to prevent jumps after tab switches or pauses.
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      const handles = trackHandlesRef.current;
      if (handles) {
        handles.upper?.step(dt);
        handles.lower?.step(dt);
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [shouldAnimate, trackHandlesRef]);
}
