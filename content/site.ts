// Sources: owner-supplied master brief and the owner's résumé (Recruiting 2028).
// Fields marked TODO are placeholders; empty strings and empty arrays are hidden on the site.

export const SITE_URL = 'https://sriramkakumanu.com';

/**
 * While true, every page sits behind a password screen and asks search engines not to index it.
 * The password is set with `npm run site:password`. Set this to false to make the site public again.
 */
export const SITE_HIDDEN = true;

export type Stat = { label: string; value: string };
export type Place = { id: string; name: string; center: [number, number] };

export type Project = {
  id: string;
  name: string;
  type: string;
  summary: string;
  description: string;
  stats: Stat[];
  splits: Stat[];
  href?: string;
  date: string;
  /** Shown as chips on the card. */
  tags?: string[];
  /** Thumbnail on the card front, relative to the site root. */
  image?: string;
  /** Has its own hand-built page at /projects/<id>/ instead of the generic project template. */
  caseStudy?: boolean;
};

export type Segment = {
  id: string;
  company: string;
  role: string;
  context?: string;
  place: Place['id'] | 'remote';
  dates: string;
  highlights: string[];
  /** Hidden from the Experience page (kept here so it's easy to bring back). */
  hidden?: boolean;
};

export const profile = {
  name: 'Sriram Kakumanu',
  initials: 'SK',
  school: 'The University of Texas at Austin',
  classYear: '2028',
  // The home-page headline swaps between these.
  roles: ['Product Manager.', 'Product Designer.'],
  bio: "I study Management Information Systems and Psychology at the University of Texas at Austin. Outside of school, I'm usually chasing the next adventure, whether that's traveling somewhere new, training for a half marathon (my first one is coming up), playing tennis, or picking up a new language.",
  degrees: ['BBA, Management Information Systems', 'BA, Psychology'],
  avatar: '/media/avatar.jpg',
  honors: [
    { title: 'Product@TX Product Design Competition', result: '1st Place', when: 'Spring 2026' },
    { title: 'Build Teams Demo Day', result: 'Best Overall', when: 'Fall 2025' },
    { title: 'Build Teams Demo Day', result: 'Best Tech', when: 'Spring 2025' },
    { title: 'Coca-Cola Scholars Program', result: 'Regional Finalist', when: '2024' },
  ],
};

export const places: Place[] = [
  { id: 'austin', name: 'Austin, TX', center: [-97.7394, 30.2862] },
  { id: 'austin-north', name: 'Austin, TX', center: [-97.7175, 30.404] },
  { id: 'austin-downtown', name: 'Austin, TX', center: [-97.7445, 30.2655] },
  { id: 'the-woodlands', name: 'The Woodlands, TX', center: [-95.4613, 30.1658] },
  { id: 'san-jose', name: 'San Jose, CA', center: [-121.8935, 37.3307] },
];

