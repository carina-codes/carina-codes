"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RowArrow } from "@/components/ui";
import { posts, topics } from "@/lib/data";

type Sort = "new" | "old";
type View = "cards" | "list";

const seg = (on: boolean) =>
  `inline-flex min-h-[34px] cursor-pointer items-center gap-2 rounded-[7px] px-3.5 text-sm ${on ? "bg-ink text-bg" : "text-muted"}`;

export default function WritingArchive() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("new");
  const [view, setView] = useState<View>("cards");
  const [topic, setTopic] = useState("All");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts
      .filter((p) => (topic === "All" || p.tags.includes(topic)) && (!q || `${p.title} ${p.summary} ${p.tags.join(" ")}`.toLowerCase().includes(q)))
      .sort((a, b) => (sort === "new" ? b.order - a.order : a.order - b.order));
  }, [query, sort, topic]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex flex-1 basis-[520px] flex-wrap items-center gap-x-4 gap-y-3">
          <label className="flex min-h-11 max-w-[520px] flex-1 basis-[260px] items-center gap-3 rounded-[10px] border border-line bg-soft px-4 text-muted">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search posts…" aria-label="Search posts" className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none" />
          </label>
          <div className="hidden gap-[3px] md:inline-flex rounded-[10px] border border-line bg-soft p-1">
            <button type="button" onClick={() => setSort("new")} className={seg(sort === "new")}>Newest</button>
            <button type="button" onClick={() => setSort("old")} className={seg(sort === "old")}>Oldest</button>
          </div>
        </div>
        <div className="hidden items-center md:flex gap-4">
          <span className="text-[15px] text-muted">
            <span className="text-ink">{shown.length}</span> {shown.length === 1 ? "post" : "posts"}
          </span>
          <div className="inline-flex gap-[3px] rounded-[10px] border border-line bg-soft p-1">
            <button type="button" onClick={() => setView("list")} className={seg(view === "list")}>List</button>
            <button type="button" onClick={() => setView("cards")} className={seg(view === "cards")}>Cards</button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-b border-line pb-7">
        <span className="label mr-1.5 tracking-[0.16em]">Topics</span>
        {topics.map((t) => (
          <button key={t} type="button" onClick={() => setTopic(t)} className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-sm ${topic === t ? "border-ink bg-ink text-bg" : "border-line bg-bg"}`}>
            {t}
          </button>
        ))}
      </div>

      {shown.length === 0 && (
        <div className="mt-10 rounded-xl border border-dashed border-line px-6 py-16 text-center text-muted">
          <h3 className="display mb-2 text-[22px] text-ink">No posts match</h3>
          <p>Try a different search or topic.</p>
        </div>
      )}

      {view === "cards" && shown.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {shown.map((p) => (
            <Link key={p.slug} href={`/writing/${p.slug}`} className="flex flex-col rounded-xl border border-line p-8 no-underline transition-shadow duration-300 hover:!opacity-100 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.3)]">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="border border-line bg-soft px-2.5 py-1 text-xs text-muted">{t}</span>
                  ))}
                </div>
                <RowArrow />
              </div>
              <h3 className="display mb-3 text-[22px] !leading-tight">{p.title}</h3>
              <p className="mb-6 flex-1 text-[15px] text-muted">{p.summary}</p>
              <div className="flex justify-between gap-4 border-t border-line pt-5 text-sm text-muted">
                <span>{p.date} · Planned</span>
                <span>{p.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {view === "list" && shown.length > 0 && (
        <div className="mt-4">
          {shown.map((p) => (
            <Link key={p.slug} href={`/writing/${p.slug}`} className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] items-center gap-x-12 gap-y-2 border-t border-line py-9 no-underline hover:!opacity-100">
              <span className="label">{p.date}</span>
              <div className="min-w-0 md:col-span-2">
                <h3 className="display mb-1.5 text-2xl">{p.title}</h3>
                <p className="text-muted">{p.summary}</p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="border border-line bg-soft px-2.5 py-1 text-xs text-muted">{t}</span>
                ))}
                <span className="label">Planned · {p.readTime}</span>
                <RowArrow />
              </div>
            </Link>
          ))}
          <div className="border-t border-line" />
        </div>
      )}

      <p className="mt-12 max-w-[560px] text-muted">Nothing is published yet. Each post will move from Planned to a dated entry with a link once it is written.</p>
    </div>
  );
}
