import React, { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ABOUT_INVIEW_OPTIONS,
  ABOUT_TIMING,
  getEditorialRiseVariants,
  getHairlineVariants,
  useAboutDesktopMotion,
} from './aboutMotion';

interface PhilosophyStatement {
  id: string;
  heading: string;
  description: string;
  accent?: boolean;
  offsetClassName: string;
}

const PHILOSOPHY_STATEMENTS: readonly PhilosophyStatement[] = [
  {
    id: 'understand-deeply',
    heading: 'Understand deeply.',
    description: 'Every meaningful solution starts with understanding your business.',
    offsetClassName: 'lg:col-span-9',
  },
  {
    id: 'create-thoughtfully',
    heading: 'Create thoughtfully.',
    description: 'We combine creative thinking with practical technology.',
    offsetClassName: 'lg:col-start-3 lg:col-span-9',
  },
  {
    id: 'build-wisely',
    heading: 'Build wisely.',
    description: 'We focus on quality, simplicity and lasting value.',
    accent: true,
    offsetClassName: 'lg:col-span-9',
  },
];

interface PhilosophyStatementBlockProps {
  item: PhilosophyStatement;
  showDivider: boolean;
  isDesktop: boolean;
  isImmediate: boolean;
}

const PhilosophyStatementBlock: React.FC<PhilosophyStatementBlockProps> = ({
  item,
  showDivider,
  isDesktop,
  isImmediate,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, ABOUT_INVIEW_OPTIONS);
  const animateState = isImmediate || inView ? 'visible' : 'hidden';

  const dividerVariants = useMemo(
    () =>
      getHairlineVariants({
        isDesktop,
        immediate: isImmediate,
        durationDesktop: ABOUT_TIMING.philosophy.separatorDuration,
      }),
    [isDesktop, isImmediate]
  );

  const headingVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 12,
        mobileY: 6,
        durationDesktop: ABOUT_TIMING.philosophy.headingDuration,
      }),
    [isDesktop, isImmediate]
  );

  const supportingVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 6,
        mobileY: 4,
        delay: ABOUT_TIMING.philosophy.supportingDelay,
        durationDesktop: ABOUT_TIMING.philosophy.supportingDuration,
      }),
    [isDesktop, isImmediate]
  );

  return (
    <div ref={ref}>
      {showDivider && (
        <motion.div
          aria-hidden="true"
          variants={dividerVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={animateState}
          className="h-px w-full bg-[#DED4C4]/75 origin-left mb-10 sm:mb-14 lg:mb-16"
        />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className={item.offsetClassName}>
          <motion.h3
            variants={headingVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={animateState}
            className={`font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.05] text-[clamp(2.125rem,5.5vw,5.25rem)] ${
              item.accent ? 'text-[#B45309]' : 'text-[#292524]'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item.heading}
          </motion.h3>
          <motion.p
            variants={supportingVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={animateState}
            className="mt-3 sm:mt-4 text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E] max-w-xl"
          >
            {item.description}
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export const AboutPhilosophySection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useAboutDesktopMotion();
  const isImmediate = Boolean(prefersReducedMotion);

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, ABOUT_INVIEW_OPTIONS);

  const headerVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 10,
        mobileY: 5,
        durationDesktop: 0.55,
      }),
    [isDesktop, isImmediate]
  );

  return (
    <section
      aria-labelledby="about-philosophy-heading"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10"
    >
      <div className="border-t border-[#DED4C4] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-24">
        <motion.div
          ref={headerRef}
          variants={headerVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={isImmediate || headerInView ? 'visible' : 'hidden'}
        >
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            OUR PHILOSOPHY
          </p>

          <h2
            id="about-philosophy-heading"
            className="mt-3 sm:mt-4 text-lg sm:text-xl lg:text-2xl font-semibold text-[#57534E] max-w-2xl"
          >
            Good work begins with the right thinking.
          </h2>
        </motion.div>

        <div className="mt-12 sm:mt-16 lg:mt-20 space-y-10 sm:space-y-14 lg:space-y-16">
          {PHILOSOPHY_STATEMENTS.map((item, idx) => (
            <PhilosophyStatementBlock
              key={item.id}
              item={item}
              showDivider={idx > 0}
              isDesktop={isDesktop}
              isImmediate={isImmediate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
