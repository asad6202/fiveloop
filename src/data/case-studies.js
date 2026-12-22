import brokerHubImg from '../assets/broker-hub.png';
import feltImg from '../assets/felt.jpeg';
import lumnBioImg from '../assets/lumn-bio.jpeg';
import customSoftwareImg from '../assets/custom-software.jpg';
import webDevImg from '../assets/web-dev.jpg';
import ourWellnessLifeImg from '../assets/our-welness-life.png';

/**
 * Centralized case study source of truth.
 * Homepage, index, detail, and service "related work" all consume this.
 *
 * TODO: Replace placeholder covers for CargoFlex / Ecoleave with real screenshots.
 * TODO: Confirm metrics and testimonials with stakeholders before launch.
 */
export const caseStudies = [
  {
    slug: 'our-wellness-life',
    title: 'Our Wellness Life',
    tagline:
      'AI-powered health & longevity platform — at-home biomarker testing with personalized action plans',
    category: 'Health Care',
    type: 'Health & Longevity Platform',
    duration: 'Product engagement',
    featured: true,
    liveUrl: 'https://ourwellnesslife.com/',
    coverImage: ourWellnessLifeImg,
    gallery: [ourWellnessLifeImg],
    automationBadges: ['AI Powered', 'RAG', 'Workflow Automation'],
    automationImpact:
      'AI-driven testing and personalized plans reduce manual coaching overhead and speed time-to-insight for members.',
    overview:
      'Our Wellness Life helps people predict and prevent health decline with an AI-powered longevity optimization test, personalized reporting, and at-home testing workflows.',
    problem:
      'People were guessing at fatigue, brain fog, and metabolic issues without a clear roadmap. Generic blood tests and health trends were not personalized enough to drive action.',
    solution:
      'Built the HIPAA-compliant platform using Next.js, NestJS, PostgreSQL, and AWS. Developed biomarker dashboards, AI health reports, secure REST APIs, authentication, audit logs, and backend services. Integrated AI recommendations, optimized performance, and managed AWS deployment.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description:
          'Mapped longevity product goals, biomarker narratives, kit ordering flows, and patient-facing reporting needs.',
      },
      {
        step: 2,
        title: 'Architecture',
        description:
          'Designed WordPress/Laravel web surfaces, Python analysis services, and React Native mobile pathways for at-home testing journeys.',
      },
      {
        step: 3,
        title: 'Build',
        description:
          'Delivered marketing + conversion pages, personalized reporting concepts, and product flows for kit ordering and insight delivery.',
      },
      {
        step: 4,
        title: 'Launch',
        description:
          'Shipped the live experience at ourwellnesslife.com and iterated on clarity of AI results and conversion paths.',
      },
    ],
    keyFeatures: [
      'AI-driven metabolic and longevity insights',
      'At-home test kit ordering and education flows',
      'Personalized diet, supplement, and lifestyle protocols',
      'Biomarker-focused content for fatigue, heart, weight, stress, and aging',
      'Cross-platform delivery across web and mobile',
    ],
    challenges: [
      'Translating complex biomarker science into clear patient-facing copy and UX',
      'Connecting WordPress/Laravel web surfaces with Python analysis workflows',
      'Keeping conversion paths simple while explaining advanced longevity science',
    ],
    result:
      'A live AI-powered health and longevity product experience that turns biomarker analysis into actionable plans for energy, heart health, weight, stress, and biological aging.',
    metrics: [
      { value: '40+', label: 'Page personalized report' },
      { value: '96%', label: 'Analysis accuracy claim' },
      { value: 'Live', label: 'ourwellnesslife.com' },
    ],
    techStack: ['HIPPA','Nextjs','PostgreSQL', 'Laravel', 'Python', 'React Native'],
    testimonial: null,
    prev: 'ecoleave',
    next: 'brokerhub',
  },
  {
    slug: 'brokerhub',
    title: 'BrokerHub',
    tagline: 'Digital marketplace with Stripe payments and multi-role dashboards',
    category: 'Marketplace',
    type: 'SaaS Marketplace',
    duration: '4 months',
    featured: false,
    coverImage: brokerHubImg,
    gallery: [brokerHubImg],
    automationBadges: ['Workflow Automation', 'Business Process Automation'],
    automationImpact:
      'Payments, inventory, and role workflows run in one system, cutting manual handoffs between spreadsheets and disconnected tools.',
    overview:
      'BrokerHub is a multi-role marketplace built for ticket brokers and resellers who need inventory, payments, and team workflows in one place.',
    problem:
      'Brokers were managing listings, payments, and team access across spreadsheets and disconnected tools. Manual handoffs slowed operations and made reporting unreliable.',
    solution:
      'We designed and shipped a role-based marketplace with Stripe payments, inventory workflows, and operational dashboards so brokers and resellers could run the business from one platform.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description: 'Mapped broker and reseller workflows, payment flows, and permission boundaries across roles.',
      },
      {
        step: 2,
        title: 'Architecture',
        description: 'Defined multi-tenant data model, Stripe integration points, and dashboard information architecture.',
      },
      {
        step: 3,
        title: 'Build',
        description: 'Delivered marketplace core, billing, and role-based dashboards with weekly demos.',
      },
      {
        step: 4,
        title: 'Launch',
        description: 'Hardened payments, monitored live transactions, and handed over ops documentation.',
      },
    ],
    keyFeatures: [
      'Multi-role dashboards for brokers, resellers, and admins',
      'Stripe-powered payments and payout flows',
      'Inventory and listing management',
      'Operational reporting for team productivity',
    ],
    challenges: [
      'Balancing marketplace flexibility with clear role permissions',
      'Keeping payment state consistent across listing and order lifecycles',
      'Designing dashboards that stay usable as inventory volume grows',
    ],
    result:
      'Reduced operational time by 60% and improved team productivity through a single marketplace workspace.',
    metrics: [
      { value: '60%', label: 'Less operational time' },
      { value: '4', label: 'Role-based dashboards' },
    ],
    techStack: ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe'],
    testimonial: null,
    prev: 'our-wellness-life',
    next: 'felt-active',
  },
  {
    slug: 'felt-active',
    title: 'Felt Active',
    tagline: 'Real-time poker platform for bar leagues using WebSockets',
    category: 'Real-time',
    type: 'Real-time Platform',
    duration: '3 months',
    featured: false,
    coverImage: feltImg,
    gallery: [feltImg],
    automationBadges: ['Workflow Automation'],
    automationImpact:
      'Live scoring and event state sync remove manual scorekeeping and delayed refreshes during poker nights.',
    overview:
      'Felt Active powers live poker nights—from Friday home games to charity events—with real-time game state, scoring, and event tooling.',
    problem:
      'Organizers needed live game updates, reliable scoring, and event management without brittle spreadsheets or delayed refreshes.',
    solution:
      'We built a WebSocket-backed platform with Redis-assisted state sync so scores, seats, and event status stay live across devices.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description: 'Documented tournament flows, latency expectations, and organizer vs player needs.',
      },
      {
        step: 2,
        title: 'Architecture',
        description: 'Designed WebSocket channels, Redis caching, and reconnect-safe client state.',
      },
      {
        step: 3,
        title: 'Build',
        description: 'Shipped live leaderboards, event tooling, and operator controls with load testing.',
      },
      {
        step: 4,
        title: 'Launch',
        description: 'Supported live events, monitored connection health, and iterated on organizer feedback.',
      },
    ],
    keyFeatures: [
      'Live leaderboards and table state via WebSockets',
      'Event and league management for organizers',
      'Reconnect-safe client sync',
      'Scalable Redis-backed real-time layer',
    ],
    challenges: [
      'Keeping game state consistent under flaky mobile networks',
      'Designing reconnect behavior without duplicate score updates',
      'Supporting both casual nights and larger charity events',
    ],
    result:
      'Organizers run live events with real-time scoring and fewer manual sync issues across devices.',
    metrics: [
      { value: 'Realtime', label: 'WebSocket sync' },
      { value: 'Redis', label: 'State cache layer' },
    ],
    techStack: ['Next.js', 'WebSockets', 'Redis', 'PostgreSQL'],
    testimonial: {
      quote:
        'Amazing work by Muhammad. I really enjoyed working with him. He was fast, efficient, and was able to solve problems and predict needs and outcomes. Great job all around!',
      name: 'Lawrence',
      role: 'Founder',
      company: 'Felt',
      initials: 'FE',
    },
    prev: 'brokerhub',
    next: 'lumn-bio',
  },
  {
    slug: 'lumn-bio',
    title: 'Lumn Bio',
    tagline: 'Bringing clarity and insight to your health data',
    category: 'Health Care',
    type: 'Health Platform',
    duration: '5 months',
    featured: false,
    coverImage: lumnBioImg,
    gallery: [lumnBioImg],
    overview:
      'Lumn Bio helps users and product teams make sense of health data through clearer insights, AI-assisted analysis, and a modern product experience.',
    problem:
      'Health data was difficult to interpret and the product needed stronger technical direction to turn raw signals into actionable insight.',
    solution:
      'We engineered a modern stack with AI-assisted analysis, structured data pipelines, and a clearer product interface for health insights.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description: 'Clarified insight goals, data sources, and product priorities with stakeholders.',
      },
      {
        step: 2,
        title: 'Architecture',
        description: 'Designed API boundaries, AI integration points, and data storage strategy.',
      },
      {
        step: 3,
        title: 'Build',
        description: 'Delivered analysis workflows, product UI, and backend services iteratively.',
      },
      {
        step: 4,
        title: 'Launch',
        description: 'Stabilized production flows and expanded functionality beyond the original scope.',
      },
    ],
    keyFeatures: [
      'AI-assisted health data analysis',
      'Modern web product experience',
      'Structured backend APIs and data storage',
      'Iterative delivery with continuous communication',
    ],
    challenges: [
      'Turning complex health data into clear product insights',
      'Integrating AI capabilities without compromising reliability',
      'Expanding scope while keeping delivery quality high',
    ],
    result:
      'Delivered a more capable product experience with stronger functionality than originally anticipated.',
    metrics: [
      { value: 'AI', label: 'Assisted insights' },
      { value: 'Full stack', label: 'Product delivery' },
    ],
    techStack: ['Next.js', 'Node.js', 'FastAPI', 'OpenAI API', 'PostgreSQL'],
    testimonial: {
      quote:
        'Fiveloop stayed committed to a project that probably went beyond what was initially expected and ultimately got it to a very good place. I feel like he and his team are highly skilled and ultimately the result is quite impressive, with more functionality than initially anticipated. I would definitely hire him again.',
      name: 'Mitchell',
      role: 'Product Director',
      company: 'Lumn Bio',
      initials: 'LM',
    },
    prev: 'felt-active',
    next: 'cargoflex',
  },
  {
    slug: 'cargoflex',
    title: 'CargoFlex',
    tagline: 'Fleet & driver management on a legacy PHP 8.4 codebase',
    category: 'Legacy',
    type: 'Legacy Modernization',
    duration: 'Ongoing engagement',
    featured: false,
    // TODO: Replace with real CargoFlex product screenshots
    coverImage: customSoftwareImg,
    gallery: [customSoftwareImg],
    overview:
      'CargoFlex supports fleet and driver operations on an established PHP codebase, with modernization work focused on stability and maintainability.',
    problem:
      'A production fleet system needed continued delivery on a legacy PHP 8.4 stack without losing business logic or disrupting operations.',
    solution:
      'We audited critical flows, stabilized the existing system, and modernized modules incrementally so fleet and driver management could keep running while quality improved.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description: 'Audited fleet workflows, pain points, and high-risk legacy modules.',
      },
      {
        step: 2,
        title: 'Architecture',
        description: 'Prioritized modernization targets without a risky big-bang rewrite.',
      },
      {
        step: 3,
        title: 'Build',
        description: 'Hardened and improved modules with regression-aware delivery.',
      },
      {
        step: 4,
        title: 'Launch',
        description: 'Released incrementally with operational continuity as the bar.',
      },
    ],
    keyFeatures: [
      'Fleet and driver management workflows',
      'Incremental modernization of legacy PHP modules',
      'Operational continuity during delivery',
      'Documented behavior for future rebuilds',
    ],
    challenges: [
      'Working inside a mature PHP codebase with limited documentation',
      'Avoiding regressions in day-to-day fleet operations',
      'Choosing what to harden now vs rebuild later',
    ],
    result:
      'Improved maintainability and delivery confidence while keeping fleet operations online.',
    metrics: [
      { value: 'PHP 8.4', label: 'Production stack' },
      { value: 'Incremental', label: 'Modernization path' },
    ],
    techStack: ['PHP 8.4', 'MySQL', 'JavaScript'],
    testimonial: null,
    prev: 'lumn-bio',
    next: 'ecoleave',
  },
  {
    slug: 'ecoleave',
    title: 'Ecoleave',
    tagline: 'Full HR suite modernization — PHP to React + NestJS + PostgreSQL',
    category: 'Web App',
    type: 'HR Platform Rebuild',
    duration: 'In progress',
    featured: false,
    // TODO: Replace with real Ecoleave screenshots when project assets are ready
    coverImage: webDevImg,
    gallery: [webDevImg],
    automationBadges: ['Business Process Automation'],
    automationImpact:
      'HR workflows move from brittle legacy screens toward structured modules that reduce manual process friction.',
    overview:
      'Ecoleave is a full HR suite modernization—from legacy PHP toward a React, NestJS, and PostgreSQL architecture.',
    problem:
      'The existing HR product needed a modern stack to support better UX, maintainability, and long-term feature velocity.',
    solution:
      'We are rebuilding the platform module by module with a typed NestJS API, PostgreSQL data layer, and React frontend—preserving business rules while upgrading the experience.',
    process: [
      {
        step: 1,
        title: 'Discovery',
        description: 'Captured HR workflows and parity requirements from the legacy system.',
      },
      {
        step: 2,
        title: 'Architecture',
        description: 'Designed NestJS services, PostgreSQL schema, and React application structure.',
      },
      {
        step: 3,
        title: 'Build',
        description: 'Shipping modern modules with feature parity and cleaner domain boundaries.',
      },
      {
        step: 4,
        title: 'Launch',
        description: 'Planned cutover path with documentation and migration support.',
      },
    ],
    keyFeatures: [
      'Modern React frontend for HR workflows',
      'NestJS API with clearer domain boundaries',
      'PostgreSQL as the system of record',
      'Incremental migration from legacy PHP',
    ],
    challenges: [
      'Preserving complex HR business logic during rebuild',
      'Migrating data safely between old and new systems',
      'Keeping stakeholders aligned while modules ship incrementally',
    ],
    result:
      'Modernization is underway with a clear path from legacy PHP to a maintainable full-stack architecture.',
    metrics: [
      { value: 'In progress', label: 'Delivery status' },
      { value: 'Full stack', label: 'Target architecture' },
    ],
    techStack: ['React', 'NestJS', 'PostgreSQL', 'TypeScript'],
    testimonial: null,
    prev: 'cargoflex',
    next: 'our-wellness-life',
  },
];

export const caseStudyCategories = ['All', 'Marketplace', 'Real-time', 'Legacy', 'Web App', 'Health Care'];

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((study) => study.slug === slug) ?? null;
}

export function getFeaturedCaseStudies() {
  return caseStudies.filter((study) => study.featured);
}

export function getHomepageCaseStudies() {
  const featured = caseStudies.filter((study) => study.featured);
  const others = caseStudies.filter((study) => !study.featured).slice(0, 2);
  return [...featured, ...others];
}

export function getCaseStudiesByCategory(category) {
  if (!category || category === 'All') return caseStudies;
  return caseStudies.filter((study) => study.category === category);
}

export function searchCaseStudies(query, studies = caseStudies) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return studies;

  return studies.filter((study) => {
    const haystack = [
      study.title,
      study.tagline,
      study.category,
      study.type,
      ...(study.techStack || []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function getAdjacentCaseStudies(slug) {
  const current = getCaseStudyBySlug(slug);
  if (!current) return { prev: null, next: null };

  return {
    prev: current.prev ? getCaseStudyBySlug(current.prev) : null,
    next: current.next ? getCaseStudyBySlug(current.next) : null,
  };
}

export function getCaseStudiesBySlugs(slugs = []) {
  return slugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter(Boolean);
}
