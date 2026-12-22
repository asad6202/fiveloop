/**
 * Centralized blog content.
 * Vite SPA: posts are data (not MDX). Add new entries here.
 */
import ragSystemsImg from '../assets/blog/rag-systems.jpg';
import aiPlaybookImg from '../assets/blog/ai-playbook.jpg';
import aiTeamsImg from '../assets/blog/ai-teams.jpg';
import aiAgentsImg from '../assets/blog/ai-agents.jpg';
import nestjsApiImg from '../assets/blog/nestjs-api.jpg';
import realtimeDataImg from '../assets/blog/realtime-data.jpg';
import webDevImg from '../assets/web-dev.jpg';
import fintechImg from '../assets/fintech.jpg';
import customSoftwareImg from '../assets/custom-software.jpg';
import mobileAppImg from '../assets/mobile-app.jpg';
import heroSoftwareImg from '../assets/hero_software.png';

export const blogPosts = [
  {
    slug: 'rag-systems-production-guide',
    title: 'RAG Systems in Production: From Documents to Reliable Answers',
    tag: 'RAG',
    excerpt:
      'How we design retrieval-augmented generation that actually works: chunking, embeddings, evaluation, and guardrails before the chatbot demo.',
    date: '2026-07-14',
    readTime: '9 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'AI Practice',
      initials: 'FL',
    },
    coverImage: ragSystemsImg,
    coverGradient: 'from-navy via-[#1E3260] to-[#0f1a2e]',
    related: [
      'ai-implementation-playbook',
      'ai-development-senior-teams',
      'building-ai-agents-that-ship',
    ],
    content: [
      {
        type: 'p',
        text: 'RAG is not “stick PDFs in a vector database and call an LLM.” Production systems need retrieval quality, citation honesty, and failure modes that do not invent policy.',
      },
      {
        type: 'h2',
        text: 'Start with the question set, not the model',
      },
      {
        type: 'p',
        text: 'We collect the real questions users will ask, mark which answers must cite source documents, and define what “I do not know” looks like. That list drives chunking strategy more than any embedding brand name.',
      },
      {
        type: 'h2',
        text: 'Architecture that holds up',
      },
      {
        type: 'ul',
        items: [
          'Ingest pipeline: clean text, metadata, access control tags',
          'Chunking tuned to the document type (policies vs. tickets vs. code)',
          'Hybrid retrieval: vector search plus keyword or filters when needed',
          'Reranking and grounded prompts that require citations',
          'Eval set with precision/recall on answer faithfulness',
        ],
      },
      {
        type: 'h2',
        text: 'What breaks first in the wild',
      },
      {
        type: 'p',
        text: 'Stale indexes, conflicting documents, and over-confident answers. We version corpora, log retrieval hits, and surface sources in the UI so humans can verify.',
      },
      {
        type: 'h2',
        text: 'When RAG is the wrong tool',
      },
      {
        type: 'p',
        text: 'If the task is pure calculation, transactional workflow, or structured CRUD, a deterministic API wins. RAG shines when knowledge is messy, large, and frequently updated.',
      },
    ],
  },
  {
    slug: 'ai-implementation-playbook',
    title: 'An AI Implementation Playbook for Companies That Need Results',
    tag: 'AI Implementation',
    excerpt:
      'A practical path from “we should use AI” to a scoped pilot, measured outcomes, and a production rollout your team can own.',
    date: '2026-07-12',
    readTime: '8 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'AI Practice',
      initials: 'FL',
    },
    coverImage: aiPlaybookImg,
    coverGradient: 'from-[#162445] via-navy-light to-[#243554]',
    related: [
      'rag-systems-production-guide',
      'ai-development-senior-teams',
      'building-ai-agents-that-ship',
    ],
    content: [
      {
        type: 'p',
        text: 'Most AI projects stall because they start with a model demo instead of a business constraint. Our implementation playbook flips that: outcome first, architecture second, model last.',
      },
      {
        type: 'h2',
        text: 'Phase 1: Pick one measurable workflow',
      },
      {
        type: 'p',
        text: 'Support deflection, internal knowledge search, document extraction, or lead qualification. One workflow. One success metric. One owner on the client side.',
      },
      {
        type: 'h2',
        text: 'Phase 2: Design for data and risk',
      },
      {
        type: 'ul',
        items: [
          'Where does truth live today (CRM, Drive, tickets, ERP)?',
          'What must never be hallucinated (prices, legal, medical, PII)?',
          'Human-in-the-loop for high-impact actions',
          'Logging, redaction, and retention from day one',
        ],
      },
      {
        type: 'h2',
        text: 'Phase 3: Pilot in production shape',
      },
      {
        type: 'p',
        text: 'We avoid throwaway notebooks. Pilots use the same auth, observability, and API boundaries as the final system so the path to scale is a configuration change, not a rewrite.',
      },
      {
        type: 'h2',
        text: 'Phase 4: Expand only after the metric moves',
      },
      {
        type: 'p',
        text: 'If the pilot does not move time-to-resolution, conversion, or cost-to-serve, we stop and rethink. AI budget should follow evidence, not hype.',
      },
    ],
  },
  {
    slug: 'ai-development-senior-teams',
    title: 'AI Product Development With Senior Engineering Teams',
    tag: 'AI Development',
    excerpt:
      'Why AI products need senior product engineers, not prompt dabbling: architecture, evals, security, and delivery discipline that survive real users.',
    date: '2026-07-10',
    readTime: '7 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'AI Practice',
      initials: 'FL',
    },
    coverImage: aiTeamsImg,
    coverGradient: 'from-[#0f1a2e] via-navy to-[#1a2744]',
    related: [
      'ai-implementation-playbook',
      'building-ai-agents-that-ship',
      'rag-systems-production-guide',
    ],
    content: [
      {
        type: 'p',
        text: 'Shipping an AI feature is still software engineering. Senior teams treat models as components inside a system: APIs, queues, permissions, UX, and tests that catch regressions when providers change.',
      },
      {
        type: 'h2',
        text: 'What senior AI delivery looks like',
      },
      {
        type: 'ul',
        items: [
          'Clear product boundaries: assistant, agent, or automation',
          'Typed tool interfaces and least-privilege credentials',
          'Evaluation suites for quality, latency, and cost',
          'Fallback paths when the model is wrong or offline',
          'Design that shows uncertainty instead of fake confidence',
        ],
      },
      {
        type: 'h2',
        text: 'Junior-only AI builds fail in predictable ways',
      },
      {
        type: 'p',
        text: 'Unscoped prompts, secrets in the client, no tracing, and “it worked in the demo” as acceptance criteria. Senior oversight does not slow you down. It prevents rebuilding the same feature three times.',
      },
      {
        type: 'h2',
        text: 'How FiveLoop staffs AI work',
      },
      {
        type: 'p',
        text: 'Every AI engagement gets a lead engineer who owns architecture and quality gates, plus builders who ship weekly. Design and product sit in the same loop so the interface matches how people actually work.',
      },
      {
        type: 'h2',
        text: 'The outcome clients should expect',
      },
      {
        type: 'p',
        text: 'A production system with observability, documented runbooks, and a team that can extend it. Not a fragile chat widget that only the original author understands.',
      },
    ],
  },
  {
    slug: 'building-ai-agents-that-ship',
    title: 'Building AI Agents That Ship: Tools, Guardrails, and Workflows',
    tag: 'AI Agents',
    excerpt:
      'How we turn multi-step AI agents into reliable business automation with tool contracts, approvals, and observability.',
    date: '2026-07-08',
    readTime: '8 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'AI Practice',
      initials: 'FL',
    },
    coverImage: aiAgentsImg,
    coverGradient: 'from-navy-light via-navy to-[#121c33]',
    related: [
      'rag-systems-production-guide',
      'ai-implementation-playbook',
      'ai-development-senior-teams',
    ],
    content: [
      {
        type: 'p',
        text: 'An agent is useful when it can take action. It is trustworthy when every action is constrained, logged, and reversible when needed.',
      },
      {
        type: 'h2',
        text: 'Chatbots converse. Agents complete work.',
      },
      {
        type: 'p',
        text: 'We define the job (qualify a lead, file a ticket, draft a report, update a CRM), list allowed tools, and decide which steps require human approval before anything hits production systems.',
      },
      {
        type: 'h2',
        text: 'Tool design beats prompt cleverness',
      },
      {
        type: 'ul',
        items: [
          'Small, typed tools with clear inputs and side effects',
          'Idempotent writes where possible',
          'Rate limits and timeout budgets per run',
          'Structured output that your UI and APIs can consume',
        ],
      },
      {
        type: 'h2',
        text: 'Guardrails we always include',
      },
      {
        type: 'p',
        text: 'Allowlists for destinations, spend caps for model calls, PII scrubbing on logs, and a kill switch. Agents without operational controls are demos, not products.',
      },
      {
        type: 'h2',
        text: 'Ship the loop, not the magic',
      },
      {
        type: 'p',
        text: 'Plan, act, observe, and recover. When we instrument that loop, product teams can improve agents weekly instead of hoping the next prompt fix sticks.',
      },
    ],
  },
  {
    slug: 'why-nestjs-over-express',
    title: 'Why We Choose NestJS Over Express for Production APIs',
    tag: 'Node.js',
    excerpt:
      'Express is flexible. NestJS is structured. Here is when that structure pays off in production — and when Express is still the right call.',
    date: '2026-07-01',
    readTime: '6 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Backend Practice',
      initials: 'FL',
    },
    coverImage: nestjsApiImg,
    coverGradient: 'from-navy via-navy-light to-[#243554]',
    related: ['stripe-webhooks-production', 'postgres-indexes-that-matter'],
    content: [
      {
        type: 'p',
        text: 'We still love Express. It is a sharp tool for prototypes, thin BFF layers, and teams that already have strong conventions. For long-lived production APIs, though, we default to NestJS — not because it is trendy, but because it reduces the cost of change.',
      },
      {
        type: 'h2',
        text: 'The real problem is not “framework speed”',
      },
      {
        type: 'p',
        text: 'Most API pain appears after month three: auth sprawls across middleware, DTO validation is inconsistent, and onboarding a new engineer means reading tribal knowledge. Express does not prevent good architecture — it also does not enforce one.',
      },
      {
        type: 'h2',
        text: 'What NestJS buys us in production',
      },
      {
        type: 'ul',
        items: [
          'Modules create clear boundaries for domains (billing, users, inventory).',
          'Guards, pipes, and interceptors keep cross-cutting concerns consistent.',
          'Dependency injection makes services testable without clever stubs.',
          'OpenAPI tooling stays close to the route definitions we actually ship.',
        ],
      },
      {
        type: 'h2',
        text: 'When we still pick Express',
      },
      {
        type: 'p',
        text: 'If the surface area is tiny, the team is small, and the API is a short-lived adapter, Express wins. We would rather ship a clean Express service than over-architect a Nest app for a weekend webhook.',
      },
      {
        type: 'h2',
        text: 'The decision rule we use',
      },
      {
        type: 'p',
        text: 'If the API will grow, host multiple domains, or live longer than the current sprint cycle — NestJS. If it is a focused pipe — Express is fine. The goal is not purity. The goal is predictable delivery.',
      },
    ],
  },
  {
    slug: 'rebuilding-legacy-php-nextjs',
    title: 'Rebuilding a Legacy PHP HR System in Next.js + PostgreSQL',
    tag: 'Legacy',
    excerpt:
      'How we modernize PHP HR platforms without a risky big-bang rewrite — feature parity, data safety, and incremental cutover.',
    date: '2026-06-18',
    readTime: '8 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Modernization Practice',
      initials: 'FL',
    },
    coverImage: webDevImg,
    coverGradient: 'from-[#1a2744] via-navy to-[#0f1a2e]',
    related: ['wordpress-headless-when-it-makes-sense', 'shipping-saas-mvp-fast'],
    content: [
      {
        type: 'p',
        text: 'Legacy HR systems are rarely “bad code.” They are years of policy encoded as screens, SQL, and edge cases. Rebuilding them means capturing behavior first — then replacing the stack.',
      },
      {
        type: 'h2',
        text: 'Start with an audit, not a redesign',
      },
      {
        type: 'p',
        text: 'We inventory workflows (leave, payroll inputs, approvals), document undocumented rules, and mark what must stay identical on day one. Design improvements come after parity, not before.',
      },
      {
        type: 'h2',
        text: 'Target architecture we ship toward',
      },
      {
        type: 'ul',
        items: [
          'React / Next.js for a maintainable UI layer',
          'NestJS (or a typed Node API) for domain services',
          'PostgreSQL as the system of record',
          'Incremental module cutovers with fallback paths',
        ],
      },
      {
        type: 'h2',
        text: 'Data migration is the real project',
      },
      {
        type: 'p',
        text: 'UI rewrites are visible. Data migrations are where launches fail. We dual-write or shadow-read during transition, validate row counts and critical reports, and only then flip traffic.',
      },
      {
        type: 'h2',
        text: 'What “done” looks like',
      },
      {
        type: 'p',
        text: 'Feature parity for core HR flows, cleaner ownership boundaries, and a stack the team can extend without fear. Modernization is a sequence of safe releases — not a single heroic deploy.',
      },
    ],
  },
  {
    slug: 'redis-websocket-leaderboards',
    title: 'Real-time Leaderboards with Redis and WebSockets: A Production Guide',
    tag: 'Real-time',
    excerpt:
      'Building live leaderboards that survive reconnects, spikes, and flaky mobile networks — with Redis and WebSockets in production.',
    date: '2026-05-28',
    readTime: '7 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Realtime Systems',
      initials: 'FL',
    },
    coverImage: realtimeDataImg,
    coverGradient: 'from-navy-light via-navy to-[#121c33]',
    related: ['react-native-production-checklist', 'why-nestjs-over-express'],
    content: [
      {
        type: 'p',
        text: 'Live leaderboards look simple until concurrency shows up. Two devices reconnect, scores arrive out of order, and suddenly the “real-time” board is wrong. Production realtime needs explicit rules.',
      },
      {
        type: 'h2',
        text: 'Why Redis belongs in the path',
      },
      {
        type: 'p',
        text: 'Sorted sets give us fast ranking operations. We treat Redis as the hot scoreboard state, with PostgreSQL (or another primary store) as durable history when required.',
      },
      {
        type: 'h2',
        text: 'WebSocket contracts that survive reconnects',
      },
      {
        type: 'ul',
        items: [
          'Clients resume with a last-seen sequence or snapshot version.',
          'Server pushes deltas when possible; full snapshots on catch-up.',
          'Auth happens on connect and is revalidated on sensitive actions.',
          'Backpressure and room fan-out are designed for peak event nights.',
        ],
      },
      {
        type: 'h2',
        text: 'Failure modes we design for',
      },
      {
        type: 'p',
        text: 'Duplicate score events, late packets, and partial outages. Idempotent write paths and clear “source of truth” rules matter more than animation polish.',
      },
      {
        type: 'h2',
        text: 'Ship checklist',
      },
      {
        type: 'p',
        text: 'Load test reconnect storms, verify ranking correctness under concurrent writes, and monitor connection health. If the board is wrong once in front of users, trust disappears faster than latency.',
      },
    ],
  },
  {
    slug: 'stripe-webhooks-production',
    title: 'Stripe Webhooks in Production: Idempotency, Retries, and Safe Side Effects',
    tag: 'Payments',
    excerpt:
      'How we design Stripe webhook handlers that survive retries, duplicate events, and partial failures — without double-charging or silent data drift.',
    date: '2026-05-12',
    readTime: '7 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Payments Practice',
      initials: 'FL',
    },
    coverImage: fintechImg,
    coverGradient: 'from-[#1e2a4a] via-navy to-[#162445]',
    related: ['why-nestjs-over-express', 'shipping-saas-mvp-fast'],
    content: [
      {
        type: 'p',
        text: 'Stripe will retry. Networks will flake. Your handler will run twice. Production billing systems assume those facts up front — otherwise “works on my machine” becomes a refund ticket.',
      },
      {
        type: 'h2',
        text: 'Verify first, process second',
      },
      {
        type: 'p',
        text: 'We verify signatures before touching business logic. Unverified payloads never reach the domain. That single gate prevents a surprising amount of operational pain.',
      },
      {
        type: 'h2',
        text: 'Idempotency is not optional',
      },
      {
        type: 'ul',
        items: [
          'Store processed event IDs and short-circuit duplicates.',
          'Make side effects safe to replay (or gate them behind a status transition).',
          'Separate “accepted webhook” from “finished workflow.”',
          'Log enough context to reconstruct what happened without guessing.',
        ],
      },
      {
        type: 'h2',
        text: 'Keep handlers boring',
      },
      {
        type: 'p',
        text: 'Webhook endpoints acknowledge quickly and enqueue work when needed. Long synchronous chains inside the HTTP request are where timeouts and double-processing creep in.',
      },
      {
        type: 'h2',
        text: 'What we monitor',
      },
      {
        type: 'p',
        text: 'Failed signature checks, retry bursts, stuck events, and mismatch between Stripe state and our ledger. Payments bugs are trust bugs — we treat observability as part of the feature.',
      },
    ],
  },
  {
    slug: 'postgres-indexes-that-matter',
    title: 'PostgreSQL Indexes That Actually Matter in Product Apps',
    tag: 'Database',
    excerpt:
      'Not every slow query needs a new index. Here is how we choose indexes for SaaS and marketplace workloads without over-indexing write paths.',
    date: '2026-04-22',
    readTime: '6 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Data Practice',
      initials: 'FL',
    },
    coverImage: realtimeDataImg,
    coverGradient: 'from-[#243554] via-navy to-[#0d1524]',
    related: ['why-nestjs-over-express', 'rebuilding-legacy-php-nextjs'],
    content: [
      {
        type: 'p',
        text: 'Indexes feel free until writes slow down and vacuum starts arguing with you. We add indexes when query plans and product SLAs demand them — not because a checklist said so.',
      },
      {
        type: 'h2',
        text: 'Start with the query, not the table',
      },
      {
        type: 'p',
        text: 'We look at EXPLAIN ANALYZE on the real filters and sort orders the app uses. An index that does not match the access pattern is decoration.',
      },
      {
        type: 'h2',
        text: 'Patterns we see constantly',
      },
      {
        type: 'ul',
        items: [
          'Foreign keys that are filtered in lists (orders by user_id, events by org_id).',
          'Composite indexes that match WHERE + ORDER BY.',
          'Partial indexes for “active” rows when most of the table is historical.',
          'Avoiding redundant indexes that only differ by column order.',
        ],
      },
      {
        type: 'h2',
        text: 'Write amplification is real',
      },
      {
        type: 'p',
        text: 'Every index is another structure to maintain. High-churn tables get fewer speculative indexes. We prefer measuring before cloning “best practices” from a different workload.',
      },
      {
        type: 'h2',
        text: 'A practical rule',
      },
      {
        type: 'p',
        text: 'If a query is hot, proven, and user-facing — index carefully. If a query is rare admin reporting — optimize later or move it off the primary path.',
      },
    ],
  },
  {
    slug: 'shipping-saas-mvp-fast',
    title: 'Shipping a SaaS MVP in Weeks Without Painting Yourself Into a Corner',
    tag: 'SaaS',
    excerpt:
      'How we scope MVPs that validate the business quickly — while leaving room for auth, billing, and real architecture later.',
    date: '2026-04-02',
    readTime: '7 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Product Engineering',
      initials: 'FL',
    },
    coverImage: customSoftwareImg,
    coverGradient: 'from-navy via-[#1a2d55] to-navy-light',
    related: ['stripe-webhooks-production', 'why-nestjs-over-express'],
    content: [
      {
        type: 'p',
        text: 'Speed without judgment creates rewrites. Judgment without speed creates slides. A good MVP is intentionally incomplete — and intentionally solid where change is expensive.',
      },
      {
        type: 'h2',
        text: 'Cut features until v1 is honest',
      },
      {
        type: 'p',
        text: 'We push for one primary user journey. Everything else becomes a follow-up. If the core loop is unclear, no amount of polish saves the launch.',
      },
      {
        type: 'h2',
        text: 'What we refuse to fake',
      },
      {
        type: 'ul',
        items: [
          'Auth boundaries that will be rewritten next month',
          'Billing assumptions that hide money risk',
          'Schema choices that block multi-tenant growth when that is the business',
          'Deployments with no rollback story',
        ],
      },
      {
        type: 'h2',
        text: 'What we happily ship thin',
      },
      {
        type: 'p',
        text: 'Admin screens, secondary reports, and nice-to-have automations. Those can be manual at first. The product should learn before the code gets clever.',
      },
      {
        type: 'h2',
        text: 'The outcome we aim for',
      },
      {
        type: 'p',
        text: 'A live product users can pay for or reject quickly — with an architecture that can absorb the next three months of learning without a ground-up rebuild.',
      },
    ],
  },
  {
    slug: 'wordpress-headless-when-it-makes-sense',
    title: 'WordPress Headless: When It Makes Sense (and When It Does Not)',
    tag: 'WordPress',
    excerpt:
      'Marketing sites, content teams, and custom apps do not all need the same architecture. Here is how we decide on WordPress, headless WordPress, or a full custom stack.',
    date: '2026-03-14',
    readTime: '6 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Web Platforms',
      initials: 'FL',
    },
    coverImage: heroSoftwareImg,
    coverGradient: 'from-[#162445] via-[#1E3260] to-[#0b1322]',
    related: ['rebuilding-legacy-php-nextjs', 'shipping-saas-mvp-fast'],
    content: [
      {
        type: 'p',
        text: 'WordPress is not a slur. It is a content engine with a huge ecosystem. The mistake is forcing it into jobs it should not own — or ripping it out when the editorial team needs it.',
      },
      {
        type: 'h2',
        text: 'When classic WordPress is enough',
      },
      {
        type: 'p',
        text: 'Brochure sites, landing pages, and content-heavy marketing where editors need autonomy. A well-built WordPress theme can be faster to ship than a custom CMS for the same outcome.',
      },
      {
        type: 'h2',
        text: 'When headless is worth it',
      },
      {
        type: 'ul',
        items: [
          'You need a React/Next experience with WordPress as the content source',
          'Multiple frontends consume the same content',
          'Design systems and interaction quality outgrow classic themes',
          'You still want non-engineers editing pages safely',
        ],
      },
      {
        type: 'h2',
        text: 'When we recommend a custom stack instead',
      },
      {
        type: 'p',
        text: 'Complex product logic, multi-role dashboards, realtime systems, and payment-heavy workflows. WordPress should not become a fake application server.',
      },
      {
        type: 'h2',
        text: 'Our decision lens',
      },
      {
        type: 'p',
        text: 'Who edits content, how product-like the experience is, and where the hard logic lives. Pick the boring option that matches those constraints.',
      },
    ],
  },
  {
    slug: 'react-native-production-checklist',
    title: 'A React Native Production Checklist We Actually Use',
    tag: 'Mobile',
    excerpt:
      'Before a React Native app hits the stores, we check release hygiene, offline behavior, and the boring operational details that decide whether users stay.',
    date: '2026-02-26',
    readTime: '8 min read',
    author: {
      name: 'FiveLoop Engineering',
      role: 'Mobile Practice',
      initials: 'FL',
    },
    coverImage: mobileAppImg,
    coverGradient: 'from-[#121c33] via-navy to-[#1E3260]',
    related: ['redis-websocket-leaderboards', 'shipping-saas-mvp-fast'],
    content: [
      {
        type: 'p',
        text: 'React Native can ship fast. Production still demands the same discipline as any other client: crash reporting, upgrade paths, and honest handling of bad networks.',
      },
      {
        type: 'h2',
        text: 'Release and rollback basics',
      },
      {
        type: 'ul',
        items: [
          'Crash and performance monitoring wired before beta',
          'Clear versioning and release notes for QA',
          'A plan for OTA updates where appropriate — and store releases where required',
          'Staging builds that match production config shape',
        ],
      },
      {
        type: 'h2',
        text: 'Offline and flaky networks',
      },
      {
        type: 'p',
        text: 'Mobile users leave elevators and tunnels. We design retries, cached reads, and clear empty states. Silent failure feels like a broken app.',
      },
      {
        type: 'h2',
        text: 'Auth and session hygiene',
      },
      {
        type: 'p',
        text: 'Token refresh, secure storage, and logout across devices are product features. We test them early because they are painful to retrofit after launch.',
      },
      {
        type: 'h2',
        text: 'Ship with a maintenance posture',
      },
      {
        type: 'p',
        text: 'Dependency upgrades, OS changes, and store policy updates are part of the lifecycle. A React Native launch is the start of ownership — not the finish line.',
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export function getRelatedPosts(slugs = []) {
  return slugs.map((slug) => getPostBySlug(slug)).filter(Boolean);
}

export function formatPostDate(dateString) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateString));
  } catch {
    return dateString;
  }
}
