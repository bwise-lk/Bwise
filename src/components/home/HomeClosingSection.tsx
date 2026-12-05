import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE } from '../motion/ScrollReveal';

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

export const HomeClosingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const reduceMotion = Boolean(useReducedMotion());
  const isCompact = useIsCompactViewport();
  const staticText = reduceMotion || isCompact;

  const handleReturnToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    });

    // For keyboard activation (detail === 0), move focus cleanly to the top hero heading
    // without introducing any permanent extra tab stop or modifying the hero component.
    if (e.detail === 0 && typeof document !== 'undefined') {
      const heroHeading = document.querySelector<HTMLElement>('h1');
      if (heroHeading) {
        const hadTabIndex = heroHeading.hasAttribute('tabindex');
        if (!hadTabIndex) {
          heroHeading.setAttribute('tabindex', '-1');
          heroHeading.addEventListener(
            'blur',
            () => {
              heroHeading.removeAttribute('tabindex');
            },
            { once: true }
          );
        }
        heroHeading.focus({ preventScroll: true });
      }
    }
  };

  return (
    <section
      id="home-closing-invitation"
      ref={sectionRef}
      aria-labelledby="home-closing-heading"
      className="bg-[#FFFCF7] text-[#292524] py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Asymmetric 7:5 Editorial Invitation Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left: Editorial Label & Oversized Headline */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-[0.8125rem] font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              LET&apos;S BUILD SOMETHING TOGETHER
            </p>
            <motion.h2
              id="home-closing-heading"
              initial={staticText ? false : { y: 8 }}
              animate={staticText || isInView ? { y: 0 } : { y: 8 }}
              transition={{
                duration: staticText ? 0 : 0.52,
                delay: staticText ? 0 : 0.08,
                ease: EASE,
              }}
              className="mt-5 sm:mt-6 font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.25rem,5.2vw,5.25rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block text-[#292524]">Your next idea.</span>
              <span className="block text-[#B45309]">Our shared ambition.</span>
            </motion.h2>
          </div>

          {/* Right: Supporting Statement & Primary Consultation Link */}
          <div className="lg:col-span-5 lg:pb-1">
            <motion.p
              initial={staticText ? false : { y: 6 }}
              animate={staticText || isInView ? { y: 0 } : { y: 6 }}
              transition={{
                duration: staticText ? 0 : 0.49,
                delay: staticText ? 0 : 0.16,
                ease: EASE,
              }}
              className="text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-md"
            >
              Bring your vision to life with technology, creativity and strategy.
            </motion.p>

            <div className="mt-6 sm:mt-7">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-[52px] px-7 py-3.5 rounded-[4px] bg-[#292524] hover:bg-[#1C1917] text-[#FAF8F5] text-sm sm:text-base font-semibold tracking-[-0.01em] transition-colors duration-200 motion-reduce:transition-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFCF7]"
              >
                <span>Schedule a Consultation</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#FFB800] transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2.5px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2.5px]"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Lower Structural Separator (Animation A — The Foundation) */}
        <div
          aria-hidden="true"
          className="relative mt-11 sm:mt-14 h-px w-full bg-[#DED4C4]/50 overflow-hidden"
        >
          <motion.div
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion || isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{
              duration: reduceMotion ? 0 : isCompact ? 0.32 : 0.4,
              ease: EASE,
            }}
            className="h-full w-full bg-[#DED4C4] origin-left"
          />
        </div>

        {/* Understated Secondary Action — Return to Top Hive */}
        <div className="pt-5 sm:pt-7 flex items-center justify-start lg:justify-end">
          <button
            type="button"
            onClick={handleReturnToTop}
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#79543A] hover:text-[#292524] transition-colors duration-200 motion-reduce:transition-none cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFCF7] rounded-[2px]"
          >
            <span className="underline-offset-4 group-hover:underline">
              Return to Top Hive
            </span>
            <ArrowUp
              aria-hidden="true"
              className="w-4 h-4 text-[#B45309] transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
