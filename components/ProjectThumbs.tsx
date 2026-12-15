type Node = { name: string[]; sub: string; accent?: boolean };

const thumbs: Record<string, { label: string; nodes: [Node, Node, Node] }> = {
  "/work/converge-ai": {
    label: "Two models answer independently, then debate and converge on one answer.",
    nodes: [
      { name: ["Two", "models"], sub: "INDEPENDENT" },
      { name: ["Debate"], sub: "COMPARE · CHALLENGE", accent: true },
      { name: ["Converged", "answer"], sub: "ONE RESPONSE" },
    ],
  },
  "/work/contextiq": {
    label: "Documents are embedded and searched, then used to ground an AI answer.",
    nodes: [
      { name: ["Documents"], sub: "UNSTRUCTURED" },
      { name: ["Retrieval"], sub: "EMBEDDINGS · SEARCH", accent: true },
      { name: ["Grounded", "answer"], sub: "AI RESPONSE" },
    ],
  },
  "/work/secure-ai-agent-gateway": {
    label: "An agent request passes a policy check before a tool runs.",
    nodes: [
      { name: ["Agent", "request"], sub: "TOOL CALL" },
      { name: ["Policy", "check"], sub: "RULES · LOGGING", accent: true },
      { name: ["Tool", "execution"], sub: "CONTROLLED" },
    ],
  },
};

export function hasThumb(href: string) {
  return href in thumbs;
}

export function ProjectThumb({ href }: { href: string }) {
  const t = thumbs[href];
  if (!t) return null;
  const k = href.replace(/[^a-z]/g, "");
  const xs = [20, 235, 450];
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={t.label} className="size-full">
      <defs>
        <marker id={`pt-arrow-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M1 1L9 5L1 9" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <linearGradient id={`pt-grad-${k}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5fcdeb" />
          <stop offset="0.5" stopColor="#a98bf0" />
          <stop offset="1" stopColor="#f29bcb" />
        </linearGradient>
      </defs>
      {t.nodes.map((n, i) => (
        <g key={i}>
          <rect x={xs[i]} y="120" width="170" height="160" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="2" />
          {n.accent && <rect x={xs[i]} y="120" width="170" height="5" rx="2.5" fill={`url(#pt-grad-${k})`} />}
          {n.name.map((line, j) => (
            <text key={line} x={xs[i] + 85} y={(n.name.length === 1 ? 190 : 175) + j * 28} textAnchor="middle" className="font-sans fill-ink" fontSize="23" fontWeight="600">
              {line}
            </text>
          ))}
          <text x={xs[i] + 85} y="248" textAnchor="middle" className="font-mono fill-muted" fontSize="11" letterSpacing="1.2">
            {n.sub}
          </text>
        </g>
      ))}
      <line x1="194" y1="200" x2="231" y2="200" stroke="var(--ink)" strokeWidth="2" markerEnd={`url(#pt-arrow-${k})`} />
      <line x1="409" y1="200" x2="446" y2="200" stroke="var(--ink)" strokeWidth="2" markerEnd={`url(#pt-arrow-${k})`} />
    </svg>
  );
}
