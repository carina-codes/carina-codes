import Link from "next/link";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1120px] px-6 ${className}`}>{children}</div>;
}

export function SectionHead({ label, title, accent, sub, action }: { label: string; title: string; accent: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 md:flex-nowrap">
      <div className="md:min-w-0 md:flex-1">
        <p className="label mb-4">{label}</p>
        <h2 className="display max-w-4xl text-[clamp(38px,4.5vw,56px)] !font-medium">
          {title} <span className="accent">{accent}</span>
        </h2>
        {sub && <p className="mt-4 max-w-[620px] text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ crumb, title, text, children }: { crumb: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="hero-glow border-b border-line">
      <Container className="pb-20 pt-[72px]">
        <nav aria-label="Breadcrumb" className="mb-8 inline-flex items-center gap-0.5 rounded-full bg-bg p-[3px] shadow-[0_1px_3px_rgba(20,20,40,0.08),0_0_0_1px_var(--line)]">
          <Link href="/" className="rounded-full px-3.5 py-1.5 text-sm leading-snug text-muted no-underline">
            Home
          </Link>
          <span aria-current="page" className="rounded-full bg-ink px-3.5 py-1.5 text-sm leading-snug text-bg">
            {crumb}
          </span>
        </nav>
        <h1 className="display mb-6 text-[46px] md:text-[clamp(34px,5.7vw,78px)] !font-medium !leading-none">{title}</h1>
        <p className="max-w-[560px] text-xl text-muted">{text}</p>
        {children}
      </Container>
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t, i) => (
        <span key={`${t}-${i}`} className="tag">
          {t}
        </span>
      ))}
    </div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="border border-line bg-soft px-3 py-[5px] text-sm text-muted">{children}</span>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`border border-line p-8 ${className}`}>{children}</div>;
}

export function ExternalArrow() {
  return (
    <svg width="11" height="11" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13L13 5M6.5 5H13v6.5" />
    </svg>
  );
}

export function RowArrow() {
  return (
    <svg className="flex-none" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13L13 5M6.5 5H13v6.5" />
    </svg>
  );
}

export function BtnArrow() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13L13 5M6.5 5H13v6.5" />
      </svg>
    </span>
  );
}
