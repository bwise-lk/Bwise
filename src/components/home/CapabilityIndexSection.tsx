import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  DEFAULT_CAPABILITY_DIVISION_SLUG,
  HOME_CAPABILITY_DIVISIONS,
  type CapabilityDivision,
} from '../../data/homeCapabilityContent';
import type { MainCategorySlug } from '../../data/servicesData';
import { assetUrl } from '../../utils/assets';
import {
  CAPABILITY_EASE,
  CAPABILITY_EASE_CSS,
  CAPABILITY_TIMING,
  useCapabilityReducedMotion,
} from './capabilityMotion';

function createInitialActiveEntries(): Record<MainCategorySlug, string> {
  return HOME_CAPABILITY_DIVISIONS.reduce(
    (acc, division) => {
      acc[division.slug] = division.entries[0].id;
      return acc;
    },
    {} as Record<MainCategorySlug, string>
  );
}

export const CapabilityIndexSection: React.FC = () => {
  const reducedMotion = useCapabilityReducedMotion();

  const [selectedDivisionSlug, setSelectedDivisionSlug] =
    useState<MainCategorySlug>(DEFAULT_CAPABILITY_DIVISION_SLUG);
  const [activeEntryByDivision, setActiveEntryByDivision] = useState<
    Record<MainCategorySlug, string>
  >(createInitialActiveEntries);

  const hoverTimerRef = useRef<number | null>(null);
  const activePanelRef = useRef<HTMLDivElement | null>(null);
  const activeHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const pendingFocusRef = useRef(false);

  const activeDivision: CapabilityDivision =
    HOME_CAPABILITY_DIVISIONS.find((d) => d.slug === selectedDivisionSlug) ??
    HOME_CAPABILITY_DIVISIONS[0];

  const activeEntryId =
    activeEntryByDivision[activeDivision.slug] ?? activeDivision.entries[0].id;

  const activeEntry =
    activeDivision.entries.find((entry) => entry.id === activeEntryId) ??
    activeDivision.entries[0];

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearHoverTimer();
    };
  }, [clearHoverTimer]);

  // Transfer keyboard focus cleanly to the newly expanded panel heading after explicit activation
  // so activating a collapsed button never drops focus to document.body.
  useEffect(() => {
    if (!pendingFocusRef.current) return;
    pendingFocusRef.current = false;
    activeHeadingRef.current?.focus({ preventScroll: true });
  }, [activeEntryId, selectedDivisionSlug]);

  const handleSelectDivision = (slug: MainCategorySlug) => {
    clearHoverTimer();
    setSelectedDivisionSlug(slug);
  };

  const handleActivateEntry = (entryId: string, shouldMoveFocus: boolean) => {
    clearHoverTimer();
    if (shouldMoveFocus) {
      pendingFocusRef.current = true;
    }
    setActiveEntryByDivision((prev) => {
      if (prev[activeDivision.slug] === entryId) return prev;
      return { ...prev, [activeDivision.slug]: entryId };
    });
  };

  const handlePanelPointerEnter = (entryId: string) => {
    if (entryId === activeEntryId) return;
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    // Never collapse the active panel while keyboard focus resides inside its links.
    const activeEl = document.activeElement;
    if (
      activeEl &&
      activePanelRef.current &&
      activePanelRef.current.contains(activeEl) &&
      activeEl.tagName === 'A'
    ) {
      return;
    }

    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      handleActivateEntry(entryId, false);
    }, CAPABILITY_TIMING.hoverIntentMs);
  };

  const panelTransitionStyle: React.CSSProperties = reducedMotion
    ? { transition: 'none' }
    : {
        transitionProperty: 'flex-grow, flex-basis, width, background-color, border-color',
        transitionDuration: `${CAPABILITY_TIMING.panelExpandMs}ms`,
        transitionTimingFunction: CAPABILITY_EASE_CSS,
      };

  return (
    <section
      id="capability-index"
      aria-labelledby="capability-index-heading"
      className="relative bg-[#F7F3EB] border-b border-[#DED4C4] py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* =====================================================================
            EDITORIAL INTRODUCTION
           ===================================================================== */}
        <div className="max-w-4xl">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            OUR CONNECTED EXPERTISE
          </p>
          <h2
            id="capability-index-heading"
            className="mt-3.5 sm:mt-4 font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.125rem,4.4vw,4.375rem)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-[#292524]">Three core divisions.</span>
            <span className="block text-[#B45309]">Built to work together.</span>
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#57534E] max-w-2xl">
            Technology, creativity and strategy — connected around your business.
          </p>
        </div>

        {/* =====================================================================
            TYPOGRAPHIC DIVISION SELECTORS
           ===================================================================== */}
        <div className="mt-10 sm:mt-12 border-y border-[#DED4C4] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div
            role="group"
            aria-label="Core service divisions"
            className="flex flex-wrap items-stretch gap-x-6 sm:gap-x-10 gap-y-1"
          >
            {HOME_CAPABILITY_DIVISIONS.map((division) => {
              const isSelected = division.slug === activeDivision.slug;
              const entryCount = String(division.entries.length).padStart(2, '0');
              return (
                <button
                  key={division.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectDivision(division.slug)}
                  className={`relative py-4 text-left inline-flex items-baseline gap-2.5 cursor-pointer transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] ${
                    isSelected
                      ? 'text-[#292524]'
                      : 'text-[#57534E] hover:text-[#292524]'
                  }`}
                >
                  <span
                    className={`text-xs font-bold tracking-[0.18em] tabular-nums ${
                      isSelected ? 'text-[#B45309]' : 'text-[#79543A]'
                    }`}
                  >
                    {division.number}
                  </span>
                  <span className="text-sm sm:text-base font-semibold tracking-[-0.01em]">
                    {division.title}
                  </span>
                  <span className="text-xs font-medium text-[#79543A] tabular-nums">
                    ({entryCount})
                    <span className="sr-only"> capabilities</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity duration-200 motion-reduce:transition-none ${
                      isSelected ? 'bg-[#B45309] opacity-100' : 'bg-transparent opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <Link
            to={activeDivision.categoryHref}
            className="pb-4 md:pb-0 md:py-4 inline-flex items-center gap-2 text-sm font-semibold text-[#B45309] hover:text-[#92400E] transition-colors duration-200 motion-reduce:transition-none group self-start md:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
          >
            <span>Explore {activeDivision.title}</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* =====================================================================
            DESKTOP: THE HIVE APERTURE VERTICAL SERVICE TRACK (>= 1024px)
           ===================================================================== */}
        <motion.div
          key={activeDivision.slug}
          initial={reducedMotion ? false : { opacity: 0.72 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reducedMotion ? 0 : CAPABILITY_TIMING.divisionChangeSec,
            ease: CAPABILITY_EASE,
          }}
          className="hidden lg:flex items-stretch gap-2 mt-8 min-h-[470px] xl:min-h-[510px]"
        >
          {activeDivision.entries.map((entry, idx) => {
            const isActive = entry.id === activeEntryId;
            const panelRegionId = `capability-panel-${activeDivision.slug}-${entry.id}`;
            const collapsedSurfaceClass =
              idx % 2 === 0
                ? 'bg-[#352C26] hover:bg-[#41362E]'
                : 'bg-[#2D2622] hover:bg-[#3A312B]';

            return (
              <div
                key={entry.id}
                style={panelTransitionStyle}
                onPointerEnter={() => handlePanelPointerEnter(entry.id)}
                onPointerLeave={clearHoverTimer}
                className={`relative rounded-[4px] border overflow-hidden ${
                  isActive
                    ? 'flex-[1_1_0%] min-w-0 bg-[#241F1C] border-[#3E352F]'
                    : `flex-none w-[70px] xl:w-[82px] ${collapsedSurfaceClass} border-[#473B33]`
                }`}
              >
                {isActive ? (
                  <div
                    id={panelRegionId}
                    ref={activePanelRef}
                    role="region"
                    aria-label={`${entry.title} — ${activeDivision.title}`}
                    className="h-full flex flex-col xl:flex-row justify-between gap-6 xl:gap-9 p-7 xl:p-10"
                  >
                    {/* Editorial Service Copy & Destinations */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]">
                        <span className="text-[#FFB800] tabular-nums">
                          {entry.number}
                        </span>
                        <span aria-hidden="true" className="text-[#79543A]">
                          /
                        </span>
                        <span className="text-[#DED4C4]">{activeDivision.title}</span>
                      </div>

                      <motion.div
                        key={entry.id}
                        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reducedMotion
                            ? 0
                            : CAPABILITY_TIMING.contentSettleSec,
                          ease: CAPABILITY_EASE,
                        }}
                        className="my-6"
                      >
                        <h3
                          ref={activeHeadingRef}
                          tabIndex={-1}
                          className="font-bold tracking-[-0.025em] leading-[1.1] text-[#FAF8F5] text-[clamp(1.75rem,2.4vw,2.625rem)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] rounded-[2px]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {entry.title}
                        </h3>
                        <p className="mt-4 text-base xl:text-[1.0625rem] leading-relaxed text-[#E7DFD3] max-w-xl">
                          {entry.description}
                        </p>
                        {entry.destinations.length > 1 && (
                          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8B9A6]">
                            Two independent services
                          </p>
                        )}
                      </motion.div>

                      <div className="pt-5 border-t border-[#3B332E] flex flex-wrap items-center gap-x-7 gap-y-3">
                        {entry.destinations.map((dest) => (
                          <Link
                            key={dest.serviceSlug}
                            to={dest.href}
                            className="inline-flex items-center gap-2 text-sm xl:text-[0.9375rem] font-semibold text-[#FFB800] hover:text-[#FFD15C] transition-colors duration-200 motion-reduce:transition-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] focus-visible:ring-offset-2 focus-visible:ring-offset-[#241F1C] rounded-[2px]"
                          >
                            <span>{dest.label}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="w-4 h-4 transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Dedicated Rectangular Service Photograph (Separate from Text) */}
                    <div className="w-full xl:w-[40%] xl:max-w-[360px] shrink-0 flex flex-col justify-end">
                      <div className="aspect-[5/3] w-full overflow-hidden rounded-[3px] border border-[#3B332E] bg-[#1C1815]">
                        <motion.img
                          key={entry.visual.slug}
                          src={assetUrl(entry.visual.imagePath)}
                          alt={entry.visual.imageAlt}
                          width={entry.visual.width}
                          height={entry.visual.height}
                          loading="lazy"
                          decoding="async"
                          initial={reducedMotion ? false : { opacity: 0.72 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: reducedMotion
                              ? 0
                              : CAPABILITY_TIMING.photoEntranceSec,
                            ease: CAPABILITY_EASE,
                          }}
                          className={`w-full h-full object-cover ${
                            entry.visual.imageObjectPosition ?? 'object-center'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-controls={panelRegionId}
                    aria-label={`Expand ${entry.title} in ${activeDivision.title}`}
                    onClick={() => handleActivateEntry(entry.id, true)}
                    className="w-full h-full flex flex-col items-center justify-between py-6 px-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB800]"
                  >
                    <span className="text-xs font-bold tracking-[0.2em] text-[#FFB800] tabular-nums">
                      {entry.number}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                      className="text-[15px] xl:text-base font-semibold tracking-[0.02em] text-[#F7F3EB] whitespace-nowrap select-none"
                    >
                      {entry.verticalLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#79543A]"
                    />
                  </button>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* =====================================================================
            TABLET & MOBILE: EDITORIAL DISCLOSURE LAYOUT (< 1024px)
           ===================================================================== */}
        <div className="lg:hidden mt-7 space-y-5">
          {/* Clean Rectangular Service Photograph (Zero Overlays) */}
          <div className="aspect-[5/3] max-h-[260px] w-full overflow-hidden rounded-[4px] border border-[#DED4C4] bg-[#241F1C]">
            <img
              key={activeEntry.visual.slug}
              src={assetUrl(activeEntry.visual.imagePath)}
              alt={activeEntry.visual.imageAlt}
              width={activeEntry.visual.width}
              height={activeEntry.visual.height}
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover ${
                activeEntry.visual.imageObjectPosition ?? 'object-center'
              }`}
            />
          </div>

          {/* Horizontal Service Disclosure List */}
          <div className="divide-y divide-[#3E352F] rounded-[4px] border border-[#3E352F] bg-[#241F1C] overflow-hidden">
            {activeDivision.entries.map((entry) => {
              const isActive = entry.id === activeEntryId;
              const mobileRegionId = `capability-mobile-panel-${activeDivision.slug}-${entry.id}`;

              return (
                <div
                  key={entry.id}
                  className={isActive ? 'bg-[#241F1C]' : 'bg-[#2E2723]'}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={mobileRegionId}
                    onClick={() => handleActivateEntry(entry.id, false)}
                    className="w-full min-h-[56px] px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB800]"
                  >
                    <span className="flex items-baseline gap-3 min-w-0">
                      <span className="text-xs font-bold tracking-[0.18em] text-[#FFB800] tabular-nums shrink-0">
                        {entry.number}
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-[#FAF8F5] leading-snug">
                        {entry.title}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-[#FFB800] shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                        isActive ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isActive && (
                    <div
                      id={mobileRegionId}
                      role="region"
                      aria-label={`${entry.title} — ${activeDivision.title}`}
                      className="px-4 sm:px-6 pb-5 pt-1"
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-[#E7DFD3]">
                        {entry.description}
                      </p>
                      {entry.destinations.length > 1 && (
                        <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8B9A6]">
                          Two independent services
                        </p>
                      )}
                      <div className="mt-4 pt-4 border-t border-[#3B332E] flex flex-wrap items-center gap-x-6 gap-y-3">
                        {entry.destinations.map((dest) => (
                          <Link
                            key={dest.serviceSlug}
                            to={dest.href}
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#FFB800] hover:text-[#FFD15C] transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] focus-visible:ring-offset-2 focus-visible:ring-offset-[#241F1C] rounded-[2px]"
                          >
                            <span>{dest.label}</span>
                            <ArrowRight aria-hidden="true" className="w-4 h-4" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
