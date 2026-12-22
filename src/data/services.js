import { Layers, Rocket, Zap, RefreshCw, Plug, Paintbrush, Smartphone, Bot,MessageCircle } from 'lucide-react';

export const services = [
    {
        slug: 'full-stack-development',
        title: 'Full Stack Development',
        category: 'Development',
        icon: Layers,
        description: 'React, Next.js, Node.js, and PostgreSQL from architecture to deployment. Web apps built to last.',
        longDescription: 'End-to-end product engineering — architecture, frontend, backend, database, deployment. We build web applications that are reliable in production and pleasant to maintain years later.',
        deliverables: [
            "Custom Web Applications",
            "Backend API Development",
            "Database Architecture & Deployment",
        ],
        whatInclude: [
            { title: "Architecture", description: "System design, database schema, and infra planning." },
            { title: "Frontend", description: "React + Next.js with typed, tested components." },
            { title: "Backend", description: "Node/NestJS APIs with proper auth and validation." },
            { title: "Deployment", description: "CI/CD, monitoring, and production hardening." },
        ],
        process: [
            {
                step: 1,
                title: "Discovery",
                description: "Scope the problem. Understand the users. Agree on success.",
            },
            {
                step: 2,
                title: "Design & Architecture",
                description: "Create design mockups, wireframes, and model the database schema.",
            },
            {
                step: 3,
                title: "Build",
                description: "Weekly demos. Real commits. No black box.",
            },
            {
                step: 4,
                title: "Launch",
                description: "Deploy, monitor, and hand over documentation.",
            },
        ],
        techStack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
        relatedCaseStudies: ["ecoleave", "brokerhub"],
    },
    {
  slug: "chatbots-development",

  title: "Chatbots Development",

  category: "AI & Conversational Solutions",
  icon:MessageCircle,

  description:
    "Create intelligent chatbots that automate customer conversations, improve support experiences, and provide instant responses across platforms.",

  longDescription:
    "We build AI-powered chatbots that help businesses communicate with customers more effectively. From website assistants and customer support bots to sales and lead generation chatbots, we design conversational experiences that are fast, accurate, and available 24/7. Our chatbot solutions integrate with your existing tools, knowledge bases, and business systems to deliver personalized customer interactions.",
deliverables: [
  "AI-powered customer support chatbots",
  "Website & messaging platform integration",
  "Knowledge base and business data integration"
  ],

  whatInclude: [
    {
      title: "AI Customer Support Chatbots",
      description:
        "Automate customer queries and provide instant support responses."
    },
    {
      title: "Website Chatbot Integration",
      description:
        "Add intelligent assistants directly to your website and applications."
    },
    {
      title: "WhatsApp & Messaging Bots",
      description:
        "Build conversational bots for WhatsApp and messaging platforms."
    },
    {
      title: "Knowledge Base Integration",
      description:
        "Train chatbots using your documents, FAQs, and business information."
    },
    {
      title: "Lead Generation Chatbots",
      description:
        "Capture leads and qualify customers automatically."
    },
    {
      title: "Conversation Design",
      description:
        "Create natural chatbot flows and engaging user experiences."
    }
  ],

  process: [
    {
      step: 1,
      title: "Discovery",
      description:
        "We understand your customers, goals, and chatbot requirements."
    },
    {
      step: 2,
      title: "Conversation Design",
      description:
        "We design chatbot flows, responses, and user interactions."
    },
    {
      step: 3,
      title: "Development",
      description:
        "We build and integrate the chatbot with your platforms and data."
    },
    {
      step: 4,
      title: "Launch",
      description:
        "We deploy, monitor, and improve chatbot performance."
    }
  ],

  techStack: [
    "OpenAI",
    "Claude",
    "Gemini",
    "LangChain",
    "RAG",
    "Vector Databases",
    "Node.js",
    "Python",
    "Firebase",
    "REST APIs",
    "WhatsApp API",
    "Docker"
  ],

  relatedCaseStudies: [
    "customer-support-chatbot",
    "sales-assistant-bot"
  ]
},
{
  slug: "ai-agents-integration",

  title: "AI Agents Integration",
  icon:Bot,

  category: "AI Automation",

  description:
    "Integrate intelligent AI agents that analyze information, execute tasks, and automate complex business workflows.",

  longDescription:
    "We integrate advanced AI agents into business systems to automate decision-making, data processing, and complex workflows. Unlike traditional chatbots, AI agents can understand goals, use tools, interact with APIs, and complete multi-step tasks autonomously. We help businesses build AI-powered assistants that work with existing applications, databases, and third-party platforms.",
    
deliverables: [
    "Custom AI agents for business workflows",
  "API and third-party system integrations",
  "Autonomous task automation solutions"
  ],
  whatInclude: [
    {
      title: "Custom AI Agents",
      description:
        "Build intelligent agents designed around your business workflows."
    },
    {
      title: "Tool & API Integration",
      description:
        "Connect AI agents with APIs, databases, and external applications."
    },
    {
      title: "Business Process Automation",
      description:
        "Automate complex tasks and repetitive operational workflows."
    },
    {
      title: "AI Decision Systems",
      description:
        "Enable AI agents to analyze information and support business decisions."
    },
    {
      title: "Multi-Agent Systems",
      description:
        "Create multiple AI agents working together to solve complex problems."
    },
    {
      title: "AI Monitoring & Optimization",
      description:
        "Track performance and continuously improve agent behavior."
    }
  ],

  process: [
    {
      step: 1,
      title: "Business Analysis",
      description:
        "We identify processes where AI agents can improve efficiency and automation."
    },
    {
      step: 2,
      title: "Agent Architecture",
      description:
        "We design agent workflows, tools, integrations, and system architecture."
    },
    {
      step: 3,
      title: "Integration",
      description:
        "We connect AI agents with your applications, APIs, and business data."
    },
    {
      step: 4,
      title: "Deployment",
      description:
        "We launch, monitor, and optimize AI agents for reliable performance."
    }
  ],

  techStack: [
    "OpenAI",
    "Claude",
    "Gemini",
    "LangChain",
    "LangGraph",
    "CrewAI",
    "AutoGen",
    "Python",
    "FastAPI",
    "Node.js",
    "PostgreSQL",
    "Pinecone",
    "Supabase",
    "AWS",
    "Docker"
  ],

  relatedCaseStudies: [
    "ai-business-assistant",
    "workflow-automation-agent"
  ]
},
    {
        slug: 'app-development',
        title: 'iOS & Android Development',
        category: 'Mobile Development',
        icon: Smartphone,
        description: 'Native and cross-platform mobile applications built for performance, scalability, and exceptional user experience on iOS and Android.',
        longDescription: 'We build modern mobile applications that help businesses engage customers, streamline operations, and launch new digital products. Whether you need a startup MVP, an enterprise solution, or a customer-facing app, we design and develop secure, scalable applications using the latest technologies. From planning and UI implementation to deployment on the App Store and Google Play, we manage the entire development lifecycle.',
        deliverables: [
            "iOS App Development (Swift)",
            "Android App Development (Kotlin)",
            "Cross-Platform Apps (React Native/Flutter)",
        ],
        whatInclude: [
            {
                title: "iOS & Android Development",
                description: "Native and cross-platform mobile applications."
            },
            {
                title: "UI/UX Implementation",
                description: "Responsive, intuitive, and user-friendly mobile interfaces."
            },
            {
                title: "API Integration",
                description: "Connect apps with backend services and third-party platforms."
            },
            {
                title: "Authentication & Security",
                description: "Secure login, user management, and data protection."
            },
            {
                title: "Push Notifications",
                description: "Real-time alerts and user engagement features."
            },
            {
                title: "App Store Deployment",
                description: "Publishing and managing releases for iOS and Android."
            },
        ],
        process: [
            {
                step: 1,
                title: "Discovery",
                description: "We understand your business goals, target audience, and product requirements before defining the project scope."
            },
            {
                step: 2,
                title: "Design & Architecture",
                description: "We create intuitive user experiences and build a scalable technical architecture for long-term growth."
            },
            {
                step: 3,
                title: "Development",
                description: "Our developers build robust mobile applications with clean code, API integrations, and rigorous testing."
            },
            {
                step: 4,
                title: "Launch & Support",
                description: "We publish your application, monitor performance, and provide ongoing maintenance and feature enhancements."
            }
        ],
        techStack: ["React Native",
            "Flutter",
            "Expo",
            "Kotlin",
            "Swift",
            "Firebase",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "MongoDB",
            "REST API",
            "GraphQL",
            "AWS",
            "Docker"],
        relatedCaseStudies: ["fitness-tracker-app",
            "food-delivery-platform"],
    },
    {
        slug: 'business-automation',
        title: 'Business Process Automation',
        category: 'Business Automation',
        icon: Bot,
        description: 'Automate repetitive tasks, connect your business tools, and streamline workflows with intelligent automation that saves time and reduces manual effort.',
        longDescription: 'We help businesses eliminate repetitive work by designing and implementing custom automation solutions. From connecting CRMs, payment gateways, and cloud applications to automating approvals, notifications, reporting, and data synchronization, we build reliable workflows that improve efficiency and reduce operational costs. Our automation solutions integrate seamlessly with your existing systems, allowing your team to focus on high-value work instead of manual processes.',
        deliverables: [
            "Workflow Automation",
            "Business Process Automation",
            "Automated Notifications",
        ],
        whatInclude: [
            {
                title: "Workflow Automation",
                description: "Automate repetitive business processes and internal workflows."
            },
            {
                title: "System Integrations",
                description: "Connect CRMs, ERPs, payment gateways, and third-party platforms."
            },
            {
                title: "Data Synchronization",
                description: "Keep data updated automatically across multiple systems."
            },
            {
                title: "Notifications & Alerts",
                description: "Automated email, SMS, and in-app notifications for key events."
            },
            {
                title: "Custom Automation Scripts",
                description: "Build tailored automation solutions for unique business needs."
            },
            {
                title: "Monitoring & Maintenance",
                description: "Continuous monitoring and optimization of automated workflows."
            }
        ],
        process: [
            {
                step: 1,
                title: "Process Analysis",
                description: "We identify repetitive tasks, bottlenecks, and opportunities where automation delivers the greatest business value."
            },
            {
                step: 2,
                title: "Solution Design",
                description: "Our team designs secure, scalable workflows and integration strategies tailored to your business processes."
            },
            {
                step: 3,
                title: "Implementation",
                description: "We develop, integrate, and test automation workflows while ensuring reliability and data accuracy."
            },
            {
                step: 4,
                title: "Optimization",
                description: "After deployment, we monitor performance, refine workflows, and introduce improvements as your business grows."
            }
        ],
        techStack: [
            "n8n",
            "Zapier",
            "Make (Integromat)",
            "Node.js",
            "Python",
            "REST APIs",
            "GraphQL",
            "Webhooks",
            "Firebase",
            "AWS Lambda",
            "Docker",
            "PostgreSQL"],
        relatedCaseStudies: ["crm-workflow-automation",
            "ecommerce-order-automation"],
    },
    {
        slug: 'saas-mvp-development',
        title: 'SaaS & MVP Development',
        category: 'Product Strategy',
        icon: Rocket,
        description: 'Scoped, architected, and launched in weeks. We validate your idea fast without cutting engineering corners.',
        longDescription: 'Transform your vision into a live, scalable product. We design and construct minimum viable products (MVPs) focusing on core feature validation, enabling you to launch fast and iterate based on actual user feedback.',
        deliverables: [
            "Product Architecture",
            "Rapid MVP Delivery",
            "Scalable SaaS Infrastructure",
        ],
        whatInclude: [
            { title: "Product Scoping", description: "Cut features until v1 is achievable." },
            { title: "MVP Build", description: "Working product in 6–10 weeks." },
            { title: "Auth & Billing", description: "Users, teams, Stripe — done right." },
            { title: "Launch Support", description: "Deploy, iterate on real usage." },
        ],
        process: [
            { step: 1, title: "Discovery", description: "Define the smallest version worth shipping." },
            { step: 2, title: "Architecture", description: "Set foundations that survive scale." },
            { step: 3, title: "Build", description: "Rapid iteration with weekly milestones." },
            { step: 4, title: "Launch", description: "Ship, measure, iterate." },
        ],
        techStack: ["Next.js", "NestJS", "PostgreSQL", "Stripe", "Redis", "Vercel"],
        relatedCaseStudies: ["brokerhub", "felt-active"],
    },
    {
        slug: 'real-time-applications',
        title: 'Real-time Applications',
        category: 'Real-time Systems',
        icon: Zap,
        description: 'WebSocket-powered platforms — live leaderboards, multiplayer systems, collaborative tools, real-time dashboards.',
        longDescription: 'Engage your users with dynamic, instantaneous updates. We design websocket architectures, collaborative document tools, real-time chat, and operational dashboards that react instantly to data changes.',
        deliverables: [
            "Live Dashboards",
            "Collaborative Platforms",
            "Real-time Notifications",
        ],
        whatInclude: [
            { title: "WebSocket Layer", description: "Scalable pub/sub architecture." },
            { title: "State Sync", description: "Conflict resolution and consistency." },
            { title: "Presence", description: "Who's online, typing, editing." },
            { title: "Load Testing", description: "Prove it holds at scale." },
        ],
        process: [
            { step: 1, title: "Discovery", description: "Model events and consistency guarantees." },
            { step: 2, title: "Architecture", description: "Design for latency and reconnects." },
            { step: 3, title: "Build", description: "Instrument everything from day one." },
            { step: 4, title: "Launch", description: "Load test, ship, monitor." },
        ],
        techStack: ["Node.js", "WebSockets", "Redis", "PostgreSQL", "React", "AWS"],
        relatedCaseStudies: ["felt-active"],
    },
    {
        slug: 'legacy-modernization',
        title: 'Legacy Modernization',
        category: 'Modernization',
        icon: RefreshCw,
        description: 'Legacy PHP or outdated codebase? We audit, document, and rebuild with a modern stack. Zero business logic lost.',
        longDescription: 'Say goodbye to technical debt. We audit legacy web architectures, rewrite monolithic services into sleek modern APIs, migrate data securely, and build responsive frontend interfaces without disrupting live operations.',
        deliverables: [
            "Legacy Code Audit",
            "Migration Strategy",
            "Modern Stack Rebuild",
        ],
        whatInclude: [
            { title: "Audit", description: "Full code, DB, and behavior review." },
            { title: "Documentation", description: "Capture what the old system actually does." },
            { title: "Rebuild", description: "Modern stack, feature parity, cleaner code." },
            { title: "Migration", description: "Data + users move without downtime." },
        ],
        process: [
            { step: 1, title: "Discovery", description: "Understand the current system." },
            { step: 2, title: "Architecture", description: "Design the target system." },
            { step: 3, title: "Build", description: "Incremental replacement, module by module." },
            { step: 4, title: "Launch", description: "Cutover with fallback plan." },
        ],
        techStack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Docker", "AWS"],
        relatedCaseStudies: ["ecoleave", "cargoflex"],
    },
    {
        slug: 'api-design-integration',
        title: 'API Design & Integration',
        category: 'Integrations',
        icon: Plug,
        description: 'Clean REST APIs and third-party integrations — Stripe, payment processors, webhooks, complex data pipelines.',
        longDescription: 'Unify your business systems. We engineer robust, well-documented RESTful and GraphQL APIs and integrate third-party platforms (payment networks, CRMs, marketing engines) to make sure your data moves reliably.',
        deliverables: [
            "REST API Development",
            "Stripe & Payment Integration",
            "Webhook & Third-party Integrations",
        ],
        whatInclude: [
            { title: "API Design", description: "REST, versioning, auth, rate limits." },
            { title: "Integrations", description: "Stripe, payment gateways, CRMs, ERPs." },
            { title: "Webhooks", description: "Reliable delivery with retries." },
            { title: "Documentation", description: "OpenAPI specs your team can use." },
        ],
        process: [
            { step: 1, title: "Discovery", description: "Map endpoints and contracts." },
            { step: 2, title: "Architecture", description: "Design for versioning and failure." },
            { step: 3, title: "Build", description: "Typed, tested, documented." },
            { step: 4, title: "Launch", description: "Monitor and iterate." },
        ],
        techStack: ["Node.js", "NestJS", "TypeScript", "Stripe", "PostgreSQL", "Redis"],
        relatedCaseStudies: ["brokerhub"],
    },
    {
        slug: 'ui-ux-implementation',
        title: 'UI/UX Implementation',
        category: 'Frontend UI/UX',
        icon: Paintbrush,
        description: 'Pixel-perfect React + Tailwind. Responsive, accessible, and fast. We implement designs properly.',
        longDescription: 'Bring designs to life without compromise. We translate Figma, Sketch, or Adobe XD mockups into high-fidelity, high-performance web experiences using React and Tailwind CSS. Responsive, fast, and fully accessible.',
        deliverables: [
            "Responsive UI Development",
            "Accessibility Optimization",
            "Performance Optimization",
        ],
        whatInclude: [
            { title: "Design System", description: "Tokens, components, documentation." },
            { title: "Responsive UI", description: "Mobile, tablet, desktop, all breakpoints." },
            { title: "Accessibility", description: "WCAG-AA compliance baked in." },
            { title: "Performance", description: "Lighthouse ≥ 90 as a baseline." },
        ],
        process: [
            { step: 1, title: "Discovery", description: "Review designs and identify systems." },
            { step: 2, title: "Architecture", description: "Component structure and tokens." },
            { step: 3, title: "Build", description: "Pixel-perfect, tested implementation." },
            { step: 4, title: "Launch", description: "Ship with docs for future work." },
        ],
        techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI"],
        relatedCaseStudies: ["ecoleave", "brokerhub"],
    },
    
];