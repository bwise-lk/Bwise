import {
  PRIORITY_SERVICES,
  type MainCategorySlug,
  type PriorityService,
} from './servicesData';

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
  readonly destinations: readonly CapabilityDestination[];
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
      {
        id: 'web-development',
        number: '01',
        categorySlug: 'software-solutions',
        title: 'Web Development',
        verticalLabel: 'Web Development',
        description: 'Modern websites and scalable web applications.',
        destinations: [
          createValidatedDestination(
            'software-solutions',
            'web-development',
            'Explore service'
          ),
        ],
      },
      {
        id: 'mobile-app-development',
        number: '02',
        categorySlug: 'software-solutions',
        title: 'Mobile App Development',
        verticalLabel: 'Mobile App Dev',
        description: 'Intuitive mobile experiences built around your business.',
        destinations: [
          createValidatedDestination(
            'software-solutions',
            'mobile-app-development',
            'Explore service'
          ),
        ],
      },
      {
        id: 'ui-ux-design',
        number: '03',
        categorySlug: 'software-solutions',
        title: 'UI/UX Design',
        verticalLabel: 'UI/UX Design',
        description: 'Thoughtful, intuitive and purposeful digital experiences.',
        destinations: [
          createValidatedDestination(
            'software-solutions',
            'ui-ux-design',
            'Explore service'
          ),
        ],
      },
      {
        id: 'application-testing',
        number: '04',
        categorySlug: 'software-solutions',
        title: 'Application Testing',
        verticalLabel: 'Application Testing',
        description: 'Reliable software through structured quality assurance.',
        destinations: [
          createValidatedDestination(
            'software-solutions',
            'application-testing',
            'Explore service'
          ),
        ],
      },
      {
        id: 'search-visibility',
        number: '05',
        categorySlug: 'software-solutions',
        title: 'Search Visibility',
        verticalLabel: 'SEO & GEO',
        description:
          'Improve discovery across traditional search and AI-powered answers.',
        destinations: [
          createValidatedDestination(
            'software-solutions',
            'search-engine-optimisation',
            'Explore SEO'
          ),
          createValidatedDestination(
            'software-solutions',
            'generative-engine-optimisation',
            'Explore GEO'
          ),
        ],
      },
      {
        id: 'artificial-intelligence-optimization',
        number: '06',
        categorySlug: 'software-solutions',
        title: 'Artificial Intelligence Optimization',
        verticalLabel: 'AI Optimization',
        description: 'Intelligent automation and practical AI solutions.',
        destinations: [
          createValidatedDestination(
            'software-solutions',
            'artificial-intelligence-optimization',
            'Explore service'
          ),
        ],
      },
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
      {
        id: 'social-media-advertising',
        number: '01',
        categorySlug: 'social-media-marketing',
        title: 'Social Media Advertising',
        verticalLabel: 'Social Media Ads',
        description:
          'Targeted campaigns that connect brands with relevant audiences.',
        destinations: [
          createValidatedDestination(
            'social-media-marketing',
            'social-media-advertising',
            'Explore service'
          ),
        ],
      },
      {
        id: 'social-media-management',
        number: '02',
        categorySlug: 'social-media-marketing',
        title: 'Social Media Management',
        verticalLabel: 'Social Management',
        description: 'Consistent brand communication across social platforms.',
        destinations: [
          createValidatedDestination(
            'social-media-marketing',
            'social-media-management',
            'Explore service'
          ),
        ],
      },
      {
        id: 'content-marketing',
        number: '03',
        categorySlug: 'social-media-marketing',
        title: 'Content Marketing',
        verticalLabel: 'Content Marketing',
        description: 'Meaningful content that informs, engages and builds trust.',
        destinations: [
          createValidatedDestination(
            'social-media-marketing',
            'content-marketing',
            'Explore service'
          ),
        ],
      },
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
      {
        id: 'brand-management',
        number: '01',
        categorySlug: 'digital-strategy-ideas',
        title: 'Brand Management',
        verticalLabel: 'Brand Management',
        description: 'Build a distinctive and consistent brand identity.',
        destinations: [
          createValidatedDestination(
            'digital-strategy-ideas',
            'brand-management',
            'Explore service'
          ),
        ],
      },
      {
        id: 'unique-logo-design',
        number: '02',
        categorySlug: 'digital-strategy-ideas',
        title: 'Unique Logo Design',
        verticalLabel: 'Unique Logo Design',
        description: 'Create memorable visual identities with purpose.',
        destinations: [
          createValidatedDestination(
            'digital-strategy-ideas',
            'unique-logo-design',
            'Explore service'
          ),
        ],
      },
      {
        id: 'digital-analytics',
        number: '03',
        categorySlug: 'digital-strategy-ideas',
        title: 'Digital Analytics',
        verticalLabel: 'Digital Analytics',
        description: 'Turn business data into informed decisions.',
        destinations: [
          createValidatedDestination(
            'digital-strategy-ideas',
            'digital-analytics',
            'Explore service'
          ),
        ],
      },
    ],
  },
];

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
