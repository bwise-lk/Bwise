import React from 'react';
import { motion } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import {
  CONTACT_INVIEW_OPTIONS,
  getPhotographicLightVariants,
  useContactMotionTier,
  useContactReducedMotion,
} from './contactMotion';

export const ConversationTable: React.FC = () => {
  const reducedMotion = useContactReducedMotion();
  const motionTier = useContactMotionTier();
  const photoVariants = getPhotographicLightVariants({
    staticMode: reducedMotion,
    tier: motionTier,
  });

  return (
    <section
      aria-label="The conversation table"
      className="pt-12 sm:pt-16 pb-12 sm:pb-16 border-t border-[#DED4C4]"
    >
      <figure className="m-0">
        <motion.div
          variants={photoVariants}
          initial={reducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={CONTACT_INVIEW_OPTIONS}
          className="w-full overflow-hidden bg-[#EDE6DA] aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9]"
        >
          <img
            src={assetUrl('/assets/pages/contact/story/conversation-table.webp')}
            alt="Overhead view of two people working with a laptop, smartphone and open notebook at a wooden table."
            width={2400}
            height={1668}
            loading="lazy"
            decoding="async"
            className="w-full h-full block object-cover object-[50%_52%]"
          />
        </motion.div>
        <figcaption className="mt-4 text-sm sm:text-base font-medium text-[#57534E]">
          Every meaningful project starts with an idea.
        </figcaption>
      </figure>
    </section>
  );
};
