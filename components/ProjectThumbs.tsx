type Node = { name: string[]; sub: string; heroSub?: string; accent?: boolean };

const thumbs: Record<string, { label: string; nodes: [Node, Node, Node] }> = {
  "/work/converge-ai": {
    label: "Two models answer independently, then debate and converge on one answer.",
    nodes: [
      { name: ["Two", "models"], sub: "INDEPENDENT" },
      { name: ["Debate"], sub: "CRITIQUE · REVISE", heroSub: "CRITIQUE · REVISE (OPTIONAL)", accent: true },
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

export function ProjectDiagram({ href }: { href: string }) {
  const t = thumbs[href];
  if (!t) return null;
  const k = href.replace(/[^a-z]/g, "");
  const Defs = ({ id }: { id: string }) => (
    <defs>
      <marker id={`pd-arrow-${k}${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M1 1L9 5L1 9" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <linearGradient id={`pd-grad-${k}${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5fcdeb" />
        <stop offset="0.5" stopColor="#a98bf0" />
        <stop offset="1" stopColor="#f29bcb" />
      </linearGradient>
    </defs>
  );
  const xs = [40, 440, 840];
  const ys = [20, 245, 470];
  return (
    <div className="mt-12 rounded-xl border border-line bg-soft p-4 md:p-8">
      <svg viewBox="0 0 1200 460" role="img" aria-label={t.label} className="hidden h-auto w-full md:block">
        <Defs id="w" />
        {t.nodes.map((n, i) => (
          <g key={i}>
            <rect x={xs[i]} y="110" width="320" height="240" rx="12" fill="var(--panel)" stroke="var(--line)" strokeWidth="2" />
            {n.accent && <rect x={xs[i]} y="110" width="320" height="7" rx="3.5" fill={`url(#pd-grad-${k}w)`} />}
            {n.name.map((line, j) => (
              <text key={line} x={xs[i] + 160} y={(n.name.length === 1 ? 240 : 218) + j * 44} textAnchor="middle" className="font-sans fill-ink" fontSize="36" fontWeight="600">
                {line}
              </text>
            ))}
            <text x={xs[i] + 160} y="312" textAnchor="middle" className="font-mono fill-muted" fontSize="14" letterSpacing="2">
              {n.heroSub ?? n.sub}
            </text>
          </g>
        ))}
        <line x1="364" y1="230" x2="436" y2="230" stroke="var(--ink)" strokeWidth="2.5" markerEnd={`url(#pd-arrow-${k}w)`} />
        <line x1="764" y1="230" x2="836" y2="230" stroke="var(--ink)" strokeWidth="2.5" markerEnd={`url(#pd-arrow-${k}w)`} />
      </svg>
      <svg viewBox="0 0 400 620" role="img" aria-label={t.label} className="mx-auto h-auto w-full max-w-[360px] md:hidden">
        <Defs id="n" />
        {t.nodes.map((n, i) => (
          <g key={i}>
            <rect x="60" y={ys[i]} width="280" height="130" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="2" />
            {n.accent && <rect x="60" y={ys[i]} width="280" height="5" rx="2.5" fill={`url(#pd-grad-${k}n)`} />}
            {n.name.map((line, j) => (
              <text key={line} x="200" y={ys[i] + (n.name.length === 1 ? 70 : 56) + j * 30} textAnchor="middle" className="font-sans fill-ink" fontSize="26" fontWeight="600">
                {line}
              </text>
            ))}
            <text x="200" y={ys[i] + 110} textAnchor="middle" className="font-mono fill-muted" fontSize="11" letterSpacing="1.5">
              {n.heroSub ?? n.sub}
            </text>
          </g>
        ))}
        <line x1="200" y1="154" x2="200" y2="241" stroke="var(--ink)" strokeWidth="2" markerEnd={`url(#pd-arrow-${k}n)`} />
        <line x1="200" y1="379" x2="200" y2="466" stroke="var(--ink)" strokeWidth="2" markerEnd={`url(#pd-arrow-${k}n)`} />
      </svg>
    </div>
  );
}
