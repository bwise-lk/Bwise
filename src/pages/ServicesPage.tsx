import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Cpu,
  Megaphone,
  Lightbulb,
} from 'lucide-react';
import {
  MAIN_SERVICE_CATEGORIES,
  MainCategorySlug,
  getMainCategoryBySlug,
  getServicesByCategory,
  getServiceBySlug,
} from '../data/servicesData';
import { getServiceShowcaseContent } from '../data/serviceShowcaseContent';
import { ServiceIcon } from '../components/hive/HoneycombGrid3D';
import { BwiseBeeCharacter } from '../components/hive/BwiseBeeCharacter';
import { HiveCornerDecorations } from '../components/layout/HiveCornerDecorations';
import { Reveal, StaggerGroup, StaggerItem } from '../components/motion/ScrollReveal';
import { EditorialServiceShowcase } from '../components/services/EditorialServiceShowcase';
import { useConsultationModal } from '../context/ConsultationModalContext';

const SERVICE_VISUAL_MAP: Record<string, string> = {
  'web-development': '/assets/pages/services/software-solutions/web-development.webp',
  'mobile-app-development': '/assets/pages/services/software-solutions/mobile-app-development.webp',
  'ui-ux-design': '/assets/pages/services/software-solutions/ui-ux-design.webp',
  'application-testing': '/assets/pages/services/software-solutions/application-testing.webp',
  'search-engine-optimisation': '/assets/pages/services/software-solutions/search-engine-optimisation.webp',
  'generative-engine-optimisation': '/assets/pages/services/software-solutions/generative-engine-optimisation.webp',
  'artificial-intelligence-optimization': '/assets/pages/services/software-solutions/artificial-intelligence-optimization.webp',
  'social-media-advertising': '/assets/pages/services/social-media-marketing/social-media-advertising.webp',
  'social-media-management': '/assets/pages/services/social-media-marketing/social-media-management.webp',
  'content-marketing': '/assets/pages/services/social-media-marketing/content-marketing.webp',
  'brand-management': '/assets/pages/services/digital-strategy-ideas/brand-management.webp',
  'unique-logo-design': '/assets/pages/services/digital-strategy-ideas/unique-logo-design.webp',
  'digital-analytics': '/assets/pages/services/digital-strategy-ideas/digital-analytics.webp',
};

const getScrollBehavior = (): ScrollBehavior =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

