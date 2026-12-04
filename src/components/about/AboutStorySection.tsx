import React, { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import {
  ABOUT_INVIEW_OPTIONS,
  ABOUT_TIMING,
  getEditorialRiseVariants,
  useAboutDesktopMotion,
} from './aboutMotion';

export const AboutStorySection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useAboutDesktopMotion();
  const isImmediate = Boolean(prefersReducedMotion);

  const headingRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, ABOUT_INVIEW_OPTIONS);
  const descriptionInView = useInView(descriptionRef, ABOUT_INVIEW_OPTIONS);
  const photoInView = useInView(photoRef, ABOUT_INVIEW_OPTIONS);

  const headingVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 12,
        mobileY: 6,
        durationDesktop: ABOUT_TIMING.whoWeAre.headingDuration,
      }),
    [isDesktop, isImmediate]
  );

  const descriptionVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 7,
        mobileY: 5,
        delay: ABOUT_TIMING.whoWeAre.descriptionDelay,
        durationDesktop: ABOUT_TIMING.whoWeAre.descriptionDuration,
      }),
    [isDesktop, isImmediate]
  );

  const photoVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 14,
        mobileY: 6,
        durationDesktop: ABOUT_TIMING.whoWeAre.photoDurationDesktop,
        durationMobile: ABOUT_TIMING.whoWeAre.photoDurationMobile,
      }),
    [isDesktop, isImmediate]
  );

  return (
    <section
      aria-labelledby="about-who-we-are-heading"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10"
    >
      <div className="border-t border-[#DED4C4] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-24">
        <motion.div
          ref={headingRef}
          variants={headingVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={isImmediate || headingInView ? 'visible' : 'hidden'}
        >
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            WHO WE ARE
          </p>

          <h2
            id="about-who-we-are-heading"
            className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] text-[#292524] text-[clamp(2.125rem,5vw,4.5rem)] max-w-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Technology meets creativity.
          </h2>
        </motion.div>

        <div ref={descriptionRef} className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12">
          <motion.div
            variants={descriptionVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={isImmediate || descriptionInView ? 'visible' : 'hidden'}
            className="lg:col-start-6 lg:col-span-7 space-y-4"
          >
            <p className="text-lg sm:text-xl lg:text-[1.375rem] font-semibold leading-snug text-[#292524]">
              Bwise is a software development and digital marketing agency based in Jaffna, Sri Lanka.
            </p>
            <p className="text-base sm:text-lg lg:text-[1.125rem] leading-relaxed text-[#57534E]">
              We turn business ideas into thoughtful digital experiences through engineering, design and marketing.
            </p>
          </motion.div>
        </div>

        <motion.div
          ref={photoRef}
          variants={photoVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={isImmediate || photoInView ? 'visible' : 'hidden'}
          className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-end"
        >
          <div className="lg:col-span-10 overflow-hidden rounded-[4px] border border-[#DED4C4]/70 bg-[#1C1917]">
            <div className="aspect-[16/10] md:aspect-[16/9] w-full overflow-hidden">
              <img
                src={assetUrl('/assets/pages/about/story/collaborative-work.webp')}
                alt="Two colleagues collaborating with a laptop and notebook at a wooden table in a naturally lit workspace."
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs sm:text-[0.8125rem] font-medium tracking-[0.04em] text-[#57534E] leading-relaxed">
              Technology. Creativity. Collaboration.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
