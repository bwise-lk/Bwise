import { PRIORITY_SERVICES } from '../../data/servicesData';

export type ContactTrackSlug =
  | 'software-solutions'
  | 'social-media-marketing'
  | 'digital-strategy-ideas'
  | 'full-hive-scope';

export interface ContactServiceCategory {
  readonly slug: ContactTrackSlug;
  readonly title: string;
}

export const CONTACT_SERVICE_CATEGORIES: readonly ContactServiceCategory[] = [
  { slug: 'software-solutions', title: 'Software Solutions' },
  { slug: 'social-media-marketing', title: 'Social Media Marketing' },
  { slug: 'digital-strategy-ideas', title: 'Digital Strategy & Branding' },
  { slug: 'full-hive-scope', title: 'Full-Service Digital Package' },
];

export const PRIMARY_REQUIREMENT_OPTIONS = [
  'Custom Web / Mobile Application',
  'Social Media Marketing & Ads',
  'Branding, Logo & Creative Design',
  'SEO, AI Search (GEO) & Analytics',
  'Full-Service Digital Partnership',
  'Other',
] as const;

export type PrimaryRequirementOption = (typeof PRIMARY_REQUIREMENT_OPTIONS)[number];

export const CATEGORY_DEFAULT_REQUIREMENTS: Record<ContactTrackSlug, PrimaryRequirementOption> = {
  'software-solutions': 'Custom Web / Mobile Application',
  'social-media-marketing': 'Social Media Marketing & Ads',
  'digital-strategy-ideas': 'Branding, Logo & Creative Design',
  'full-hive-scope': 'Full-Service Digital Partnership',
};

const SERVICE_SLUG_ALIASES: Readonly<Record<string, string>> = {
  'brand-handling': 'brand-management',
  'unique-logo-designing': 'unique-logo-design',
  'digital-strategy-ideas': 'digital-analytics',
};

interface RequirementMapping {
  readonly scope: PrimaryRequirementOption;
  readonly customRequirement: string;
}

const SERVICE_REQUIREMENT_MAPPINGS: Readonly<Record<string, RequirementMapping>> = {
  'web-development': {
    scope: 'Custom Web / Mobile Application',
    customRequirement: '',
  },
  'mobile-app-development': {
    scope: 'Custom Web / Mobile Application',
    customRequirement: '',
  },
  'ui-ux-design': {
    scope: 'Other',
    customRequirement: 'UI/UX Design',
  },
  'application-testing': {
    scope: 'Other',
    customRequirement: 'Application Testing',
  },
  'search-engine-optimisation': {
    scope: 'SEO, AI Search (GEO) & Analytics',
    customRequirement: '',
  },
  'generative-engine-optimisation': {
    scope: 'SEO, AI Search (GEO) & Analytics',
    customRequirement: '',
  },
  'artificial-intelligence-optimization': {
    scope: 'Other',
    customRequirement: 'Artificial Intelligence Optimization',
  },
  'social-media-advertising': {
    scope: 'Social Media Marketing & Ads',
    customRequirement: '',
  },
  'social-media-management': {
    scope: 'Social Media Marketing & Ads',
    customRequirement: '',
  },
  'content-marketing': {
    scope: 'Other',
    customRequirement: 'Content Marketing',
  },
  'brand-management': {
    scope: 'Branding, Logo & Creative Design',
    customRequirement: '',
  },
  'unique-logo-design': {
    scope: 'Branding, Logo & Creative Design',
    customRequirement: '',
  },
  'digital-analytics': {
    scope: 'SEO, AI Search (GEO) & Analytics',
    customRequirement: '',
  },
};

export interface ResolvedContactServiceIntent {
  readonly matched: boolean;
  readonly trackSlug: ContactTrackSlug;
  readonly scope: PrimaryRequirementOption;
  readonly customRequirement: string;
}

const DEFAULT_INTENT: ResolvedContactServiceIntent = {
  matched: false,
  trackSlug: 'software-solutions',
  scope: 'Custom Web / Mobile Application',
  customRequirement: '',
};

const SUPPORTED_TRACK_SLUGS = new Set<string>(
  CONTACT_SERVICE_CATEGORIES.map((category) => category.slug)
);

/**
 * Strictly resolves an incoming `?service=` query parameter against authoritative
 * `PRIORITY_SERVICES` records and recognized legacy aliases without relying on
 * `getServiceBySlug`'s fallback behaviour or exposing untrusted query text.
 */
export function resolveContactServiceIntent(
  rawSlug: string | null | undefined
): ResolvedContactServiceIntent {
  if (!rawSlug) return DEFAULT_INTENT;

  const trimmed = rawSlug.trim().toLowerCase();
  if (!trimmed) return DEFAULT_INTENT;

  const canonicalSlug = SERVICE_SLUG_ALIASES[trimmed] ?? trimmed;
  const matchedService = PRIORITY_SERVICES.find((service) => service.slug === canonicalSlug);
  if (!matchedService) return DEFAULT_INTENT;

  if (!SUPPORTED_TRACK_SLUGS.has(matchedService.categorySlug)) {
    return DEFAULT_INTENT;
  }

  const trackSlug = matchedService.categorySlug as ContactTrackSlug;
  const explicitMapping = SERVICE_REQUIREMENT_MAPPINGS[matchedService.slug];

  if (explicitMapping) {
    return {
      matched: true,
      trackSlug,
      scope: explicitMapping.scope,
      customRequirement: explicitMapping.customRequirement,
    };
  }

  // Safe fallback for any future valid PRIORITY_SERVICES entry without an explicit mapping.
  return {
    matched: true,
    trackSlug,
    scope: 'Other',
    customRequirement: matchedService.title,
  };
}
