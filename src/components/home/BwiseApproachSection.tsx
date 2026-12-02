import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE, Reveal } from '../motion/ScrollReveal';
import { assetUrl } from '../../utils/assets';

interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

const PROCESS_STAGES: readonly ProcessStage[] = [
  {
    step: '01',
    title: 'Discover & Strategize',
    description:
      'We understand your business, audience, challenges and objectives to define the right direction.',
  },
  {
    step: '02',
    title: 'Design & Innovate',
    description:
      'We transform ideas into intuitive designs, creative strategies and purposeful digital experiences.',
  },
  {
    step: '03',
    title: 'Build & Execute',
    description:
      'Our engineering and marketing expertise brings your vision to life with precision and quality.',
  },
  {
    step: '04',
    title: 'Launch & Grow',
    description:
      'We deliver, monitor and continuously refine solutions to support your evolving business goals.',
  },
];

export const BwiseApproachSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="bwise-approach-heading"
      className="bg-[#F6F2EA] border-y border-[#DED4C4] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <Reveal direction="up" distance={14} duration={0.5}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                THE BWISE APPROACH
              </p>
            </Reveal>

            <h2
              id="bwise-approach-heading"
              className="mt-4 font-bold tracking-[-0.03em] leading-[1.06] text-[#1C1917] text-[clamp(2.25rem,4.4vw,3.75rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  From Your Vision.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                >
                  To Real-World Impact.
                </motion.span>
              </span>
            </h2>
          </div>

          <Reveal direction="up" delay={0.14} distance={16} className="lg:col-span-5 lg:pb-1">
            <p className="text-base sm:text-lg leading-relaxed text-[#57534E] max-w-xl">
              We bring strategy, technology and creativity together to transform ambitious ideas
              into meaningful digital experiences.
            </p>
          </Reveal>
        </div>

        {/* Panoramic Editorial Photograph */}
        <motion.div
          className="mt-10 sm:mt-12 lg:mt-14 overflow-hidden bg-[#FFFCF7] rounded-[2px] border border-[#DED4C4]"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="relative aspect-[16/9] max-h-[580px] w-full overflow-hidden bg-[#1C1917]">
            <motion.img
              src={assetUrl('/assets/pages/home/bwise-approach.webp')}
              alt="Collaborative digital engineering and creative workspace"
              loading="lazy"
              className="w-full h-full object-cover object-center"
              initial={reduceMotion ? false : { scale: 1.04 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </div>
        </motion.div>

        {/* Continuous 4-Stage Process Timeline */}
        <div ref={timelineRef} className="mt-12 sm:mt-14 lg:mt-16">
          {/* Desktop Continuous Progressive Timeline Track */}
          <div
            aria-hidden="true"
            className="hidden lg:block relative h-px w-full bg-[#DED4C4] mb-8"
          >
            <motion.div
              className="h-full w-full bg-[#B45309] origin-left"
              initial={reduceMotion ? false : { scaleX: 0 }}
              animate={reduceMotion || timelineInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-x-8 sm:gap-y-10 lg:gap-10 border-l border-[#DED4C4] pl-6 sm:border-l-0 sm:pl-0">
            {PROCESS_STAGES.map((item, idx) => (
              <motion.li
                key={item.step}
                className="relative sm:border-t sm:border-[#DED4C4] sm:pt-6 lg:border-t-0 lg:pt-0"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  reduceMotion || timelineInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 16 }
                }
                transition={{ duration: 0.55, delay: idx * 0.09, ease: EASE }}
              >
                {/* Mobile vertical node dot */}
                <span
                  aria-hidden="true"
                  className="sm:hidden absolute -left-[28.5px] top-1.5 w-2 h-2 rounded-full bg-[#FFB800] ring-4 ring-[#F6F2EA]"
                />

                {/* Desktop timeline node dot aligned to horizontal rule */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -top-[36.5px] left-0 w-2 h-2 rounded-full bg-[#FFB800] ring-4 ring-[#F6F2EA]"
                />

                <p className="text-xs font-bold tracking-[0.2em] text-[#B45309] tabular-nums">
                  {item.step}
                </p>

                <h3 className="mt-3 text-lg sm:text-xl font-bold tracking-tight text-[#1C1917]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {item.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Minimal Editorial Footer & Portfolio Link */}
        <Reveal
          direction="up"
          delay={0.12}
          distance={12}
          className="mt-14 sm:mt-16 pt-8 border-t border-[#DED4C4] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-base sm:text-lg font-semibold tracking-tight text-[#1C1917]">
            Your ambition. Our expertise.
          </p>

          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2.5 text-sm font-bold text-[#B45309] hover:text-[#1C1917] transition-colors"
          >
            <span className="border-b border-[#B45309]/40 group-hover:border-[#1C1917] pb-0.5 transition-colors">
              Explore Our Work
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
