import { useEffect, useState } from 'react';
import type { Variants } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

/**
 * The Living Atlas — Signature Editorial Motion System (Industries Page Only)
 *
 * Deliberately distinct from the Services page horizontal reveal architecture:
 * - Vertical top-to-bottom photographic curtain reveals (`inset(0 0 100% 0)` -> `inset(0 0 0 0)`)
 * - Restrained internal settling scale (`1.035` -> `1`) on desktop fine-pointer devices only
 * - Asymmetric independent entrance choreography (`0ms` wide / `+140ms` narrow on desktop)
 * - Masked industry headline rise + grouped supporting-content entrances
 * - Coordinated Bwise Signature closing typography sequence
 * - Lightweight opacity/short-rise simplification on mobile & explicit static reduced-motion state
 */

export const ATLAS_EASE = EASE;

export const ATLAS_TIMING = {
  desktop: {
    narrowColumnDelay: 0.14,
    curtainDelay: 0,
    curtainDuration: 0.95,
    priorityCurtainDuration: 0.55,
    settleDelay: 0,
    settleDuration: 1.05,
    prioritySettleDuration: 0.85,
    labelDelay: 0.1,
    labelDuration: 0.4,
    headlineDelay: 0.16,
    headlineDuration: 0.72,
    contentGroupDelay: 0.28,
    contentGroupDuration: 0.5,
    actionsGroupDelay: 0.34,
    actionsGroupDuration: 0.45,
  },
  mobile: {
    narrowColumnDelay: 0,
    imageOpacityDuration: 0.38,
    labelDelay: 0.04,
    labelDuration: 0.32,
    headlineDelay: 0.08,
    headlineDuration: 0.38,
    contentGroupDelay: 0.12,
    contentGroupDuration: 0.36,
    actionsGroupDelay: 0.16,
    actionsGroupDuration: 0.36,
  },
  closingDesktop: {
    separatorDelay: 0,
    separatorDuration: 0.65,
    labelDelay: 0.05,
    labelDuration: 0.35,
    phrase1Delay: 0.1,
    phrase1Duration: 0.75,
    phrase2Delay: 0.22,
    phrase2Duration: 0.75,
    descriptionDelay: 0.34,
    descriptionDuration: 0.5,
    actionsDelay: 0.48,
    actionsDuration: 0.45,
  },
  closingMobile: {
    separatorDelay: 0,
    separatorDuration: 0.4,
    labelDelay: 0.04,
    labelDuration: 0.3,
    phrase1Delay: 0.08,
    phrase1Duration: 0.38,
    phrase2Delay: 0.12,
    phrase2Duration: 0.38,
    descriptionDelay: 0.16,
    descriptionDuration: 0.36,
    actionsDelay: 0.2,
    actionsDuration: 0.36,
  },
} as const;

export const ATLAS_INVIEW_OPTIONS = {
  once: true,
  amount: 0.12,
  margin: '-72px 0px -48px 0px',
} as const;

export const CLOSING_INVIEW_OPTIONS = {
  once: true,
  amount: 0.15,
  margin: '-64px 0px -40px 0px',
} as const;

/**
 * True only on desktop-width viewports (`>= 1024px`) with hover-capable fine pointers.
 * Disables clip-path curtains, settling scale, asymmetric column delays, and hover zoom on touch/mobile.
 */
export function useIndustryDesktopMotion(): boolean {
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

export function getAtlasCurtainVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  isPriority: boolean;
  baseDelay: number;
}): Variants {
  const { isDesktop, immediate, isPriority, baseDelay } = options;

  if (immediate) {
    return {
      hidden: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
      visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)', transition: { duration: 0 } },
    };
  }

  if (!isDesktop) {
    if (isPriority) {
      return {
        hidden: { opacity: 1 },
        visible: { opacity: 1, transition: { duration: 0 } },
      };
    }

    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          duration: ATLAS_TIMING.mobile.imageOpacityDuration,
          ease: ATLAS_EASE,
        },
      },
    };
  }

  // Priority above-the-fold photograph stays predominantly painted on frame 0 so LCP is never blocked.
  if (isPriority) {
    return {
      hidden: { clipPath: 'inset(0 0 18% 0)', opacity: 1 },
      visible: {
        clipPath: 'inset(0 0 0% 0)',
        opacity: 1,
        transition: {
          duration: ATLAS_TIMING.desktop.priorityCurtainDuration,
          delay: baseDelay,
          ease: ATLAS_EASE,
        },
      },
    };
  }

  return {
    hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 1 },
    visible: {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      transition: {
        duration: ATLAS_TIMING.desktop.curtainDuration,
        delay: baseDelay + ATLAS_TIMING.desktop.curtainDelay,
        ease: ATLAS_EASE,
      },
    },
  };
}

export function getAtlasSettleVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  isPriority: boolean;
  baseDelay: number;
}): Variants {
  const { isDesktop, immediate, isPriority, baseDelay } = options;

  if (immediate || !isDesktop) {
    return {
      hidden: { scale: 1 },
      visible: { scale: 1, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { scale: isPriority ? 1.025 : 1.035 },
    visible: {
      scale: 1,
      transition: {
        duration: isPriority
          ? ATLAS_TIMING.desktop.prioritySettleDuration
          : ATLAS_TIMING.desktop.settleDuration,
        delay: baseDelay + ATLAS_TIMING.desktop.settleDelay,
        ease: ATLAS_EASE,
      },
    },
  };
}

export function getMaskedHeadlineVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  delay: number;
  duration: number;
}): Variants {
  const { isDesktop, immediate, delay, duration } = options;

  if (immediate) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  if (!isDesktop) {
    return {
      hidden: { opacity: 0, y: 7 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration,
          delay,
          ease: ATLAS_EASE,
        },
      },
    };
  }

  return {
    hidden: { y: '105%' },
    visible: {
      y: '0%',
      transition: {
        duration,
        delay,
        ease: ATLAS_EASE,
      },
    },
  };
}

export function getContentGroupVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  delay: number;
  duration: number;
  desktopDistance?: number;
  mobileDistance?: number;
}): Variants {
  const {
    isDesktop,
    immediate,
    delay,
    duration,
    desktopDistance = 9,
    mobileDistance = 5,
  } = options;

  if (immediate) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 0, y: isDesktop ? desktopDistance : mobileDistance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: ATLAS_EASE,
      },
    },
  };
}

export function getClosingSeparatorVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
}): Variants {
  const { isDesktop, immediate } = options;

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
        duration: isDesktop
          ? ATLAS_TIMING.closingDesktop.separatorDuration
          : ATLAS_TIMING.closingMobile.separatorDuration,
        delay: isDesktop
          ? ATLAS_TIMING.closingDesktop.separatorDelay
          : ATLAS_TIMING.closingMobile.separatorDelay,
        ease: ATLAS_EASE,
      },
    },
  };
}
