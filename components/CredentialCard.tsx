"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalArrow } from "@/components/ui";

export type Credential = {
  org: string;
  year?: string;
  title: string;
  text: string;
  image?: string;
  pdf?: string;
  href?: string;
};

export function CredentialCard({ c }: { c: Credential }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="flex flex-col border border-line bg-bg p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.3)]">
      <div className="label mb-4 flex justify-between">
        <span>{c.org}</span>
        {c.year && <span>{c.year}</span>}
      </div>
      <h4 className="display mb-2 text-xl">{c.title}</h4>
      <p className="mb-4 flex-1 text-muted">{c.text}</p>
      {c.image ? (
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="inline-flex cursor-pointer items-center gap-1.5 self-start text-sm">
          View credential <ExternalArrow />
        </button>
      ) : c.href ? (
        <a href={c.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 self-start text-sm">View credential <ExternalArrow /></a>
      ) : (
        <a href="#" className="inline-flex items-center gap-1.5 text-sm">View credential <ExternalArrow /></a>
      )}
      {open && c.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${c.title} certificate`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 md:p-8"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-md border border-line bg-bg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 md:px-6">
              <div className="min-w-0">
                <p className="display truncate text-lg">{c.title}</p>
                <p className="label truncate">{c.org}</p>
              </div>
              <div className="flex flex-none items-center gap-2">
                {c.pdf && (
                  <a href={c.pdf} download className="rounded border border-line px-3 py-1.5 text-sm no-underline max-md:hidden">
                    Download PDF
                  </a>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid size-9 cursor-pointer place-items-center rounded bg-ink text-bg"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M2 2l10 10M12 2L2 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="overflow-auto bg-soft p-3 md:p-6">
              <img src={c.image} alt={`${c.title} certificate of completion`} className="mx-auto h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
