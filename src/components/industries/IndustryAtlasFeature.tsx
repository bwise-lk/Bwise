import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import type { IndustryAtlasItem } from '../../data/industryShowcaseContent';
import {
  ATLAS_INVIEW_OPTIONS,
  ATLAS_TIMING,
  getAtlasCurtainVariants,
  getAtlasSettleVariants,
  getContentGroupVariants,
  getMaskedHeadlineVariants,
  useIndustryDesktopMotion,
} from './industryMotion';

export interface IndustryAtlasFeatureProps {
  item: IndustryAtlasItem;
  aspectClassName: string;
  columnVariant: 'wide' | 'narrow';
  isPriority?: boolean;
  className?: string;
  onDiscussProject: () => void;
}

export const IndustryAtlasFeature: React.FC<IndustryAtlasFeatureProps> = ({
  item,
  aspectClassName,
  columnVariant,
  isPriority = false,
  className = '',
  onDiscussProject,
}) => {
  const articleRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIndustryDesktopMotion();

  const [forceVisible, setForceVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === `#${item.id}`;
  });
  const [hasSettled, setHasSettled] = useState<boolean>(() => Boolean(prefersReducedMotion));

  const isInView = useInView(articleRef, ATLAS_INVIEW_OPTIONS);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      if (window.location.hash === `#${item.id}`) {
        setForceVisible(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [item.id]);

  const isImmediate = Boolean(prefersReducedMotion || forceVisible);
  const animateState = isImmediate || isInView ? 'visible' : 'hidden';

  const baseDelay =
    isDesktop && !isImmediate && columnVariant === 'narrow'
      ? ATLAS_TIMING.desktop.narrowColumnDelay
      : 0;

  const curtainVariants = useMemo(
    () =>
      getAtlasCurtainVariants({
        isDesktop,
        immediate: isImmediate,
        isPriority,
        baseDelay,
      }),
    [isDesktop, isImmediate, isPriority, baseDelay]
  );

  const settleVariants = useMemo(
    () =>
      getAtlasSettleVariants({
        isDesktop,
        immediate: isImmediate,
        isPriority,
        baseDelay,
      }),
    [isDesktop, isImmediate, isPriority, baseDelay]
  );

  const labelVariants = useMemo(
    () =>
      getContentGroupVariants({
        isDesktop,
        immediate: isImmediate,
        delay: baseDelay + (isDesktop ? ATLAS_TIMING.desktop.labelDelay : ATLAS_TIMING.mobile.labelDelay),
        duration: isDesktop ? ATLAS_TIMING.desktop.labelDuration : ATLAS_TIMING.mobile.labelDuration,
        desktopDistance: 6,
        mobileDistance: 4,
      }),
    [isDesktop, isImmediate, baseDelay]
  );

  const headlineVariants = useMemo(
    () =>
      getMaskedHeadlineVariants({
        isDesktop,
        immediate: isImmediate,
        delay:
          baseDelay +
          (isDesktop ? ATLAS_TIMING.desktop.headlineDelay : ATLAS_TIMING.mobile.headlineDelay),
        duration: isDesktop
          ? ATLAS_TIMING.desktop.headlineDuration
          : ATLAS_TIMING.mobile.headlineDuration,
      }),
    [isDesktop, isImmediate, baseDelay]
  );

  const contentGroupVariants = useMemo(
    () =>
      getContentGroupVariants({
        isDesktop,
        immediate: isImmediate,
        delay:
          baseDelay +
          (isDesktop
            ? ATLAS_TIMING.desktop.contentGroupDelay
            : ATLAS_TIMING.mobile.contentGroupDelay),
        duration: isDesktop
          ? ATLAS_TIMING.desktop.contentGroupDuration
          : ATLAS_TIMING.mobile.contentGroupDuration,
        desktopDistance: 9,
        mobileDistance: 5,
      }),
    [isDesktop, isImmediate, baseDelay]
  );

  const actionsGroupVariants = useMemo(
    () =>
      getContentGroupVariants({
        isDesktop,
        immediate: isImmediate,
        delay:
          baseDelay +
          (isDesktop
            ? ATLAS_TIMING.desktop.actionsGroupDelay
            : ATLAS_TIMING.mobile.actionsGroupDelay),
        duration: isDesktop
          ? ATLAS_TIMING.desktop.actionsGroupDuration
          : ATLAS_TIMING.mobile.actionsGroupDuration,
        desktopDistance: 8,
        mobileDistance: 4,
      }),
    [isDesktop, isImmediate, baseDelay]
  );

  const hoverEnabled = isDesktop && !prefersReducedMotion && (hasSettled || isImmediate);

  return (
    <article
      ref={articleRef}
      id={item.id}
      aria-label={item.fullName}
      aria-labelledby={`${item.id}-heading`}
      onFocusCapture={() => setForceVisible(true)}
      className={`min-w-0 ${className}`}
    >
      {/* Open, Unboxed Editorial Photograph — Zero Overlays or Badges */}
      <div className="overflow-hidden rounded-[4px] bg-[#FFFCF7] border border-[#DED4C4]/70">
        <div className={`${aspectClassName} w-full overflow-hidden bg-[#1C1917]`}>
          <motion.div
            className="h-full w-full"
            variants={curtainVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={animateState}
          >
            <motion.div
              className="h-full w-full"
              variants={settleVariants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={animateState}
              onAnimationComplete={(definition) => {
                if (definition === 'visible') {
                  setHasSettled(true);
                }
              }}
            >
              <div
                className={
                  hoverEnabled
                    ? 'h-full w-full transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]'
                    : 'h-full w-full'
                }
              >
                <img
                  src={assetUrl(item.imageSrc)}
                  alt={item.imageAlt}
                  loading={isPriority ? 'eager' : 'lazy'}
                  fetchPriority={isPriority ? 'high' : undefined}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Open Editorial Content Directly Below Photograph */}
      <div className="mt-6 sm:mt-7">
        <motion.p
          variants={labelVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={animateState}
          className="text-xs sm:text-[0.8125rem] font-bold uppercase tracking-[0.2em] text-[#B45309]"
        >
          {item.editorialLabel}
        </motion.p>

        <div className="mt-2.5 overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.h2
            id={`${item.id}-heading`}
            variants={headlineVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={animateState}
            className="font-bold tracking-[-0.025em] leading-[1.12] text-[#1C1917] text-[clamp(1.625rem,2.4vw,2.375rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item.displayHeading}
          </motion.h2>
        </div>

        {/* Grouped Supporting Content: Benefit + Description + Capabilities & Service Links */}
        <motion.div
          variants={contentGroupVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={animateState}
        >
          <p className="mt-2.5 text-lg sm:text-[1.25rem] font-semibold tracking-[-0.01em] leading-snug text-[#1C1917]/90">
            {item.benefitStatement}
          </p>

          <p className="mt-3.5 text-base sm:text-[1.0625rem] leading-relaxed text-[#57534E] max-w-prose">
            {item.description}
          </p>

          {/* Concise Capabilities Integrated with Recommended Service Links */}
          <ul className="mt-6 pt-5 border-t border-[#DED4C4] space-y-2.5">
            {item.capabilities.map((cap) => (
              <li
                key={`${item.id}-${cap.capability}`}
                className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-base leading-relaxed text-[#1C1917]"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-3.5 shrink-0 bg-[#B45309] align-middle -translate-y-0.5"
                />
                <span className="font-medium text-[#1C1917]">{cap.capability}</span>
                {cap.service && (
                  <>
                    <span aria-hidden="true" className="text-[#DED4C4] select-none">
                      /
                    </span>
                    <Link
                      to={`/services?category=${cap.service.categorySlug}&service=${cap.service.slug}#${cap.service.slug}`}
                      className="inline-flex items-center min-h-[36px] text-base font-semibold text-[#B45309] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#1C1917] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
                    >
                      {cap.service.label}
                    </Link>
                  </>
                )}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Coordinated Secondary Group: Additional Related Service + Editorial Consultation Action */}
        <motion.div
          variants={actionsGroupVariants}
          initial={isImmediate ? 'visible' : 'hidden'}
          animate={animateState}
        >
          {item.additionalServices && item.additionalServices.length > 0 && (
            <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-base leading-relaxed">
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#57534E]">
                Related service:
              </span>
              {item.additionalServices.map((svc) => (
                <Link
                  key={`${item.id}-${svc.slug}`}
                  to={`/services?category=${svc.categorySlug}&service=${svc.slug}#${svc.slug}`}
                  className="inline-flex items-center min-h-[36px] text-base font-semibold text-[#B45309] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#1C1917] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
                >
                  {svc.label}
                </Link>
              ))}
            </div>
          )}

          {/* Understated Editorial Consultation Action */}
          <div className="mt-6 pt-1">
            <button
              type="button"
              onClick={onDiscussProject}
              className="group inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#1C1917] underline decoration-[#B45309]/50 underline-offset-4 transition-colors duration-200 hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px] cursor-pointer"
            >
              <span>{item.ctaLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 text-[#B45309] transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px] motion-reduce:transition-none"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </article>
  );
};
