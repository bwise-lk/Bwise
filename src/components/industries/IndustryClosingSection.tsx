import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ATLAS_TIMING,
  CLOSING_INVIEW_OPTIONS,
  getClosingSeparatorVariants,
  getContentGroupVariants,
  getMaskedHeadlineVariants,
  useIndustryDesktopMotion,
} from './industryMotion';

export interface IndustryClosingSectionProps {
  onStartProject: () => void;
}

export const IndustryClosingSection: React.FC<IndustryClosingSectionProps> = ({
  onStartProject,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIndustryDesktopMotion();
  const [forceVisible, setForceVisible] = useState(false);

  const isInView = useInView(sectionRef, CLOSING_INVIEW_OPTIONS);
  const isImmediate = Boolean(prefersReducedMotion || forceVisible);
  const animateState = isImmediate || isInView ? 'visible' : 'hidden';

  const timing = isDesktop ? ATLAS_TIMING.closingDesktop : ATLAS_TIMING.closingMobile;

  const separatorVariants = useMemo(
    () => getClosingSeparatorVariants({ isDesktop, immediate: isImmediate }),
    [isDesktop, isImmediate]
  );

  const labelVariants = useMemo(
    () =>
      getContentGroupVariants({
        isDesktop,
        immediate: isImmediate,
        delay: timing.labelDelay,
        duration: timing.labelDuration,
        desktopDistance: 6,
        mobileDistance: 4,
      }),
    [isDesktop, isImmediate, timing.labelDelay, timing.labelDuration]
  );

  const phrase1Variants = useMemo(
    () =>
      getMaskedHeadlineVariants({
        isDesktop,
        immediate: isImmediate,
        delay: timing.phrase1Delay,
        duration: timing.phrase1Duration,
      }),
    [isDesktop, isImmediate, timing.phrase1Delay, timing.phrase1Duration]
  );

  const phrase2Variants = useMemo(
    () =>
      getMaskedHeadlineVariants({
        isDesktop,
        immediate: isImmediate,
        delay: timing.phrase2Delay,
        duration: timing.phrase2Duration,
      }),
    [isDesktop, isImmediate, timing.phrase2Delay, timing.phrase2Duration]
  );

  const descriptionVariants = useMemo(
    () =>
      getContentGroupVariants({
        isDesktop,
        immediate: isImmediate,
        delay: timing.descriptionDelay,
        duration: timing.descriptionDuration,
        desktopDistance: 9,
        mobileDistance: 5,
      }),
    [isDesktop, isImmediate, timing.descriptionDelay, timing.descriptionDuration]
  );

  const actionsVariants = useMemo(
    () =>
      getContentGroupVariants({
        isDesktop,
        immediate: isImmediate,
        delay: timing.actionsDelay,
        duration: timing.actionsDuration,
        desktopDistance: 8,
        mobileDistance: 4,
      }),
    [isDesktop, isImmediate, timing.actionsDelay, timing.actionsDuration]
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="industries-closing-heading"
      onFocusCapture={() => setForceVisible(true)}
      className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10"
    >
      {/* Independent Hairline Separator (scaleX only — does not scale the section) */}
      <motion.div
        aria-hidden="true"
        variants={separatorVariants}
        initial={isImmediate ? 'visible' : 'hidden'}
        animate={animateState}
        className="h-px w-full bg-[#DED4C4] origin-left"
      />

      <div className="pt-14 sm:pt-20 lg:pt-24 pb-4 sm:pb-8 lg:pb-12">
        <motion.p
          variants={labelVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={animateState}
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]"
        >
          YOUR INDUSTRY. OUR EXPERTISE.
        </motion.p>

        <h2
          id="industries-closing-heading"
          className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.08] sm:leading-[1.06] text-[clamp(2.25rem,5.5vw,5.25rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <motion.span
              variants={phrase1Variants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={animateState}
              className="block text-[#1C1917]"
            >
              Different challenges.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <motion.span
              variants={phrase2Variants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={animateState}
              className="block text-[#B45309]"
            >
              One digital partner.
            </motion.span>
          </span>
        </h2>

        <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start lg:items-end">
          <motion.div
            variants={descriptionVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={animateState}
            className="lg:col-span-7"
          >
            <p className="text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E] max-w-xl">
              We bring strategy, technology and creativity together to build solutions around your business.
            </p>
          </motion.div>

          <motion.div
            variants={actionsVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={animateState}
            className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex min-h-[48px] items-center gap-2.5 text-base sm:text-lg lg:text-[1.25rem] font-semibold text-[#B45309] border-b border-[#B45309]/45 pb-1 transition-colors duration-200 hover:text-[#1C1917] hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px] cursor-pointer"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowRight
                aria-hidden="true"
                className="w-5 h-5 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px] motion-reduce:transition-none"
              />
            </button>

            <Link
              to="/portfolio"
              className="group inline-flex min-h-[48px] items-center gap-2 text-base sm:text-lg lg:text-[1.125rem] font-semibold text-[#1C1917] border-b border-[#DED4C4] pb-1 transition-colors duration-200 hover:text-[#B45309] hover:border-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight
                aria-hidden="true"
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#57534E] transition-all duration-200 group-hover:text-[#B45309] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2px] motion-reduce:transition-none"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
