import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CAREER_FILMSTRIP_FRAMES,
  CAREER_GROWTH_STATEMENTS,
} from '../../data/careersData';
import { CareerFilmstrip } from './CareerFilmstrip';
import {
  CAREERS_INVIEW_OPTIONS,
  CAREERS_ROW_INVIEW_OPTIONS,
  CAREERS_TIMING,
  FINE_POINTER_ARROW_HOVER,
  getSettleVariants,
  useCareersMotionTier,
  useCareersReducedMotion,
} from './careersMotion';

export interface CareerCultureSectionProps {
  hasActiveRoles: boolean;
}

export const CareerCultureSection: React.FC<CareerCultureSectionProps> = ({
  hasActiveRoles,
}) => {
  const reducedMotion = useCareersReducedMotion();
  const motionTier = useCareersMotionTier();

  const introHeadingVariants = getSettleVariants({
    staticMode: reducedMotion,
    y:
      motionTier === 'desktop'
        ? CAREERS_TIMING.cultureIntro.headingYDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.cultureIntro.headingYTablet
          : CAREERS_TIMING.cultureIntro.headingYMobile,
    duration:
      motionTier === 'desktop'
        ? CAREERS_TIMING.cultureIntro.headingDurationDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.cultureIntro.headingDurationTablet
          : CAREERS_TIMING.cultureIntro.headingDurationMobile,
  });

  const introDescriptionVariants = getSettleVariants({
    staticMode: reducedMotion,
    y:
      motionTier === 'desktop'
        ? CAREERS_TIMING.cultureIntro.descriptionYDesktop
        : CAREERS_TIMING.cultureIntro.descriptionYCompact,
    duration:
      motionTier === 'desktop'
        ? CAREERS_TIMING.cultureIntro.descriptionDurationDesktop
        : CAREERS_TIMING.cultureIntro.descriptionDurationCompact,
    delay: motionTier === 'desktop' ? CAREERS_TIMING.cultureIntro.descriptionDelayDesktop : 0,
  });

  const statementHeadingVariants = getSettleVariants({
    staticMode: reducedMotion,
    y:
      motionTier === 'desktop'
        ? CAREERS_TIMING.growthStatement.headingYDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.growthStatement.headingYTablet
          : CAREERS_TIMING.growthStatement.headingYMobile,
    duration:
      motionTier === 'desktop'
        ? CAREERS_TIMING.growthStatement.headingDurationDesktop
        : motionTier === 'tablet'
          ? CAREERS_TIMING.growthStatement.headingDurationTablet
          : CAREERS_TIMING.growthStatement.headingDurationMobile,
  });

  const statementDescriptionVariants = getSettleVariants({
    staticMode: reducedMotion,
    y: CAREERS_TIMING.growthStatement.descriptionY,
    duration:
      motionTier === 'mobile'
        ? CAREERS_TIMING.growthStatement.descriptionDurationMobile
        : CAREERS_TIMING.growthStatement.descriptionDurationDesktop,
    delay:
      motionTier === 'desktop' ? CAREERS_TIMING.growthStatement.descriptionDelayDesktop : 0,
    initialOpacity:
      motionTier === 'mobile' ? 1 : CAREERS_TIMING.growthStatement.descriptionOpacityDesktop,
  });

  return (
    <section
      aria-labelledby="career-culture-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 lg:pb-20 border-t border-[#DED4C4] relative z-10"
    >
      {/* Editorial Culture Introduction */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={CAREERS_INVIEW_OPTIONS}
      >
        <motion.div variants={introHeadingVariants} className="lg:col-span-7">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            GROW WITH US
          </p>
          <h2
            id="career-culture-heading"
            className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.05] text-[clamp(2.125rem,5vw,4.75rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-[#292524]">Build Your Career</span>
            <span className="block text-[#B45309]">With Bwise.</span>
          </h2>
        </motion.div>

        <motion.p
          variants={introDescriptionVariants}
          className="lg:col-span-5 lg:pb-2 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-xl"
        >
          Develop your skills through meaningful work, continuous learning and creative collaboration.
        </motion.p>
      </motion.div>

      {/* Continuous Three-Photograph Documentary Filmstrip */}
      <CareerFilmstrip
        frames={CAREER_FILMSTRIP_FRAMES}
        prioritizeFirstFrame={!hasActiveRoles}
      />

      {/* Three Expressive Open Editorial Growth Statements (Independently Eligible Groups) */}
      <div className="mt-12 sm:mt-16 lg:mt-20 border-t border-[#DED4C4]">
        {CAREER_GROWTH_STATEMENTS.map((statement) => (
          <motion.div
            key={statement.id}
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={CAREERS_ROW_INVIEW_OPTIONS}
            className="py-7 sm:py-9 lg:py-11 border-b border-[#DED4C4] grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-8 lg:items-baseline"
          >
            <motion.h3
              variants={statementHeadingVariants}
              className={`lg:col-span-7 font-bold tracking-[-0.025em] leading-[1.1] text-[clamp(1.75rem,3.2vw,3rem)] ${
                statement.accent === 'amber' ? 'text-[#B45309]' : 'text-[#292524]'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {statement.heading}
            </motion.h3>
            <motion.p
              variants={statementDescriptionVariants}
              className="lg:col-span-5 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E]"
            >
              {statement.description}
            </motion.p>
          </motion.div>
        ))}
      </div>

      {/* Restrained Native Navigation Action back to Recruitment Opportunities */}
      <div className="mt-10 sm:mt-12">
        <a
          href="#open-positions"
          className="group inline-flex min-h-[44px] items-center gap-2 text-base sm:text-lg font-semibold text-[#292524] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
        >
          <span>{hasActiveRoles ? 'View Open Roles' : 'View Opportunities'}</span>
          <ArrowUpRight
            aria-hidden="true"
            className={`w-4 h-4 text-[#57534E] group-hover:text-[#B45309] ${FINE_POINTER_ARROW_HOVER}`}
          />
        </a>
      </div>
    </section>
  );
};
