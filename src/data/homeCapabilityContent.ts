import {
  PRIORITY_SERVICES,
  type MainCategorySlug,
  type PriorityService,
} from './servicesData';
import { getServiceVisual, type ServiceVisual } from './serviceVisuals';

export interface CapabilityDestination {
  readonly serviceSlug: string;
  readonly label: string;
  readonly href: string;
  readonly serviceTitle: string;
}

export interface CapabilityEntry {
  readonly id: string;
  readonly number: string;
  readonly categorySlug: MainCategorySlug;
  readonly title: string;
  readonly verticalLabel: string;
  readonly description: string;
  readonly destinations: readonly [CapabilityDestination];
  readonly visual: ServiceVisual;
}

export interface CapabilityDivision {
  readonly slug: MainCategorySlug;
  readonly number: string;
  readonly title: string;
  readonly categoryHref: string;
  readonly imagePath: string;
  readonly imageAlt: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly entries: readonly CapabilityEntry[];
}

// Build an explicit authoritative lookup map without relying on getServiceBySlug's fallback.
const AUTHORITATIVE_SERVICE_MAP: ReadonlyMap<string, PriorityService> = new Map(
  PRIORITY_SERVICES.map((service) => [service.slug, service])
);

function createValidatedDestination(
  categorySlug: MainCategorySlug,
  serviceSlug: string,
  label: string
): CapabilityDestination {
  const matched = AUTHORITATIVE_SERVICE_MAP.get(serviceSlug);
  if (!matched || matched.categorySlug !== categorySlug) {
    throw new Error(
      `[CapabilityIndex] Invalid service mapping: "${serviceSlug}" is not registered under "${categorySlug}" in PRIORITY_SERVICES.`
    );
  }

  return {
    serviceSlug: matched.slug,
    label,
    href: `/services?category=${categorySlug}&service=${matched.slug}#${matched.slug}`,
    serviceTitle: matched.title,
  };
}

interface CreateCapabilityEntryInput {
  readonly id: string;
  readonly number: string;
  readonly categorySlug: MainCategorySlug;
  readonly serviceSlug: string;
  readonly title: string;
  readonly verticalLabel: string;
  readonly description: string;
  readonly destinationLabel: string;
}

function createCapabilityEntry(
  input: CreateCapabilityEntryInput
): CapabilityEntry {
  const destination = createValidatedDestination(
    input.categorySlug,
    input.serviceSlug,
    input.destinationLabel
  );
  const visual = getServiceVisual(destination.serviceSlug);
  if (!visual) {
    throw new Error(
      `[CapabilityIndex] Missing shared service visual for "${destination.serviceSlug}" in serviceVisuals.ts.`
    );
  }

  return {
    id: input.id,
    number: input.number,
    categorySlug: input.categorySlug,
    title: input.title,
    verticalLabel: input.verticalLabel,
    description: input.description,
    destinations: [destination],
    visual,
  };
}

