import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';
import { assetUrl } from '../../utils/assets';

interface CountryItem {
  readonly name: string;
  readonly countryCode: 'LK' | 'GB' | 'AE';
  readonly flagPath: string;
  readonly flagWidth: number;
  readonly flagHeight: number;
}

interface AchievementEntry {
  readonly id: string;
  readonly value: string;
  readonly accessibleValue: string;
  readonly label: string;
  readonly supportingLine: string;
}

const COUNTRIES_SERVED: readonly CountryItem[] = [
  {
    name: 'Sri Lanka',
    countryCode: 'LK',
    flagPath: '/assets/flags/lk.svg',
    flagWidth: 48,
    flagHeight: 24,
  },
  {
    name: 'United Kingdom',
    countryCode: 'GB',
    flagPath: '/assets/flags/gb.svg',
    flagWidth: 48,
    flagHeight: 24,
  },
  {
    name: 'United Arab Emirates',
    countryCode: 'AE',
    flagPath: '/assets/flags/ae.svg',
    flagWidth: 48,
    flagHeight: 24,
  },
];

const ACHIEVEMENT_LEDGER: readonly AchievementEntry[] = [
  {
    id: 'projects-delivered',
    value: '95+',
    accessibleValue: '95 plus',
    label: 'Projects successfully delivered',
    supportingLine: 'Turning ideas into digital solutions.',
  },
  {
    id: 'trusted-clients',
    value: '80+',
    accessibleValue: '80 plus',
    label: 'Trusted clients',
    supportingLine: 'Building lasting relationships.',
  },
  {
    id: 'complete-solutions',
    value: '360°',
    accessibleValue: '360-degree',
    label: 'Complete digital solutions',
    supportingLine: 'Technology. Creativity. Strategy.',
  },
];

function useIsCompactViewport(): boolean {
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(max-width: 767px)');
    const handleChange = () => setIsCompact(media.matches);
    handleChange();
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  return isCompact;
}

