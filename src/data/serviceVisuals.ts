import {
  getServiceShowcaseContent,
  type ServiceShowcaseSlug,
} from './serviceShowcaseContent';

export interface ServiceVisual {
  readonly slug: ServiceShowcaseSlug;
  readonly imagePath: string;
  readonly imageAlt: string;
  readonly imageObjectPosition?: string;
  readonly width: number;
  readonly height: number;
}

/**
 * Intrinsic pixel dimensions measured directly from the 13 WebP files under
 * `public/assets/pages/services/` (each verified at 1600x1200, 4:3).
 */
const SERVICE_VISUAL_DIMENSIONS: Readonly<
  Record<ServiceShowcaseSlug, { readonly width: number; readonly height: number }>
> = {
  'web-development': { width: 1600, height: 1200 },
  'mobile-app-development': { width: 1600, height: 1200 },
  'ui-ux-design': { width: 1600, height: 1200 },
  'application-testing': { width: 1600, height: 1200 },
  'search-engine-optimisation': { width: 1600, height: 1200 },
  'generative-engine-optimisation': { width: 1600, height: 1200 },
  'artificial-intelligence-optimization': { width: 1600, height: 1200 },
  'social-media-advertising': { width: 1600, height: 1200 },
  'social-media-management': { width: 1600, height: 1200 },
  'content-marketing': { width: 1600, height: 1200 },
  'brand-management': { width: 1600, height: 1200 },
  'unique-logo-design': { width: 1600, height: 1200 },
  'digital-analytics': { width: 1600, height: 1200 },
};

/**
 * Single authoritative service-image path configuration for all 13 canonical Bwise services.
 * Stores raw asset paths (resolved dynamically via `assetUrl` by consuming components).
 */
export const SERVICE_VISUAL_PATHS: Readonly<Record<ServiceShowcaseSlug, string>> = {
  // Software Solutions
  'web-development': '/assets/pages/services/software-solutions/web-development.webp',
  'mobile-app-development': '/assets/pages/services/software-solutions/mobile-app-development.webp',
  'ui-ux-design': '/assets/pages/services/software-solutions/ui-ux-design.webp',
  'application-testing': '/assets/pages/services/software-solutions/application-testing.webp',
  'search-engine-optimisation': '/assets/pages/services/software-solutions/search-engine-optimisation.webp',
  'generative-engine-optimisation': '/assets/pages/services/software-solutions/generative-engine-optimisation.webp',
  'artificial-intelligence-optimization': '/assets/pages/services/software-solutions/artificial-intelligence-optimization.webp',

  // Social Media Marketing
  'social-media-advertising': '/assets/pages/services/social-media-marketing/social-media-advertising.webp',
  'social-media-management': '/assets/pages/services/social-media-marketing/social-media-management.webp',
  'content-marketing': '/assets/pages/services/social-media-marketing/content-marketing.webp',

  // Digital Strategy & Branding
  'brand-management': '/assets/pages/services/digital-strategy-ideas/brand-management.webp',
  'unique-logo-design': '/assets/pages/services/digital-strategy-ideas/unique-logo-design.webp',
  'digital-analytics': '/assets/pages/services/digital-strategy-ideas/digital-analytics.webp',
};

function isServiceShowcaseSlug(slug: string): slug is ServiceShowcaseSlug {
  return Object.prototype.hasOwnProperty.call(SERVICE_VISUAL_PATHS, slug);
}

/**
 * Retrieves the authoritative image path, service-specific alt text, optional
 * object-position, and measured intrinsic dimensions for a canonical service slug.
 * Returns `undefined` for unknown slugs rather than silently falling back.
 */
export function getServiceVisual(serviceSlug: string): ServiceVisual | undefined {
  if (!isServiceShowcaseSlug(serviceSlug)) {
    return undefined;
  }

  const showcase = getServiceShowcaseContent(serviceSlug);
  const { width, height } = SERVICE_VISUAL_DIMENSIONS[serviceSlug];

  return {
    slug: serviceSlug,
    imagePath: SERVICE_VISUAL_PATHS[serviceSlug],
    imageAlt: showcase?.imageAlt ?? serviceSlug,
    imageObjectPosition: showcase?.imageObjectPosition,
    width,
    height,
  };
}
