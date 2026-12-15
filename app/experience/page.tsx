import type { Metadata } from "next";
import { CTA } from "@/components/Footer";
import { Container, PageHero, Tags } from "@/components/ui";
import { jobs } from "@/lib/data";

export const metadata: Metadata = { title: "Experience" };

function Slot({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-dashed border-line bg-bg text-muted">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </div>
  );
}

const briefcase = (
  <>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    <path d="M3 13h18" />
  </>
);

export default function Experience() {
  return (
    <main>
      <PageHero crumb="Experience" title="Experience" text="Full-stack engineering, systems integration and a growing focus on enterprise AI." />
      <Container className="pb-14 pt-24">
        <p className="label mb-4">Work</p>
        <h2 className="display mb-14 text-[clamp(38px,4.5vw,56px)] !font-medium">
          Work <span className="accent">experience.</span>
        </h2>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden="true" />
          {jobs.map((j) => (
            <article key={j.company} className="relative mb-10 ml-12">
              <span className="absolute -left-[52px] top-9 size-[9px] bg-ink" aria-hidden="true" />
              <div className="border border-line bg-soft p-8">
                <div className="flex flex-wrap justify-between gap-x-8 gap-y-4">
                  <div className="flex items-center gap-5">
                    <Slot>{briefcase}</Slot>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="display text-[22px]">{j.role}</h3>
                        {j.current && <span className="rounded border border-line px-2 py-0.5 text-xs text-muted">Current</span>}
                      </div>
                      <p className="mt-1.5 text-pink">{j.company}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm leading-relaxed text-muted">
                    <div>{j.dates}</div>
                    <div>{j.duration}</div>
                    <div>{j.location}</div>
                  </div>
                </div>
                <ul className="my-6 list-disc pl-5 leading-relaxed">
                  {j.bullets.map((b) => (
                    <li key={b} className={`mb-3 ${b.startsWith("[") ? "text-muted" : ""}`}>
                      {b}
                    </li>
                  ))}
                </ul>
                <Tags items={j.tech} />
              </div>
            </article>
          ))}
        </div>
      </Container>
      {/*
      <div className="border-t border-line bg-soft">
        <Container className="py-24">
          <p className="label mb-4">Education &amp; certifications</p>
          <h2 className="display mb-12 text-[clamp(38px,4.5vw,56px)] !font-medium">
            Always <span className="accent">learning.</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-line bg-bg p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_28px_-14px_rgba(0,0,0,0.14)] [[data-theme=dark]_&]:shadow-none">
              <div className="mb-5 flex items-center gap-5">
                <Slot>
                  <path d="M2 9l10-5 10 5-10 5z" />
                  <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
                  <path d="M22 9v6" />
                </Slot>
                <div>
                  <h3 className="display text-xl">[Education, certification or self-directed path]</h3>
                  <p className="text-muted">[Institution], [Dates]</p>
                </div>
              </div>
              <ul className="list-disc pl-5 leading-relaxed text-muted">
                <li>[Detail, coursework or focus]</li>
                <li>[Detail]</li>
              </ul>
            </div>
            <div className="border border-line bg-bg p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_28px_-14px_rgba(0,0,0,0.14)] [[data-theme=dark]_&]:shadow-none">
              <div className="mb-5 flex items-center gap-5">
                <Slot>
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                  <path d="M19 16v4M17 18h4" />
                </Slot>
                <div>
                  <h3 className="display text-xl">Current focus: applied &amp; enterprise AI</h3>
                  <p className="text-muted">Self-directed</p>
                </div>
              </div>
              <ul className="list-disc pl-5 leading-relaxed text-muted">
                <li>Python and FastAPI</li>
                <li>Retrieval-augmented generation, AI agents and LLM integration</li>
                <li>Evaluation, observability and security</li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
      */}
      <CTA />
    </main>
  );
}
