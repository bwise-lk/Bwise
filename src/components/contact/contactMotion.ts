import { useEffect, useState } from 'react';
import { useReducedMotion, type Variants } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

/**
 * The Living Correspondence — Editorial Motion System (Contact Page Only)
 *
 * Distinct from:
 * - Services (`editorialMotion.ts`): horizontal alternating clip-path curtains
 * - Industries (`industryMotion.ts`): vertical clip-path curtains + masked headline rises
 * - About Us (`aboutMotion.ts`): panoramic scale settling + opposing Documentary Diptych translations
 * - Careers (`careersMotion.ts`): sequential 3-frame Career Filmstrip focus + vertical social directory
 *
 * Contact emphasizes immediate form usability (`opacity: 1` for all functional content),
 * CSS-only Responsive Writing Line field-focus transitions, pure-opacity photographic light
 * settling (zero scale/translate/blur), non-blocking Personal Acknowledgement settling,
 * fine-pointer-only diagonal arrow hover, and explicit static `prefers-reduced-motion` fallback.
 */

export type ContactMotionTier = 'desktop' | 'tablet' | 'mobile';

export const CONTACT_EASE = EASE;

export const CONTACT_INVIEW_OPTIONS = {
  once: true,
  amount: 0.15,
  margin: '-40px 0px -24px 0px',
} as const;

export const CONTACT_TIMING = {
  opening: {
    phrase2Y: 6,
    phrase2Duration: 0.5,
    descriptionY: 4,
    descriptionDuration: 0.38,
  },
  correspondence: {
    labelY: 4,
    labelDurationDesktop: 0.35,
    labelDurationMobile: 0.3,
    locationYDesktop: 6,
    locationYMobile: 4,
    locationDurationDesktop: 0.45,
    locationDurationMobile: 0.32,
    supportingY: 4,
    supportingDurationDesktop: 0.35,
    supportingDurationMobile: 0.3,
  },
  photograph: {
    initialOpacity: 0.8,
    durationDesktop: 0.82,
    durationTablet: 0.6,
    durationMobile: 0.42,
  },
  acknowledgement: {
    yDesktop: 7,
    yMobile: 4,
    durationDesktop: 0.4,
    durationMobile: 0.32,
  },
  closing: {
    headingYDesktop: 7,
    headingYTablet: 5,
    headingYMobile: 4,
    headingDurationDesktop: 0.5,
    headingDurationTablet: 0.4,
    headingDurationMobile: 0.34,
    descriptionY: 4,
    descriptionDurationDesktop: 0.35,
    descriptionDurationMobile: 0.3,
  },
} as const;

/**
 * Fine-pointer-only diagonal arrow micro-interaction (`2.5px, -2.5px`, `200ms`).
 * Automatically disabled on touch-only devices, disabled controls, and reduced-motion.
 */
export const CONTACT_FINE_POINTER_ARROW_HOVER =
  'transition-[color,transform] duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2.5px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2.5px] group-disabled:translate-x-0 group-disabled:translate-y-0 motion-reduce:transition-none';

export function useContactReducedMotion(): boolean {
  return Boolean(useReducedMotion());
}

export function useContactMotionTier(): ContactMotionTier {
  const getTier = (): ContactMotionTier => {
    if (typeof window === 'undefined' || !window.matchMedia) return 'mobile';
    if (window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) {
      return 'desktop';
    }
    if (window.matchMedia('(min-width: 768px)').matches) {
      return 'tablet';
    }
    return 'mobile';
  };

  const [tier, setTier] = useState<ContactMotionTier>(getTier);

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

export function getContactSettleVariants(options: {
  staticMode: boolean;
  y: number;
  duration: number;
  delay?: number;
}): Variants {
  const { staticMode, y, duration, delay = 0 } = options;

  if (staticMode) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 1, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: CONTACT_EASE },
    },
  };
}

/**
 * Pure opacity light settling for The Conversation Table photograph (zero scale, translate, or blur).
 */
export function getPhotographicLightVariants(options: {
  staticMode: boolean;
  tier: ContactMotionTier;
}): Variants {
  const { staticMode, tier } = options;

  if (staticMode) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1, transition: { duration: 0 } },
    };
  }

  const duration =
    tier === 'desktop'
      ? CONTACT_TIMING.photograph.durationDesktop
      : tier === 'tablet'
        ? CONTACT_TIMING.photograph.durationTablet
        : CONTACT_TIMING.photograph.durationMobile;

  return {
    hidden: { opacity: CONTACT_TIMING.photograph.initialOpacity },
    visible: {
      opacity: 1,
      transition: { duration, ease: CONTACT_EASE },
    },
  };
}
