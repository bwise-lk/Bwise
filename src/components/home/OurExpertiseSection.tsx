import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { MainCategorySlug } from '../../data/servicesData';
import { Reveal } from '../motion/ScrollReveal';
import { assetUrl } from '../../utils/assets';

interface TechLogoItem {
  id: string;
  name: string;
  domain: string;
  serviceLabel: string;
  logoPath: string;
  categorySlug: MainCategorySlug;
  serviceSlug: string;
}

/**
 * Official full-color brand logos representing BWise's real engineering, AI, QA,
 * design, analytics, and marketing stack from servicesData.ts.
 */
const BWISE_TECH_LOGOS: TechLogoItem[] = [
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

export const OurExpertiseSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedInside, setIsFocusedInside] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedTouchTech, setSelectedTouchTech] = useState<TechLogoItem | null>(null);
  const [isTouchOrCompact, setIsTouchOrCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(hover: none), (max-width: 767px)').matches
      : false
  );

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const pointerDownRef = useRef(false);
  const hasCapturedPointerRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const draggedDistanceRef = useRef(0);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(hover: none), (max-width: 767px)');
    const sync = () => {
      setIsTouchOrCompact(mql.matches);
      if (!mql.matches) {
        setSelectedTouchTech(null);
      }
    };
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, []);

  const isMotionPaused = Boolean(
    prefersReducedMotion ||
      userPaused ||
      isHovered ||
      isFocusedInside ||
      isDragging ||
      selectedTouchTech
  );
  const isPausedRef = useRef(isMotionPaused);
  isPausedRef.current = isMotionPaused;

  useEffect(() => {
    const firstSet = firstSetRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!firstSet || !viewport || !track) return;

    const measure = () => {
      setWidthRef.current = firstSet.offsetWidth;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(firstSet);

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(viewport);

    let animId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      animId = requestAnimationFrame(step);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisibleRef.current || isPausedRef.current) return;

      const loopWidth = setWidthRef.current;
      if (loopWidth <= 0) return;

      offsetRef.current = (offsetRef.current + 66 * dt) % loopWidth;
      track.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
    };

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const wrapOffset = (val: number) => {
    const w = setWidthRef.current;
    if (w <= 0) return 0;
    return ((val % w) + w) % w;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerDownRef.current = true;
    hasCapturedPointerRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    draggedDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(dx));

    // Only engage drag-capture once horizontal movement exceeds 6px so normal clicks/taps pass cleanly to child links/buttons
    if (!hasCapturedPointerRef.current) {
      if (draggedDistanceRef.current <= 6) return;
      hasCapturedPointerRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
    }

    const next = wrapOffset(dragStartOffsetRef.current - dx);
    offsetRef.current = next;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${next.toFixed(2)}px, 0, 0)`;
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    pointerDownRef.current = false;
    if (hasCapturedPointerRef.current) {
      hasCapturedPointerRef.current = false;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const renderLogoSet = (isDuplicate: boolean) => (
    <div
      ref={isDuplicate ? undefined : firstSetRef}
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="flex items-center shrink-0 gap-5 sm:gap-9 lg:gap-12 pr-5 sm:pr-9 lg:pr-12"
    >
      {BWISE_TECH_LOGOS.map((item) => {
        const href = `/services?category=${item.categorySlug}&service=${item.serviceSlug}#${item.serviceSlug}`;
        const isTouchSelected = selectedTouchTech?.id === item.id;

        const logoVisual = (
          <>
            {/* Modern Desktop Hover & Keyboard-Focus Floating Tooltip (never clipped) */}
            <span
              role="tooltip"
              aria-hidden="true"
              className="hidden md:inline-flex items-center gap-1.5 pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-[#1A1612] text-white text-xs font-semibold tracking-tight whitespace-nowrap shadow-[0_10px_26px_rgba(26,22,18,0.24)] ring-1 ring-amber-400/35 opacity-0 translate-y-1.5 scale-95 group-hover/logo:opacity-100 group-hover/logo:translate-y-0 group-hover/logo:scale-100 group-focus-visible/logo:opacity-100 group-focus-visible/logo:translate-y-0 group-focus-visible/logo:scale-100 transition-[opacity,transform] duration-200 ease-out"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
              <span>{item.name}</span>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#1A1612] border-r border-b border-amber-400/20" />
            </span>

            {/* Prominent Official Full-Color Brand Logo Container */}
            <span
              className={`relative flex items-center justify-center w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] md:w-[92px] md:h-[92px] rounded-2xl border transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out ${
                isTouchSelected
                  ? 'bg-white border-amber-400 shadow-[0_12px_28px_rgba(245,158,11,0.18)] -translate-y-1'
                  : 'bg-white/65 border-stone-200/70 shadow-[0_2px_10px_rgba(26,22,18,0.03)] group-hover/logo:bg-white group-hover/logo:border-amber-300/90 group-hover/logo:shadow-[0_14px_30px_rgba(245,158,11,0.14)] group-hover/logo:-translate-y-1.5 group-focus-visible/logo:bg-white group-focus-visible/logo:border-amber-400 group-focus-visible/logo:-translate-y-1.5'
              }`}
            >
              <img
                src={assetUrl(item.logoPath)}
                alt={item.name}
                width={56}
                height={56}
                loading="lazy"
                draggable={false}
                className="w-11 h-11 sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] object-contain select-none transition-transform duration-300 ease-out group-hover/logo:scale-[1.1] group-focus-visible/logo:scale-[1.1]"
              />
            </span>

            {/* Mobile & Touch-Device Persistent Label (no hover required) */}
            <span className="mt-2.5 text-[11.5px] font-semibold text-stone-700 text-center whitespace-nowrap md:hidden [@media(hover:none)]:block">
              {item.name}
            </span>
          </>
        );

        if (isTouchOrCompact) {
          return (
            <button
              key={`${isDuplicate ? 'dup-' : ''}${item.id}`}
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              aria-pressed={isTouchSelected}
              aria-label={`${item.name} — ${item.domain}`}
              onClick={() => {
                if (draggedDistanceRef.current > 8) return;
                setSelectedTouchTech((cur) => (cur?.id === item.id ? null : item));
              }}
              className="group/logo relative flex flex-col items-center justify-center shrink-0 min-w-[84px] select-none cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 rounded-2xl"
            >
              {logoVisual}
            </button>
          );
        }

        return (
          <Link
            key={`${isDuplicate ? 'dup-' : ''}${item.id}`}
            to={href}
            tabIndex={isDuplicate ? -1 : 0}
            draggable={false}
            aria-label={`${item.name} — explore ${item.serviceLabel}`}
            onClick={(e) => {
              if (draggedDistanceRef.current > 8) {
                e.preventDefault();
              }
            }}
            className="group/logo relative flex flex-col items-center justify-center shrink-0 select-none focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 rounded-2xl"
          >
            {logoVisual}
          </Link>
        );
      })}
    </div>
  );

  return (
    <section
      id="our-expertise"
      className="relative bg-[#FAF8F5] text-[#1A1612] py-14 sm:py-18 lg:py-20 border-t border-amber-200/60 overflow-x-clip"
    >
      {/* Subtle warm editorial top glow bridging smoothly from dark DigitalEcosystemSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36"
        style={{
          background:
            'radial-gradient(ellipse 68% 100% at 50% 0%, rgba(245, 158, 11, 0.08) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Centered Header + Pause/Play Control */}
        <Reveal className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-stone-200/90 text-stone-700 text-xs font-semibold tracking-wide shadow-[0_2px_8px_rgba(26,22,18,0.04)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            <span>Our Expertise</span>
          </span>

          <div className="mt-3.5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <h2 className="font-extrabold tracking-[-0.025em] leading-[1.15] text-[#1A1612] text-[clamp(1.65rem,1.2rem+1.45vw,2.45rem)]">
              Technologies &amp; Platforms Behind Our Expertise
            </h2>

            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                aria-label={userPaused ? 'Resume technology marquee' : 'Pause technology marquee'}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-white border border-stone-200/90 hover:border-amber-400 text-xs font-semibold text-stone-700 hover:text-stone-950 shadow-[0_2px_6px_rgba(26,22,18,0.04)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                {userPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            )}
          </div>
        </Reveal>

        {/* Prominent Official Brand Logos Continuous Auto-Scrolling Marquee */}
        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="BWise technologies and platforms"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocusedInside(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocusedInside(false);
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          style={{ touchAction: 'pan-y' }}
          className={`relative mt-4 sm:mt-5 w-full ${
            prefersReducedMotion
              ? 'overflow-x-auto no-scrollbar'
              : 'overflow-hidden cursor-grab active:cursor-grabbing'
          }`}
        >
          {/* Left & Right Soft Edge Dissolve Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-24 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-24 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent"
          />

          {/* Generous top padding (pt-14) ensures desktop hover tooltips are never clipped */}
          <div
            ref={trackRef}
            className="flex items-start pt-5 md:pt-14 pb-4 will-change-transform"
          >
            {renderLogoSet(false)}
            {!prefersReducedMotion && renderLogoSet(true)}
          </div>
        </div>

        {/* Touch & Mobile Interactive Detail Bar (appears cleanly when user taps any logo) */}
        {isTouchOrCompact && (
          <div className="mt-2 min-h-[44px] flex items-center justify-center">
            {selectedTouchTech ? (
              <div className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-amber-300/90 shadow-[0_10px_28px_rgba(245,158,11,0.14)] max-w-full">
                <img
                  src={assetUrl(selectedTouchTech.logoPath)}
                  alt=""
                  width={24}
                  height={24}
                  className="w-6 h-6 object-contain shrink-0"
                />
                <div className="text-left">
                  <p className="text-xs font-extrabold text-stone-900 leading-tight">
                    {selectedTouchTech.name}
                  </p>
                  <p className="text-[11px] text-stone-600 leading-tight">
                    {selectedTouchTech.domain}
                  </p>
                </div>
                <Link
                  to={`/services?category=${selectedTouchTech.categorySlug}&service=${selectedTouchTech.serviceSlug}#${selectedTouchTech.serviceSlug}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1A1612] hover:bg-stone-800 text-white text-[11px] font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  <span>Explore {selectedTouchTech.serviceLabel}</span>
                  <ArrowRight className="w-3 h-3 text-[#F59E0B]" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedTouchTech(null)}
                  aria-label="Clear selected technology"
                  className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className="text-[11.5px] font-medium text-stone-500 text-center">
                Swipe horizontally or tap any logo to explore its BWise service studio.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
