import React from 'react';
import { motion } from 'framer-motion';
import type { CareerFilmstripFrame } from '../../data/careersData';
import { assetUrl } from '../../utils/assets';
import {
  CAREERS_INVIEW_OPTIONS,
  getFilmstripFrameVariants,
  useCareersFilmstripHorizontal,
  useCareersMotionTier,
  useCareersReducedMotion,
} from './careersMotion';

export interface CareerFilmstripProps {
  frames: readonly CareerFilmstripFrame[];
  /**
   * When zero active vacancies bring the culture section closer to the initial viewport,
   * prioritize loading the first documentary frame while keeping remaining frames lazy.
   */
  prioritizeFirstFrame?: boolean;
}

export const CareerFilmstrip: React.FC<CareerFilmstripProps> = ({
  frames,
  prioritizeFirstFrame = false,
}) => {
  const reducedMotion = useCareersReducedMotion();
  const motionTier = useCareersMotionTier();
  const isHorizontalStrip = useCareersFilmstripHorizontal();

  // Coordinate the 3-frame focus sequence only when all three frames share the horizontal row (md+).
  if (isHorizontalStrip) {
    return (
      <motion.div
        className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-3 lg:gap-4"
        aria-label="Learn, create and grow documentary photography sequence"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={CAREERS_INVIEW_OPTIONS}
      >
        {frames.map((frame, index) => {
          const frameVariants = getFilmstripFrameVariants({
            staticMode: reducedMotion,
            tier: motionTier,
            index,
            coordinated: true,
            keepInitialOpaque: prioritizeFirstFrame && index === 0,
          });

          return (
            <motion.figure key={frame.id} variants={frameVariants} className="m-0">
              <div className="w-full overflow-hidden bg-[#EDE6DA] aspect-[4/3] md:aspect-[4/5]">
                <img
                  src={assetUrl(frame.src)}
                  alt={frame.alt}
                  width={frame.width}
                  height={frame.height}
                  loading={prioritizeFirstFrame && index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full block object-cover"
                  style={{ objectPosition: frame.objectPosition }}
                />
              </div>
              <figcaption className="mt-3 text-sm sm:text-base font-medium tracking-[-0.01em] text-[#292524]">
                {frame.caption}
              </figcaption>
            </motion.figure>
          );
        })}
      </motion.div>
    );
  }

  // Stacked mobile layout (< md): each photograph animates independently with zero stagger.
  return (
    <div
      className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-3 lg:gap-4"
      aria-label="Learn, create and grow documentary photography sequence"
    >
      {frames.map((frame, index) => {
        const frameVariants = getFilmstripFrameVariants({
          staticMode: reducedMotion,
          tier: motionTier,
          index,
          coordinated: false,
          keepInitialOpaque: prioritizeFirstFrame && index === 0,
        });

        return (
          <motion.figure
            key={frame.id}
            variants={frameVariants}
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={CAREERS_INVIEW_OPTIONS}
            className="m-0"
          >
            <div className="w-full overflow-hidden bg-[#EDE6DA] aspect-[4/3] md:aspect-[4/5]">
              <img
                src={assetUrl(frame.src)}
                alt={frame.alt}
                width={frame.width}
                height={frame.height}
                loading={prioritizeFirstFrame && index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full block object-cover"
                style={{ objectPosition: frame.objectPosition }}
              />
            </div>
            <figcaption className="mt-3 text-sm sm:text-base font-medium tracking-[-0.01em] text-[#292524]">
              {frame.caption}
            </figcaption>
          </motion.figure>
        );
      })}
    </div>
  );
};