export const AgencyImpactSection: React.FC = () => {
  const reduceMotion = Boolean(useReducedMotion());
  const isCompact = useIsCompactViewport();

  const introRef = useRef<HTMLDivElement>(null);
  const reachRef = useRef<HTMLDivElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  const introInView = useInView(introRef, { once: true, amount: 0.15 });
  const reachInView = useInView(reachRef, { once: true, amount: 0.15 });
  const ledgerInView = useInView(ledgerRef, { once: true, amount: 0.15 });

  const headingOffset = isCompact ? 4 : 8;
  const countryStatementOffset = isCompact ? 5 : 10;
  const countryNameOffset = isCompact ? 3 : 4;
  const achievementOffset = isCompact ? 4 : 7;

  return (
    <section
      id="global-impact-ledger"
      aria-labelledby="agency-impact-heading"
      className="bg-[#F5F1E8] border-b border-[#DED4C4] py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* =====================================================================
            LAYER 01 — EDITORIAL INTRODUCTION
           ===================================================================== */}
        <div ref={introRef} className="max-w-4xl">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            OUR REACH. OUR IMPACT.
          </p>
          <motion.h2
            id="agency-impact-heading"
            initial={reduceMotion ? false : { y: headingOffset }}
            animate={
              reduceMotion || introInView ? { y: 0 } : { y: headingOffset }
            }
            transition={{
              duration: reduceMotion ? 0 : isCompact ? 0.45 : 0.6,
              ease: EASE,
            }}
            className="mt-3.5 sm:mt-4 font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.125rem,4.4vw,4.375rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-[#292524]">Rooted locally.</span>
            <span className="block text-[#B45309]">Reaching globally.</span>
          </motion.h2>
        </div>

        {/* =====================================================================
            LAYER 02 — INTERNATIONAL REACH (5:7 ASYMMETRIC EDITORIAL GRID)
           ===================================================================== */}
        <div
          ref={reachRef}
          className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-end"
        >
          {/* Oversized 03 Countries Statement */}
          <motion.div
            initial={reduceMotion ? false : { y: countryStatementOffset }}
            animate={
              reduceMotion || reachInView
                ? { y: 0 }
                : { y: countryStatementOffset }
            }
            transition={{
              duration: reduceMotion ? 0 : isCompact ? 0.48 : 0.65,
              ease: EASE,
            }}
            className="md:col-span-5"
          >
            <p
              className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 gap-y-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="sr-only">3 countries</span>
              <span
                aria-hidden="true"
                className="font-bold tracking-[-0.04em] leading-[0.88] text-[#B45309] tabular-nums text-[clamp(5rem,10vw,9.5rem)]"
              >
                03
              </span>
              <span
                aria-hidden="true"
                className="font-bold tracking-[-0.025em] leading-none text-[#292524] text-[clamp(1.75rem,3vw,2.75rem)]"
              >
                Countries
              </span>
            </p>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-[#57534E]">
              Trusted beyond borders.
            </p>
          </motion.div>

          {/* Full Country-Name Directory (Informational List with Official Flags) */}
          <div className="md:col-span-7">
            <ul
              aria-label="Countries served"
              className="divide-y divide-[#DED4C4] border-y border-[#DED4C4]"
            >
              {COUNTRIES_SERVED.map((country, idx) => (
                <motion.li
                  key={country.countryCode}
                  initial={reduceMotion ? false : { y: countryNameOffset }}
                  animate={
                    reduceMotion || reachInView
                      ? { y: 0 }
                      : { y: countryNameOffset }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : isCompact ? 0.35 : 0.4,
                    delay: reduceMotion || isCompact ? 0 : idx * 0.07,
                    ease: EASE,
                  }}
                  className="py-4 sm:py-5 flex items-center gap-3 md:gap-4 font-semibold tracking-[-0.02em] leading-snug text-[#292524] text-[clamp(1.25rem,2.3vw,2.125rem)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <img
                    src={assetUrl(country.flagPath)}
                    alt=""
                    width={country.flagWidth}
                    height={country.flagHeight}
                    decoding="async"
                    className="w-8 md:w-10 lg:w-12 h-auto shrink-0 rounded-[2px] object-contain"
                  />
                  <span>{country.name}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* =====================================================================
            LAYER 03 — OPEN THREE-METRIC ACHIEVEMENT LEDGER
           ===================================================================== */}
        <div ref={ledgerRef} className="mt-12 sm:mt-16 lg:mt-20">
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={
              reduceMotion || ledgerInView ? { scaleX: 1 } : { scaleX: 0 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.65,
              ease: EASE,
            }}
            className="h-px w-full bg-[#DED4C4] origin-left"
          />

          <div className="pt-9 sm:pt-12 grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-x-10 lg:gap-x-14">
            {ACHIEVEMENT_LEDGER.map((item, idx) => (
              <div key={item.id} className="min-w-0">
                <motion.p
                  initial={reduceMotion ? false : { y: achievementOffset }}
                  animate={
                    reduceMotion || ledgerInView
                      ? { y: 0 }
                      : { y: achievementOffset }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : isCompact ? 0.45 : 0.55,
                    delay: reduceMotion ? 0 : idx * (isCompact ? 0.04 : 0.08),
                    ease: EASE,
                  }}
                  className="font-bold tracking-[-0.035em] leading-[1.0] text-[#B45309] tabular-nums text-[clamp(2.75rem,5.5vw,5.25rem)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <span className="sr-only">{item.accessibleValue}</span>
                  <span aria-hidden="true">{item.value}</span>
                </motion.p>

                <h3 className="mt-3 text-[1.0625rem] sm:text-[1.1875rem] font-semibold tracking-[-0.01em] leading-snug text-[#292524]">
                  {item.label}
                </h3>

                <p className="mt-1.5 text-sm sm:text-[0.9375rem] leading-relaxed text-[#57534E]">
                  {item.supportingLine}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
