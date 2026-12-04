import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { assetUrl } from '../../utils/assets';
import type { CareerRole } from '../../data/careersData';
import {
  CAREERS_INVIEW_OPTIONS,
  CAREERS_TIMING,
  FINE_POINTER_ARROW_HOVER,
  getSettleVariants,
  useCareersMotionTier,
  useCareersReducedMotion,
  useFocusReveal,
} from './careersMotion';

export interface EditorialRecruitmentBriefProps {
  role: CareerRole;
  isFirst?: boolean;
}

export const EditorialRecruitmentBrief: React.FC<EditorialRecruitmentBriefProps> = ({
  role,
  isFirst = false,
}) => {
  const reducedMotion = useCareersReducedMotion();
  const motionTier = useCareersMotionTier();
  const { revealedByFocus, handleFocusCapture } = useFocusReveal();
  const staticBrief = reducedMotion || motionTier === 'mobile';

  const eligibilityVariants = getSettleVariants({
    staticMode: staticBrief,
    y: CAREERS_TIMING.brief.eligibilityY,
    duration: CAREERS_TIMING.brief.eligibilityDuration,
  });

  const qualificationsVariants = getSettleVariants({
    staticMode: staticBrief,
    y: CAREERS_TIMING.brief.qualificationsY,
    duration: CAREERS_TIMING.brief.qualificationsDuration,
  });

  const requirementsVariants = getSettleVariants({
    staticMode: staticBrief || revealedByFocus,
    y: CAREERS_TIMING.brief.requirementsY,
    duration: CAREERS_TIMING.brief.requirementsDuration,
  });

  return (
    <article
      id={role.id}
      aria-labelledby={`${role.id}-title`}
      className={isFirst ? undefined : 'pt-14 sm:pt-16 border-t border-[#DED4C4]'}
    >
      {/* PART A — ROLE INTRODUCTION (Static, Immediately Readable at Opacity 1) */}
      <div>
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
          {role.department.toUpperCase()} / {role.type.toUpperCase()}
        </p>

        <h2
          id={`${role.id}-title`}
          className="mt-3 sm:mt-4 font-bold tracking-[-0.03em] leading-[1.08] text-[#292524] text-[clamp(1.75rem,3.6vw,3.5rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {role.title}
        </h2>

        <div className="mt-5 sm:mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold tracking-[-0.015em] text-[#292524]">
            {role.workMode} <span aria-hidden="true" className="text-[#DED4C4] px-1">·</span> {role.location}
          </p>
          <p
            className="text-2xl sm:text-3xl lg:text-[2.125rem] font-bold tracking-[-0.02em] text-[#B45309]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {role.stipend}
          </p>
        </div>

        <p className="mt-5 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-3xl">
          {role.summary}
        </p>
      </div>

      {/* PART B — RECRUITMENT DETAILS (Asymmetric Editorial Grid) */}
      <div className="mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-[#DED4C4] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className={role.posterImage ? 'lg:col-span-7 space-y-10' : 'lg:col-span-9 space-y-10'}>
          {/* Eligibility */}
          <motion.div
            variants={eligibilityVariants}
            initial={staticBrief ? false : 'hidden'}
            whileInView="visible"
            viewport={CAREERS_INVIEW_OPTIONS}
          >
            <h3
              className="font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.375rem,2vw,1.875rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Who can apply?
            </h3>
            <p className="mt-3 text-base sm:text-lg lg:text-[1.125rem] leading-relaxed text-[#57534E] max-w-2xl">
              {role.eligibility}
            </p>
          </motion.div>

          {/* Qualifications (Single Semantic Group) */}
          <motion.div
            variants={qualificationsVariants}
            initial={staticBrief ? false : 'hidden'}
            whileInView="visible"
            viewport={CAREERS_INVIEW_OPTIONS}
          >
            <h3
              className="font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.375rem,2vw,1.875rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What we&apos;re looking for
            </h3>
            <ul className="mt-4 space-y-3">
              {role.qualifications.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 text-base sm:text-lg lg:text-[1.125rem] leading-relaxed text-[#292524]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-[1.5px] w-3.5 shrink-0 bg-[#B45309] -translate-y-0.5"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Optional Additional Skills (Plain text only when a role defines skills outside qualifications) */}
          {role.additionalSkills && role.additionalSkills.length > 0 && (
            <div>
              <h3
                className="font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.25rem,1.8vw,1.5rem)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Additional skills
              </h3>
              <p className="mt-2.5 text-base sm:text-lg leading-relaxed text-[#57534E]">
                {role.additionalSkills.join(' · ')}
              </p>
            </div>
          )}
        </div>

        {/* Official Recruitment Poster (Strictly Static — Original Artwork, Natural Portrait Proportions, Zero Overlays) */}
        {role.posterImage && (
          <div className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-[4px] border border-[#DED4C4]/80 bg-[#141110]">
                <img
                  src={assetUrl(role.posterImage)}
                  alt={role.posterAlt ?? `${role.title} official recruitment announcement poster`}
                  loading={isFirst ? 'eager' : 'lazy'}
                  className="w-full h-auto block object-contain"
                />
              </div>
              <figcaption className="mt-3 text-xs sm:text-[0.8125rem] font-medium tracking-[0.04em] text-[#57534E]">
                Official recruitment announcement.
              </figcaption>
            </figure>
          </div>
        )}
      </div>

      {/* PART C — BEFORE APPLYING & APPLICATION ACTION */}
      <motion.div
        variants={requirementsVariants}
        initial={staticBrief || revealedByFocus ? false : 'hidden'}
        animate={revealedByFocus ? 'visible' : undefined}
        whileInView="visible"
        viewport={CAREERS_INVIEW_OPTIONS}
        onFocusCapture={handleFocusCapture}
        className="mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-[#DED4C4]"
      >
        <div className="max-w-3xl">
          <h3
            className="font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.375rem,2vw,1.875rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Before applying
          </h3>

          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#57534E]">
            {role.deadlineNotice}
          </p>

          <p className="mt-2 text-base sm:text-lg font-medium leading-relaxed text-[#292524]">
            {role.socialNotice}
          </p>

          {/* Mandatory Social Prerequisite Links */}
          <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2">
            {role.socialLinks.map((soc) => (
              <a
                key={`${role.id}-${soc.name}`}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${soc.name} (opens in a new tab)`}
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-base sm:text-lg font-semibold text-[#292524] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
              >
                <span>{soc.name}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#57534E] group-hover:text-[#B45309] ${FINE_POINTER_ARROW_HOVER}`}
                />
              </a>
            ))}
          </div>

          {/* Primary External Application Action */}
          <div className="mt-8 sm:mt-10 pt-2">
            <a
              href={role.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2 text-lg sm:text-xl lg:text-[1.375rem] font-semibold text-[#B45309] border-b border-[#B45309]/55 pb-1 transition-colors duration-200 hover:text-[#292524] hover:border-[#292524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            >
              <span>Apply for this role</span>
              <ArrowUpRight
                aria-hidden="true"
                className={`w-5 h-5 ${FINE_POINTER_ARROW_HOVER}`}
              />
            </a>
            <p className="mt-2.5 text-sm text-[#57534E]">
              Online applications only. External application form opens in a new tab.
            </p>
          </div>
        </div>
      </motion.div>
    </article>
  );
};
