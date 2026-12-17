export type Work = {
  slug: string;
  crumb: string;
  headline: string;
  accent: string;
  tags: string[];
  intro: string;
  demo?: string;
  github?: string;
  inProgress: boolean;
  challenge?: string;
  challenges?: [string, string][];
  overview?: string;
  summary?: { challenge: string; solution: string; focus: string };
  problem?: { text: string; source?: { label: string; url: string }; alsoSource?: { label: string; url: string } };
  access?: string;
  image?: string;
  imageAlt?: string;
  imageH?: number;
  built?: string[];
  notConnected?: { text: string; next: string };
  responsibilities?: string;
  role?: string;
  client?: string;
  hide?: ("achievements" | "lessons" | "timeline" | "source")[];
  status: string;
  flow: [string, string][];
  flowNote: string;
  stack: string[];
  next: { slug: string; title: string };
};

export const work: Record<string, Work> = {
  "mailshake-gohighlevel": {
    slug: "mailshake-gohighlevel",
    crumb: "Mailshake to GoHighLevel",
    headline: "Mailshake to GoHighLevel",
    accent: "integration.",
    tags: ["Integration", "API", "Automation", "Cron"],
    intro: "Turning cold-email engagement into CRM-ready leads through scheduled API sync, per-campaign lead rules and clean contact data.",
    inProgress: false,
    summary: {
      challenge: "Outbound email campaigns run in Mailshake, but follow-up lives in GoHighLevel. Moving engaged prospects across by export and manual entry is slow, and opted-out contacts have to stay protected.",
      solution: "A Cloudflare Worker polls Mailshake every five minutes, applies campaign-level lead rules, and writes contacts, tags, reply notes and do-not-email flags to GoHighLevel.",
      focus: "Lead rules that reach the CRM, Cloudflare platform limits, data integrity and sync correctness.",
    },
    overview: "Outbound email campaigns run in Mailshake, but follow-up and pipeline live in GoHighLevel. This integration connects the two so engaged prospects move into the CRM automatically, with their campaign history, engagement level and reply text attached, instead of being exported and entered by hand. Campaign-level Lead Catcher rules decide who becomes a lead, and unsubscribes carry over as do-not-email flags so opted-out contacts stay protected.",
    responsibilities: "I designed and built the integration layer: a Cloudflare Worker that polls Mailshake every five minutes for new leads, replies, clicks, opens and unsubscribes, applies the sync rules, and writes the results to GoHighLevel as contacts, tags, notes and custom fields. I also handled API authentication, deployment, production debugging and the client-facing explanation of how campaign settings control the sync.",
    challenges: [
      ["Lead rules that actually reach the CRM.", "Mailshake's Lead Catcher settings never reach a sync that reads raw clicks and replies, so a \"silent\" campaign would still have leaked contacts. I rebuilt the creation logic around Mailshake's lead events, with an explicit exclusion list for campaigns that should stay quiet."],
      ["Platform limits.", "The first deployment hit Cloudflare's CPU ceiling on the free plan. I diagnosed it from the runtime logs, cut logging, merged several GoHighLevel writes into a single update per event, and moved the worker to the paid plan."],
      ["Data integrity.", "The sync only fills empty fields so manual CRM edits survive, checks tags before adding them, only moves an engagement level upward, and appends campaign names instead of overwriting them."],
      ["Sync correctness.", "The time window is captured before the fetches, so events Mailshake records mid-run aren't skipped on the next cycle."],
    ],
    role: "Integration developer",
    client: "MGL Agency",
    hide: ["achievements", "lessons", "timeline", "source"],
    status: "Live",
    flow: [
      ["Mailshake", "Leads, replies, clicks, opens and unsubscribes"],
      ["Cloudflare Worker", "Scheduled sync, lead rules, deduplication, checkpointing"],
      ["GoHighLevel", "Contacts, tags, reply notes and do-not-email flags"],
    ],
    flowNote: "A cron trigger runs every five minutes. A checkpoint in Workers KV tracks the last sync window, and new leads are processed before other activity so follow-up events attach to the right contact. Contacts are matched by email with a retry path for phone-number collisions, and each event is isolated so one bad record doesn't stop the run. Manual backfill and resync routes, protected by a secret, handle recovery.",
    stack: ["Cloudflare Workers", "Cron Triggers", "Workers KV", "JavaScript", "REST APIs", "Mailshake", "GoHighLevel"],
    next: { slug: "ai-observability", title: "AI Observability" },
  },
  "converge-ai": {
    slug: "converge-ai",
    crumb: "Converge AI",
    headline: "Converge AI",
    accent: "application.",
    tags: ["Applied AI", "Multi-model"],
    intro: "Pick two AI models, ask one question, and compare their independent answers. Optionally have them critique each other, then get one combined answer.",
    demo: "https://converge-jade.vercel.app/",
    inProgress: false,
    summary: {
      challenge: "A single model gives one perspective, and it is hard to tell how much to trust it.",
      solution: "Ask two models the same question independently, optionally have them critique each other's answers and revise, then merge the result into one combined response.",
      focus: "Orchestrating the exchange between two models and producing a single combined answer.",
    },
    problem: {
      text: "Language models can state false facts with confidence and make weak jumps in their reasoning, and a single answer gives no way to see that. Research on multiagent debate, where several model instances propose answers and then debate them over multiple rounds, reported better factual validity and reasoning than single-model baselines. Converge applies that idea in a simpler form: two different models, one round of critique, one round of revision. I haven't benchmarked it against the paper's results.",
      source: { label: "Du et al., Improving Factuality and Reasoning in Language Models through Multiagent Debate (ICML 2024)", url: "https://proceedings.mlr.press/v235/du24e.html" },
      alsoSource: { label: "arXiv:2305.14325", url: "https://arxiv.org/abs/2305.14325" },
    },
    responsibilities: "I designed and built the whole application on my own: the interface, the multi-model flow, and the combined answer.",
    challenges: [
      ["Keeping the first answers independent.", "Each model's opening prompt contains only the question. The other model's answer first appears in the critique prompt."],
      ["Making the debate change the answers.", "Each model critiques the other's answer, then gets both critiques before revising. It has to either change or hold its position, so the exchange can improve an answer and not only repeat it."],
      ["Merging without favoring a style.", "The final step uses a neutral-moderator prompt with the two answers labeled as participants and told to judge on merits. The demo's compare view lists where the models agree and where they still disagree."],
      ["Handling API keys without accounts.", "There is no signup. Keys are held in the browser's session storage for the visit, masked in the interface, and sent with each request through the proxy."],
    ],
    hide: ["achievements", "lessons", "timeline", "source"],
    role: "Sole designer & developer",
    client: "Personal project",
    image: "/work/converge-ai.jpg",
    access: "Free demo with three prewritten examples. Asking your own question requires your own API keys.",
    status: "Live demo",
    flow: [
      ["Two models", "Each answers the question independently"],
      ["Debate (optional)", "Each model critiques the other's answer, then revises or holds its position"],
      ["Converged answer", "A neutral moderator prompt merges the answers into one response"],
    ],
    flowNote: "The user picks two models from Claude (Sonnet 5.5, Opus 5.5, Haiku 4.5), ChatGPT (GPT-5.6), Gemini (3.8 Flash) and Grok (4.7), and asks one question. Each model answers independently, without seeing the other's response. The user can then start a debate. In round 1 each model sees both answers and critiques the other under three headings: Agree, Wrong or unsupported, and What I'd change. In round 2 each model sees both critiques and either revises or holds its answer. A final step has a neutral moderator prompt judge the two answers, with the debate included if it ran, and write one combined response. Past questions are saved in the browser.",
    stack: ["HTML", "CSS", "JavaScript", "marked", "DOMPurify"],
    next: { slug: "secure-ai-agent-gateway", title: "Secure AI Agent Gateway" },
  },
  "ai-observability": {
    slug: "ai-observability",
    crumb: "AI Observability",
    headline: "AI Observability",
    accent: "dashboard.",
    tags: ["Enterprise SaaS", "AI Observability"],
    intro: "A frontend for seeing who is using AI, which models they call, where requests come from and what they cost. It runs on demo data; the backend isn't connected yet.",
    inProgress: false,
    summary: {
      challenge: "When AI is spread across applications, teams and agents, it's hard to tell who is using it, which models are being called and what is driving the bill.",
      solution: "One dashboard that attributes requests, tokens and estimated cost to people, agents, departments, applications, models and workflows.",
      focus: "Keeping every number consistent across cards, charts, tables and exports, and building the data layer so a real API can replace the mock one.",
    },
    problem: {
      text: "AI usage is billed by consumption, so costs can grow quickly and be hard to trace. Provider totals alone don't show which team or workflow is responsible. This dashboard is designed to connect spend to its source. The scale of the problem is growing: TLDR summarized an analysis reporting that weekly AI agent token consumption rose from 0.9 trillion tokens in December 2025 to 203 trillion in November 2026. Visibility lags behind: in a KPMG survey of 204 U.S. leaders at companies with $1 billion or more in revenue, only 26% reported full, real-time visibility into what their AI systems cost to operate.",
      source: { label: "TLDR: AI agents token use surges to 203 trillion in 2026", url: "https://tldr.tech/story/0d742e51-670b-4c65-9131-33621b861e96" },
      alsoSource: { label: "KPMG AI Quarterly Pulse Survey, Q2 2026", url: "https://kpmg.com/us/en/media/news/q2-ai-pulse-2026.html" },
    },
    responsibilities: "I defined the product and its requirements, set the visual direction from my portfolio's design, and built the frontend with Claude as an AI coding assistant.",
    built: [
      "Overview with six KPIs, spend and token trends, provider breakdown, top models and recent activity",
      "AI Usage, Costs & Spending, Models & Providers, Applications, AI Agents, Users & Teams and Activity Logs pages",
      "Detail views for applications and agents, plus a request details drawer",
      "Filters for date range, provider, model, application, department, user or agent and environment, kept in the URL",
      "Searchable, sortable, paginated request tables and CSV export",
      "Estimated cost shown separately from provider-billed cost (billed figures are simulated)",
      "Budgets with thresholds and triggered alerts",
      "Settings for organization, preferences, members, roles, API key placeholders, SDK setup preview and notifications",
      "Global search, organization switcher, collapsible sidebar, mobile navigation, and loading, empty and error states",
      "Clinic Support Assistant, a demo support assistant for a fictional clinic: scripted answers from invented policy documents with streaming-style replies and expandable sources, and \"I don't know\" for typed questions it has no scripted answer for",
      "Email and phone number masking in the browser before a message is displayed or logged",
      "A trace for each assistant question (timestamp, model, tokens, cost, latency, sources, status, redaction count) that appears in the existing dashboard views",
      "Side-by-side model comparison on pass rate, average cost and latency, using scripted results",
      "An adjustable monthly budget limit that warns when projected spend exceeds it",
    ],
    challenges: [
      ["Keeping numbers consistent.", "Cards, charts, tables and exports derive from one dataset."],
      ["Being honest about cost.", "Estimates come from token counts and illustrative prices. Billed cost is only compared where it can be, by date and provider."],
      ["Preparing for a backend.", "Components depend on a typed interface, not on the mock data source."],
      ["Fitting dense data on small screens.", "Navigation and filters collapse, and wide tables scroll."],
    ],
    notConnected: {
      text: "There is no backend, database, authentication, telemetry SDK or live AI provider connection. All data is demo data. The Clinic Support Assistant makes no model calls; its answers, tokens, costs, latencies and pass rates are all simulated.",
      next: "Python and FastAPI for APIs and ingestion, PostgreSQL with SQLAlchemy and Pydantic, OpenTelemetry instrumentation, a Python SDK followed by a TypeScript SDK, and background workers for aggregation and cost calculation.",
    },
    hide: ["achievements", "lessons", "timeline", "source"],
    role: "Product design and development (AI-assisted)",
    client: "Personal project",
    demo: "https://enterprise-ai-intelligence.vercel.app/overview",
    access: "Live demo available. All data shown is demo data.",
    image: "/work/ai-observability.jpg",
    imageAlt: "AI observability dashboard overview showing spend, tokens, requests and provider breakdown, using demo data",
    imageH: 986,
    status: "Frontend complete, backend planned",
    flow: [
      ["Mock telemetry", "A deterministic set of demo usage events"],
      ["Typed data layer", "An AnalyticsApi interface that calculates totals and breakdowns"],
      ["Dashboard", "Next.js pages that only request data through that interface"],
    ],
    flowNote: "Every analytics figure comes from the same event set. The interface is designed so the mock implementation can be swapped for HTTP calls to a FastAPI backend. Budgets, members and preferences are still held in frontend state and will need API endpoints. Changes reset on reload. The Clinic Support Assistant reads its data through one small module, so a real backend can replace it later, and its traces are held in client state and clear on reload.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "Lucide"],
    next: { slug: "converge-ai", title: "Converge AI" },
  },
  "secure-ai-agent-gateway": {
    slug: "secure-ai-agent-gateway",
    crumb: "Secure AI Agent Gateway",
    headline: "Secure AI Agent Gateway",
    accent: "concept.",
    tags: ["AI agents", "Security", "Planned"],
    intro: "Controlled tool execution for AI agents, with access rules, logging and orchestration.",
    summary: {
      challenge: "AI agents are being connected to tools that can act on business systems. Without clear limits on what an agent may call, with which permissions, and a record of what it did, those actions are hard to control or audit.",
      solution: "Build a gateway that sits between an agent and its tools, checks each request against access rules, logs it, and orchestrates the controlled execution.",
      focus: "Access rules, audit logging, orchestration, and least-privilege tool permissions.",
    },
    problem: {
      text: "AI agents are being given tools that act on business systems, and OWASP lists Excessive Agency (LLM06:2025) among the top risks for LLM applications. It names three root causes: excessive functionality, excessive permissions and excessive autonomy. One of its examples is a read-only extension that connects to a database with an identity that can also update, insert and delete. The Secure AI Agent Gateway is planned as a control point that checks and logs each tool call before it runs.",
      source: { label: "OWASP Top 10 for LLM Applications, LLM06:2025 Excessive Agency", url: "https://genai.owasp.org/llm-risk/llm062025-excessive-agency" },
    },
    inProgress: true,
    status: "Planned",
    flow: [
      ["Agent request", "A tool call from an AI agent"],
      ["Policy check", "Access rules and logging"],
      ["Tool execution", "Controlled, orchestrated run"],
    ],
    flowNote: "[Planned design. Not started yet.]",
    stack: ["Access control", "Logging", "Orchestration"],
    next: { slug: "mailshake-gohighlevel", title: "Mailshake to GoHighLevel" },
  },
};
