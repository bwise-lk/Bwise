import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ABOUT_INVIEW_OPTIONS,
  ABOUT_TIMING,
  getEditorialRiseVariants,
  getHairlineVariants,
  useAboutDesktopMotion,
} from './aboutMotion';

export interface AboutClosingSectionProps {
  onStartProject: () => void;
}

const OFFICIAL_SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/bwiselk/',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61592147020833',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/bwise.lk/?hl=en',
  },
] as const;

export const AboutClosingSection: React.FC<AboutClosingSectionProps> = ({
  onStartProject,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useAboutDesktopMotion();
  const [forceVisible, setForceVisible] = useState(false);

  const partARef = useRef<HTMLDivElement>(null);
  const partBRef = useRef<HTMLDivElement>(null);

  const partAInView = useInView(partARef, ABOUT_INVIEW_OPTIONS);
  const partBInView = useInView(partBRef, ABOUT_INVIEW_OPTIONS);

  const isImmediate = Boolean(prefersReducedMotion || forceVisible);
  const partAState = isImmediate || partAInView ? 'visible' : 'hidden';
  const partBState = isImmediate || partBInView ? 'visible' : 'hidden';

  const timing = isDesktop ? ABOUT_TIMING.closingDesktop : ABOUT_TIMING.closingMobile;

  const topSeparatorVariants = useMemo(
    () =>
      getHairlineVariants({
        isDesktop,
        immediate: isImmediate,
        delay: timing.separatorDelay,
        durationDesktop: ABOUT_TIMING.closingDesktop.separatorDuration,
        durationMobile: ABOUT_TIMING.closingMobile.separatorDuration,
      }),
    [isDesktop, isImmediate, timing.separatorDelay]
  );

  const labelVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 6,
        mobileY: 4,
        delay: timing.labelDelay,
        durationDesktop: ABOUT_TIMING.closingDesktop.labelDuration,
        durationMobile: ABOUT_TIMING.closingMobile.labelDuration,
      }),
    [isDesktop, isImmediate, timing.labelDelay]
  );

  const phrase1Variants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 12,
        mobileY: 6,
        delay: timing.phrase1Delay,
        durationDesktop: ABOUT_TIMING.closingDesktop.phrase1Duration,
        durationMobile: ABOUT_TIMING.closingMobile.phrase1Duration,
      }),
    [isDesktop, isImmediate, timing.phrase1Delay]
  );

  const phrase2Variants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 12,
        mobileY: 6,
        delay: timing.phrase2Delay,
        durationDesktop: ABOUT_TIMING.closingDesktop.phrase2Duration,
        durationMobile: ABOUT_TIMING.closingMobile.phrase2Duration,
      }),
    [isDesktop, isImmediate, timing.phrase2Delay]
  );

  const descriptionVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 8,
        mobileY: 5,
        delay: timing.descriptionDelay,
        durationDesktop: ABOUT_TIMING.closingDesktop.descriptionDuration,
        durationMobile: ABOUT_TIMING.closingMobile.descriptionDuration,
      }),
    [isDesktop, isImmediate, timing.descriptionDelay]
  );

  const actionsVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 8,
        mobileY: 5,
        delay: timing.actionsDelay,
        durationDesktop: ABOUT_TIMING.closingDesktop.actionsDuration,
        durationMobile: ABOUT_TIMING.closingMobile.actionsDuration,
      }),
    [isDesktop, isImmediate, timing.actionsDelay]
  );

  const midSeparatorVariants = useMemo(
    () =>
      getHairlineVariants({
        isDesktop,
        immediate: isImmediate,
        durationDesktop: 0.55,
        durationMobile: 0.38,
      }),
    [isDesktop, isImmediate]
  );

  const signatureVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 10,
        mobileY: 5,
        delay: timing.signatureDelay,
        durationDesktop: ABOUT_TIMING.closingDesktop.signatureDuration,
        durationMobile: ABOUT_TIMING.closingMobile.signatureDuration,
      }),
    [isDesktop, isImmediate, timing.signatureDelay]
  );

  return (
    <section
      aria-labelledby="about-closing-heading"
      onFocusCapture={() => setForceVisible(true)}
      className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10"
    >
      {/* Independent Top Hairline Separator */}
      <motion.div
        aria-hidden="true"
        variants={topSeparatorVariants}
        initial={isImmediate ? 'visible' : 'hidden'}
        animate={partAState}
        className="h-px w-full bg-[#DED4C4] origin-left"
      />

      <div className="pt-16 sm:pt-20 lg:pt-24 pb-4 sm:pb-8 lg:pb-12">
        {/* PART A — EDITORIAL INVITATION */}
        <div ref={partARef}>
          <motion.p
            variants={labelVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={partAState}
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]"
          >
            LET&apos;S CONNECT
          </motion.p>

          <h2
            id="about-closing-heading"
            className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.03] sm:leading-[1.02] text-[clamp(2.375rem,6.5vw,6.25rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <motion.span
              variants={phrase1Variants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={partAState}
              className="block text-[#292524]"
            >
              Good things
            </motion.span>
            <motion.span
              variants={phrase2Variants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={partAState}
              className="block text-[#B45309]"
            >
              grow together.
            </motion.span>
          </h2>

          <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start lg:items-end">
            <motion.div
              variants={descriptionVariants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={partAState}
              className="lg:col-span-7"
            >
              <p className="text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E] max-w-xl">
                Wherever your business is, let&apos;s create something meaningful together.
              </p>
            </motion.div>

            <motion.div
              variants={actionsVariants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={partAState}
              className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex min-h-[48px] items-center gap-2.5 text-lg sm:text-xl lg:text-[1.375rem] font-semibold text-[#B45309] border-b border-[#B45309]/50 pb-1 transition-colors duration-200 hover:text-[#292524] hover:border-[#292524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px] cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-5 h-5 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px] motion-reduce:transition-none"
                />
              </button>

              <Link
                to="/services?category=software-solutions#software-solutions"
                className="group inline-flex min-h-[48px] items-center gap-2 text-base sm:text-lg font-semibold text-[#292524] border-b border-[#DED4C4] pb-1 transition-colors duration-200 hover:text-[#B45309] hover:border-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#57534E] transition-all duration-200 group-hover:text-[#B45309] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2px] motion-reduce:transition-none"
                />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* PART B — CONTACT SIGNATURE (Independently Eligible) */}
        <div ref={partBRef} className="mt-14 sm:mt-16 lg:mt-20">
          <motion.div
            aria-hidden="true"
            variants={midSeparatorVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={partBState}
            className="h-px w-full bg-[#DED4C4]/80 origin-left"
          />

          <motion.div
            variants={signatureVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={partBState}
            className="pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Local Identity Signature */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#57534E]">
                OUR ROOTS
              </p>
              <h3
                className="mt-2.5 font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.5rem,2.4vw,2.125rem)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Jaffna, Sri Lanka
              </h3>
              <p className="mt-1.5 text-base sm:text-lg text-[#57534E]">
                Working worldwide.
              </p>
            </div>

            {/* Official Social Connections */}
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#57534E]">
                STAY CONNECTED
              </p>
              <div className="mt-3 flex flex-wrap items-center lg:justify-end gap-x-7 gap-y-2">
                {OFFICIAL_SOCIALS.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${soc.name} (opens in a new tab)`}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-base sm:text-lg font-semibold text-[#292524] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
                  >
                    <span>{soc.name}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-4 h-4 text-[#57534E] transition-all duration-200 group-hover:text-[#B45309] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2px] motion-reduce:transition-none"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
