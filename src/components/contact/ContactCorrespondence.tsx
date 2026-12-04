import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTACT_FINE_POINTER_ARROW_HOVER,
  CONTACT_INVIEW_OPTIONS,
  CONTACT_TIMING,
  getContactSettleVariants,
  useContactMotionTier,
  useContactReducedMotion,
} from './contactMotion';

export const ContactCorrespondence: React.FC = () => {
  const reducedMotion = useContactReducedMotion();
  const motionTier = useContactMotionTier();
  const isMobile = motionTier === 'mobile';

  const labelVariants = getContactSettleVariants({
    staticMode: reducedMotion,
    y: CONTACT_TIMING.correspondence.labelY,
    duration: isMobile
      ? CONTACT_TIMING.correspondence.labelDurationMobile
      : CONTACT_TIMING.correspondence.labelDurationDesktop,
  });

  const locationVariants = getContactSettleVariants({
    staticMode: reducedMotion,
    y: isMobile
      ? CONTACT_TIMING.correspondence.locationYMobile
      : CONTACT_TIMING.correspondence.locationYDesktop,
    duration: isMobile
      ? CONTACT_TIMING.correspondence.locationDurationMobile
      : CONTACT_TIMING.correspondence.locationDurationDesktop,
  });

  const supportingVariants = getContactSettleVariants({
    staticMode: reducedMotion,
    y: CONTACT_TIMING.correspondence.supportingY,
    duration: isMobile
      ? CONTACT_TIMING.correspondence.supportingDurationMobile
      : CONTACT_TIMING.correspondence.supportingDurationDesktop,
  });

  return (
    <aside
      aria-label="Direct correspondence and location"
      className="lg:col-span-4 space-y-10 sm:space-y-12 lg:pt-2"
    >
      {/* Direct Email Group */}
      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={CONTACT_INVIEW_OPTIONS}
      >
        <motion.p
          variants={labelVariants}
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]"
        >
          DIRECT CORRESPONDENCE
        </motion.p>
        <h2
          className="mt-3 font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.375rem,2vw,1.875rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Prefer email?
        </h2>
        <div className="mt-3">
          <a
            href="mailto:info@bwise.lk"
            className="group inline-flex min-h-[44px] max-w-full items-baseline gap-2 font-bold tracking-[-0.02em] leading-tight text-[clamp(1.5rem,2.4vw,2.375rem)] text-[#B45309] underline decoration-[#DED4C4] underline-offset-4 break-all sm:break-words transition-colors duration-200 hover:text-[#292524] hover:decoration-[#292524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span>info@bwise.lk</span>
            <ArrowUpRight
              aria-hidden="true"
              className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#79543A] group-hover:text-[#292524] ${CONTACT_FINE_POINTER_ARROW_HOVER}`}
            />
          </a>
        </div>
      </motion.div>

      {/* Company Location Group */}
      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={CONTACT_INVIEW_OPTIONS}
        className="pt-8 sm:pt-10 border-t border-[#DED4C4]"
      >
        <motion.p
          variants={labelVariants}
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#79543A]"
        >
          OUR ROOTS
        </motion.p>
        <motion.h3
          variants={locationVariants}
          className="mt-3 font-bold tracking-[-0.025em] leading-[1.1] text-[#292524] text-[clamp(1.75rem,2.8vw,2.625rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Jaffna, Sri Lanka.
        </motion.h3>
        <motion.p
          variants={supportingVariants}
          className="mt-3 text-base sm:text-lg leading-relaxed text-[#57534E]"
        >
          Working locally and worldwide.
        </motion.p>
      </motion.div>
    </aside>
  );
};
