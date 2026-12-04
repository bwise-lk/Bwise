import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import {
  ABOUT_INVIEW_OPTIONS,
  ABOUT_TIMING,
  getDiptychPhotoVariants,
  getEditorialRiseVariants,
  useAboutDesktopMotion,
} from './aboutMotion';

interface ExpertiseArea {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

const CONNECTED_EXPERTISE: readonly ExpertiseArea[] = [
  {
    id: 'software-development',
    title: 'Software development',
    description: 'Web, mobile & testing.',
  },
  {
    id: 'design-branding',
    title: 'Design & branding',
    description: 'UI/UX, visual identity & brand strategy.',
  },
  {
    id: 'digital-marketing',
    title: 'Digital marketing',
    description: 'Social media, content & analytics.',
  },
  {
    id: 'ai-search-visibility',
    title: 'AI & search visibility',
    description: 'SEO, generative search & AI solutions.',
  },
];

export const AboutWorkingCultureSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useAboutDesktopMotion();
  const [forceExpertiseVisible, setForceExpertiseVisible] = useState(false);

  const isImmediate = Boolean(prefersReducedMotion);
  const expertiseImmediate = Boolean(prefersReducedMotion || forceExpertiseVisible);

  const introRef = useRef<HTMLDivElement>(null);
  const creativeRef = useRef<HTMLDivElement>(null);
  const engineeringRef = useRef<HTMLDivElement>(null);
  const expertiseRef = useRef<HTMLDivElement>(null);

  const introInView = useInView(introRef, ABOUT_INVIEW_OPTIONS);
  const creativeInView = useInView(creativeRef, ABOUT_INVIEW_OPTIONS);
  const engineeringInView = useInView(engineeringRef, ABOUT_INVIEW_OPTIONS);
  const expertiseInView = useInView(expertiseRef, ABOUT_INVIEW_OPTIONS);

  const headingVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 12,
        mobileY: 6,
        durationDesktop: ABOUT_TIMING.diptych.headingDuration,
      }),
    [isDesktop, isImmediate]
  );

  const supportingVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: isImmediate,
        desktopY: 7,
        mobileY: 5,
        delay: 0.08,
        durationDesktop: ABOUT_TIMING.diptych.supportingDuration,
      }),
    [isDesktop, isImmediate]
  );

  const creativeVariants = useMemo(
    () =>
      getDiptychPhotoVariants({
        role: 'creative',
        isDesktop,
        immediate: isImmediate,
      }),
    [isDesktop, isImmediate]
  );

  const engineeringVariants = useMemo(
    () =>
      getDiptychPhotoVariants({
        role: 'engineering',
        isDesktop,
        immediate: isImmediate,
      }),
    [isDesktop, isImmediate]
  );

  const expertiseVariants = useMemo(
    () =>
      getEditorialRiseVariants({
        isDesktop,
        immediate: expertiseImmediate,
        desktopY: 7,
        mobileY: 5,
        durationDesktop: ABOUT_TIMING.diptych.expertiseDuration,
      }),
    [isDesktop, expertiseImmediate]
  );

  return (
    <section
      aria-labelledby="about-how-we-work-heading"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10"
    >
      <div className="border-t border-[#DED4C4] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-24">
        {/* Introductory Typography */}
        <div ref={introRef}>
          <motion.div
            variants={headingVariants}
            initial={isImmediate ? 'visible' : 'hidden'}
            animate={isImmediate || introInView ? 'visible' : 'hidden'}
          >
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
              HOW WE WORK
            </p>

            <h2
              id="about-how-we-work-heading"
              className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.05] text-[clamp(2.25rem,5.5vw,5.25rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block text-[#292524]">Different skills.</span>
              <span className="block text-[#B45309]">One shared purpose.</span>
            </h2>
          </motion.div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12">
            <motion.p
              variants={supportingVariants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={isImmediate || introInView ? 'visible' : 'hidden'}
              className="lg:col-start-6 lg:col-span-7 text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E]"
            >
              We bring software development, design, digital marketing and brand strategy together to create connected business solutions.
            </motion.p>
          </div>
        </div>

        {/* Documentary Diptych — Stable Outer Grid + Independent Opposing Inner Choreography */}
        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-0">
          <div ref={creativeRef} className="lg:col-span-5 relative z-10">
            <motion.div
              variants={creativeVariants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={isImmediate || creativeInView ? 'visible' : 'hidden'}
            >
              <figure>
                <div className="overflow-hidden rounded-[4px] border border-[#DED4C4]/70 bg-[#1C1917]">
                  <div className="aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={assetUrl('/assets/pages/about/story/creative-thinking.webp')}
                      alt="Hands holding a marker beside colour swatches and a design notebook on a wooden work surface."
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_38%]"
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 text-xs sm:text-[0.8125rem] font-medium tracking-[0.04em] text-[#57534E]">
                  Creative thinking.
                </figcaption>
              </figure>
            </motion.div>
          </div>

          <div ref={engineeringRef} className="lg:col-span-7 lg:-ml-10 lg:mt-20 relative z-20">
            <motion.div
              variants={engineeringVariants}
              initial={isImmediate ? 'visible' : 'hidden'}
              animate={isImmediate || engineeringInView ? 'visible' : 'hidden'}
            >
              <figure>
                <div className="overflow-hidden rounded-[4px] border border-[#DED4C4]/80 bg-[#1C1917]">
                  <div className="aspect-[3/2] w-full overflow-hidden">
                    <img
                      src={assetUrl('/assets/pages/about/story/thoughtful-engineering.webp')}
                      alt="Hands typing programming code on a laptop beside a camera lens and notebook on a wooden desk."
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 lg:pl-14 text-xs sm:text-[0.8125rem] font-medium tracking-[0.04em] text-[#57534E]">
                  Thoughtful engineering.
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>

        {/* Connected Expertise Editorial Index */}
        <motion.div
          ref={expertiseRef}
          variants={expertiseVariants}
          initial={expertiseImmediate ? 'visible' : 'hidden'}
          animate={expertiseImmediate || expertiseInView ? 'visible' : 'hidden'}
          onFocusCapture={() => setForceExpertiseVisible(true)}
          className="mt-16 sm:mt-20 lg:mt-24 pt-12 sm:pt-14 border-t border-[#DED4C4]"
        >
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
            CONNECTED EXPERTISE
          </p>

          <ul className="mt-6 sm:mt-8 divide-y divide-[#DED4C4]/75">
            {CONNECTED_EXPERTISE.map((area) => (
              <li
                key={area.id}
                className="py-5 sm:py-6 first:pt-2 grid grid-cols-1 md:grid-cols-12 md:items-baseline gap-1.5 md:gap-6"
              >
                <h3
                  className="md:col-span-6 font-bold tracking-[-0.02em] leading-[1.15] text-[#292524] text-[clamp(1.5rem,2.4vw,2.25rem)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {area.title}
                </h3>
                <p className="md:col-span-6 md:text-right text-base sm:text-[1.0625rem] leading-relaxed text-[#57534E]">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>

          {/* Restrained Careers Navigation */}
          <div className="mt-8 sm:mt-10 pt-2">
            <Link
              to="/careers"
              className="group inline-flex min-h-[48px] items-center gap-2 text-base sm:text-lg font-semibold text-[#292524] border-b border-[#B45309]/50 pb-1 transition-colors duration-200 hover:text-[#B45309] hover:border-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            >
              <span>Explore Careers</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#B45309] transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px] motion-reduce:transition-none"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
