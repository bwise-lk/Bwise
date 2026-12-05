import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { Reveal } from '../motion/ScrollReveal';
import { assetUrl } from '../../utils/assets';
import {
  TechnologyTrack,
  type TechLogoItem,
  type TooltipAnchorPayload,
} from './TechnologyTrack';
import {
  useTechnologyCurrent,
  type TechTrackHandle,
} from './useTechnologyCurrent';

/**
 * Official full-color brand logos representing BWise's real engineering, AI, QA,
 * design, analytics, and marketing stack from servicesData.ts.
 */
export const BWISE_TECH_LOGOS: readonly TechLogoItem[] = [
  {
    id: 'react',
    name: 'React',
    domain: 'Frontend Engineering',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/react.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    domain: 'Full-Stack Web',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/nextjs.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    domain: 'Type-Safe Engineering',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/typescript.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    domain: 'Design Systems',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/tailwindcss.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'flutter',
    name: 'Flutter',
    domain: 'Cross-Platform Mobile',
    serviceLabel: 'Mobile App Development',
    logoPath: '/assets/tech-logos/flutter.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'mobile-app-development',
  },
  {
    id: 'dotnetcore',
    name: 'ASP .NET Core',
    domain: 'Enterprise Backend',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/dotnetcore.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    domain: 'Cloud Database & Auth',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/supabase.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    domain: 'Relational Data',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/postgresql.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    domain: 'Realtime & Mobile Cloud',
    serviceLabel: 'Mobile App Development',
    logoPath: '/assets/tech-logos/firebase.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'mobile-app-development',
  },
  {
    id: 'figma',
    name: 'Figma',
    domain: 'UI/UX Prototyping',
    serviceLabel: 'UI/UX Design',
    logoPath: '/assets/tech-logos/figma.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'ui-ux-design',
  },
  {
    id: 'playwright',
    name: 'Playwright',
    domain: 'Automated QA Testing',
    serviceLabel: 'Application Testing',
    logoPath: '/assets/tech-logos/playwright.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'application-testing',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    domain: 'AI Optimization (AIO)',
    serviceLabel: 'AI Optimization',
    logoPath: '/assets/tech-logos/gemini.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'artificial-intelligence-optimization',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    domain: 'AI Agents & Workflows',
    serviceLabel: 'AI Optimization',
    logoPath: '/assets/tech-logos/openai.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'artificial-intelligence-optimization',
  },
  {
    id: 'n8n',
    name: 'n8n',
    domain: 'Intelligent Automation',
    serviceLabel: 'AI Optimization',
    logoPath: '/assets/tech-logos/n8n.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'artificial-intelligence-optimization',
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics 4',
    domain: 'Attribution & BI',
    serviceLabel: 'Digital Analytics',
    logoPath: '/assets/tech-logos/google-analytics.svg',
    categorySlug: 'digital-strategy-ideas',
    serviceSlug: 'digital-analytics',
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    domain: 'Social Media Advertising',
    serviceLabel: 'Social Media Advertising',
    logoPath: '/assets/tech-logos/meta.svg',
    categorySlug: 'social-media-marketing',
    serviceSlug: 'social-media-advertising',
  },
  {
    id: 'angular',
    name: 'Angular',
    domain: 'Web Architecture',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/angular.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    domain: 'Edge Deployment',
    serviceLabel: 'Web Development',
    logoPath: '/assets/tech-logos/vercel.svg',
    categorySlug: 'software-solutions',
    serviceSlug: 'web-development',
  },
];

const UPPER_ROW_LOGOS = BWISE_TECH_LOGOS.slice(0, 9);
const LOWER_ROW_LOGOS = BWISE_TECH_LOGOS.slice(9, 18);

interface FloatingTooltipState {
  name: string;
  x: number;
  y: number;
}

