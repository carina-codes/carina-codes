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
  overview?: string;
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
  "salesrabbit-gohighlevel": {
    slug: "salesrabbit-gohighlevel",
    crumb: "SalesRabbit to GoHighLevel",
    headline: "SalesRabbit to GoHighLevel",
    accent: "integration.",
    tags: ["Integration", "API", "Automation", "Webhooks"],
    intro: "Connecting field sales operations with CRM workflows through API orchestration, event processing and operational automation.",
    inProgress: false,
    challenge: "Authentication troubleshooting, event processing and keeping two systems in step were central to this work.",
    overview: "Field sales teams work in SalesRabbit, while the CRM, pipeline and follow-up automation live in GoHighLevel. This integration connects the two so that pre-sale funnel data, such as leads, appointments and opportunities, moves between them through API orchestration and event processing instead of manual handoffs.",
    responsibilities: "I designed and built the integration layer: a Cloudflare Worker that receives SalesRabbit events and webhooks, authenticates against both APIs, processes each event and passes it to GoHighLevel as contacts and workflow triggers.",
    role: "Integration developer",
    hide: ["achievements", "lessons", "timeline", "source"],
    status: "[Status to confirm]",
    flow: [
      ["SalesRabbit", "Field sales events and webhooks"],
      ["Cloudflare Worker", "Authentication, event processing, orchestration"],
      ["GoHighLevel", "CRM contacts and workflows"],
    ],
    flowNote: "[Replace with the real architecture: queues, retries, error handling, logging.]",
    stack: ["Cloudflare Workers", "JavaScript", "REST APIs", "Webhooks", "GoHighLevel", "SalesRabbit"],
    next: { slug: "converge-ai", title: "Converge AI" },
  },
  "converge-ai": {
    slug: "converge-ai",
    crumb: "Converge AI",
    headline: "Converge AI",
    accent: "application.",
    tags: ["AI application", "Multi-model", "Live demo"],
    intro: "Two models answer independently, then debate and converge on a combined answer.",
    demo: "https://converge-jade.vercel.app/",
    inProgress: false,
    overview: "A single model gives one perspective, and it is hard to tell how much to trust it. Converge asks two models the same question independently, lets them compare and challenge each other's answers, and merges the result into one combined response.",
    responsibilities: "I built the application: the interface, the flow that sends a question to both models, the debate step and the combined answer.",
    hide: ["achievements", "lessons", "timeline", "source"],
    status: "Live demo",
    flow: [
      ["Two models", "Each answers the question independently"],
      ["Debate", "The answers are compared and challenged"],
      ["Converged answer", "One combined response"],
    ],
    flowNote: "[Replace with the real architecture: which models, how the debate is orchestrated, how the final answer is chosen.]",
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    next: { slug: "veetrix", title: "Veetrix" },
  },
  veetrix: {
    slug: "veetrix",
    crumb: "Veetrix",
    headline: "Veetrix",
    accent: "retrieval.",
    tags: ["Retrieval", "RAG", "In development"],
    intro: "An enterprise RAG project exploring embeddings, vector search, LLM integration and evaluation.",
    inProgress: true,
    status: "In development",
    flow: [
      ["Documents", "Ingestion and chunking"],
      ["Retrieval", "Embeddings and vector search"],
      ["Grounded answer", "LLM response with evaluation"],
    ],
    flowNote: "[Planned design. Update as the real architecture takes shape.]",
    stack: ["Python", "RAG", "Vector search"],
    next: { slug: "secure-ai-agent-gateway", title: "Secure AI Agent Gateway" },
  },
  "secure-ai-agent-gateway": {
    slug: "secure-ai-agent-gateway",
    crumb: "Secure AI Agent Gateway",
    headline: "Secure AI Agent Gateway",
    accent: "concept.",
    tags: ["AI agents", "Security", "Planned"],
    intro: "Controlled tool execution for AI agents, with access rules, logging and orchestration.",
    inProgress: true,
    status: "Planned",
    flow: [
      ["Agent request", "A tool call from an AI agent"],
      ["Policy check", "Access rules and logging"],
      ["Tool execution", "Controlled, orchestrated run"],
    ],
    flowNote: "[Planned design. Not started yet.]",
    stack: ["Access control", "Logging", "Orchestration"],
    next: { slug: "salesrabbit-gohighlevel", title: "SalesRabbit to GoHighLevel" },
  },
};
