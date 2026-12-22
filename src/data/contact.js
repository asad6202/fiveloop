/**
 * Contact FAQ + Ask FiveLoop AI knowledge base.
 * Answers are curated company information only — no invented live LLM API.
 */

export const contactExpectations = [
  'Reply within 24 hours',
  'Free 30-minute discovery call',
  'Fixed-price proposal with clear scope',
];

export const budgetOptions = [
  { value: '', label: 'Select budget range' },
  { value: 'Under $1k', label: 'Under $1k' },
  { value: '$1k–$5k', label: '$1k–$5k' },
  { value: '$5k–$15k', label: '$5k–$15k' },
  { value: '$15k+', label: '$15k+' },
];

export const serviceOptions = [
  'SaaS / MVP',
  'Full Stack Development',
  'Healthcare / HIPAA-ready',
  'AI Software Development',
  'Business Automation',
];

export const contactDetails = {
  email: 'hr@thefiveloop.com',
  location: 'KickStart Co Working Space, Nawab Town, Raiwind Road, Lahore',
  // TODO: Replace with confirmed company profile URLs
  linkedin: 'https://www.linkedin.com/company/fiveloop1122/',
  
};

export const contactFaqCategories = [
  {
    category: 'AI Products & Agents',
    items: [
      {
        question: 'What AI products can FiveLoop build?',
        answer:
          'We build AI-powered products end-to-end: copilots, chatbots, agent workflows, RAG knowledge systems, document intelligence, intelligent dashboards, and AI features inside SaaS platforms — from prototype to production.',
      },
      {
        question: 'What is an AI agent vs a chatbot?',
        answer:
          'A chatbot mainly converses. An AI agent can plan multi-step work, call tools/APIs, update systems, and complete workflows with guardrails. We implement both depending on the business outcome.',
      },
      {
        question: 'Do you build RAG (Retrieval-Augmented Generation) systems?',
        answer:
          'Yes. We design retrieval pipelines over your docs, databases, and knowledge bases so answers stay grounded. That includes chunking strategy, embeddings, vector search, citations, and evaluation.',
      },
      {
        question: 'Which LLM providers do you integrate?',
        answer:
          'We integrate OpenAI, Anthropic, Gemini, and other providers as needed. Model choice follows latency, cost, data constraints, and quality — not brand preference.',
      },
      {
        question: 'Can you automate internal workflows with AI?',
        answer:
          'Yes — sales follow-ups, support deflection, HR/document processing, finance ops, and custom internal copilots. We map the workflow first, then automate the high-ROI steps.',
      },
      {
        question: 'Do you work with MCP (Model Context Protocol)?',
        answer:
          'Yes. We can design tool/context interfaces so agents and IDEs connect safely to your systems. Tell us which tools and data sources matter most.',
      },
    ],
  },
  {
    category: 'Engineering & Platforms',
    items: [
      {
        question: 'Do you still build non-AI software?',
        answer:
          'Absolutely. AI sits on top of solid product engineering: web apps, APIs, SaaS platforms, cloud infrastructure, and DevOps. Many clients need both.',
      },
      {
        question: 'What is your core tech stack?',
        answer:
          'Frontend: React, Next.js, TypeScript, Tailwind. Backend: Node.js, NestJS, Express, Python/FastAPI, PHP/Laravel. Data/AI: PostgreSQL, Redis, vector databases, LangChain-style orchestration. Cloud: AWS, Docker, CI/CD.',
      },
      {
        question: 'Can you modernize a legacy PHP system?',
        answer:
          'Yes. We audit, preserve business logic, and modernize incrementally — often toward React/Nest/PostgreSQL — without a reckless big-bang rewrite.',
      },
      {
        question: 'Do you handle cloud and DevOps?',
        answer:
          'Yes — AWS, Docker, CI/CD, environments, monitoring, and deployment pipelines so product features ship reliably.',
      },
      {
        question: 'How do you approach security for AI apps?',
        answer:
          'We treat auth, data access boundaries, prompt/injection risks, logging, and secrets as product requirements. Sensitive data stays behind controlled retrieval and permission checks.',
      },
    ],
  },
  {
    category: 'Process, Pricing & Support',
    items: [
      {
        question: 'How quickly will you reply?',
        answer:
          'We aim to reply within 24 hours on business days. Mark urgency in your message if timing is critical.',
      },
      {
        question: 'Do you offer a discovery call?',
        answer:
          'Yes — a free 30-minute discovery call after we review your brief. We clarify goals, constraints, timeline, and fit.',
      },
      {
        question: 'How do you price projects?',
        answer:
          'Most engagements are fixed-price with clear scope and milestones. Assumptions are confirmed before work starts so invoices stay predictable.',
      },
      {
        question: 'How long does an AI MVP usually take?',
        answer:
          'Many focused AI MVPs land in roughly 4–10 weeks depending on data readiness, integrations, and evaluation needs. We give a dated plan after discovery.',
      },
      {
        question: 'What should I include in the contact form?',
        answer:
          'Problem statement, users, success metric, timeline, budget range, and any must-have systems (CRM, docs, APIs). Rough notes are fine.',
      },
      {
        question: 'Where is FiveLoop based?',
        answer:
          'We are based in Gulberg, Lahore, Pakistan, and work with clients worldwide. Primary email: hr@thefiveloop.com.',
      },
      {
        question: 'Do clients get GitHub access?',
        answer:
          'Yes. Code lives in GitHub from day one. You can watch real commits as the project progresses.',
      },
      {
        question: 'What industries have you worked in?',
        answer:
          'We have shipped across marketplaces, realtime platforms, healthcare/wellness, HR, and SaaS products — including AI-assisted health insight systems.',
      },
    ],
  },
];