export const projects: Project[] = [
  {
    id: 'duolingo-goal-path',
    name: 'Duolingo Goal Path',
    type: 'Case study',
    summary: "A PM take-home: letting a learner's goal choose their lessons",
    description: "Let a learner's goal pick the situations they practice. A product management take-home: interviews, review analysis, feature definition, screen mockups, KPI choice and a validation plan. Submitted; not built or shipped.",
    stats: [
      { label: 'Interviews', value: '5' },
      { label: 'Reviews', value: '500' },
      { label: 'Status', value: 'Take-home' },
    ],
    splits: [],
    date: '',
    tags: ['Product Management', 'Research', 'Mockups'],
    image: '/media/projects/duolingo-goal-path/path-with-goal-unit-450.jpg',
    caseStudy: true,
  },
  {
    id: 'studysense',
    name: 'StudySense',
    type: 'Learning',
    summary: 'Personalized AI tutoring.',
    description: 'A personalized AI tutoring product. Real-time voice tutoring was prioritized from direct user interviews.',
    stats: [
      { label: 'Active users', value: '8,000+' },
      { label: 'Week-4 retention', value: '68%' },
      { label: 'Stack', value: 'Django · React' },
    ],
    splits: [
      { label: 'Product', value: 'Personalized AI tutoring' },
      { label: 'Growth', value: '8,000+ active users with 68% Week-4 retention' },
      { label: 'Discovery', value: 'Direct user interviews made real-time voice tutoring the first feature to ship, as the highest-value need' },
      { label: 'Stack', value: 'Django, React, PostgreSQL' },
    ],
    href: 'https://www.studysense.org/',
    date: 'Jun 2025 – Present',
  },
  {
    id: 'plateconnect',
    name: 'PlateConnect',
    type: 'Food systems',
    summary: 'Surplus food redistribution.',
    description: 'A platform connecting restaurants, grocery stores, food banks, and charities to reduce waste and redistribute food.',
    stats: [
      { label: 'Fulfillment', value: '+25%' },
      { label: 'Partners', value: '20+ locations' },
      { label: 'Stack', value: 'SwiftUI · Firebase' },
    ],
    splits: [
      { label: 'Problem', value: 'Restaurants need fast reporting. Coordinators need enough detail to decide on a pickup.' },
      { label: 'Requirements', value: 'Translated restaurant and charity workflows into MVP requirements, balancing inventory, capacity, and delivery timing.' },
      { label: 'Approach', value: 'Photo-based reporting, low-friction quantity input, matching by proximity and urgency, and in-app messaging.' },
      { label: 'Diagnosis', value: 'Found a ~33% match failure rate across timing and capacity constraints, improving total fulfillment efficiency by 25%.' },
      { label: 'Partnerships', value: "20+ retail and grocery locations, including Dunkin' and Salad and Go, with UX iterated on their feedback." },
      { label: 'Stack', value: 'SwiftUI, Dart, Firebase' },
    ],
    date: 'Nov 2022 – May 2025',
  },
  {
    id: 'strata',
    name: 'Strata',
    type: 'V1 beta',
    summary: 'Personalized credit card strategy.',
    description: 'A personalized credit card strategist: where you are, where you\'re going, and the path to get there. Rule-based recommendations, built with Claude Code.',
    stats: [
      { label: 'Engine', value: 'Rule-based' },
      { label: 'Built with', value: 'Claude Code' },
      { label: 'Status', value: 'V1 beta' },
    ],
    splits: [
      { label: 'Implementation', value: 'AI-assisted, built with Claude Code' },
      { label: 'Data', value: 'Manual card-data snapshot' },
      { label: 'Status', value: 'V1 beta' },
    ],
    href: 'https://sriram.rayhanm.com/',
    date: '',
  },
];

