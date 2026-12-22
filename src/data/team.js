/**
 * Company stats — shared shape for About and future marketing surfaces.
 * TODO: Confirm numbers with stakeholders before launch.
 */
export const companyStats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 20, suffix: '', label: 'Team Members' },
  { value: 8, suffix: '', label: 'Tech Stacks Mastered' },
  { value: 100, suffix: '%', label: 'On-Time Delivery' },
];

/**
 * How we work — About page process principles.
 */
export const howWeWork = [
  {
    id: 'dedicated-team',
    title: 'Dedicated team per project',
    description:
      'Every engagement gets a focused team — a lead engineer, supporting devs, and a designer where needed. No context switching.',
    icon: 'users',
  },
  {
    id: 'github-day-one',
    title: 'Code on GitHub from day one',
    description:
      'Repo access from day one. Watch real commits as the project progresses. No black box development.',
    icon: 'github',
  },
  {
    id: 'fixed-scope',
    title: 'Fixed scope, always transparent',
    description:
      'Clear proposals, milestone-based delivery. No surprise invoices. No scope creep without your sign-off.',
    icon: 'file-text',
  },
];

/**
 * Core values for About page.
 */
export const coreValues = [
  {
    title: 'Ship with care',
    description: 'We optimize for production quality — readable code, clear ownership, and releases you can trust.',
  },
  {
    title: 'Stay transparent',
    description: 'You see progress in the repo, not in status theater. Scope, timeline, and trade-offs stay visible.',
  },
  {
    title: 'Own the outcome',
    description: 'We treat delivery as a partnership. If something is blocked, we surface it early and fix the path.',
  },
  {
    title: 'Build to last',
    description: 'Architecture choices favor maintainability. Fast launch, without painting you into a corner.',
  },
];

/**
 * Team members for the About grid.
 * Product rule: if fewer than 5 confirmed members, skip the visual grid.
 *
 * TODO: Add confirmed names, roles, LinkedIn URLs, and optional photos under /public/images/team/.
 */
export const team = [
  // Example shape once confirmed:
  // { name: 'Kashif', role: 'Lead Engineer', initials: 'K', linkedin: 'https://linkedin.com/in/...', photo: null },
];

export const showTeamGrid = team.length >= 5;
