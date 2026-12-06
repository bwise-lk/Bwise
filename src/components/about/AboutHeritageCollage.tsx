import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import {
  JAFFNA_HERITAGE_GROUP_LABEL,
  JAFFNA_HERITAGE_PHOTOS,
  type HeritagePhoto,
} from '../../data/aboutHeritageContent';
import './AboutHeritageCollage.css';

export interface AboutHeritageCollageProps {
  readonly variants: Variants;
  readonly initial: string;
  readonly animate: string;
}

const getPhotoByPlacement = (placement: HeritagePhoto['placement']): HeritagePhoto => {
  const found = JAFFNA_HERITAGE_PHOTOS.find((photo) => photo.placement === placement);
  if (!found) {
    throw new Error(`Missing heritage photo for placement: ${placement}`);
  }
  return found;
};

export const AboutHeritageCollage: React.FC<AboutHeritageCollageProps> = ({
  variants,
  initial,
  animate,
}) => {
  const topLeft = getPhotoByPlacement('top-left');
  const topRight = getPhotoByPlacement('top-right');
  const bottomLeft = getPhotoByPlacement('bottom-left');
  const bottomRight = getPhotoByPlacement('bottom-right');
  const centre = getPhotoByPlacement('centre');

  return (
    <figure aria-label={JAFFNA_HERITAGE_GROUP_LABEL} className="w-full">
      <div className="about-heritage-mosaic">
        <motion.div
          className="h-full w-full"
          variants={variants}
          initial={initial}
          animate={animate}
        >
          <div className="about-heritage-rows">
            <div className="about-heritage-row-top">
              <div key={topLeft.id} className="about-heritage-cell">
                <img
                  src={assetUrl(topLeft.imagePath)}
                  alt={topLeft.imageAlt}
                  width={topLeft.width}
                  height={topLeft.height}
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full object-cover"
                  style={{ objectPosition: topLeft.objectPosition }}
                />
              </div>

              <div key={topRight.id} className="about-heritage-cell">
                <img
                  src={assetUrl(topRight.imagePath)}
                  alt={topRight.imageAlt}
                  width={topRight.width}
                  height={topRight.height}
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full object-cover"
                  style={{ objectPosition: topRight.objectPosition }}
                />
              </div>
            </div>

            <div className="about-heritage-row-bottom">
              <div key={bottomLeft.id} className="about-heritage-cell">
                <img
                  src={assetUrl(bottomLeft.imagePath)}
                  alt={bottomLeft.imageAlt}
                  width={bottomLeft.width}
                  height={bottomLeft.height}
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full object-cover"
                  style={{ objectPosition: bottomLeft.objectPosition }}
                />
              </div>

              <div key={bottomRight.id} className="about-heritage-cell">
                <img
                  src={assetUrl(bottomRight.imagePath)}
                  alt={bottomRight.imageAlt}
                  width={bottomRight.width}
                  height={bottomRight.height}
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full object-cover"
                  style={{ objectPosition: bottomRight.objectPosition }}
                />
              </div>
            </div>
          </div>

          <div key={centre.id} className="about-heritage-centre">
            <img
              src={assetUrl(centre.imagePath)}
              alt={centre.imageAlt}
              width={centre.width}
              height={centre.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block h-full w-full object-cover"
              style={{ objectPosition: centre.objectPosition }}
            />
          </div>
        </motion.div>
      </div>

      {/* Publicly accessible photograph attribution & Creative Commons credits */}
      <figcaption className="mt-3 text-xs text-[#57534E]">
        <details className="group">
          <summary className="inline-flex cursor-pointer select-none items-center gap-1.5 font-medium text-[#57534E] transition-colors duration-200 hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] rounded-[2px]">
            <span>Photo credits</span>
          </summary>
          <ul className="mt-2.5 space-y-1.5 border-t border-[#DED4C4]/80 pt-2.5 text-xs leading-relaxed text-[#57534E]">
            {JAFFNA_HERITAGE_PHOTOS.map((photo) => (
              <li key={photo.id} className="break-words">
                <span className="font-medium text-[#292524]">{photo.title}</span>
                {' — '}
                <span>{photo.photographer}</span>
                {' · '}
                <a
                  href={photo.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#DED4C4] underline-offset-2 transition-colors hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] rounded-[2px]"
                >
                  Source
                </a>
                {' · '}
                <a
                  href={photo.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#DED4C4] underline-offset-2 transition-colors hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] rounded-[2px]"
                >
                  {photo.licenseName}
                </a>
                {' · '}
                <span>{photo.modificationNote}</span>
              </li>
            ))}
          </ul>
        </details>
      </figcaption>
    </figure>
  );
};