export const OurExpertiseSection: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedInside, setIsFocusedInside] = useState(false);
  const [draggingRows, setDraggingRows] = useState<{
    upper: boolean;
    lower: boolean;
  }>({ upper: false, lower: false });
  const [selectedTouchTech, setSelectedTouchTech] = useState<TechLogoItem | null>(null);
  const [tooltip, setTooltip] = useState<FloatingTooltipState | null>(null);
  const [isTouchOrCompact, setIsTouchOrCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(hover: none), (max-width: 767px)').matches
      : false
  );

  const sectionRef = useRef<HTMLElement>(null);
  const showcaseContainerRef = useRef<HTMLDivElement>(null);
  const trackHandlesRef = useRef<Record<'upper' | 'lower', TechTrackHandle | null>>({
    upper: null,
    lower: null,
  });
  const itemElementsRef = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(hover: none), (max-width: 767px)');
    const sync = () => {
      setIsTouchOrCompact(mql.matches);
      if (!mql.matches) {
        setSelectedTouchTech(null);
      } else {
        setTooltip(null);
      }
    };
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, []);

  const isDraggingAny = draggingRows.upper || draggingRows.lower;
  const isMotionPaused = Boolean(
    prefersReducedMotion ||
      userPaused ||
      isHovered ||
      isFocusedInside ||
      isDraggingAny ||
      selectedTouchTech
  );

  useTechnologyCurrent({
    sectionRef,
    isPaused: isMotionPaused,
    trackHandlesRef,
  });

  const registerHandle = useCallback(
    (rowId: 'upper' | 'lower', handle: TechTrackHandle | null) => {
      trackHandlesRef.current[rowId] = handle;
    },
    []
  );

  const registerItemElement = useCallback((id: string, el: HTMLElement | null) => {
    itemElementsRef.current[id] = el;
  }, []);

  const handleDragStateChange = useCallback(
    (rowId: 'upper' | 'lower', dragging: boolean) => {
      setDraggingRows((prev) =>
        prev[rowId] === dragging ? prev : { ...prev, [rowId]: dragging }
      );
    },
    []
  );

  const handleSelectTouchTech = useCallback((item: TechLogoItem) => {
    setSelectedTouchTech((cur) => (cur?.id === item.id ? null : item));
  }, []);

  const handleClearTouchTech = useCallback(() => {
    const prevId = selectedTouchTech?.id ?? null;
    setSelectedTouchTech(null);
    if (prevId) {
      window.requestAnimationFrame(() => {
        itemElementsRef.current[prevId]?.focus({ preventScroll: true });
      });
    }
  }, [selectedTouchTech]);

  const handleTooltipChange = useCallback(
    (payload: TooltipAnchorPayload | null) => {
      if (!payload || !showcaseContainerRef.current) {
        setTooltip(null);
        return;
      }

      const containerRect = showcaseContainerRef.current.getBoundingClientRect();
      const anchorRect = payload.anchorEl.getBoundingClientRect();
      const rawCenterX = anchorRect.left - containerRect.left + anchorRect.width / 2;
      const clampedX = Math.max(
        76,
        Math.min(containerRect.width - 76, rawCenterX)
      );
      const y = anchorRect.top - containerRect.top - 10;

      setTooltip({
        name: payload.item.name,
        x: clampedX,
        y,
      });
    },
    []
  );

  return (
    <section
      id="our-expertise"
      ref={sectionRef}
      aria-labelledby="our-expertise-heading"
      className="relative bg-[#FAF8F5] text-[#292524] py-14 sm:py-20 lg:py-24 border-b border-[#DED4C4] overflow-x-clip"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Centered Editorial Header + Shared Pause/Play Control */}
        <Reveal className="flex flex-col items-center text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            OUR EXPERTISE
          </p>

          <div className="mt-3.5 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <h2
              id="our-expertise-heading"
              className="font-bold tracking-[-0.025em] leading-[1.12] text-[#292524] text-[clamp(1.75rem,3.2vw,3.25rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Technologies &amp; Platforms Behind Our Expertise
            </h2>

            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                aria-label={
                  userPaused
                    ? 'Resume technology marquee'
                    : 'Pause technology marquee'
                }
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FFFCF7] border border-[#DED4C4] hover:border-[#B45309] text-xs font-semibold text-[#292524] transition-colors duration-200 motion-reduce:transition-none cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
              >
                {userPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            )}
          </div>
        </Reveal>

        {/* Double-Row Counterflow Technology Current */}
        <div
          ref={showcaseContainerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setTooltip(null);
          }}
          onFocus={() => setIsFocusedInside(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocusedInside(false);
              setTooltip(null);
            }
          }}
          className="relative mt-8 sm:mt-10 md:mt-12 pt-2 md:pt-8 space-y-4 sm:space-y-5 md:space-y-6"
        >
          {/* Shared Clipped-Safe Desktop Floating Tooltip (non-interactive, visually identifies active tile) */}
          {!isTouchOrCompact && tooltip && (
            <div
              aria-hidden="true"
              style={{
                left: `${tooltip.x.toFixed(1)}px`,
                top: `${tooltip.y.toFixed(1)}px`,
              }}
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241F1C] text-[#FAF8F5] text-xs font-semibold tracking-tight whitespace-nowrap border border-[#FFB800]/30"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800] shrink-0" />
              <span>{tooltip.name}</span>
            </div>
          )}

          {/* Upper Row — 9 Technologies (Right to Left) */}
          <TechnologyTrack
            rowId="upper"
            rowLabel="Technologies and platforms — upper row"
            items={UPPER_ROW_LOGOS}
            direction={1}
            initialPhaseFraction={0}
            reducedMotion={prefersReducedMotion}
            isTouchOrCompact={isTouchOrCompact}
            selectedTouchTechId={selectedTouchTech?.id ?? null}
            isFocusedInsideSection={isFocusedInside}
            onSelectTouchTech={handleSelectTouchTech}
            onDragStateChange={handleDragStateChange}
            onTooltipChange={handleTooltipChange}
            registerHandle={registerHandle}
            registerItemElement={registerItemElement}
          />

          {/* Lower Row — 9 Technologies (Left to Right, Half-Pitch Phase Offset) */}
          <TechnologyTrack
            rowId="lower"
            rowLabel="Technologies and platforms — lower row"
            items={LOWER_ROW_LOGOS}
            direction={-1}
            initialPhaseFraction={0.5}
            reducedMotion={prefersReducedMotion}
            isTouchOrCompact={isTouchOrCompact}
            selectedTouchTechId={selectedTouchTech?.id ?? null}
            isFocusedInsideSection={isFocusedInside}
            onSelectTouchTech={handleSelectTouchTech}
            onDragStateChange={handleDragStateChange}
            onTooltipChange={handleTooltipChange}
            registerHandle={registerHandle}
            registerItemElement={registerItemElement}
          />
        </div>

        {/* Shared Compact Editorial Mobile & Touch Technology Detail Bar */}
        {isTouchOrCompact && (
          <div className="mt-5 min-h-[48px] flex items-center justify-center">
            {selectedTouchTech ? (
              <div
                role="region"
                aria-label={`${selectedTouchTech.name} details`}
                className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-[12px] bg-white border border-[#DED4C4] max-w-full"
              >
                <img
                  src={assetUrl(selectedTouchTech.logoPath)}
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="w-6 h-6 object-contain shrink-0"
                />
                <div className="text-left">
                  <p className="text-xs font-bold text-[#292524] leading-tight">
                    {selectedTouchTech.name}
                  </p>
                  <p className="text-[11px] text-[#57534E] leading-tight">
                    {selectedTouchTech.domain}
                  </p>
                </div>
                <Link
                  to={`/services?category=${selectedTouchTech.categorySlug}&service=${selectedTouchTech.serviceSlug}#${selectedTouchTech.serviceSlug}`}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#292524] hover:bg-[#1C1917] text-[#FAF8F5] text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <span>Explore {selectedTouchTech.serviceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FFB800]" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={handleClearTouchTech}
                  aria-label="Clear selected technology"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#57534E] hover:text-[#292524] hover:bg-[#F7F3EB] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className="text-xs font-medium text-[#57534E] text-center">
                Swipe or tap a technology to explore its related service.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
