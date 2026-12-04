import { useEffect, useState } from 'react';
import type { Variants } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

/**
 * The Bwise Story in Motion — Documentary Motion System (About Us Page Only)
 *
 * Deliberately distinct from:
 * - Services (`editorialMotion.ts`): horizontal alternating clip-path image curtains
 * - Industries (`industryMotion.ts`): vertical top-to-bottom clip-path curtains + masked headline rises
 *
 * About Us uses zero clip-path curtains and zero full-height text masks:
 * - Immediate-opacity opening typography + panoramic camera-like settling (`1.035` -> `1`)
 * - Independent documentary entrances for Who We Are, each Philosophy statement, and each Global Address market
 * - Opposing Documentary Diptych settling (`+24px` -> `0` / `-16px` -> `0`) on desktop fine-pointer devices only
 * - Whole-phrase Bwise Invitation closing choreography + independent hairline dividers
 * - Lightweight mobile simplification + explicit static `prefers-reduced-motion` fallback
 */

export const ABOUT_EASE = EASE;

export const ABOUT_INVIEW_OPTIONS = {
  once: true,
  amount: 0.15,
  margin: '-64px 0px -40px 0px',
} as const;

export const ABOUT_TIMING = {
  opening: {
    phrase2DelayDesktop: 0.1,
    phrase2DurationDesktop: 0.65,
    phrase2DelayMobile: 0.04,
    phrase2DurationMobile: 0.38,
    supportingDelayDesktop: 0.14,
    supportingDurationDesktop: 0.48,
    panoramicDurationDesktop: 1.2,
  },
  whoWeAre: {
    headingDuration: 0.65,
    descriptionDelay: 0.08,
    descriptionDuration: 0.48,
    photoDurationDesktop: 0.8,
    photoDurationMobile: 0.38,
  },
  philosophy: {
    separatorDuration: 0.55,
    headingDuration: 0.65,
    supportingDelay: 0.08,
    supportingDuration: 0.45,
  },
  globalAddress: {
    separatorDuration: 0.55,
    marketDurationDesktop: 0.48,
    marketDurationMobile: 0.36,
    marketStepDesktop: 0.08,
  },
  diptych: {
    creativeDurationDesktop: 0.85,
    engineeringDurationDesktop: 0.95,
    engineeringDelayDesktop: 0.1,
    mobileDuration: 0.38,
    headingDuration: 0.62,
    supportingDuration: 0.48,
    expertiseDuration: 0.45,
  },
  closingDesktop: {
    separatorDelay: 0,
    separatorDuration: 0.6,
    labelDelay: 0,
    labelDuration: 0.35,
    phrase1Delay: 0.08,
    phrase1Duration: 0.65,
    phrase2Delay: 0.18,
    phrase2Duration: 0.65,
    descriptionDelay: 0.28,
    descriptionDuration: 0.45,
    actionsDelay: 0.32,
    actionsDuration: 0.4,
    signatureDelay: 0.12,
    signatureDuration: 0.5,
  },
  closingMobile: {
    separatorDelay: 0,
    separatorDuration: 0.4,
    labelDelay: 0,
    labelDuration: 0.3,
    phrase1Delay: 0.04,
    phrase1Duration: 0.38,
    phrase2Delay: 0.08,
    phrase2Duration: 0.38,
    descriptionDelay: 0.12,
    descriptionDuration: 0.36,
    actionsDelay: 0.16,
    actionsDuration: 0.36,
    signatureDelay: 0.06,
    signatureDuration: 0.38,
  },
} as const;

/**
 * True only on desktop-width viewports (`>= 1024px`) with hover-capable fine pointers.
 * Disables panoramic scale settling, opposing diptych translations, and desktop staggers on touch/mobile.
 */
export function useAboutDesktopMotion(): boolean {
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

/**
 * Opening typography stays at `opacity: 1` from frame 0 so initial hero content is never hidden.
 */
export function getOpeningSettleVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  desktopY: number;
  mobileY: number;
  delay: number;
  duration: number;
}): Variants {
  const { isDesktop, immediate, desktopY, mobileY, delay, duration } = options;

  if (immediate) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 1, y: isDesktop ? desktopY : mobileY },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: ABOUT_EASE },
    },
  };
}

/**
 * Jaffna Roots panoramic camera-like settling (`1.035 -> 1`, `opacity: 1`).
 * Disabled on mobile and reduced-motion.
 */
export function getPanoramicSettleVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
}): Variants {
  const { isDesktop, immediate } = options;

  if (immediate || !isDesktop) {
    return {
      hidden: { opacity: 1, scale: 1 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 1, scale: 1.035 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: ABOUT_TIMING.opening.panoramicDurationDesktop,
        ease: ABOUT_EASE,
      },
    },
  };
}

/**
 * Whole-statement documentary rise (`opacity: 0 -> 1`, subtle `y` settling, zero clipping masks).
 */
export function getEditorialRiseVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  desktopY?: number;
  mobileY?: number;
  delay?: number;
  durationDesktop?: number;
  durationMobile?: number;
}): Variants {
  const {
    isDesktop,
    immediate,
    desktopY = 12,
    mobileY = 6,
    delay = 0,
    durationDesktop = 0.6,
    durationMobile = 0.38,
  } = options;

  if (immediate) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 0, y: isDesktop ? desktopY : mobileY },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: isDesktop ? durationDesktop : durationMobile,
        delay: isDesktop ? delay : Math.min(delay, 0.08),
        ease: ABOUT_EASE,
      },
    },
  };
}

/**
 * Documentary Diptych signature opposing choreography on desktop (`+24px -> 0` vs `-16px -> 0`).
 * Simplifies to a gentle `7px -> 0` upward entrance when stacked on tablet/mobile.
 */
export function getDiptychPhotoVariants(options: {
  role: 'creative' | 'engineering';
  isDesktop: boolean;
  immediate: boolean;
}): Variants {
  const { role, isDesktop, immediate } = options;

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
          duration: ABOUT_TIMING.diptych.mobileDuration,
          ease: ABOUT_EASE,
        },
      },
    };
  }

  if (role === 'creative') {
    return {
      hidden: { opacity: 0, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: ABOUT_TIMING.diptych.creativeDurationDesktop,
          ease: ABOUT_EASE,
        },
      },
    };
  }

  return {
    hidden: { opacity: 0, y: -16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: ABOUT_TIMING.diptych.engineeringDurationDesktop,
        delay: ABOUT_TIMING.diptych.engineeringDelayDesktop,
        ease: ABOUT_EASE,
      },
    },
  };
}

/**
 * Independent hairline divider (`scaleX: 0 -> 1`, origin-left — never scales container content).
 */
export function getHairlineVariants(options: {
  isDesktop: boolean;
  immediate: boolean;
  delay?: number;
  durationDesktop?: number;
  durationMobile?: number;
}): Variants {
  const {
    isDesktop,
    immediate,
    delay = 0,
    durationDesktop = 0.55,
    durationMobile = 0.38,
  } = options;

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
        duration: isDesktop ? durationDesktop : durationMobile,
        delay: isDesktop ? delay : 0,
        ease: ABOUT_EASE,
      },
    },
  };
}
