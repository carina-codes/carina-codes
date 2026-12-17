import Link from "next/link";
import { CTA } from "@/components/Footer";
import { MailshakeDiagram } from "@/components/MailshakeDiagram";
import { ProjectDiagram, hasThumb } from "@/components/ProjectThumbs";
import { BtnArrow, Container, ExternalArrow, Tags } from "@/components/ui";
import type { Work } from "@/lib/work";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <p className="label mb-4">{label}</p>
      {children}
    </section>
  );
}

export function CaseStudy({ w }: { w: Work }) {
  const details = [
    ["Status", w.status],
    ["Role", w.role ?? "[My role and scope]"],
    ["Client", w.client ?? "[Client name, anonymized, or personal project]"],
    ...(w.access ? [["Access", w.access]] : []),
    ...(w.hide?.includes("timeline") ? [] : [["Timeline", "[Dates]"]]),
  ];
  return (
    <main>
      <Container className="pb-8 pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-3 text-sm text-muted">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/work">Work</Link>
          <span>/</span>
          <span className="text-ink">{w.crumb}</span>
        </nav>
        <div className="mb-6 flex flex-wrap gap-2">
          {w.tags.map((t) => (
            <span key={t} className="label border border-line px-2.5 py-1">{t}</span>
          ))}
        </div>
        <h1 className="display mb-8 max-w-4xl text-[46px] md:text-[clamp(34px,5.7vw,78px)] !font-medium !leading-none">
          {w.headline} <span className="accent">{w.accent}</span>
        </h1>
        <div className="flex flex-wrap items-start justify-between gap-8">
          <p className="max-w-xl text-lg text-muted">{w.intro}</p>
          {(w.demo || w.github) && (
            <div className="flex gap-3">
              {w.demo && <a href={w.demo} target="_blank" rel="noreferrer" className="btn btn-solid">Live demo<BtnArrow /></a>}
              {w.github && <a href={w.github} target="_blank" rel="noreferrer" className="btn">GitHub<BtnArrow /></a>}
            </div>
          )}
        </div>
        {w.slug === "mailshake-gohighlevel" ? (
          <MailshakeDiagram />
        ) : w.image ? (
          <div className="mt-12 overflow-hidden rounded-xl border border-line bg-soft">
            <img src={w.image} alt={w.imageAlt ?? `${w.crumb} screenshot`} width={1600} height={w.imageH ?? 950} className="h-auto w-full" />
          </div>
        ) : hasThumb(`/work/${w.slug}`) ? (
          <ProjectDiagram href={`/work/${w.slug}`} />
        ) : (
          <div className="mt-12 flex aspect-[16/9] items-center justify-center rounded-xl border border-line bg-soft p-2 text-muted">
            [Project screenshot or architecture overview]
          </div>
        )}
      </Container>

      <Container className="grid gap-14 py-16 lg:grid-cols-[2fr_1fr]">
        <div>
          {w.summary &&
            [
              ["The challenge", w.summary.challenge],
              [w.inProgress ? "The proposed solution" : "The solution", w.summary.solution],
              ["Engineering focus", w.summary.focus],
            ].map(([h, t]) => (
              <Block key={h} label={h}>
                <p className="text-muted">{t}</p>
              </Block>
            ))}
          {w.problem && (
            <Block label="Why it matters">
              <p className="text-muted">{w.problem.text}</p>
              {w.problem.source && (
              <p className="mt-4 text-sm text-muted">
                Source:{" "}
                <a href={w.problem.source.url} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">
                  {w.problem.source.label}
                </a>
                {w.problem.alsoSource && (
                  <>
                    {" · "}
                    <a href={w.problem.alsoSource.url} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">
                      {w.problem.alsoSource.label}
                    </a>
                  </>
                )}
              </p>
              )}
            </Block>
          )}
          {(w.overview || !w.summary) && (
            <Block label="Overview">
              <p className="text-muted">{w.overview ?? "[Describe the problem this project addresses: who it is for, what was missing or manual before, and the requirements it has to meet.]"}</p>
            </Block>
          )}
          <Block label="My responsibilities">
            <p className="text-muted">{w.responsibilities ?? "[What you personally designed, built and maintained. Be specific about your part versus the rest of the team.]"}</p>
          </Block>
          {w.built && (
            <Block label="What's built">
              <ul className="space-y-3 text-muted">
                {w.built.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2.5 size-[7px] shrink-0 bg-pink" />
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          <Block label="Architecture">
            <div className="mb-4 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {w.flow.flatMap(([t, d], i) => [
                ...(i ? [<span key={`a${i}`} className="flex justify-center self-center text-muted"><span className="inline-flex rotate-45"><ExternalArrow /></span></span>] : []),
                <div key={t} className="border border-line bg-soft p-5">
                  <p className="display mb-1 text-lg">{t}</p>
                  <p className="text-sm text-muted">{d}</p>
                </div>,
              ])}
            </div>
            <p className="text-muted">{w.flowNote}</p>
          </Block>
          {!w.inProgress && !w.hide?.includes("achievements") && (
          <Block label="Key achievements">
            <ul className="space-y-3 text-muted">
              {["[Verified outcome, such as time saved or error rates. Leave this list out if there are none yet.]", "[Second outcome]", "[Third outcome]"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2.5 size-[7px] shrink-0 bg-pink" />
                  {t}
                </li>
              ))}
            </ul>
          </Block>
          )}
          <Block label="Engineering challenges">
            {w.challenge && <p className="mb-3 text-lg">{w.challenge}</p>}
            {w.challenges && (
              <ul className="space-y-4">
                {w.challenges.map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2.5 size-[7px] shrink-0 bg-pink" />
                    <p className="text-muted"><strong className="text-ink">{t}</strong> {d}</p>
                  </li>
                ))}
              </ul>
            )}
            {!w.challenge && !w.challenges && <p className="text-muted">[Add one or two concrete problems: what went wrong, how you diagnosed it, and what you changed.]</p>}
          </Block>
          {w.notConnected && (
            <section className="border-t border-line py-10">
              <div className="border border-line border-l-4 border-l-pink bg-soft p-6">
                <p className="label mb-4 !text-pink">Not connected yet</p>
                <p className="mb-4 text-muted">{w.notConnected.text}</p>
                <p className="text-muted">
                  <strong className="text-ink">Planned next:</strong> {w.notConnected.next}
                </p>
              </div>
            </section>
          )}
          {!w.inProgress && !w.hide?.includes("lessons") && (
          <Block label="Lessons learned">
            <p className="text-muted">[Two or three things you would do differently or now do by default.]</p>
          </Block>
          )}
          {!w.hide?.includes("timeline") && (
          <Block label={w.inProgress ? "Roadmap" : "Timeline"}>
            {[0, 1].map((i) => (
              <div key={i} className="grid grid-cols-[100px_1fr] gap-6 border-t border-line py-4 first:border-t-0">
                <span className="label">[Date]</span>
                <div>
                  <p className="font-medium">[Milestone]</p>
                  <p className="text-muted">[One-line description]</p>
                </div>
              </div>
            ))}
          </Block>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line p-6">
            <p className="label mb-4">Project details</p>
            <dl>
              {details.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-t border-line py-3 first:border-t-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border border-line p-6">
            <p className="label mb-4">Tech stack</p>
            <Tags items={w.stack} />
          </div>
          {!w.hide?.includes("source") && (
          <div className="border border-line p-6">
            <p className="label mb-4">Links</p>
            <div className="flex gap-4">
              {w.demo && <a href={w.demo} target="_blank" rel="noreferrer">Live demo</a>}
              <a href="#">Source code</a>
            </div>
            <p className="mt-3 text-sm text-muted">[Leave out for private client work.]</p>
          </div>
          )}
          <div className="flex justify-between gap-4 border border-line p-6 text-sm">
            <Link href="/work">All projects</Link>
            <Link href={`/work/${w.next.slug}`} className="text-muted">Next: {w.next.title}</Link>
          </div>
        </aside>
      </Container>
      <CTA />
    </main>
  );
}
