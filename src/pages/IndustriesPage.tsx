import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HiveCornerDecorations } from '../components/layout/HiveCornerDecorations';
import { IndustryAtlasFeature } from '../components/industries/IndustryAtlasFeature';
import { IndustryClosingSection } from '../components/industries/IndustryClosingSection';
import { ATLAS_EASE } from '../components/industries/industryMotion';
import { INDUSTRY_ATLAS_ITEMS } from '../data/industryShowcaseContent';
import { useConsultationModal } from '../context/ConsultationModalContext';
import './IndustriesPage.css';

export const IndustriesPage: React.FC = () => {
  const { openConsultationModal } = useConsultationModal();
  const prefersReducedMotion = useReducedMotion();

  const [retail, education, healthcare, startups, realEstate, hospitality] = INDUSTRY_ATLAS_ITEMS;

  return (
    <div className="industries-atlas-page min-h-screen bg-honeycomb-pattern relative overflow-x-clip text-stone-900 pt-28 sm:pt-32 lg:pt-36 pb-20">
      <HiveCornerDecorations />

      {/* =====================================================================
          1. EDITORIAL PAGE INTRODUCTION (INDUSTRY ATLAS)
         ===================================================================== */}
      <section className="industries-atlas-intro max-w-[1320px] mx-auto px-4 sm:px-8 pb-12 sm:pb-16 relative z-10">
        <motion.div
          className="max-w-4xl"
          initial={prefersReducedMotion ? false : { y: 6 }}
          animate={{ y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, ease: ATLAS_EASE }}
        >
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            INDUSTRIES WE EMPOWER
          </p>

          <h1
            className="industries-atlas-heading mt-4 font-bold tracking-[-0.03em] leading-[1.04] text-[#1C1917] text-[clamp(2.25rem,4.8vw,4.25rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block">Different industries.</span>
            <span className="block">One ambition: growth.</span>
          </h1>

          <p className="industries-atlas-description mt-5 text-base sm:text-lg lg:text-xl leading-relaxed text-[#57534E] max-w-2xl">
            From Sri Lanka to global markets, we build digital solutions shaped around your industry.
          </p>
        </motion.div>
      </section>

      {/* =====================================================================
          2. COMPLETE 6-INDUSTRY ATLAS (3 ASYMMETRIC EDITORIAL ROWS)
         ===================================================================== */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10 space-y-16 sm:space-y-20 lg:space-y-24 pb-16 sm:pb-20">
        {/* ROW 01 — Retail (7 cols, 16:10) + Education (5 cols, 5:4, offset) */}
        <section aria-label="Commerce and Learning industries">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-14 lg:gap-10 xl:gap-12 items-start">
            <IndustryAtlasFeature
              item={retail}
              aspectClassName="aspect-[16/10]"
              columnVariant="wide"
              isPriority
              className="lg:col-span-7"
              onDiscussProject={openConsultationModal}
            />

            <IndustryAtlasFeature
              item={education}
              aspectClassName="aspect-[5/4]"
              columnVariant="narrow"
              className="lg:col-span-5 lg:mt-14 industries-atlas-edu-offset"
              onDiscussProject={openConsultationModal}
            />
          </div>
        </section>

        {/* ROW 02 — Healthcare (5 cols, 5:4, offset) + Startups (7 cols, 16:10) */}
        <section
          aria-label="Care and Innovation industries"
          className="pt-12 sm:pt-14 border-t border-[#DED4C4]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-14 lg:gap-10 xl:gap-12 items-start">
            <IndustryAtlasFeature
              item={healthcare}
              aspectClassName="aspect-[5/4]"
              columnVariant="narrow"
              className="lg:col-span-5 lg:mt-14"
              onDiscussProject={openConsultationModal}
            />

            <IndustryAtlasFeature
              item={startups}
              aspectClassName="aspect-[16/10]"
              columnVariant="wide"
              className="lg:col-span-7"
              onDiscussProject={openConsultationModal}
            />
          </div>
        </section>

        {/* ROW 03 — Real Estate (7 cols, 16:10) + Hospitality (5 cols, 5:4, offset) */}
        <section
          aria-label="Property and Experiences industries"
          className="pt-12 sm:pt-14 border-t border-[#DED4C4]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-14 lg:gap-10 xl:gap-12 items-start">
            <IndustryAtlasFeature
              item={realEstate}
              aspectClassName="aspect-[16/10]"
              columnVariant="wide"
              className="lg:col-span-7"
              onDiscussProject={openConsultationModal}
            />

            <IndustryAtlasFeature
              item={hospitality}
              aspectClassName="aspect-[5/4]"
              columnVariant="narrow"
              className="lg:col-span-5 lg:mt-14"
              onDiscussProject={openConsultationModal}
            />
          </div>
        </section>
      </div>

      {/* =====================================================================
          3. THE BWISE SIGNATURE — EDITORIAL CLOSING SECTION
         ===================================================================== */}
      <IndustryClosingSection onStartProject={openConsultationModal} />
    </div>
  );
};
