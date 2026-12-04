export interface IndustryServiceLink {
  label: string;
  slug: string;
  categorySlug: string;
}

export interface IndustryCapabilityRow {
  capability: string;
  service?: IndustryServiceLink;
}

export interface IndustryAtlasItem {
  id: string;
  fullName: string;
  editorialLabel: string;
  displayHeading: string;
  benefitStatement: string;
  description: string;
  capabilities: readonly [IndustryCapabilityRow, IndustryCapabilityRow, IndustryCapabilityRow];
  additionalServices?: readonly IndustryServiceLink[];
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
}

export const INDUSTRY_ATLAS_ITEMS: readonly [
  IndustryAtlasItem,
  IndustryAtlasItem,
  IndustryAtlasItem,
  IndustryAtlasItem,
  IndustryAtlasItem,
  IndustryAtlasItem,
] = [
  // ROW 01 — 01 / COMMERCE (7 cols, 16:10)
  {
    id: 'retail-ecommerce',
    fullName: 'Retail, E-Commerce & Consumer Brands',
    editorialLabel: '01 / COMMERCE',
    displayHeading: 'Retail & E-Commerce',
    benefitStatement: 'Connect customers. Grow sales.',
    description:
      'We build online stores and digital campaigns that help retail and consumer brands reach customers and grow their businesses.',
    capabilities: [
      {
        capability: 'E-commerce platforms',
        service: {
          label: 'Web Development',
          slug: 'web-development',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'Digital advertising',
        service: {
          label: 'Social Media Advertising',
          slug: 'social-media-advertising',
          categorySlug: 'social-media-marketing',
        },
      },
      {
        capability: 'Brand identity',
        service: {
          label: 'Unique Logo Design',
          slug: 'unique-logo-design',
          categorySlug: 'digital-strategy-ideas',
        },
      },
    ],
    imageSrc: '/assets/pages/industries/atlas/retail-ecommerce.webp',
    imageAlt: 'Sunlit clothing boutique with wooden flooring, clothing racks and a central merchandise display.',
    ctaLabel: 'Discuss Your Retail Project',
  },

  // ROW 01 — 02 / LEARNING (5 cols, 5:4, offset)
  {
    id: 'education-edtech',
    fullName: 'Education, Academies & EdTech Platforms',
    editorialLabel: '02 / LEARNING',
    displayHeading: 'Education & EdTech',
    benefitStatement: 'Make learning more accessible.',
    description:
      'We help academies and education providers connect with learners through digital learning platforms and enrollment-focused marketing.',
    capabilities: [
      {
        capability: 'Learning portals',
        service: {
          label: 'Web Development',
          slug: 'web-development',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'Enrollment marketing',
        service: {
          label: 'Social Media Management',
          slug: 'social-media-management',
          categorySlug: 'social-media-marketing',
        },
      },
      {
        capability: 'Educational content',
        service: {
          label: 'Content Marketing',
          slug: 'content-marketing',
          categorySlug: 'social-media-marketing',
        },
      },
    ],
    imageSrc: '/assets/pages/industries/atlas/education-edtech.webp',
    imageAlt: 'College students studying with laptops and textbooks in a wooden lecture hall.',
    ctaLabel: 'Discuss Your Education Project',
  },

  // ROW 02 — 03 / CARE (5 cols, 5:4, offset)
  {
    id: 'healthcare-wellness',
    fullName: 'Healthcare, Clinics & Wellness Centers',
    editorialLabel: '03 / CARE',
    displayHeading: 'Healthcare & Wellness',
    benefitStatement: 'Better digital patient experiences.',
    description:
      'We help clinics and wellness providers simplify appointments, improve digital accessibility and build stronger connections with patients.',
    capabilities: [
      {
        capability: 'Appointment systems',
        service: {
          label: 'Mobile App Development',
          slug: 'mobile-app-development',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'Local search visibility',
        service: {
          label: 'Search Engine Optimisation',
          slug: 'search-engine-optimisation',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'Patient engagement',
      },
    ],
    additionalServices: [
      {
        label: 'Application Testing',
        slug: 'application-testing',
        categorySlug: 'software-solutions',
      },
    ],
    imageSrc: '/assets/pages/industries/atlas/healthcare-wellness.webp',
    imageAlt: 'Healthcare professional holding a digital tablet while speaking with a patient in a modern clinic.',
    ctaLabel: 'Discuss Your Healthcare Project',
  },

  // ROW 02 — 04 / INNOVATION (7 cols, 16:10)
  {
    id: 'startups-saas',
    fullName: 'Startups, SMEs & Software Enterprises',
    editorialLabel: '04 / INNOVATION',
    displayHeading: 'Startups & SMEs',
    benefitStatement: 'Build smarter. Scale confidently.',
    description:
      'We help founders and growing businesses develop digital products, automate workflows and build a stronger presence in competitive markets.',
    capabilities: [
      {
        capability: 'Custom software',
      },
      {
        capability: 'AI automation',
        service: {
          label: 'AI Optimization',
          slug: 'artificial-intelligence-optimization',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'B2B digital growth',
        service: {
          label: 'Generative Engine Optimisation',
          slug: 'generative-engine-optimisation',
          categorySlug: 'software-solutions',
        },
      },
    ],
    additionalServices: [
      {
        label: 'Digital Analytics',
        slug: 'digital-analytics',
        categorySlug: 'digital-strategy-ideas',
      },
    ],
    imageSrc: '/assets/pages/industries/atlas/startups-saas.webp',
    imageAlt: 'Professionals collaborating around a wooden table with a laptop in a naturally lit office.',
    ctaLabel: 'Discuss Your Startup Project',
  },

  // ROW 03 — 05 / PROPERTY (7 cols, 16:10)
  {
    id: 'real-estate-construction',
    fullName: 'Real Estate, Property & Construction',
    editorialLabel: '05 / PROPERTY',
    displayHeading: 'Real Estate & Construction',
    benefitStatement: 'Showcase properties. Connect buyers.',
    description:
      'We create digital property experiences and targeted marketing campaigns that connect developers, agencies and prospective buyers.',
    capabilities: [
      {
        capability: 'Property platforms',
        service: {
          label: 'Web Development',
          slug: 'web-development',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'Buyer lead generation',
        service: {
          label: 'Social Media Advertising',
          slug: 'social-media-advertising',
          categorySlug: 'social-media-marketing',
        },
      },
      {
        capability: 'Project branding',
        service: {
          label: 'Brand Management',
          slug: 'brand-management',
          categorySlug: 'digital-strategy-ideas',
        },
      },
    ],
    imageSrc: '/assets/pages/industries/atlas/real-estate-construction.webp',
    imageAlt: 'Contemporary tropical home with glass windows, timber detailing, stone cladding and landscaped gardens.',
    ctaLabel: 'Discuss Your Real Estate Project',
  },

  // ROW 03 — 06 / EXPERIENCES (5 cols, 5:4, offset)
  {
    id: 'hospitality-tourism',
    fullName: 'Hospitality, Hotels, Travel & Restaurants',
    editorialLabel: '06 / EXPERIENCES',
    displayHeading: 'Hospitality & Tourism',
    benefitStatement: 'Create memorable guest journeys.',
    description:
      'We help hotels, restaurants and travel businesses attract guests through seamless booking experiences, creative storytelling and stronger digital visibility.',
    capabilities: [
      {
        capability: 'Direct booking platforms',
        service: {
          label: 'Web Development',
          slug: 'web-development',
          categorySlug: 'software-solutions',
        },
      },
      {
        capability: 'Visual storytelling',
        service: {
          label: 'Social Media Management',
          slug: 'social-media-management',
          categorySlug: 'social-media-marketing',
        },
      },
      {
        capability: 'Digital visibility',
      },
    ],
    additionalServices: [
      {
        label: 'Unique Logo Design',
        slug: 'unique-logo-design',
        categorySlug: 'digital-strategy-ideas',
      },
    ],
    imageSrc: '/assets/pages/industries/atlas/hospitality-tourism.webp',
    imageAlt: 'Sri Lankan beachfront hotel illuminated at dusk beside a tropical coastline and palm trees.',
    ctaLabel: 'Discuss Your Hospitality Project',
  },
];
