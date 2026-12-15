import Link from "next/link";
import { MailshakeThumb } from "@/components/MailshakeDiagram";
import { ProjectThumb, hasThumb } from "@/components/ProjectThumbs";
import { RowArrow } from "@/components/ui";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export function ProjectCard({ p }: { p: Project }) {
  const external = p.href.startsWith("http");
  const mailshake = p.href === "/work/mailshake-gohighlevel";
  return (
    <article className="group">
      <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-md border border-line bg-soft transition-shadow duration-300 group-hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.3)]">
        <span className="label absolute left-4 top-4 z-10">
          {p.n} / {p.kind}
        </span>
        <span className="absolute right-3 top-3 z-10 rounded bg-panel px-2.5 py-[3px] text-xs">{p.status}</span>
        <div className={`flex aspect-[16/10] w-[80%] items-center justify-center overflow-hidden rounded text-muted transition-transform duration-500 group-hover:scale-[1.04] md:w-[70%] ${mailshake ? "bg-white" : "bg-panel"}`}>
          {p.image ? <img src={p.image} alt={`${p.title} screenshot`} className={`size-full ${mailshake ? "object-contain" : "object-cover"}`} /> : p.href === "/work/mailshake-gohighlevel" ? <MailshakeThumb /> : hasThumb(p.href) ? <ProjectThumb href={p.href} /> : `[${p.title} screenshot]`}
        </div>
        <Link
          href={p.href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          aria-label={`Open ${p.title}`}
          className="absolute bottom-4 right-4 z-10 flex size-11 items-center justify-center rounded-full bg-panel text-ink no-underline transition-colors duration-300 group-hover:bg-ink group-hover:text-bg"
        >
          <RowArrow />
        </Link>
      </div>
      <h3 className="display mb-2 mt-5 text-2xl">{p.title}</h3>
      <p className="mb-3.5 text-[15px] text-muted">{p.text}</p>
      <div className="flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="rounded bg-soft px-2.5 py-1 font-mono text-xs">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
