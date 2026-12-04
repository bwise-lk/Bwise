import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_CAREER_SOCIALS } from '../../data/careersData';
import {
  CAREERS_INVIEW_OPTIONS,
  CAREERS_TIMING,
  FINE_POINTER_ARROW_HOVER,
  getSettleVariants,
  useCareersMotionTier,
  useCareersReducedMotion,
  useFocusReveal,
} from './careersMotion';

export const CareerClosingSection: React.FC = () => {
  const reducedMotion = useCareersReducedMotion();
  const motionTier = useCareersMotionTier();
  const { revealedByFocus: headlineFocused, handleFocusCapture: onHeadlineFocus } =
    useFocusReveal();
  const { revealedByFocus: bodyFocused, handleFocusCapture: onBodyFocus } = useFocusReveal();

  const staticHeadline = reducedMotion || headlineFocused;
  const staticBody = reducedMotion || bodyFocused;

  const labelVariants = getSettleVariants({
    staticMode: staticHeadline,
    y: CAREERS_TIMING.closing.labelY,
    duration:
      motionTier === 'mobile'
        ? CAREERS_TIMING.closing.labelDurationMobile
        : CAREERS_TIMING.closing.labelDurationDesktop,
  });

  const headingVariants = getSettleVariants({
    staticMode: staticHeadline,
    y:
      motionTier === 'desktop'
        ? CAREERS_TIMING.closing.headingYDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.closing.headingYTablet
          : CAREERS_TIMING.closing.headingYMobile,
    duration:
      motionTier === 'desktop'
        ? CAREERS_TIMING.closing.headingDurationDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.closing.headingDurationTablet
          : CAREERS_TIMING.closing.headingDurationMobile,
    delay:
      motionTier === 'desktop'
        ? CAREERS_TIMING.closing.headingDelayDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.closing.headingDelayTablet
          : 0,
  });

  const descriptionVariants = getSettleVariants({
    staticMode: staticBody,
    y:
      motionTier === 'mobile'
        ? CAREERS_TIMING.closing.descriptionYMobile
        : CAREERS_TIMING.closing.descriptionYDesktop,
    duration:
      motionTier === 'mobile'
        ? CAREERS_TIMING.closing.descriptionDurationMobile
        : CAREERS_TIMING.closing.descriptionDurationDesktop,
    delay:
      motionTier === 'desktop'
        ? CAREERS_TIMING.closing.descriptionDelayDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.closing.descriptionDelayTablet
          : 0,
  });

  const signatureVariants = getSettleVariants({
    staticMode: staticBody,
    y: CAREERS_TIMING.closing.signatureY,
    duration:
      motionTier === 'mobile'
        ? CAREERS_TIMING.closing.signatureDurationMobile
        : CAREERS_TIMING.closing.signatureDurationDesktop,
    delay:
      motionTier === 'desktop'
        ? CAREERS_TIMING.closing.signatureDelayDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.closing.signatureDelayTablet
          : 0,
  });

  return (
    <section
      aria-labelledby="career-closing-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 border-t border-[#DED4C4] relative z-10"
    >
      {/* Part A — Editorial Headline (Independently Eligible) */}
      <motion.div
        className="max-w-5xl"
        initial={staticHeadline ? false : 'hidden'}
        animate={headlineFocused ? 'visible' : undefined}
        whileInView="visible"
        viewport={CAREERS_INVIEW_OPTIONS}
        onFocusCapture={onHeadlineFocus}
      >
        <motion.p
          variants={labelVariants}
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]"
        >
          YOUR JOURNEY WITH BWISE
        </motion.p>
        <motion.h2
          id="career-closing-heading"
          variants={headingVariants}
          className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2.375rem,6.2vw,6rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="block text-[#292524]">Your next chapter</span>
          <span className="block text-[#B45309]">starts here.</span>
        </motion.h2>
      </motion.div>

      {/* Part B — Asymmetric Editorial Body (Independently Eligible, Focus-Safe) */}
      <motion.div
        className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-10 lg:gap-y-8"
        initial={staticBody ? false : 'hidden'}
        animate={bodyFocused ? 'visible' : undefined}
        whileInView="visible"
        viewport={CAREERS_INVIEW_OPTIONS}
        onFocusCapture={onBodyFocus}
      >
        <motion.p
          variants={descriptionVariants}
          className="lg:col-span-5 lg:col-start-1 lg:row-start-1 text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E] max-w-md"
        >
          Stay connected with Bwise for future career opportunities and recruitment updates.
        </motion.p>

        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#79543A]">
            FOLLOW OUR JOURNEY
          </p>

          <nav aria-label="Bwise official social channels" className="mt-5 sm:mt-6">
            <ul className="m-0 p-0 list-none border-t border-[#DED4C4]">
              {OFFICIAL_CAREER_SOCIALS.map((soc, index) => {
                const rowDelay =
                  motionTier === 'desktop'
                    ? CAREERS_TIMING.closing.socialStartDesktop +
                      index * CAREERS_TIMING.closing.socialStepDesktop
                    : motionTier === 'tablet'
                      ? CAREERS_TIMING.closing.socialStartTablet +
                        index * CAREERS_TIMING.closing.socialStepTablet
                      : 0;

                const rowDuration =
                  motionTier === 'desktop'
                    ? CAREERS_TIMING.closing.socialDurationDesktop
                    : motionTier === 'tablet'
                      ? CAREERS_TIMING.closing.socialDurationTablet
                      : CAREERS_TIMING.closing.socialDurationMobile;

                const rowVariants = getSettleVariants({
                  staticMode: staticBody,
                  y: CAREERS_TIMING.closing.socialY,
                  duration: rowDuration,
                  delay: rowDelay,
                });

                return (
                  <motion.li
                    key={soc.name}
                    variants={rowVariants}
                    className="border-b border-[#DED4C4]"
                  >
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${soc.name} (opens in a new tab)`}
                      className="group flex min-h-[56px] items-center justify-between gap-4 py-4 sm:py-5 text-[#292524] transition-colors duration-200 hover:text-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
                    >
                      <span
                        className="font-bold tracking-[-0.02em] leading-tight text-[clamp(1.5rem,2.4vw,2.25rem)] underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 group-hover:decoration-[#B45309]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {soc.name}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className={`w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[#57534E] group-hover:text-[#B45309] ${FINE_POINTER_ARROW_HOVER}`}
                      />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>
        </div>

        <motion.p
          variants={signatureVariants}
          className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end text-sm sm:text-base font-medium text-[#79543A]"
        >
          From Jaffna, Sri Lanka. Connected worldwide.
        </motion.p>
      </motion.div>
    </section>
  );
};
