import { useReducedMotion } from 'framer-motion';

export const CAPABILITY_EASE = [0.22, 1, 0.36, 1] as const;

export const CAPABILITY_TIMING = {
  /** Coordinated CSS panel expansion/contraction duration in ms (550-650ms). */
  panelExpandMs: 600,
  /** Division track transition duration in seconds (200-300ms). */
  divisionChangeSec: 0.24,
  /** Expanded panel supporting-text settle duration in seconds (250-350ms). */
  contentSettleSec: 0.3,
  /** Service destination arrow micro-interaction in ms (180-220ms). */
  arrowMs: 200,
  /** Division photographic entrance duration in seconds (350-450ms). */
  photoEntranceSec: 0.4,
  /** Desktop fine-pointer hover-intent delay in ms (120-180ms). */
  hoverIntentMs: 150,
} as const;

export const CAPABILITY_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function useCapabilityReducedMotion(): boolean {
  return Boolean(useReducedMotion());
}
