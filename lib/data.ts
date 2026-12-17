export const projects = [
  {
    n: "01",
    kind: "Integration",
    status: "Live",
    title: "Mailshake → GoHighLevel",
    href: "/work/mailshake-gohighlevel",
    image: "/work/mailshake-gohighlevel.jpg",
    text: "Turning cold-email engagement into CRM-ready leads through scheduled API sync, per-campaign lead rules and clean contact data.",
    tags: ["Cloudflare Workers", "Cron Triggers", "Workers KV"],
  },
  {
    n: "02",
    kind: "AI application",
    status: "Live demo",
    title: "Converge AI",
    href: "/work/converge-ai",
    image: "/work/converge-ai.jpg",
    text: "Two models answer independently, then debate and converge on a combined answer.",
    tags: ["HTML", "CSS", "JavaScript", "marked", "DOMPurify"],
  },
  {
    n: "03",
    kind: "Retrieval",
    status: "Planned",
    title: "ContextIQ",
    href: "/work/contextiq",
    image: "",
    text: "Semantic search for enterprise knowledge, turning unstructured documents into searchable answers with grounded AI responses.",
    tags: ["Python", "RAG", "Vector Search", "FastAPI", "pgvector"],
  },
  {
    n: "04",
    kind: "AI agents",
    status: "Planned",
    title: "Secure AI Agent Gateway",
    href: "/work/secure-ai-agent-gateway",
    image: "",
    text: "Controlled tool execution for AI agents, with access rules, logging and orchestration.",
    tags: ["Access control", "Logging", "Orchestration"],
  },
];

export const aiProjects = [
  {
    n: "05",
    kind: "AI observability",
    status: "Frontend complete",
    title: "AI Observability",
    href: "/work/ai-observability",
    image: "/work/ai-observability.jpg",
    text: "A frontend for seeing who is using AI, which models they call, where requests come from and what they cost.",
    tags: ["Next.js", "TypeScript", "Recharts"],
  },
];

export const webProjects = [
  {
    n: "06",
    kind: "Web development",
    status: "Live",
    title: "Cancer Research Institute",
    href: "https://www.cancerresearch.org/",
    image: "/work/cancer-research-institute.jpg",
    text: "Web development for the Cancer Research Institute's WordPress website.",
    tags: ["WordPress", "PHP", "Web development"],
  },
  {
    n: "07",
    kind: "Web development",
    status: "Live",
    title: "Arkos Health",
    href: "https://arkoshealth.com/",
    image: "/work/arkos-health.jpg",
    text: "Web development for the Arkos Health WordPress website.",
    tags: ["WordPress", "PHP", "Web development"],
  },
];

export const pillars = [
  { n: "01", title: "Full-stack applications", text: "From interface to database, built to be maintained.", stack: "React / TypeScript / PHP" },
  { n: "02", title: "Systems integration", text: "APIs and webhooks that keep business tools in step.", stack: "REST / Webhooks / Workers" },
  { n: "03", title: "Applied & enterprise AI", text: "My current focus: retrieval, agents and evaluation.", stack: "Python / FastAPI / RAG" },
];

export const jobs = [
  {
    company: "MGL Agency",
    url: "https://mglagency.com/",
    role: "Contract Senior Web Developer",
    location: "Nevada",
    duration: "10 years",
    current: false,
    dates: "Aug 2016 – Aug 2026",
    bullets: [
      "Developed and maintained static websites, WordPress, Shopify and custom web applications, including pages, features, forms, and core, theme and plugin development.",
      "Built API, CRM and marketing script integrations.",
      "Troubleshot and fixed bugs and layout issues.",
      "Implemented web best practices, accessibility standards (WCAG), performance optimizations and security measures.",
    ],
    tech: ["WordPress", "Shopify", "APIs", "CRM integrations", "WCAG"],
  },
  {
    company: "Kadiko",
    url: "https://www.supremegroup.ai/news/kadiko",
    role: "Contract Senior Web Developer",
    location: "California",
    duration: "9+ months",
    current: false,
    dates: "Feb 2025 – Nov 2025",
    bullets: [
      "Delivered WordPress updates and feature development for a top-rated US medical and health non-profit organization and two other medical companies.",
      "Created custom email marketing HTML templates.",
    ],
    tech: ["WordPress", "HTML email"],
  },
  {
    company: "Nom Nom Data",
    url: "https://nomnomdata.com/",
    role: "Software Engineer to Lead Engineer",
    location: "Texas",
    duration: "2+ years",
    current: false,
    dates: "Jan 2022 – Jun 2024",
    bullets: [
      "Refactored the company’s React JS platform, which increased productivity and customer satisfaction by 25%.",
      "Advised on AI integration strategy, contributing to the development of U.S. Patent No. 12,298,995.",
      "Designed and developed the UI for an AI-based platform.",
    ],
    tech: ["React", "JavaScript", "AI integration"],
  },
];

