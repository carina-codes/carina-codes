export const projects = [
  {
    n: "01",
    kind: "Integration",
    status: "Status to confirm",
    title: "SalesRabbit → GoHighLevel",
    href: "/work/salesrabbit-gohighlevel",
    flow: ["SalesRabbit", "Cloudflare Worker", "GoHighLevel"],
    text: "Connecting field sales operations with CRM workflows: API orchestration, event processing, authentication troubleshooting and automation.",
    tags: ["Cloudflare Workers", "JavaScript", "Webhooks"],
  },
  {
    n: "02",
    kind: "AI application",
    status: "Live demo",
    title: "Converge AI",
    href: "https://converge-jade.vercel.app/",
    flow: [] as string[],
    slot: "Converge screenshot",
    text: "Two models answer independently, then debate and converge on a combined answer.",
    tags: ["React", "TypeScript", "Vite", "Tailwind"],
  },
  {
    n: "03",
    kind: "Retrieval",
    status: "In development",
    title: "Veetrix",
    href: "/#work",
    flow: ["Documents", "Retrieval", "Grounded answer"],
    text: "An enterprise RAG project exploring embeddings, vector search, LLM integration and evaluation.",
    tags: ["Python", "RAG", "Vector search"],
  },
  {
    n: "04",
    kind: "AI agents",
    status: "Planned",
    title: "Secure AI Agent Gateway",
    href: "/#work",
    flow: ["Agent request", "Policy check", "Tool execution"],
    text: "Controlled tool execution for AI agents, with access rules, logging and orchestration.",
    tags: ["Access control", "Logging", "Orchestration"],
  },
];

export const pillars = [
  { n: "01", title: "Full-stack applications", text: "From interface to database, built to be maintained.", stack: "React / TypeScript / PHP" },
  { n: "02", title: "Systems integration", text: "APIs and webhooks that keep business tools in step.", stack: "REST / Webhooks / Workers" },
  { n: "03", title: "Enterprise AI", text: "My current focus: retrieval, agents and evaluation.", stack: "Python / FastAPI / RAG" },
];

export const jobs = [
  { company: "MGL Agency", role: "Senior Developer", duration: "9+ years", current: true, dates: "[Start] – Present", bullets: ["[Responsibility: what you owned and the kinds of clients you served]", "[Technical contribution: a specific system, integration or platform you built]", "[Verified outcome, with a real number if you have one]"], tech: ["[Technology]", "[Technology]", "[Technology]"] },
  { company: "Nom Nom Data", role: "Lead Engineer", duration: "1+ years", current: false, dates: "[Start] – [End]", bullets: ["Contributed to a patent and a data solutions award.", "[Responsibility: what you led and the size of the team]", "[Technical contribution: what you built for the patent or award]"], tech: ["[Technology]", "[Technology]"] },
];

export const skillGroups = [
  { name: "Front end", items: ["React", "TypeScript", "JavaScript"] },
  { name: "Back end and integrations", items: ["Node.js", "PHP", "REST APIs", "Webhooks", "Workflow automation"] },
  { name: "Platforms", items: ["WordPress", "Shopify", "GoHighLevel"] },
  { name: "Cloud and data", items: ["Cloudflare Workers", "Vercel", "Supabase", "Relational databases"] },
  { name: "Enterprise AI", items: ["Python", "FastAPI", "RAG", "AI agents", "LLM integration", "Evaluation", "Observability"] },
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
  { org: "Nom Nom Data", year: "[Year]", title: "Data solutions award", text: "Contributed to a data solution that received an award. [Add the award name and awarding body.]" },
  { org: "Nom Nom Data", year: "[Year]", title: "Patent contribution", text: "Contributed to a patent. [Add the patent title and number if public.]" },
  { org: "[Issuing organization]", year: "[Year]", title: "[Award title]", text: "[One sentence on what it recognizes and why it matters.]" },
];

export const certifications = [0, 1, 2].map(() => ({
  org: "[Issuing organization]",
  year: "[Year]",
  title: "[Certification title]",
  text: "[One sentence on what the certification covers.]",
}));

export const posts = [
  { order: 1, date: "[Date]", title: "Building reliable API integrations", summary: "[One-line summary]", readTime: "~[X] min read", tags: ["Integrations", "APIs"] },
  { order: 2, date: "[Date]", title: "Lessons from production webhook systems", summary: "[One-line summary]", readTime: "~[X] min read", tags: ["Webhooks", "Production"] },
  { order: 3, date: "[Date]", title: "AI agents vs. traditional automation", summary: "[One-line summary]", readTime: "~[X] min read", tags: ["AI", "Automation"] },
];

export const topics = ["All", "Integrations", "APIs", "Webhooks", "Production", "AI", "Automation"];

export const faqs = [
  { tag: "Identity", q: "Who is Carina Rivera?", a: "A senior software engineer with about nine years of experience in full-stack applications and systems integration." },
  { tag: "Roles", q: "What roles are you looking for?", a: "Forward Deployed Engineering, Enterprise AI and AI Solutions Engineering." },
  { tag: "Stack", q: "What is your tech stack?", a: "React, TypeScript, Node.js and PHP, with Cloudflare Workers, Vercel and Supabase. I’m building depth in Python and RAG." },
  { tag: "Collaboration", q: "Do you take on collaborations?", a: "Yes, selectively, for technical projects." },
];

export const social = {
  github: "https://github.com/carina-codes",
  linkedin: "https://www.linkedin.com/in/carina-rivera/",
};

export const contactRows: { label: string; value: string; href?: string }[] = [
  { label: "Email", value: "[Email address]" },
  { label: "Location", value: "[City, Country]" },
  { label: "GitHub", value: "github.com/carina-codes", href: social.github },
  { label: "LinkedIn", value: "linkedin.com/in/carina-rivera", href: social.linkedin },
  { label: "Response time", value: "[Typical response time]" },
];

export const homeSkills = ["React", "TypeScript", "JavaScript", "Node.js", "PHP", "WordPress", "Shopify", "REST APIs", "Webhooks", "Cloudflare Workers", "Vercel", "Supabase"];

export const homeDeveloping = ["Python", "FastAPI", "RAG", "AI agents", "LLM evaluation", "Observability", "Security"];
