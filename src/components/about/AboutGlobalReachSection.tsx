import React, { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ABOUT_INVIEW_OPTIONS,
  ABOUT_TIMING,
  getEditorialRiseVariants,
  getHairlineVariants,
  useAboutDesktopMotion,
} from './aboutMotion';

interface CompanyBase {
  readonly label: string;
  readonly location: string;
  readonly summary: string;
}

interface ServiceMarketEntry {
  readonly name: string;
  readonly globalOrder: number;
  readonly accent?: boolean;
}

interface ServiceMarketGroup {
  readonly id: 'nationwide' | 'international';
  readonly label: string;
  readonly markets: readonly ServiceMarketEntry[];
}

const COMPANY_BASE: CompanyBase = {
  label: 'OUR ROOTS',
  location: 'Jaffna, Sri Lanka',
  summary:
    'Based in Jaffna, Sri Lanka, we work with businesses across the island and around the world.',
};

const SERVICE_MARKET_GROUPS: readonly ServiceMarketGroup[] = [
  {
    id: 'nationwide',
    label: 'NATIONWIDE REACH',
    markets: [{ name: 'Sri Lanka', globalOrder: 0 }],
  },
  {
    id: 'international',
    label: 'INTERNATIONAL REACH',
    markets: [
      { name: 'United Kingdom', globalOrder: 1 },
      { name: 'United Arab Emirates', globalOrder: 2 },
      { name: 'And beyond.', globalOrder: 3, accent: true },
    ],
  },
];

interface MarketItemRowProps {
  market: ServiceMarketEntry;
  showDivider: boolean;
  isDesktop: boolean;
  isImmediate: boolean;
}

const MarketItemRow: React.FC<MarketItemRowProps> = ({
  market,
  showDivider,
  isDesktop,
  isImmediate,
}) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, ABOUT_INVIEW_OPTIONS);
  const animateState = isImmediate || inView ? 'visible' : 'hidden';

  const delay = isDesktop ? market.globalOrder * ABOUT_TIMING.globalAddress.marketStepDesktop : 0;

  const itemVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 8,
        mobileY: 5,
        delay,
        durationDesktop: ABOUT_TIMING.globalAddress.marketDurationDesktop,
        durationMobile: ABOUT_TIMING.globalAddress.marketDurationMobile,
      }),
    [isDesktop, isImmediate, delay]
  );

  const dividerVariants = useMemo(
    () =>
      getHairlineVariants({
        isDesktop,
        immediate: isImmediate,
        delay,
        durationDesktop: ABOUT_TIMING.globalAddress.separatorDuration,
      }),
    [isDesktop, isImmediate, delay]
  );

  return (
    <li ref={ref} className="first:pt-0 last:pb-0">
      {showDivider && (
        <motion.div
          aria-hidden="true"
          variants={dividerVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={animateState}
          className="h-px w-full bg-[#DED4C4]/60 origin-left"
        />
      )}
      <motion.span
        variants={itemVariants}
        initial={isImmediate ? 'visible' : 'hidden'}
        animate={animateState}
        className={`block py-3 sm:py-4 ${showDivider ? '' : 'pt-0'} font-bold tracking-[-0.025em] leading-[1.1] text-[clamp(1.75rem,4vw,3.75rem)] ${
          market.accent ? 'text-[#B45309]' : 'text-[#292524]'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {market.name}
      </motion.span>
    </li>
  );
};

export const AboutGlobalReachSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useAboutDesktopMotion();
  const isImmediate = Boolean(prefersReducedMotion);

  const headingRef = useRef<HTMLDivElement>(null);
  const localRef = useRef<HTMLDivElement>(null);
  const groupDividerRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, ABOUT_INVIEW_OPTIONS);
  const localInView = useInView(localRef, ABOUT_INVIEW_OPTIONS);
  const groupDividerInView = useInView(groupDividerRef, ABOUT_INVIEW_OPTIONS);

  const headingVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 12,
        mobileY: 6,
        durationDesktop: 0.65,
      }),
    [isDesktop, isImmediate]
  );

  const localVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 10,
        mobileY: 5,
        delay: 0.05,
        durationDesktop: 0.55,
      }),
    [isDesktop, isImmediate]
  );

  const groupDividerVariants = useMemo(
    () =>
      getHairlineVariants({
        isDesktop,
        immediate: isImmediate,
        durationDesktop: ABOUT_TIMING.globalAddress.separatorDuration,
      }),
    [isDesktop, isImmediate]
  );

  return (
    <section
      aria-labelledby="about-global-reach-heading"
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
            LOCAL ROOTS. GLOBAL REACH.
          </p>

          <h2
            id="about-global-reach-heading"
            className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.05] text-[clamp(2.25rem,5.5vw,5.25rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-[#292524]">From here.</span>
            <span className="block text-[#B45309]">To everywhere.</span>
          </h2>
        </motion.div>

        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left: Company Base (Jaffna, Sri Lanka) */}
          <motion.div
            ref={localRef}
            variants={localVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={isImmediate || localInView ? 'visible' : 'hidden'}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
              {COMPANY_BASE.label}
            </p>
            <h3
              className="mt-3 font-bold tracking-[-0.025em] leading-[1.1] text-[#292524] text-[clamp(1.75rem,3.4vw,3.25rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {COMPANY_BASE.location}
            </h3>
            <p className="mt-5 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-md">
              {COMPANY_BASE.summary}
            </p>
          </motion.div>

          {/* Right: Non-Interactive Service Markets Typography */}
          <div className="lg:col-span-7 space-y-10 sm:space-y-12">
            {SERVICE_MARKET_GROUPS.map((group, groupIdx) => (
              <div key={group.id}>
                {groupIdx > 0 && (
                  <div ref={groupDividerRef} className="mb-10 sm:mb-12">
                    <motion.div
                      aria-hidden="true"
                      variants={groupDividerVariants}
                      initial={isImmediate ? 'visible' : 'hidden'}
                      animate={isImmediate || groupDividerInView ? 'visible' : 'hidden'}
                      className="h-px w-full bg-[#DED4C4]/80 origin-left"
                    />
                  </div>
                )}
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#57534E]">
                  {group.label}
                </p>
                <ul className="mt-4">
                  {group.markets.map((market, idx) => (
                    <MarketItemRow
                      key={market.name}
                      market={market}
                      showDivider={idx > 0}
                      isDesktop={isDesktop}
                      isImmediate={isImmediate}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
