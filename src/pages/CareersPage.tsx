import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CareerClosingSection } from '../components/careers/CareerClosingSection';
import { CareerCultureSection } from '../components/careers/CareerCultureSection';
import { CareerOpportunities } from '../components/careers/CareerOpportunities';
import {
  CAREERS_TIMING,
  getSettleVariants,
  useCareersMotionTier,
  useCareersReducedMotion,
} from '../components/careers/careersMotion';
import { HiveCornerDecorations } from '../components/layout/HiveCornerDecorations';
import { OPEN_ROLES } from '../data/careersData';

const CAREERS_PAGE_TITLE = 'Careers at Bwise | Software Development & Digital Marketing Opportunities';
const CAREERS_PAGE_DESCRIPTION =
  'Explore career and internship opportunities with Bwise, a software development and digital marketing agency based in Jaffna, Sri Lanka.';

export const CareersPage: React.FC = () => {
  const hasActiveRoles = OPEN_ROLES.some((role) => role.status === 'active');
  const reducedMotion = useCareersReducedMotion();
  const motionTier = useCareersMotionTier();
  const staticOpening = reducedMotion || motionTier === 'mobile';

  const secondPhraseVariants = getSettleVariants({
    staticMode: staticOpening,
    y: CAREERS_TIMING.opening.phrase2Y,
    duration: CAREERS_TIMING.opening.phrase2Duration,
  });

  const descriptionVariants = getSettleVariants({
    staticMode: staticOpening,
    y: CAREERS_TIMING.opening.descriptionY,
    duration: CAREERS_TIMING.opening.descriptionDuration,
  });
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute('content') ?? null;

    document.title = CAREERS_PAGE_TITLE;
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', CAREERS_PAGE_DESCRIPTION);
    }

    return () => {
      document.title = previousTitle;
      if (descriptionMeta && previousDescription !== null) {
        descriptionMeta.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-honeycomb-pattern relative overflow-x-clip text-stone-900 pt-28 sm:pt-32 lg:pt-36 pb-20">
      <HiveCornerDecorations />

      {/* =====================================================================
          1. RECRUITMENT-FIRST INTRODUCTION & EDITORIAL RECRUITMENT BRIEF
         ===================================================================== */}
      <section
        id="open-positions"
        className="max-w-[1320px] mx-auto px-4 sm:px-8 pb-16 sm:pb-20 scroll-mt-28 relative z-10"
      >
        {/* Concise Typography-First Opening */}
        <div className="max-w-4xl">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            CAREERS AT BWISE
          </p>

          <h1
            className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.05] text-[clamp(2.25rem,5.5vw,5.25rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-[#292524]">Find Your Seat</span>
            <motion.span
              className="block text-[#B45309]"
              variants={secondPhraseVariants}
              initial={staticOpening ? false : 'hidden'}
              animate="visible"
            >
              in the Hive.
            </motion.span>
          </h1>

          <motion.p
            className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-2xl"
            variants={descriptionVariants}
            initial={staticOpening ? false : 'hidden'}
            animate="visible"
          >
            Explore opportunities to learn, create and grow with Bwise.
          </motion.p>
        </div>

        {/* Scalable Single / Multiple / Zero Opportunities Presentation */}
        <CareerOpportunities roles={OPEN_ROLES} />
      </section>

      {/* =====================================================================
          2. THE CAREER FILMSTRIP — LEARN. CREATE. GROW. (STEP 03)
         ===================================================================== */}
      <CareerCultureSection hasActiveRoles={hasActiveRoles} />

      {/* =====================================================================
          3. THE NEXT CHAPTER — EDITORIAL RECRUITMENT CLOSING (STEP 05)
         ===================================================================== */}
      <CareerClosingSection />
    </div>
  );
};
