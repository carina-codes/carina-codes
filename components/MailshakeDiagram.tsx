const mono = "font-mono";
const label = `${mono} fill-muted`;

function Defs({ k }: { k: string }) {
  return (
    <defs>
      <marker id={`ms-arrow-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M1 1L9 5L1 9" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <linearGradient id={`ms-grad-${k}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5fcdeb" />
        <stop offset="0.5" stopColor="#a98bf0" />
        <stop offset="1" stopColor="#f29bcb" />
      </linearGradient>
    </defs>
  );
}

function Wide() {
  const chips = ["Checkpoint in Workers KV", "New leads processed first", "Lead rules and exclusion list", "Match by email, phone retry"];
  return (
    <svg viewBox="0 0 1200 675" role="img" aria-label="Architecture: Mailshake is polled every five minutes by a Cloudflare Worker, which applies lead rules and writes contacts, tags, notes and flags to GoHighLevel." className="hidden h-auto w-full md:block">
      <Defs k="w" />
      <rect x="60" y="205" width="260" height="265" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="90" y="250" className="font-sans fill-ink" fontSize="26" fontWeight="600">Mailshake</text>
      <text x="90" y="278" className={label} fontSize="12" letterSpacing="1.5">COLD-EMAIL PLATFORM</text>
      {["Leads", "Replies", "Clicks", "Opens", "Unsubscribes"].map((t, i) => (
        <text key={t} x="90" y={318 + i * 30} className="font-sans fill-muted" fontSize="18">{t}</text>
      ))}

      <rect x="400" y="80" width="400" height="515" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <rect x="400" y="80" width="400" height="4" rx="2" fill="url(#ms-grad-w)" />
      <text x="430" y="130" className="font-sans fill-ink" fontSize="26" fontWeight="600">Cloudflare Worker</text>
      <text x="430" y="158" className={label} fontSize="12" letterSpacing="1.5">CRON TRIGGER · EVERY 5 MIN</text>
      {chips.map((t, i) => (
        <g key={t}>
          <rect x="430" y={190 + i * 66} width="340" height="50" rx="6" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.2" />
          <text x="450" y={221 + i * 66} className="font-sans fill-ink" fontSize="17">{t}</text>
        </g>
      ))}
      <rect x="430" y="476" width="340" height="86" rx="6" fill="none" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="5 5" />
      <text x="450" y="508" className="font-sans fill-ink" fontSize="17">Backfill and resync routes</text>
      <text x="450" y="534" className="font-sans fill-muted" fontSize="15">Protected by a secret, for recovery</text>

      <rect x="880" y="205" width="260" height="265" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="910" y="250" className="font-sans fill-ink" fontSize="26" fontWeight="600">GoHighLevel</text>
      <text x="910" y="278" className={label} fontSize="12" letterSpacing="1.5">CRM</text>
      {["Contacts", "Tags", "Reply notes", "Custom fields", "Do-not-email flags"].map((t, i) => (
        <text key={t} x="910" y={318 + i * 30} className="font-sans fill-muted" fontSize="18">{t}</text>
      ))}

      <line x1="324" y1="337" x2="394" y2="337" stroke="var(--ink)" strokeWidth="1.6" markerEnd="url(#ms-arrow-w)" />
      <text x="360" y="321" textAnchor="middle" className={label} fontSize="12" letterSpacing="1.5">POLL</text>
      <line x1="804" y1="337" x2="874" y2="337" stroke="var(--ink)" strokeWidth="1.6" markerEnd="url(#ms-arrow-w)" />
      <text x="840" y="321" textAnchor="middle" className={label} fontSize="12" letterSpacing="1.5">WRITE</text>
    </svg>
  );
}

function Narrow() {
  const chips = ["Checkpoint in Workers KV", "New leads processed first", "Lead rules and exclusion list", "Match by email, phone retry"];
  return (
    <svg viewBox="0 0 400 800" role="img" aria-label="Architecture: Mailshake is polled every five minutes by a Cloudflare Worker, which applies lead rules and writes contacts, tags, notes and flags to GoHighLevel." className="h-auto w-full md:hidden">
      <Defs k="n" />
      <rect x="20" y="10" width="360" height="140" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="40" y="46" className="font-sans fill-ink" fontSize="20" fontWeight="600">Mailshake</text>
      <text x="40" y="66" className={label} fontSize="10" letterSpacing="1.2">COLD-EMAIL PLATFORM</text>
      <text x="40" y="100" className="font-sans fill-muted" fontSize="15">Leads · Replies · Clicks</text>
      <text x="40" y="124" className="font-sans fill-muted" fontSize="15">Opens · Unsubscribes</text>

      <line x1="200" y1="154" x2="200" y2="206" stroke="var(--ink)" strokeWidth="1.6" markerEnd="url(#ms-arrow-n)" />
      <text x="214" y="184" className={label} fontSize="10" letterSpacing="1.2">POLL</text>

      <rect x="20" y="210" width="360" height="390" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <rect x="20" y="210" width="360" height="4" rx="2" fill="url(#ms-grad-n)" />
      <text x="40" y="248" className="font-sans fill-ink" fontSize="20" fontWeight="600">Cloudflare Worker</text>
      <text x="40" y="268" className={label} fontSize="10" letterSpacing="1.2">CRON TRIGGER · EVERY 5 MIN</text>
      {chips.map((t, i) => (
        <g key={t}>
          <rect x="40" y={288 + i * 54} width="320" height="42" rx="6" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.2" />
          <text x="56" y={314 + i * 54} className="font-sans fill-ink" fontSize="15">{t}</text>
        </g>
      ))}
      <rect x="40" y="510" width="320" height="70" rx="6" fill="none" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="5 5" />
      <text x="56" y="538" className="font-sans fill-ink" fontSize="15">Backfill and resync routes</text>
      <text x="56" y="560" className="font-sans fill-muted" fontSize="13">Protected by a secret, for recovery</text>

      <line x1="200" y1="604" x2="200" y2="656" stroke="var(--ink)" strokeWidth="1.6" markerEnd="url(#ms-arrow-n)" />
      <text x="214" y="634" className={label} fontSize="10" letterSpacing="1.2">WRITE</text>

      <rect x="20" y="660" width="360" height="130" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="40" y="696" className="font-sans fill-ink" fontSize="20" fontWeight="600">GoHighLevel</text>
      <text x="40" y="716" className={label} fontSize="10" letterSpacing="1.2">CRM</text>
      <text x="40" y="746" className="font-sans fill-muted" fontSize="15">Contacts · Tags · Reply notes</text>
      <text x="40" y="770" className="font-sans fill-muted" fontSize="15">Custom fields · Do-not-email flags</text>
    </svg>
  );
}

export function MailshakeDiagram() {
  return (
    <div className="mt-12 rounded-xl border border-line bg-soft p-4 md:p-8">
      <Wide />
      <Narrow />
    </div>
  );
}

export function MailshakeThumb() {
  const nodes = [
    { x: 20, name: ["Mailshake"], sub: "LEADS · REPLIES" },
    { x: 235, name: ["Cloudflare", "Worker"], sub: "EVERY 5 MIN", accent: true },
    { x: 450, name: ["GoHighLevel"], sub: "CONTACTS · TAGS" },
  ];
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Mailshake is polled by a Cloudflare Worker, which writes contacts to GoHighLevel." className="size-full">
      <Defs k="t" />
      {nodes.map((n) => (
        <g key={n.x}>
          <rect x={n.x} y="120" width="170" height="160" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="2" />
          {n.accent && <rect x={n.x} y="120" width="170" height="5" rx="2.5" fill="url(#ms-grad-t)" />}
          {n.name.map((t, i) => (
            <text key={t} x={n.x + 85} y={(n.name.length === 1 ? 190 : 175) + i * 28} textAnchor="middle" className="font-sans fill-ink" fontSize="23" fontWeight="600">{t}</text>
          ))}
          <text x={n.x + 85} y="248" textAnchor="middle" className={label} fontSize="11" letterSpacing="1.2">{n.sub}</text>
        </g>
      ))}
      <line x1="194" y1="200" x2="231" y2="200" stroke="var(--ink)" strokeWidth="2" markerEnd="url(#ms-arrow-t)" />
      <line x1="409" y1="200" x2="446" y2="200" stroke="var(--ink)" strokeWidth="2" markerEnd="url(#ms-arrow-t)" />
    </svg>
  );
}
