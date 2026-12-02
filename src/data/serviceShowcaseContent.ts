export type ServiceShowcaseSlug =
  | 'web-development'
  | 'mobile-app-development'
  | 'ui-ux-design'
  | 'application-testing'
  | 'search-engine-optimisation'
  | 'generative-engine-optimisation'
  | 'artificial-intelligence-optimization'
  | 'social-media-advertising'
  | 'social-media-management'
  | 'content-marketing'
  | 'brand-management'
  | 'unique-logo-design'
  | 'digital-analytics';

export interface ServiceShowcaseContent {
  displayTitle?: string;
  tagline: string;
  description: string;
  deliverables: readonly [string, string, string];
  imageAlt: string;
  imageObjectPosition?: string;
}

export const SERVICE_SHOWCASE_CONTENT: Record<ServiceShowcaseSlug, ServiceShowcaseContent> = {
  // SOFTWARE SOLUTIONS
  'web-development': {
    tagline: 'Built for performance. Designed for growth.',
    description:
      'We build fast, scalable websites and applications that turn business ideas into powerful digital experiences.',
    deliverables: [
      'Custom websites & web applications',
      'Interactive digital experiences',
      'Scalable full-stack architecture',
    ],
    imageAlt: 'Laptop displaying programming code on a warm wooden desk.',
  },
  'mobile-app-development': {
    tagline: 'Exceptional experiences. Wherever life takes you.',
    description:
      'We create intuitive, reliable mobile applications that connect businesses with their customers through seamless digital experiences.',
    deliverables: [
      'iOS & Android applications',
      'Cross-platform development',
      'Secure mobile integrations',
    ],
    imageAlt: 'Person interacting with a mobile application beside a laptop and notes.',
  },
  'ui-ux-design': {
    tagline: 'Designed for people. Built for purpose.',
    description:
      'We craft intuitive digital experiences that balance visual excellence, usability and the needs of your business.',
    deliverables: [
      'User research & wireframes',
      'Interactive prototypes',
      'Scalable design systems',
    ],
    imageAlt: 'Hand-drawn user interface wireframes and design tools on a wooden desk.',
  },
  'application-testing': {
    tagline: 'Release with confidence.',
    description:
      'We help ensure your applications are reliable, responsive and ready for real-world use through comprehensive quality assurance and testing.',
    deliverables: [
      'Automated application testing',
      'Performance validation',
      'Cross-device quality assurance',
    ],
    imageAlt: 'Engineer testing a connected device prototype using a mobile application.',
  },
  'search-engine-optimisation': {
    displayTitle: 'SEO (Search Engine Optimisation)',
    tagline: 'Be discovered. Stay competitive.',
    description:
      "We improve your website's search visibility through technical optimization, strategic content and continuous performance analysis.",
    deliverables: [
      'Technical SEO',
      'Keyword & content strategy',
      'Search performance optimization',
    ],
    imageAlt: 'Search engine optimization planning notes with keyword research and backlink concepts.',
  },
  'generative-engine-optimisation': {
    displayTitle: 'GEO (Generative Engine Optimisation)',
    tagline: 'Be discoverable in the age of AI.',
    description:
      'We optimize your digital content and brand information to improve discoverability across generative search and AI-powered discovery platforms.',
    deliverables: [
      'AI search visibility',
      'Structured content optimization',
      'Entity & citation optimization',
    ],
    imageAlt: 'Person researching information using a generative AI interface on a laptop.',
  },
  'artificial-intelligence-optimization': {
    displayTitle: 'AIO (Artificial Intelligence Optimization)',
    tagline: 'Work smarter with intelligent automation.',
    description:
      'We develop AI-powered solutions that simplify repetitive processes, improve productivity and help businesses make better use of their information.',
    deliverables: [
      'Custom AI agents',
      'Intelligent workflow automation',
      'AI-powered business integrations',
    ],
    imageAlt: 'Engineer planning API integrations and software workflows on a whiteboard.',
  },

  // SOCIAL MEDIA MARKETING
  'social-media-advertising': {
    tagline: 'Reach the right people. Drive meaningful action.',
    description:
      'We create targeted advertising campaigns that connect your brand with relevant audiences and support measurable business objectives.',
    deliverables: [
      'Targeted social media advertising',
      'Creative campaign development',
      'Campaign performance optimization',
    ],
    imageAlt: 'Marketing team reviewing campaign charts and digital analytics around a wooden workspace.',
  },
  'social-media-management': {
    tagline: 'Build connections that last.',
    description:
      'We manage your social media presence through consistent content, authentic audience engagement and thoughtful brand communication.',
    deliverables: [
      'Content planning & scheduling',
      'Community management',
      'Social media strategy',
    ],
    imageAlt: 'People planning social media communication using a yellow notebook, smartphone and laptop.',
  },
  'content-marketing': {
    tagline: 'Stories that connect. Content that converts.',
    description:
      'We create purposeful content that communicates your brand, engages your audience and supports your marketing goals across digital channels.',
    deliverables: [
      'Strategic content planning',
      'Creative storytelling',
      'Multi-format content production',
    ],
    imageAlt: 'Content creator preparing professional camera and audio equipment in a warmly lit studio.',
  },

  // DIGITAL STRATEGY IDEAS
  'brand-management': {
    tagline: 'Build a brand worth remembering.',
    description:
      'We help businesses establish a consistent, recognizable and trustworthy brand through strategic positioning and cohesive digital communication.',
    deliverables: [
      'Brand positioning & strategy',
      'Visual identity systems',
      'Reputation management',
    ],
    imageAlt: 'Brand strategy documents, colour palettes and creative moodboards arranged on a neutral workspace.',
  },
  'unique-logo-design': {
    tagline: 'Distinctive by design.',
    description:
      "We create meaningful, memorable logo designs that reflect your business identity and communicate your brand's personality with clarity.",
    deliverables: [
      'Custom logo concepts',
      'Visual identity development',
      'Brand-ready logo assets',
    ],
    imageAlt: 'Sketchbook containing handwritten logo concepts, lettering variations and colour palette samples.',
  },
  'digital-analytics': {
    tagline: 'Turn information into intelligent decisions.',
    description:
      'We transform complex business and marketing data into clear insights that support informed decisions and continuous performance improvement.',
    deliverables: [
      'Performance tracking & reporting',
      'Custom analytics dashboards',
      'Conversion & attribution insights',
    ],
    imageAlt: 'Laptop displaying website traffic analytics, page-view graphs and real-time performance information.',
  },
};

export function getServiceShowcaseContent(slug: string): ServiceShowcaseContent | undefined {
  return SERVICE_SHOWCASE_CONTENT[slug as ServiceShowcaseSlug];
}
