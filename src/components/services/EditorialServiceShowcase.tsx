import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import {
  EDITORIAL_DESKTOP_DELAYS,
  EDITORIAL_MOBILE_DELAYS,
  EDITORIAL_VIEWPORT,
  getImageRevealVariants,
  getImageSettleVariants,
  getSeparatorVariants,
  getTextItemVariants,
  useDesktopHoverMotion,
} from './editorialMotion';

export interface EditorialServiceShowcaseProps {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: readonly string[];
  imageSrc: string;
  imageAlt: string;
  imagePosition?: 'right' | 'left';
  imageObjectPosition?: string;
  showDivider?: boolean;
  isTargeted?: boolean;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaTo: string;
  onPrimaryCta: () => void;
}

export const EditorialServiceShowcase: React.FC<EditorialServiceShowcaseProps> = ({
  id,
  eyebrow,
  title,
  tagline,
  description,
  deliverables,
  imageSrc,
  imageAlt,
  imagePosition = 'right',
  imageObjectPosition = 'object-center',
  showDivider = true,
  isTargeted = false,
  primaryCtaLabel,
  secondaryCtaLabel,
  secondaryCtaTo,
  onPrimaryCta,
}) => {
  const isImageLeft = imagePosition === 'left';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, EDITORIAL_VIEWPORT);
  const reduceMotion = Boolean(useReducedMotion());
  const isDesktopHover = useDesktopHoverMotion();

  // Keyboard focus inside a pending section immediately reveals all content
  const [hasFocused, setHasFocused] = useState(false);
  // Desktop hover zoom is gated until the entrance settling scale completes
  const [entranceSettled, setEntranceSettled] = useState(false);

  const immediate = reduceMotion || isTargeted || hasFocused;
  const isVisible = immediate || inView;
  const animateState = isVisible ? 'visible' : 'hidden';
  const canHoverZoom = isDesktopHover && !reduceMotion && (immediate || entranceSettled);

  const delays = isDesktopHover ? EDITORIAL_DESKTOP_DELAYS : EDITORIAL_MOBILE_DELAYS;

  const variants = useMemo(
    () => ({
      eyebrow: getTextItemVariants(delays.eyebrow, isDesktopHover, immediate),
      title: getTextItemVariants(delays.title, isDesktopHover, immediate),
      tagline: getTextItemVariants(delays.tagline, isDesktopHover, immediate),
      description: getTextItemVariants(delays.description, isDesktopHover, immediate),
      deliverables: deliverables.map((_, idx) =>
        getTextItemVariants(
          delays.deliverablesStart + idx * delays.deliverableStep,
          isDesktopHover,
          immediate
        )
      ),
      ctas: getTextItemVariants(delays.ctas, isDesktopHover, immediate),
      imageReveal: getImageRevealVariants(imagePosition, isDesktopHover, immediate),
      imageSettle: getImageSettleVariants(isDesktopHover, immediate),
      separator: getSeparatorVariants(isDesktopHover, immediate),
    }),
    [delays, deliverables, imagePosition, immediate, isDesktopHover]
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      onFocusCapture={() => {
        if (!isVisible) setHasFocused(true);
      }}
      className={`scroll-mt-[var(--services-anchor-offset)] pt-2 ${
        showDivider ? 'mb-10' : 'pb-12 sm:pb-16 mb-6'
      }`}
    >
      <div
        className={`grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-center ${
          isImageLeft ? 'lg:grid-cols-[56fr_44fr]' : 'lg:grid-cols-[44fr_56fr]'
        }`}
      >
        {/* Editorial Content Column — always first in DOM for logical mobile & keyboard order */}
        <div className={`min-w-0 ${isImageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
          <motion.p
            initial={immediate ? false : 'hidden'}
            animate={animateState}
            variants={variants.eyebrow}
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]"
          >
            {eyebrow}
          </motion.p>

          <motion.h2
            id={`${id}-heading`}
            initial={immediate ? false : 'hidden'}
            animate={animateState}
            variants={variants.title}
            className="mt-3.5 font-bold tracking-[-0.03em] leading-[1.08] text-[#1C1917] text-[clamp(1.875rem,3.2vw,3rem)] break-words"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {title}
          </motion.h2>

          <motion.p
            initial={immediate ? false : 'hidden'}
            animate={animateState}
            variants={variants.tagline}
            className="mt-3 text-lg sm:text-[1.25rem] font-semibold tracking-[-0.01em] leading-snug text-[#1C1917]/90"
          >
            {tagline}
          </motion.p>

          <motion.p
            initial={immediate ? false : 'hidden'}
            animate={animateState}
            variants={variants.description}
            className="mt-4 text-base leading-relaxed text-[#57534E] max-w-prose"
          >
            {description}
          </motion.p>

          {/* Three Concise Deliverables — Restrained Editorial List */}
          <ul className="mt-7 space-y-3 border-t border-[#DED4C4]/80 pt-6">
            {deliverables.map((item, idx) => (
              <motion.li
                key={item}
                initial={immediate ? false : 'hidden'}
                animate={animateState}
                variants={variants.deliverables[idx]}
                className="flex items-center gap-3.5 text-sm sm:text-[0.9375rem] font-medium text-[#1C1917]"
              >
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-4 shrink-0 bg-[#B45309]"
                />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          {/* Editorial Actions */}
          <motion.div
            initial={immediate ? false : 'hidden'}
            animate={animateState}
            variants={variants.ctas}
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <button
              type="button"
              onClick={onPrimaryCta}
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-[4px] bg-[#1C1917] px-6 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors duration-200 hover:bg-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] cursor-pointer"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3.5px] motion-reduce:transition-none motion-reduce:transform-none"
              />
            </button>

            <Link
              to={secondaryCtaTo}
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#57534E] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#1C1917] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            >
              {secondaryCtaLabel}
            </Link>
          </motion.div>
        </div>

        {/* Prominent Photographic Column (56% on desktop) */}
        <div className={`min-w-0 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="group/photo overflow-hidden rounded-[8px] bg-[#FFFCF7] border border-[#DED4C4]/80">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#1C1917]">
              {/* Layer 1: Directional Clip-Path Reveal (desktop) / Opacity Reveal (mobile) */}
              <motion.div
                initial={immediate ? false : 'hidden'}
                animate={animateState}
                variants={variants.imageReveal}
                className="h-full w-full"
              >
                {/* Layer 2: Entrance Settling Scale (1.05 -> 1 on desktop) */}
                <motion.div
                  initial={immediate ? false : 'hidden'}
                  animate={animateState}
                  variants={variants.imageSettle}
                  onAnimationComplete={(definition) => {
                    if (definition === 'visible' && !entranceSettled) {
                      setEntranceSettled(true);
                    }
                  }}
                  className="h-full w-full"
                >
                  {/* Layer 3: Separate Post-Settle Desktop Hover Zoom (1 -> 1.03) */}
                  <div
                    className={`h-full w-full ${
                      canHoverZoom
                        ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/photo:scale-[1.03]'
                        : ''
                    }`}
                  >
                    <img
                      src={assetUrl(imageSrc)}
                      alt={imageAlt}
                      loading="lazy"
                      className={`h-full w-full object-cover ${imageObjectPosition}`}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Service Separator — Animated Horizontal Draw */}
      {showDivider && (
        <motion.div
          aria-hidden="true"
          initial={immediate ? false : 'hidden'}
          animate={animateState}
          variants={variants.separator}
          className={`mt-12 sm:mt-16 h-px w-full bg-[#DED4C4] ${
            isImageLeft ? 'origin-right' : 'origin-left'
          }`}
        />
      )}
    </section>
  );
};