export const HOME_CAPABILITY_DIVISIONS: readonly CapabilityDivision[] = [
  {
    slug: 'software-solutions',
    number: '01',
    title: 'Software Solutions',
    categoryHref: '/services?category=software-solutions#software-solutions',
    imagePath: '/assets/pages/home/studios/software-solutions.webp',
    imageAlt:
      'Software engineering workstation displaying code and application performance diagnostics on a warm wood desk',
    imageWidth: 1600,
    imageHeight: 960,
    entries: [
      createCapabilityEntry({
        id: 'web-development',
        number: '01',
        categorySlug: 'software-solutions',
        serviceSlug: 'web-development',
        title: 'Web Development',
        verticalLabel: 'Web Development',
        description: 'Modern websites and scalable web applications.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'mobile-app-development',
        number: '02',
        categorySlug: 'software-solutions',
        serviceSlug: 'mobile-app-development',
        title: 'Mobile App Development',
        verticalLabel: 'Mobile App Dev',
        description: 'Intuitive mobile experiences built around your business.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'ui-ux-design',
        number: '03',
        categorySlug: 'software-solutions',
        serviceSlug: 'ui-ux-design',
        title: 'UI/UX Design',
        verticalLabel: 'UI/UX Design',
        description: 'Thoughtful, intuitive and purposeful digital experiences.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'application-testing',
        number: '04',
        categorySlug: 'software-solutions',
        serviceSlug: 'application-testing',
        title: 'Application Testing',
        verticalLabel: 'Application Testing',
        description: 'Reliable software through structured quality assurance.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'search-engine-optimisation',
        number: '05',
        categorySlug: 'software-solutions',
        serviceSlug: 'search-engine-optimisation',
        title: 'Search Engine Optimisation (SEO)',
        verticalLabel: 'SEO',
        description:
          'Improve organic search visibility and attract relevant audiences through technical SEO and content optimisation.',
        destinationLabel: 'Explore SEO',
      }),
      createCapabilityEntry({
        id: 'generative-engine-optimisation',
        number: '06',
        categorySlug: 'software-solutions',
        serviceSlug: 'generative-engine-optimisation',
        title: 'Generative Engine Optimisation (GEO)',
        verticalLabel: 'GEO',
        description:
          'Enhance brand discoverability across AI-powered search engines and generative answer platforms.',
        destinationLabel: 'Explore GEO',
      }),
      createCapabilityEntry({
        id: 'artificial-intelligence-optimization',
        number: '07',
        categorySlug: 'software-solutions',
        serviceSlug: 'artificial-intelligence-optimization',
        title: 'Artificial Intelligence Optimization',
        verticalLabel: 'AI Optimization',
        description: 'Intelligent automation and practical AI solutions.',
        destinationLabel: 'Explore service',
      }),
    ],
  },
  {
    slug: 'social-media-marketing',
    number: '02',
    title: 'Social Media Marketing',
    categoryHref:
      '/services?category=social-media-marketing#social-media-marketing',
    imagePath: '/assets/pages/home/studios/social-media-marketing.webp',
    imageAlt:
      'Social media campaign planning across mobile feed previews and a desktop content workspace',
    imageWidth: 1600,
    imageHeight: 960,
    entries: [
      createCapabilityEntry({
        id: 'social-media-advertising',
        number: '01',
        categorySlug: 'social-media-marketing',
        serviceSlug: 'social-media-advertising',
        title: 'Social Media Advertising',
        verticalLabel: 'Social Media Ads',
        description:
          'Targeted campaigns that connect brands with relevant audiences.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'social-media-management',
        number: '02',
        categorySlug: 'social-media-marketing',
        serviceSlug: 'social-media-management',
        title: 'Social Media Management',
        verticalLabel: 'Social Management',
        description: 'Consistent brand communication across social platforms.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'content-marketing',
        number: '03',
        categorySlug: 'social-media-marketing',
        serviceSlug: 'content-marketing',
        title: 'Content Marketing',
        verticalLabel: 'Content Marketing',
        description: 'Meaningful content that informs, engages and builds trust.',
        destinationLabel: 'Explore service',
      }),
    ],
  },
  {
    slug: 'digital-strategy-ideas',
    number: '03',
    title: 'Digital Strategy & Branding',
    categoryHref:
      '/services?category=digital-strategy-ideas#digital-strategy-ideas',
    imagePath: '/assets/pages/home/studios/digital-strategy-branding.webp',
    imageAlt:
      'Brand colour swatches, fineliner pens and identity sketches arranged on a studio desk',
    imageWidth: 1600,
    imageHeight: 960,
    entries: [
      createCapabilityEntry({
        id: 'brand-management',
        number: '01',
        categorySlug: 'digital-strategy-ideas',
        serviceSlug: 'brand-management',
        title: 'Brand Management',
        verticalLabel: 'Brand Management',
        description: 'Build a distinctive and consistent brand identity.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'unique-logo-design',
        number: '02',
        categorySlug: 'digital-strategy-ideas',
        serviceSlug: 'unique-logo-design',
        title: 'Unique Logo Design',
        verticalLabel: 'Unique Logo Design',
        description: 'Create memorable visual identities with purpose.',
        destinationLabel: 'Explore service',
      }),
      createCapabilityEntry({
        id: 'digital-analytics',
        number: '03',
        categorySlug: 'digital-strategy-ideas',
        serviceSlug: 'digital-analytics',
        title: 'Digital Analytics',
        verticalLabel: 'Digital Analytics',
        description: 'Turn business data into informed decisions.',
        destinationLabel: 'Explore service',
      }),
    ],
  },
];

// Validate one-to-one uniqueness of entry IDs, service slugs, and image paths.
const seenEntryIds = new Set<string>();
const seenServiceSlugs = new Set<string>();
const seenImagePaths = new Set<string>();

for (const division of HOME_CAPABILITY_DIVISIONS) {
  for (const entry of division.entries) {
    if (seenEntryIds.has(entry.id)) {
      throw new Error(`[CapabilityIndex] Duplicate capability entry ID: "${entry.id}".`);
    }
    seenEntryIds.add(entry.id);

    const dest = entry.destinations[0];
    if (seenServiceSlugs.has(dest.serviceSlug)) {
      throw new Error(`[CapabilityIndex] Duplicate service slug: "${dest.serviceSlug}".`);
    }
    seenServiceSlugs.add(dest.serviceSlug);

    if (seenImagePaths.has(entry.visual.imagePath)) {
      throw new Error(
        `[CapabilityIndex] Duplicate service image path: "${entry.visual.imagePath}".`
      );
    }
    seenImagePaths.add(entry.visual.imagePath);
  }
}

export const DEFAULT_CAPABILITY_DIVISION_SLUG: MainCategorySlug =
  'software-solutions';

export const TOTAL_CAPABILITY_ENTRIES = HOME_CAPABILITY_DIVISIONS.reduce(
  (sum, division) => sum + division.entries.length,
  0
);

export const TOTAL_CAPABILITY_DESTINATIONS = HOME_CAPABILITY_DIVISIONS.reduce(
  (sum, division) =>
    sum +
    division.entries.reduce(
      (entrySum, entry) => entrySum + entry.destinations.length,
      0
    ),
  0
);
