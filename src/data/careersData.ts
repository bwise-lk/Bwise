export type RoleDepartment = 'All' | 'Engineering' | 'Design' | 'Marketing';
export type ActiveRoleDepartment = Exclude<RoleDepartment, 'All'>;
export type RoleStatus = 'active' | 'closed' | 'unconfirmed';

export interface CareerSocialLink {
  readonly name: string;
  readonly href: string;
}

export interface CareerRole {
  readonly id: string;
  readonly status: RoleStatus;
  readonly title: string;
  readonly department: ActiveRoleDepartment;
  readonly type: string;
  readonly workMode: string;
  readonly location: string;
  readonly stipend: string;
  readonly summary: string;
  readonly eligibility: string;
  readonly qualifications: readonly string[];
  /** Underlying technology stack retained for data completeness. */
  readonly stack: readonly string[];
  /** Optional extra technologies not already listed in qualifications (rendered as plain text when provided). */
  readonly additionalSkills?: readonly string[];
  readonly deadlineNotice: string;
  readonly socialNotice: string;
  readonly socialLinks: readonly CareerSocialLink[];
  readonly posterImage?: string;
  readonly posterAlt?: string;
  readonly applyUrl: string;
}

export const OFFICIAL_CAREER_SOCIALS: readonly CareerSocialLink[] = [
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
];

export const OPEN_ROLES: readonly CareerRole[] = [
  {
    id: 'fullstack-developer-intern',
    status: 'active',
    title: 'Fullstack Developer Intern',
    department: 'Engineering',
    type: 'Internship',
    workMode: '100% Remote',
    location: 'Sri Lanka',
    stipend: 'LKR 25,000 / month',
    summary:
      'Gain hands-on development experience, work on real projects and develop your skills with Bwise.',
    eligibility:
      'Recent graduates and fourth-year undergraduate students are welcome to apply.',
    qualifications: [
      'Basic HTML, CSS and JavaScript knowledge.',
      'Familiarity with React, Node.js, Laravel or similar frameworks.',
      'Knowledge of MySQL or MongoDB.',
      'Basic knowledge of REST APIs, Git and GitHub.',
      'Problem-solving skills, teamwork and willingness to learn.',
    ],
    stack: [
      'HTML5 & CSS3',
      'JavaScript',
      'React',
      'Node.js',
      'Laravel',
      'MySQL',
      'MongoDB',
      'REST APIs',
      'Git & GitHub',
    ],
    deadlineNotice: 'Applications are open for 14 days from the original announcement date.',
    socialNotice: 'Applicants must follow Bwise on LinkedIn, Facebook and Instagram.',
    socialLinks: OFFICIAL_CAREER_SOCIALS,
    posterImage: '/assets/pages/careers/fullstack-developer-intern-hiring.jpg',
    posterAlt:
      'Official Bwise Fullstack Developer Intern recruitment announcement poster showing Remote Job, LKR 25,000 monthly stipend, key qualifications, and online application notice.',
    applyUrl: 'https://lnkd.in/gt2bASV7',
  },
];

export interface CareerFilmstripFrame {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly objectPosition: string;
  readonly width: number;
  readonly height: number;
}

export interface CareerGrowthStatement {
  readonly id: string;
  readonly heading: string;
  readonly description: string;
  readonly accent: 'charcoal' | 'amber';
}

export const CAREER_FILMSTRIP_FRAMES: readonly CareerFilmstripFrame[] = [
  {
    id: 'learn',
    src: '/assets/pages/careers/story/remote-workspace.webp',
    alt: 'Programmer wearing headphones while working with a laptop and external monitor.',
    caption: 'Learn.',
    objectPosition: '50% 50%',
    width: 1200,
    height: 1600,
  },
  {
    id: 'create',
    src: '/assets/pages/careers/story/learning-together.webp',
    alt: 'Two colleagues concentrating on a laptop together in a bright workspace.',
    caption: 'Create.',
    objectPosition: '50% 42%',
    width: 1200,
    height: 1600,
  },
  {
    id: 'grow',
    src: '/assets/pages/careers/story/creative-growth.webp',
    alt: 'Designer using a stylus and graphics tablet beside a laptop at a wooden desk.',
    caption: 'Grow.',
    objectPosition: '50% 66%',
    width: 1200,
    height: 1600,
  },
];

export const CAREER_GROWTH_STATEMENTS: readonly CareerGrowthStatement[] = [
  {
    id: 'learn-by-doing',
    heading: 'Learn by doing.',
    description: 'Develop practical skills through real-world digital projects.',
    accent: 'charcoal',
  },
  {
    id: 'create-with-purpose',
    heading: 'Create with purpose.',
    description: 'Explore modern technology and creative problem-solving.',
    accent: 'charcoal',
  },
  {
    id: 'grow-beyond-boundaries',
    heading: 'Grow beyond boundaries.',
    description:
      'Build experience with a Jaffna-based agency serving local and international businesses.',
    accent: 'amber',
  },
];