export const skillGroups = [
  { name: "Front end", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { name: "Back end and integrations", items: ["Node.js", "PHP", "REST APIs", "Webhooks", "Workflow automation"] },
  { name: "Platforms", items: ["WordPress", "Shopify", "GoHighLevel"] },
  { name: "Cloud and data", items: ["Cloudflare Workers", "Vercel", "Supabase", "Relational databases"] },
  { name: "Applied & enterprise AI", items: ["Python", "FastAPI", "RAG", "AI agents", "LLM integration", "Evaluation", "Observability"] },
];

export const steps = [
  { n: "01", title: "Understand", text: "Clarify the business problem, the users and what success looks like." },
  { n: "02", title: "Design", text: "Choose an approach and sketch how the systems will fit together." },
  { n: "03", title: "Build", text: "Implement the application and the integrations behind it." },
  { n: "04", title: "Troubleshoot", text: "Find and fix problems in production, including authentication and event issues." },
  { n: "05", title: "Deliver", text: "Ship working software that people can rely on." },
  { n: "06", title: "Maintain", text: "Keep systems running, fix issues as they appear and improve them over time." },
];

export const awards = [
  { org: "Nom Nom Data", year: "2025", title: "Patent contribution", text: "Advised on AI integration strategy, contributing to the development of U.S. Patent No. 12,298,995.", href: "https://assignmentcenter.uspto.gov/search/patent/reelFrameDetail?reelFrame=70651-773" },
  { org: "99designs", year: "2020", title: "Web Design Award", text: "Recognized in a web design competition for the Premium Outlets Mall website." },
];

export const certifications = [
  {
    org: "Dubai Future Foundation",
    title: "One Million Prompters",
    text: "Completed the One Million Prompters initiative, focused on developing prompt engineering skills for AI systems.",
    image: "/certificates/one-million-prompters.jpg",
    pdf: "/certificates/one-million-prompters.pdf",
  },
];

export const writingLive = false;

export const posts = [
  { order: 1, date: "[Date]", slug: "building-reliable-api-integrations", title: "Building reliable API integrations", summary: "[One-line summary]", readTime: "~[X] min read", tags: ["Integrations", "APIs"] },
  { order: 2, date: "[Date]", slug: "lessons-from-production-webhook-systems", title: "Lessons from production webhook systems", summary: "[One-line summary]", readTime: "~[X] min read", tags: ["Webhooks", "Production"] },
  { order: 3, date: "[Date]", slug: "ai-agents-vs-traditional-automation", title: "AI agents vs. traditional automation", summary: "[One-line summary]", readTime: "~[X] min read", tags: ["AI", "Automation"] },
];

export const topics = ["All", "Integrations", "APIs", "Webhooks", "Production", "AI", "Automation"];

export const social = {
  github: "https://github.com/carina-codes",
  linkedin: "https://www.linkedin.com/in/carina-rivera/",
};

export const contactRows: { label: string; value: string; href?: string }[] = [
  { label: "Email", value: "carinarivera888@gmail.com", href: "mailto:carinarivera888@gmail.com" },
  { label: "Location", value: "Las Vegas, NV" },
  { label: "GitHub", value: "github.com/carina-codes", href: social.github },
  { label: "LinkedIn", value: "linkedin.com/in/carina-rivera", href: social.linkedin },
  { label: "Response time", value: "ASAP" },
];

export const homeSkills = ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "PHP", "WordPress", "Shopify", "REST APIs", "Webhooks", "Cloudflare Workers", "Vercel", "Supabase"];

export const homeDeveloping = ["Python", "FastAPI", "RAG", "AI agents", "LLM evaluation", "Observability", "Security"];