export const segments: Segment[] = [
  {
    id: 'seg-ibm', company: 'IBM', role: 'Product Management Intern', context: 'watsonx.data Intelligence', place: 'austin-north', dates: 'May – Aug 2026',
    highlights: [
      'Diagnosed a 90% agent error rate on live governance queries, then shipped an agent skill that lifted accuracy to 97%',
      'Designed and shipped an AI classification-explanation feature; prioritized 10 SAL backlog items into a 2027 roadmap',
      'Scoped 2 new MCP execution tools with engineering and tested the skill with 5 engineers',
    ],
  },
  {
    id: 'seg-cloudflare', company: 'Cloudflare', role: 'Product Management Intern', place: 'austin-downtown', dates: 'Feb – May 2026',
    highlights: [
      "Surpassed Cloudflare's 18-month TLD launch rate, driving 9 launches and onboarding 500K+ domain zones in 12 weeks",
      'Built a workflow tool, agent skill, CLI, and dashboard to score TLD demand and readiness, cutting launch decisions by 75%',
      'Led vendor strategy across engineering, registries, and legal, using Salesforce, Prometheus, and Confluence data end-to-end',
    ],
  },
  {
    id: 'seg-avion', company: 'Avion Wealth', role: 'Product Strategy Intern', place: 'the-woodlands', dates: 'May – Aug 2025',
    highlights: [
      'Evaluated RightCapital, eMoney Advisor, and MoneyGuidePro on data-backed criteria to migrate 400+ portfolios',
      'Cut ~10 minutes of manual data entry per client, speeding setup by ~33%, with standardized Figma workflow templates',
    ],
  },
  {
    id: 'seg-adobe', hidden: true, company: 'Adobe', role: 'Product Management & Strategy', context: 'Student Insider', place: 'san-jose', dates: 'Aug 2025 – Aug 2026',
    highlights: [
      'Tested 12 UI options with Gen Z users, identifying usability friction and informing the design selected for beta launch',
      'Led user research (surveys, 1:1 interviews) and turned insights into product recommendations for Acrobat and Express teams',
    ],
  },
  {
    id: 'seg-convergent', hidden: true, company: 'Texas Convergent', role: 'Product Lead', context: 'Digital Arts & Media Team', place: 'austin', dates: 'Jan 2025 – May 2026',
    highlights: [
      'Designed and pitched 2 AI tools for cross-functional teams (research summarizer, clothing fit visualizer), reaching prototype',
      'Directed Build Teams Demo Day (20+ teams) and Forge Showcase (3 teams), helping 200+ students showcase projects',
      'Ran the product management curriculum and bi-weekly workshops on prioritization, UI/UX design, and MVP scoping',
    ],
  },
  {
    id: 'seg-nasa-lspace', hidden: true, company: "NASA L'SPACE", role: 'Technical Team Lead', place: 'remote', dates: 'Dec 2025 – May 2026',
    highlights: [
      'Wrote 25+ requirements for a NASA-aligned ISAAC mission proposal, mapping PCoE signals to autonomous ISS operations',
      'Set performance goals for a predictive-maintenance workstream, hitting sub-0.3% RMSE on NASA PCoE models',
    ],
  },
  {
    id: 'seg-texas-consulting', hidden: true, company: 'Texas Consulting / HP', role: 'Technical Lead Developer', context: 'HP client project', place: 'austin', dates: 'Aug 2025 – May 2026',
    highlights: [
      'Partnered with 4+ HP engineers and design leads to define AI-powered PC support requirements, specs, and user flows',
      'Segmented 15,000+ profiles by support needs, prioritizing tailored AI troubleshooting workflows for distinct segments',
    ],
  },
];

// Résumé PDF is held until the owner approves publishing it. Empty href entries are hidden.
export const links: { label: string; handle: string; href: string }[] = [
  { label: 'GitHub', handle: '@SriramK12', href: 'https://github.com/SriramK12' },
  { label: 'Email', handle: 'sriramkakumanu@utexas.edu', href: 'mailto:sriramkakumanu@utexas.edu' },
  { label: 'LinkedIn', handle: 'in/sriramkakumanu', href: 'https://www.linkedin.com/in/sriramkakumanu' },
  { label: 'Résumé', handle: 'PDF', href: '' },
];

// Where the home-page plane can fly. Each destination opens a section of the site.
export type Destination = { id: string; label: string; href: string; place: string; center: [number, number]; code: string };
export const destinations: Destination[] = [
  { id: 'projects', label: 'Projects', href: '/projects/', place: 'Austin, TX', center: [-97.7394, 30.2862], code: 'AUS' },
  { id: 'experience', label: 'Experience', href: '/experience/', place: 'San Jose, CA', center: [-121.8935, 37.3307], code: 'SJC' },
  { id: 'personal', label: 'Personal', href: '/personal/', place: 'Guatemala', center: [-90.7346, 14.5586], code: 'GUA' },
  { id: 'profile', label: 'Profile', href: '/profile/', place: 'Frisco, TX', center: [-96.8236, 33.1507], code: 'DFW' },
];

export const placeById = (id: string) => places.find((p) => p.id === id)!;
export const placeName = (id: Segment['place']) => (id === 'remote' ? 'Remote' : placeById(id).name);