/** Flat list for accordion UI + knowledge search */
export const contactFaqs = contactFaqCategories.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    category: group.category,
  })),
);

/**
 * Extra knowledge snippets for Ask FiveLoop AI (company-verified framing).
 */
export const aiKnowledgeBase = [
  ...contactFaqs.map((faq) => ({
    id: faq.question,
    title: faq.question,
    body: faq.answer,
    tags: [faq.category, 'faq'],
  })),
  {
    id: 'positioning',
    title: 'What is FiveLoop?',
    body: 'FiveLoop is a software engineering company. We build SaaS platforms, full-stack web products, healthcare-ready systems, practical AI features, APIs, and cloud infrastructure from concept to production.',
    tags: ['company', 'ai'],
  },
  {
    id: 'cta',
    title: 'How do I start a project?',
    body: 'Use the contact form on this page or email hr@thefiveloop.com. We reply within 24 hours and can schedule a free discovery call.',
    tags: ['contact', 'process'],
  },
  {
    id: 'case-studies',
    title: 'What work can I see?',
    body: 'Explore selected accomplishments on the Case Studies page — including Our Wellness Life, BrokerHub, Felt Active, and other production systems. These are highlights, not our full delivery history.',
    tags: ['portfolio', 'work'],
  },
];

/**
 * Simple keyword retrieval over the knowledge base.
 * Not a live LLM — searches curated FiveLoop content only.
 */
export function answerFromKnowledgeBase(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return {
      answer:
        'Ask about our AI services, stack, process, pricing, or timelines. If you need a tailored plan, use the contact form.',
      matched: null,
      confident: false,
    };
  }

  const tokens = normalized
    .split(/[^a-z0-9+]+/i)
    .filter((token) => token.length > 2);

  const scored = aiKnowledgeBase
    .map((entry) => {
      const haystack = `${entry.title} ${entry.body} ${(entry.tags || []).join(' ')}`.toLowerCase();
      let score = 0;
      tokens.forEach((token) => {
        if (haystack.includes(token)) score += 1;
      });
      if (haystack.includes(normalized)) score += 3;
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!scored.length || scored[0].score < 2) {
    return {
      answer:
        'I could not find a confident answer in FiveLoop’s verified knowledge base. Email hr@thefiveloop.com or send a note through the form — the team will follow up within 24 hours.',
      matched: null,
      confident: false,
    };
  }

  const best = scored[0].entry;
  return {
    answer: best.body,
    matched: best.title,
    confident: true,
  };
}
