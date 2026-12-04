import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion, type Variants } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

/**
 * The Career in Focus — Editorial Recruitment Motion System (Careers Page Only)
 *
 * Distinct from:
 * - Services (`editorialMotion.ts`): horizontal alternating clip-path image curtains
 * - Industries (`industryMotion.ts`): vertical clip-path curtains + masked headline rises
 * - About Us (`aboutMotion.ts`): panoramic scale settling + opposing Documentary Diptych translations
 *
 * Careers emphasizes immediate recruitment readability (`opacity: 1` for all critical text and
 * interactive links), a uniform-direction 3-frame Career Filmstrip focus sequence, independent
 * growth-statement emphasis, fine-pointer-only diagonal arrow micro-interactions, lightweight
 * mobile simplification, keyboard focus-reveal safety, and explicit static reduced-motion fallback.
 */

export type CareersMotionTier = 'desktop' | 'tablet' | 'mobile';

export const CAREERS_EASE = EASE;

export const CAREERS_INVIEW_OPTIONS = {
  once: true,
  amount: 0.15,
  margin: '-48px 0px -32px 0px',
} as const;

export const CAREERS_ROW_INVIEW_OPTIONS = {
  once: true,
  amount: 0.25,
} as const;

export const CAREERS_TIMING = {
  opening: {
    phrase2Y: 6,
    phrase2Duration: 0.45,
    descriptionY: 4,
    descriptionDuration: 0.4,
  },
  brief: {
    eligibilityY: 6,
    eligibilityDuration: 0.4,
    qualificationsY: 8,
    qualificationsDuration: 0.45,
    requirementsY: 4,
    requirementsDuration: 0.35,
  },
  cultureIntro: {
    headingYDesktop: 8,
    headingYTablet: 6,
    headingYMobile: 4,
    headingDurationDesktop: 0.6,
    headingDurationTablet: 0.42,
    headingDurationMobile: 0.35,
    descriptionYDesktop: 5,
    descriptionYCompact: 4,
    descriptionDurationDesktop: 0.45,
    descriptionDurationCompact: 0.36,
    descriptionDelayDesktop: 0.08,
  },
  filmstrip: {
    yDesktop: 12,
    yTablet: 8,
    yMobile: 5,
    opacityDesktop: 0.72,
    opacityTablet: 0.78,
    opacityMobile: 0.85,
    durationDesktop: 0.65,
    durationTablet: 0.48,
    durationMobile: 0.36,
    staggerDesktop: 0.1,
    staggerTablet: 0.06,
  },
  growthStatement: {
    headingYDesktop: 8,
    headingYTablet: 6,
    headingYMobile: 4,
    headingDurationDesktop: 0.55,
    headingDurationTablet: 0.42,
    headingDurationMobile: 0.35,
    descriptionY: 4,
    descriptionOpacityDesktop: 0.82,
    descriptionDurationDesktop: 0.4,
    descriptionDurationMobile: 0.32,
    descriptionDelayDesktop: 0.07,
  },
  closing: {
    labelY: 4,
    labelDurationDesktop: 0.35,
    labelDurationMobile: 0.3,
    headingYDesktop: 10,
    headingYTablet: 6,
    headingYMobile: 5,
    headingDelayDesktop: 0.05,
    headingDelayTablet: 0.03,
    headingDurationDesktop: 0.55,
    headingDurationTablet: 0.42,
    headingDurationMobile: 0.35,
    descriptionYDesktop: 6,
    descriptionYMobile: 4,
    descriptionDelayDesktop: 0.15,
    descriptionDelayTablet: 0.06,
    descriptionDurationDesktop: 0.4,
    descriptionDurationMobile: 0.32,
    socialY: 6,
    socialStartDesktop: 0.2,
    socialStepDesktop: 0.08,
    socialStartTablet: 0.08,
    socialStepTablet: 0.05,
    socialDurationDesktop: 0.42,
    socialDurationTablet: 0.34,
    socialDurationMobile: 0.3,
    signatureY: 4,
    signatureDelayDesktop: 0.4,
    signatureDelayTablet: 0.18,
    signatureDurationDesktop: 0.4,
    signatureDurationMobile: 0.3,
  },
} as const;