export const ServicesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { openConsultationModal } = useConsultationModal();

  const queryCategory = searchParams.get('category');
  const queryService = searchParams.get('service');
  const hashSlug = location.hash ? location.hash.replace('#', '') : null;

  let initialCategorySlug: MainCategorySlug = 'software-solutions';
  if (queryCategory && MAIN_SERVICE_CATEGORIES.some((c) => c.slug === queryCategory)) {
    initialCategorySlug = queryCategory as MainCategorySlug;
  } else if (hashSlug && MAIN_SERVICE_CATEGORIES.some((c) => c.slug === hashSlug)) {
    initialCategorySlug = hashSlug as MainCategorySlug;
  } else if (queryService || hashSlug) {
    const matchedService = getServiceBySlug(queryService || hashSlug);
    initialCategorySlug = matchedService.categorySlug;
  }

  const [activeCategorySlug, setActiveCategorySlug] = useState<MainCategorySlug>(initialCategorySlug);
  const activeCategory = getMainCategoryBySlug(activeCategorySlug);
  const subServices = getServicesByCategory(activeCategorySlug);

  const stickyNavRef = useRef<HTMLDivElement>(null);
  const pendingScrollTimerRef = useRef<number | null>(null);
  const pendingScrollRafRef = useRef<number | null>(null);

  const [stickyMetrics, setStickyMetrics] = useState<{ stickyBottom: number; gap: number }>(() => {
    const isDesktop = typeof window !== 'undefined' ? window.innerWidth >= 640 : true;
    return {
      stickyBottom: isDesktop ? 150 : 180,
      gap: isDesktop ? 32 : 24,
    };
  });

  useLayoutEffect(() => {
    const navEl = stickyNavRef.current;
    if (!navEl || typeof window === 'undefined') return;

    const measure = () => {
      const computedTop = parseFloat(window.getComputedStyle(navEl).top) || 0;
      const height = navEl.getBoundingClientRect().height;
      const stickyBottom = Math.ceil(computedTop + height);
      const gap = window.innerWidth >= 640 ? 32 : 24;

      setStickyMetrics((prev) =>
        prev.stickyBottom === stickyBottom && prev.gap === gap
          ? prev
          : { stickyBottom, gap }
      );
    };

    measure();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(navEl);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const cancelPendingScroll = useCallback(() => {
    if (pendingScrollTimerRef.current !== null) {
      window.clearTimeout(pendingScrollTimerRef.current);
      pendingScrollTimerRef.current = null;
    }
    if (pendingScrollRafRef.current !== null) {
      window.cancelAnimationFrame(pendingScrollRafRef.current);
      pendingScrollRafRef.current = null;
    }
  }, []);

  const scrollToTargetId = useCallback(
    (targetId: string) => {
      cancelPendingScroll();
      const isMainCategory = MAIN_SERVICE_CATEGORIES.some((c) => c.slug === targetId);
      const behavior = getScrollBehavior();

      pendingScrollTimerRef.current = window.setTimeout(() => {
        pendingScrollTimerRef.current = null;
        pendingScrollRafRef.current = window.requestAnimationFrame(() => {
          pendingScrollRafRef.current = null;
          if (isMainCategory) {
            window.scrollTo({ top: 0, behavior });
            return;
          }
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior, block: 'start' });
          }
        });
      }, 120);
    },
    [cancelPendingScroll]
  );

  useEffect(() => {
    const cat = searchParams.get('category');
    const svc = searchParams.get('service');
    const hash = location.hash ? location.hash.replace('#', '') : null;

    if (cat && MAIN_SERVICE_CATEGORIES.some((c) => c.slug === cat)) {
      setActiveCategorySlug(cat as MainCategorySlug);
    } else if (hash && MAIN_SERVICE_CATEGORIES.some((c) => c.slug === hash)) {
      setActiveCategorySlug(hash as MainCategorySlug);
    } else if (svc || hash) {
      const matched = getServiceBySlug(svc || hash);
      setActiveCategorySlug(matched.categorySlug);
    }
  }, [searchParams, location.hash]);

  useEffect(() => {
    const target = queryService || (location.hash ? location.hash.replace('#', '') : null);
    if (target) {
      scrollToTargetId(target);
    }
    return cancelPendingScroll;
  }, [queryService, location.hash, activeCategorySlug, scrollToTargetId, cancelPendingScroll]);

  const handleSelectCategory = (catSlug: MainCategorySlug) => {
    cancelPendingScroll();
    setActiveCategorySlug(catSlug);
    setSearchParams({ category: catSlug });
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  };

  const servicesRootStyle = {
    '--services-sticky-bottom': `${stickyMetrics.stickyBottom}px`,
    '--services-anchor-gap': `${stickyMetrics.gap}px`,
    '--services-anchor-offset': `${stickyMetrics.stickyBottom + stickyMetrics.gap}px`,
  } as React.CSSProperties;

  return (
    <div
      style={servicesRootStyle}
      className="min-h-screen bg-honeycomb-pattern relative overflow-x-clip pt-[78px] sm:pt-[88px] pb-20"
    >
      <HiveCornerDecorations />

      {/* =====================================================================
          STICKY TOP CATEGORY SWITCHER BAR (3 Main Categories)
         ===================================================================== */}
      <div
        ref={stickyNavRef}
        className="bg-white/90 backdrop-blur-md border-b border-amber-200/60 sticky top-[78px] sm:top-[88px] z-30 shadow-xs"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 shrink-0 flex items-center gap-1.5 bg-amber-100/80 px-2.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                12 Connected Studios
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              {MAIN_SERVICE_CATEGORIES.map((cat) => {
                const isCurrent = cat.slug === activeCategorySlug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.slug)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                      isCurrent
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/25 scale-[1.02]'
                        : 'bg-white hover:bg-amber-50 text-stone-700 border border-stone-200/80 hover:border-amber-300'
                    }`}
                  >
                    {cat.slug === 'software-solutions' && <Cpu className="w-3.5 h-3.5" />}
                    {cat.slug === 'social-media-marketing' && <Megaphone className="w-3.5 h-3.5" />}
                    {cat.slug === 'digital-strategy-ideas' && <Lightbulb className="w-3.5 h-3.5" />}
                    <span>{cat.title}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isCurrent ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {cat.subServiceSlugs.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          CONCISE STUDIO DIVISION HERO BANNER
         ===================================================================== */}
      <div
        id={activeCategory.slug}
        className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-8 scroll-mt-[var(--services-sticky-bottom)]"
      >
        <motion.div
          key={activeCategory.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[32px] bg-gradient-to-br from-white via-amber-50/50 to-amber-100/40 p-6 sm:p-9 border border-amber-200/80 shadow-[0_18px_50px_rgba(245,158,11,0.1)] relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  {activeCategory.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                {activeCategory.title}
              </h1>

              <p className="text-sm sm:text-base font-semibold text-stone-600 leading-relaxed">
                {activeCategory.tagline}
              </p>
            </div>

            <div className="hidden lg:flex items-center justify-center shrink-0">
              <BwiseBeeCharacter className="w-32 h-32 drop-shadow-lg" />
            </div>
          </div>

          {/* Interactive Sub-Service Jump Pills */}
          <StaggerGroup
            className="mt-6 pt-5 border-t border-amber-200/70 flex flex-wrap items-center gap-2"
            stagger={0.04}
          >
            {subServices.map((sub, sIdx) => (
              <StaggerItem key={sub.id} distance={10}>
                <a
                  href={`#${sub.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const nextHash = `#${sub.slug}`;
                    if (location.hash === nextHash) {
                      scrollToTargetId(sub.slug);
                    } else {
                      navigate(`/services?category=${activeCategory.slug}${nextHash}`, { replace: true });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-amber-500 hover:text-white text-stone-700 text-xs font-bold border border-amber-200/80 shadow-2xs transition-all hover:scale-105"
                >
                  <ServiceIcon name={sub.iconName} className="w-3.5 h-3.5" />
                  <span>
                    {sIdx + 1}. {sub.title}
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </motion.div>
      </div>

      {/* =====================================================================
          VISUAL-FIRST SUB-SERVICE STUDIOS
         ===================================================================== */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {subServices.map((service, index) => {
          const showcase = getServiceShowcaseContent(service.slug);
          const deliverables = showcase?.deliverables ?? [
            service.detail.problemsSolved[0]?.title || service.title,
            service.detail.problemsSolved[1]?.title || service.category,
            service.detail.problemsSolved[2]?.title || service.shortTitle,
          ];
          const eyebrow = `${String(index + 1).padStart(2, '0')} / ${activeCategory.title.toUpperCase()}`;

          return (
            <EditorialServiceShowcase
              key={service.id}
              id={service.slug}
              eyebrow={eyebrow}
              title={showcase?.displayTitle ?? service.title}
              tagline={showcase?.tagline ?? service.tagline}
              description={showcase?.description ?? service.detail.overviewDescription}
              deliverables={deliverables}
              imageSrc={SERVICE_VISUAL_MAP[service.slug] || '/assets/pages/careers/hive-studio-hero.jpg'}
              imageAlt={showcase?.imageAlt ?? service.title}
              imagePosition={index % 2 === 0 ? 'right' : 'left'}
              imageObjectPosition={showcase?.imageObjectPosition}
              showDivider={index < subServices.length - 1}
              isTargeted={queryService === service.slug || hashSlug === service.slug}
              primaryCtaLabel="Discuss Your Project"
              secondaryCtaLabel="View Our Work"
              secondaryCtaTo="/portfolio"
              onPrimaryCta={openConsultationModal}
            />
          );
        })}
      </div>

      {/* =====================================================================
          CONCISE BOTTOM CTA BANNER
         ===================================================================== */}
      <Reveal scale={0.97} className="max-w-[1240px] mx-auto px-4 sm:px-8 mt-8">
        <div className="relative rounded-[32px] bg-gradient-to-r from-[#F9E2AE]/90 via-[#FFF8E7]/95 to-[#F9E4B7]/90 p-7 sm:p-10 text-stone-900 shadow-[0_18px_50px_rgba(245,158,11,0.16)] border-2 border-amber-300/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              BWise · Jaffna, Sri Lanka
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
              Ready to launch your {activeCategory.title} project with our team?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openConsultationModal}
              className="px-7 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs sm:text-sm font-bold shadow-md transition hover:scale-105 cursor-pointer"
            >
              Book a Free Consultation →
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
