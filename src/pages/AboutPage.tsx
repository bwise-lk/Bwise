import React, { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { AboutClosingSection } from '../components/about/AboutClosingSection';
import { AboutGlobalReachSection } from '../components/about/AboutGlobalReachSection';
import { AboutPhilosophySection } from '../components/about/AboutPhilosophySection';
import { AboutStorySection } from '../components/about/AboutStorySection';
import { AboutWorkingCultureSection } from '../components/about/AboutWorkingCultureSection';
import {
  ABOUT_INVIEW_OPTIONS,
  ABOUT_TIMING,
  getOpeningSettleVariants,
  getPanoramicSettleVariants,
  useAboutDesktopMotion,
} from '../components/about/aboutMotion';
import { HiveCornerDecorations } from '../components/layout/HiveCornerDecorations';
import { useConsultationModal } from '../context/ConsultationModalContext';
import { assetUrl } from '../utils/assets';

const ABOUT_PAGE_TITLE = 'About Bwise | Software Development & Digital Marketing Agency in Jaffna';
const ABOUT_PAGE_DESCRIPTION =
  'Bwise is a software development and digital marketing agency based in Jaffna, serving businesses across Sri Lanka, the UK, the UAE and worldwide.';

export const AboutPage: React.FC = () => {
  const { openConsultationModal } = useConsultationModal();
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useAboutDesktopMotion();
  const heroPhotoRef = useRef<HTMLDivElement>(null);
  const heroPhotoInView = useInView(heroPhotoRef, ABOUT_INVIEW_OPTIONS);

  const isImmediate = Boolean(prefersReducedMotion);

  const phrase2Variants = useMemo(
    () =>
      getOpeningSettleVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 10,
        mobileY: 4,
        delay: isDesktop
          ? ABOUT_TIMING.opening.phrase2DelayDesktop
          : ABOUT_TIMING.opening.phrase2DelayMobile,
        duration: isDesktop
          ? ABOUT_TIMING.opening.phrase2DurationDesktop
          : ABOUT_TIMING.opening.phrase2DurationMobile,
      }),
    [isDesktop, isImmediate]
  );

  const supportingVariants = useMemo(
    () =>
      getOpeningSettleVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 5,
        mobileY: 0,
        delay: isDesktop ? ABOUT_TIMING.opening.supportingDelayDesktop : 0,
        duration: isDesktop ? ABOUT_TIMING.opening.supportingDurationDesktop : 0,
      }),
    [isDesktop, isImmediate]
  );

  const panoramicVariants = useMemo(
    () =>
      getPanoramicSettleVariants({
        isDesktop,
        immediate: isImmediate,
      }),
    [isDesktop, isImmediate]
  );

  useEffect(() => {
    const previousTitle = document.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute('content') ?? null;

    document.title = ABOUT_PAGE_TITLE;
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', ABOUT_PAGE_DESCRIPTION);
    }

    return () => {
      document.title = previousTitle;
      if (descriptionMeta && previousDescription !== null) {
        descriptionMeta.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-honeycomb-pattern relative overflow-x-clip pt-28 sm:pt-32 lg:pt-36 pb-20">
      <HiveCornerDecorations
        className="hidden 2xl:block"
        leftClassName="top-6 2xl:-left-44"
        rightClassName="top-10 2xl:-right-52"
        opacityClassName="opacity-15"
      />

      {/* =====================================================================
          1. THE BWISE STORY — TYPOGRAPHY-FIRST CINEMATIC HERO
         ===================================================================== */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-16 sm:pb-20 relative z-10">
        <div className="max-w-5xl">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            ABOUT BWISE
          </p>

          <h1
            className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.03] sm:leading-[1.02] text-[clamp(2.375rem,6.5vw,6.25rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-[#292524]">Rooted in Jaffna.</span>
            <motion.span
              variants={phrase2Variants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate="visible"
              className="block text-[#B45309]"
            >
              Built for the world.
            </motion.span>
          </h1>

          <motion.div
            variants={supportingVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate="visible"
          >
            <p className="mt-6 sm:mt-7 text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E] max-w-2xl">
              We bring technology, creativity and strategy together to help businesses grow in a connected world.
            </p>

            <p className="mt-3.5 text-sm sm:text-base font-medium text-[#292524]">
              Based in Jaffna, Sri Lanka. Working locally and globally.
            </p>
          </motion.div>

          <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={openConsultationModal}
              className="group inline-flex min-h-[48px] items-center gap-2 text-base sm:text-lg font-semibold text-[#B45309] border-b border-[#B45309]/50 pb-1 transition-colors duration-200 hover:text-[#292524] hover:border-[#292524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px] cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px] motion-reduce:transition-none"
              />
            </button>

            <Link
              to="/services?category=software-solutions#software-solutions"
              className="group inline-flex min-h-[48px] items-center gap-1.5 text-base sm:text-lg font-semibold text-[#292524] border-b border-[#DED4C4] pb-1 transition-colors duration-200 hover:text-[#B45309] hover:border-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight
                aria-hidden="true"
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#57534E] transition-all duration-200 group-hover:text-[#B45309] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[2px] motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>

        {/* Panoramic Editorial Photograph (Jaffna Roots — Camera-like Settling) */}
        <div
          ref={heroPhotoRef}
          className="mt-10 sm:mt-14 overflow-hidden rounded-[4px] border border-[#DED4C4]/70 bg-[#1C1917]"
        >
          <div className="aspect-[16/10] md:aspect-[21/9] w-full overflow-hidden">
            <motion.div
              className="h-full w-full"
              variants={panoramicVariants}
              initial={isImmediate || !isDesktop ? 'visible' : 'hidden'}
              animate={isImmediate || !isDesktop || heroPhotoInView ? 'visible' : 'hidden'}
            >
              <img
                src={assetUrl('/assets/pages/about/story/jaffna-roots.webp')}
                alt="Colourful fishing boats reflected in calm coastal waters at sunset in Jaffna, Sri Lanka."
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHO WE ARE — EDITORIAL COMPANY STORY
         ===================================================================== */}
      <AboutStorySection />

      {/* =====================================================================
          3. OUR PHILOSOPHY — OFFSET EDITORIAL MANIFESTO
         ===================================================================== */}
      <AboutPhilosophySection />

      {/* =====================================================================
          4. LOCAL ROOTS & GLOBAL REACH — THE GLOBAL ADDRESS
         ===================================================================== */}
      <AboutGlobalReachSection />

      {/* =====================================================================
          5. HOW WE WORK & CREATIVE CULTURE — DOCUMENTARY DIPTYCH
         ===================================================================== */}
      <AboutWorkingCultureSection />

      {/* =====================================================================
          6. THE BWISE INVITATION — EDITORIAL CLOSING STATEMENT & SOCIALS
         ===================================================================== */}
      <AboutClosingSection onStartProject={openConsultationModal} />
    </div>
  );
};