/**
 * Fine-pointer-only diagonal arrow micro-interaction (`2.5px, -2.5px`, `200ms`).
 * Automatically disabled on touch-only devices and under `prefers-reduced-motion`.
 */
export const FINE_POINTER_ARROW_HOVER =
  'transition-[color,transform] duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2.5px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2.5px] motion-reduce:transition-none';

export function useCareersReducedMotion(): boolean {
  return Boolean(useReducedMotion());
}

export function useCareersMotionTier(): CareersMotionTier {
  const getTier = (): CareersMotionTier => {
    if (typeof window === 'undefined' || !window.matchMedia) return 'mobile';
    if (window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) {
      return 'desktop';
    }
    if (window.matchMedia('(min-width: 768px)').matches) {
      return 'tablet';
    }
    return 'mobile';
  };

  const [tier, setTier] = useState<CareersMotionTier>(getTier);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const desktopMql = window.matchMedia(
      '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
    );
    const tabletMql = window.matchMedia('(min-width: 768px)');
    const update = () => setTier(getTier());
    update();
    desktopMql.addEventListener('change', update);
    tabletMql.addEventListener('change', update);
    return () => {
      desktopMql.removeEventListener('change', update);
      tabletMql.removeEventListener('change', update);
    };
  }, []);

  return tier;
}

export function useCareersFilmstripHorizontal(): boolean {
  const query = '(min-width: 768px)';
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
 * Ensures keyboard focus immediately reveals an animated region with zero delay.
 */
export function useFocusReveal(): {
  revealedByFocus: boolean;
  handleFocusCapture: () => void;
} {
  const [revealedByFocus, setRevealedByFocus] = useState(false);
  const handleFocusCapture = useCallback(() => {
    setRevealedByFocus(true);
  }, []);
  return { revealedByFocus, handleFocusCapture };
}

export function getSettleVariants(options: {
  staticMode: boolean;
  y: number;
  duration: number;
  delay?: number;
  initialOpacity?: number;
}): Variants {
  const { staticMode, y, duration, delay = 0, initialOpacity = 1 } = options;

  if (staticMode) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: initialOpacity, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: CAREERS_EASE },
    },
  };
}

export function getFilmstripFrameVariants(options: {
  staticMode: boolean;
  tier: CareersMotionTier;
  index: number;
  coordinated: boolean;
  keepInitialOpaque: boolean;
}): Variants {
  const { staticMode, tier, index, coordinated, keepInitialOpaque } = options;

  if (staticMode) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  const y =
    tier === 'desktop'
      ? CAREERS_TIMING.filmstrip.yDesktop
      : tier === 'tablet'
        ? CAREERS_TIMING.filmstrip.yTablet
        : CAREERS_TIMING.filmstrip.yMobile;

  const duration =
    tier === 'desktop'
      ? CAREERS_TIMING.filmstrip.durationDesktop
      : tier === 'tablet'
        ? CAREERS_TIMING.filmstrip.durationTablet
        : CAREERS_TIMING.filmstrip.durationMobile;

  const delay = coordinated
    ? index *
      (tier === 'desktop'
        ? CAREERS_TIMING.filmstrip.staggerDesktop
        : CAREERS_TIMING.filmstrip.staggerTablet)
    : 0;

  const initialOpacity = keepInitialOpaque
    ? 1
    : tier === 'desktop'
      ? CAREERS_TIMING.filmstrip.opacityDesktop
      : tier === 'tablet'
        ? CAREERS_TIMING.filmstrip.opacityTablet
        : CAREERS_TIMING.filmstrip.opacityMobile;

  return {
    hidden: { opacity: initialOpacity, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: CAREERS_EASE },
    },
  };
}
