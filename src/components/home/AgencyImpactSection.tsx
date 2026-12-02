import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

type CountryCode = 'LK' | 'UK' | 'UAE';

interface CountryItem {
  code: CountryCode;
  name: string;
}

const COUNTRIES: readonly CountryItem[] = [
  { code: 'LK', name: 'Sri Lanka' },
  { code: 'UK', name: 'UK' },
  { code: 'UAE', name: 'UAE' },
];

const CountryFlag: React.FC<{ code: CountryCode }> = ({ code }) => {
  switch (code) {
    case 'LK':
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          fill="none"
          aria-hidden="true"
          className="inline-block w-5 h-3.5 shrink-0 rounded-[1px] ring-1 ring-black/10"
        >
          <rect width="20" height="14" fill="#FFBE29" />
          <rect x="1" y="1" width="2.6" height="12" fill="#00534E" />
          <rect x="3.6" y="1" width="2.6" height="12" fill="#EB7400" />
          <rect x="7.2" y="1" width="11.8" height="12" fill="#8D153A" />
          {/* Simplified golden lion & bo-leaf corners */}
          <rect x="8" y="1.8" width="1" height="1" fill="#FFBE29" />
          <rect x="17.2" y="1.8" width="1" height="1" fill="#FFBE29" />
          <rect x="8" y="11.2" width="1" height="1" fill="#FFBE29" />
          <rect x="17.2" y="11.2" width="1" height="1" fill="#FFBE29" />
          <path
            d="M10.4 9.5H15.6V7.6L14.5 5.4H12.3L11.6 6.7H10.5L10.4 9.5Z"
            fill="#FFBE29"
          />
          <rect x="10" y="4.5" width="0.8" height="4" fill="#FFBE29" />
        </svg>
      );
    case 'UK':
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          fill="none"
          aria-hidden="true"
          className="inline-block w-5 h-3.5 shrink-0 rounded-[1px] ring-1 ring-black/10"
        >
          <rect width="20" height="14" fill="#012169" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" />
        </svg>
      );
    case 'UAE':
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          fill="none"
          aria-hidden="true"
          className="inline-block w-5 h-3.5 shrink-0 rounded-[1px] ring-1 ring-black/10"
        >
          <rect x="5" y="0" width="15" height="4.67" fill="#009739" />
          <rect x="5" y="4.67" width="15" height="4.67" fill="#FFFFFF" />
          <rect x="5" y="9.33" width="15" height="4.67" fill="#111111" />
          <rect x="0" y="0" width="5.2" height="14" fill="#EF3340" />
        </svg>
      );
  }
};

interface CountUpMetricProps {
  target: number;
  suffix: string;
  active: boolean;
  delayMs?: number;
  reduceMotion: boolean;
}

const CountUpMetric: React.FC<CountUpMetricProps> = ({
  target,
  suffix,
  active,
  delayMs = 0,
  reduceMotion,
}) => {
  // Default to the final value so the metric is always readable without JS animation
  // and immediately settled when prefers-reduced-motion is enabled.
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayValue(target);
      hasAnimatedRef.current = true;
      return;
    }

    if (!active || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    let startTime: number | null = null;
    const durationMs = 1050;

    setDisplayValue(0);

    const timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth cubic ease-out so the final numbers settle cleanly
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(eased * target));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(target);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, delayMs, reduceMotion, target]);

  return (
    <span aria-label={`${target}${suffix}`}>
      <span aria-hidden="true">
        {displayValue}
        {suffix}
      </span>
    </span>
  );
};

export const AgencyImpactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const reduceMotion = Boolean(useReducedMotion());

  const cardMotion = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
          transition: { duration: 0.6, delay: index * 0.08, ease: EASE },
        };

  const cardBaseClasses =
    'group relative bg-[#FFFCF7] rounded-[2px] p-7 sm:p-8 lg:p-9 text-left flex flex-col justify-start min-w-0';

  const highlightClasses =
    'font-bold tracking-[-0.03em] leading-[1.08] text-[#B45309] tabular-nums text-[clamp(2rem,2.6vw,2.75rem)]';

  const headingClasses =
    'mt-5 text-[1.0625rem] sm:text-[1.125rem] font-semibold tracking-[-0.01em] leading-snug text-[#1C1917]';

  const descriptionClasses = 'mt-2 text-sm leading-relaxed text-[#78716C]';

  return (
    <section
      ref={sectionRef}
      aria-labelledby="agency-impact-heading"
      className="bg-[#F5F1E8] border-y border-[#E6DFD1] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <h2 id="agency-impact-heading" className="sr-only">
          Our Impact and Global Reach
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[34fr_22fr_22fr_22fr] gap-4 sm:gap-5 lg:gap-6">
          {/* Card 1 — International Presence (34%) */}
          <motion.article className={cardBaseClasses} {...cardMotion(0)}>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-[#B45309]/20 overflow-hidden"
            >
              <div className="h-full w-full bg-[#B45309] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none" />
            </div>

            <p
              className={highlightClasses}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              3 Countries
            </p>

            <h3 className={headingClasses}>Trusted Beyond Borders</h3>

            <motion.p
              className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm leading-relaxed text-[#78716C]"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={
                reduceMotion || isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 6 }
              }
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
            >
              {COUNTRIES.map((country, idx) => (
                <React.Fragment key={country.code}>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#57534E]">
                    <CountryFlag code={country.code} />
                    <span>{country.name}</span>
                  </span>
                  {idx < COUNTRIES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-[#B45309]/50 select-none"
                    >
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </motion.p>
          </motion.article>

          {/* Card 2 — Project Achievements (22%) */}
          <motion.article className={cardBaseClasses} {...cardMotion(1)}>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-[#B45309]/20 overflow-hidden"
            >
              <div className="h-full w-full bg-[#B45309] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none" />
            </div>

            <p
              className={highlightClasses}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <CountUpMetric
                target={95}
                suffix="+"
                active={isInView}
                delayMs={120}
                reduceMotion={reduceMotion}
              />
            </p>

            <h3 className={headingClasses}>Projects Successfully Delivered</h3>
            <p className={descriptionClasses}>
              Turning ideas into impactful digital solutions.
            </p>
          </motion.article>

          {/* Card 3 — Client Trust (22%) */}
          <motion.article className={cardBaseClasses} {...cardMotion(2)}>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-[#B45309]/20 overflow-hidden"
            >
              <div className="h-full w-full bg-[#B45309] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none" />
            </div>

            <p
              className={highlightClasses}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <CountUpMetric
                target={80}
                suffix="+"
                active={isInView}
                delayMs={200}
                reduceMotion={reduceMotion}
              />
            </p>

            <h3 className={headingClasses}>Trusted Clients</h3>
            <p className={descriptionClasses}>
              Building lasting relationships through excellence.
            </p>
          </motion.article>

          {/* Card 4 — Company Capabilities (22%) */}
          <motion.article className={cardBaseClasses} {...cardMotion(3)}>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-[#B45309]/20 overflow-hidden"
            >
              <div className="h-full w-full bg-[#B45309] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none" />
            </div>

            <p
              className={highlightClasses}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <motion.span
                className="inline-block"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={
                  reduceMotion || isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
                }
                transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
              >
                360°
              </motion.span>
            </p>

            <h3 className={headingClasses}>Complete Digital Solutions</h3>
            <p className={descriptionClasses}>
              Connecting technology, creativity and business growth.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
