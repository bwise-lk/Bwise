export type HeritagePlacement =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'centre';

export interface HeritagePhoto {
  readonly id: string;
  readonly title: string;
  readonly placement: HeritagePlacement;
  readonly imagePath: string;
  readonly imageAlt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition: string;
  readonly photographer: string;
  readonly sourceUrl: string;
  readonly licenseName: string;
  readonly licenseUrl: string;
  readonly modificationNote: string;
}

export const JAFFNA_HERITAGE_GROUP_LABEL =
  "Jaffna's cultural heritage, historic landmarks and coastal life.";

export const JAFFNA_HERITAGE_PHOTOS: readonly HeritagePhoto[] = [
  {
    id: 'nallur-kandaswamy-temple',
    title: 'Nallur Kandaswamy Temple',
    placement: 'top-left',
    imagePath: '/assets/pages/about/story/heritage/nallur-kandaswamy-temple.webp',
    imageAlt:
      'Terracotta gopuram and golden entrance arch of Nallur Kandaswamy Temple against a clear blue sky in Jaffna, Sri Lanka.',
    width: 1400,
    height: 1050,
    objectPosition: '30% 35%',
    photographer: 'Lucas105',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nallur_Kandaswamy_temple.jpg',
    licenseName: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    modificationNote: 'Original photograph resized and converted to WebP; cropped for display.',
  },
  {
    id: 'king-sangiliyan-statue',
    title: 'Statue of King Sangiliyan',
    placement: 'top-right',
    imagePath: '/assets/pages/about/story/heritage/king-sangiliyan-statue.webp',
    imageAlt:
      'Golden equestrian statue of King Sangiliyan mounted on a stone pedestal surrounded by trees in Jaffna, Sri Lanka.',
    width: 1400,
    height: 1050,
    objectPosition: '55% 22%',
    photographer: 'Yercaud-elango',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sangiliyan_statue-1-jaffna-Sri_Lanka.jpg',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    modificationNote: 'Original photograph resized and converted to WebP; cropped for display.',
  },
  {
    id: 'jaffna-fort',
    title: 'Jaffna Fort',
    placement: 'bottom-left',
    imagePath: '/assets/pages/about/story/heritage/jaffna-fort.webp',
    imageAlt:
      'Historic stone ramparts, arched entrance gateway, and calm moat of Jaffna Fort under a clear blue sky in Sri Lanka.',
    width: 1400,
    height: 1050,
    objectPosition: '22% 58%',
    photographer: 'Rehman Abubakr',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jaffna_Fort_(1).jpg',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    modificationNote: 'Original photograph resized and converted to WebP; cropped for display.',
  },
  {
    id: 'jaffna-archaeological-museum',
    title: 'Jaffna Archaeological Museum',
    placement: 'bottom-right',
    imagePath: '/assets/pages/about/story/heritage/jaffna-archaeological-museum.webp',
    imageAlt:
      'Sunlit exterior entrance, terracotta tiled roof, and trilingual signboard of the Jaffna Archaeological Museum in Nallur, Sri Lanka.',
    width: 1024,
    height: 768,
    objectPosition: '62% 50%',
    photographer: 'David Stanley',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Jaffna_Archaeological_Museum_(43381375530).jpg',
    licenseName: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    modificationNote: 'Original photograph converted to WebP at native resolution; cropped for display.',
  },
  {
    id: 'jaffna-fishing-boats',
    title: 'Jaffna Fishing Boats',
    placement: 'centre',
    imagePath: '/assets/pages/about/story/jaffna-roots.webp',
    imageAlt:
      'Colourful fishing boats reflected in calm coastal waters at sunset in Jaffna, Sri Lanka.',
    width: 2400,
    height: 1600,
    objectPosition: '46% 54%',
    photographer: 'Namal Siriwardana',
    sourceUrl: 'https://www.pexels.com/photo/34011153/',
    licenseName: 'Pexels License',
    licenseUrl: 'https://www.pexels.com/license/',
    modificationNote: 'Converted to WebP; cropped for circular display.',
  },
];
