import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTACT_FINE_POINTER_ARROW_HOVER,
  CONTACT_INVIEW_OPTIONS,
  CONTACT_TIMING,
  getContactSettleVariants,
  useContactMotionTier,
  useContactReducedMotion,
} from './contactMotion';

const CONTACT_OFFICIAL_SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/bwiselk/',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61592147020833',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/bwise.lk/?hl=en',
  },
] as const;

export const ContactClosingSection: React.FC = () => {
  const reducedMotion = useContactReducedMotion();
  const motionTier = useContactMotionTier();

  const headingVariants = getContactSettleVariants({
    staticMode: reducedMotion,
    y:
      motionTier === 'desktop'
        ? CONTACT_TIMING.closing.headingYDesktop
        : motionTier === 'tablet'
          ? CONTACT_TIMING.closing.headingYTablet
          : CONTACT_TIMING.closing.headingYMobile,
    duration:
      motionTier === 'desktop'
        ? CONTACT_TIMING.closing.headingDurationDesktop
        : motionTier === 'tablet'
          ? CONTACT_TIMING.closing.headingDurationTablet
          : CONTACT_TIMING.closing.headingDurationMobile,
  });

  const descriptionVariants = getContactSettleVariants({
    staticMode: reducedMotion,
    y: CONTACT_TIMING.closing.descriptionY,
    duration:
      motionTier === 'mobile'
        ? CONTACT_TIMING.closing.descriptionDurationMobile
        : CONTACT_TIMING.closing.descriptionDurationDesktop,
  });

  return (
    <section
      aria-labelledby="contact-closing-heading"
      className="pt-12 sm:pt-16 pb-4 sm:pb-8 border-t border-[#DED4C4]"
    >
      <motion.div
        className="max-w-4xl"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={CONTACT_INVIEW_OPTIONS}
      >
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
          STAY CONNECTED
        </p>
        <motion.h2
          id="contact-closing-heading"
          variants={headingVariants}
          className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.125rem,5vw,4.5rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="block text-[#292524]">Connected</span>
          <span className="block text-[#B45309]">beyond borders.</span>
        </motion.h2>
        <motion.p
          variants={descriptionVariants}
          className="mt-5 text-base sm:text-lg lg:text-[1.25rem] leading-relaxed text-[#57534E] max-w-xl"
        >
          Follow Bwise for ideas, projects and updates.
        </motion.p>

        <nav aria-label="Bwise official social channels" className="mt-8 sm:mt-10">
          <ul className="m-0 p-0 list-none flex flex-wrap items-center gap-x-10 gap-y-4">
            {CONTACT_OFFICIAL_SOCIALS.map((soc) => (
              <li key={soc.name}>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${soc.name} (opens in a new tab)`}
                  className="group inline-flex min-h-[44px] items-center gap-2 font-bold tracking-[-0.02em] leading-tight text-[clamp(1.125rem,1.8vw,1.75rem)] text-[#292524] underline decoration-[#DED4C4] underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <span>{soc.name}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={`w-5 h-5 shrink-0 text-[#57534E] group-hover:text-[#B45309] ${CONTACT_FINE_POINTER_ARROW_HOVER}`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </section>
  );
};
