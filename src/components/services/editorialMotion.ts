import { useEffect, useState } from 'react';
import type { Variants } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

export const EDITORIAL_EASE = EASE;

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 'some',
  margin: '0px 0px -40px 0px',
} as const;

export const EDITORIAL_DESKTOP_DELAYS = {
  eyebrow: 0.04,
  title: 0.1,
  tagline: 0.16,
  description: 0.22,
  deliverablesStart: 0.28,
  deliverableStep: 0.06,
  ctas: 0.46,
  separator: 0.25,
} as const;

export const EDITORIAL_MOBILE_DELAYS = {
  eyebrow: 0.02,
  title: 0.05,
  tagline: 0.08,
  description: 0.11,
  deliverablesStart: 0.14,
  deliverableStep: 0.03,
  ctas: 0.23,
  separator: 0.12,
} as const;

/**
 * True only on desktop-width viewports with a fine hover-capable pointer.
 * Keeps touch devices free of hover zoom, clip-path cost, and pointer-only micro-interactions.
 */
export function useDesktopHoverMotion(): boolean {
  const query = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return matches;
}

export function getImageRevealVariants(
  imagePosition: 'right' | 'left',
  isDesktop: boolean,
  immediate: boolean
): Variants {
  if (immediate) {
    return {
      hidden: { opacity: 1, clipPath: 'inset(0 0% 0 0%)' },
      visible: { opacity: 1, clipPath: 'inset(0 0% 0 0%)', transition: { duration: 0 } },
    };
  }

  if (!isDesktop) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.4, ease: EDITORIAL_EASE },
      },
    };
  }

  const hiddenClip = imagePosition === 'right' ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';

  return {
    hidden: { clipPath: hiddenClip, opacity: 1 },
    visible: {
      clipPath: 'inset(0 0% 0 0%)',
      opacity: 1,
      transition: { duration: 0.95, ease: EDITORIAL_EASE },
    },
  };
}

export function getImageSettleVariants(isDesktop: boolean, immediate: boolean): Variants {
  if (immediate || !isDesktop) {
    return {
      hidden: { scale: 1 },
      visible: { scale: 1, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { scale: 1.05 },
    visible: {
      scale: 1,
      transition: { duration: 1.15, ease: EDITORIAL_EASE },
    },
  };
}

export function getTextItemVariants(
  delay: number,
  isDesktop: boolean,
  immediate: boolean
): Variants {
  if (immediate) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 0, y: isDesktop ? 14 : 7 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: isDesktop ? 0.5 : 0.38,
        delay,
        ease: EDITORIAL_EASE,
      },
    },
  };
}

export function getSeparatorVariants(isDesktop: boolean, immediate: boolean): Variants {
  if (immediate) {
    return {
      hidden: { scaleX: 1 },
      visible: { scaleX: 1, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: isDesktop ? 0.75 : 0.45,
        delay: isDesktop ? EDITORIAL_DESKTOP_DELAYS.separator : EDITORIAL_MOBILE_DELAYS.separator,
        ease: EDITORIAL_EASE,
      },
    },
  };
}
