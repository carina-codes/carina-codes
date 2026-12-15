import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/Footer";
import { BtnArrow, Container, ExternalArrow, Tags } from "@/components/ui";

export const metadata: Metadata = { title: "SalesRabbit to GoHighLevel" };

const details = [
  ["Status", "[Status to confirm]"],
  ["Role", "[My role and scope]"],
  ["Client", "[Client name or anonymized]"],
  ["Timeline", "[Dates]"],
];

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <p className="label mb-4">{label}</p>
      {children}
    </section>
  );
}

export default function CaseStudy() {
  return (
    <main>
      <Container className="pb-8 pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-3 text-sm text-muted">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/#work">Work</Link>
          <span>/</span>
          <span className="text-ink">SalesRabbit to GoHighLevel</span>
        </nav>
        <div className="mb-6 flex flex-wrap gap-2">
          {["Integration", "API", "Automation", "Webhooks"].map((t) => (
            <span key={t} className="label border border-line px-2.5 py-1">{t}</span>
          ))}
        </div>
        <h1 className="display mb-8 max-w-4xl text-[clamp(34px,5.7vw,78px)] !leading-none">
          SalesRabbit to GoHighLevel <span className="accent">integration.</span>
        </h1>
        <div className="flex flex-wrap items-start justify-between gap-8">
          <p className="max-w-xl text-lg text-muted">Connecting field sales operations with CRM workflows through API orchestration, event processing and operational automation.</p>
          <div className="flex gap-3">
            <a href="#" className="btn btn-solid">Live demo<BtnArrow /></a>
            <a href="#" className="btn">GitHub<BtnArrow /></a>
          </div>
        </div>
        <div className="mt-12 flex aspect-[16/9] items-center justify-center rounded-xl border border-line bg-soft p-2 text-muted">
          [Project screenshot or architecture overview]
        </div>
      </Container>

      <Container className="grid gap-14 py-16 lg:grid-cols-[2fr_1fr]">
        <div>
          <Block label="Overview">
            <p className="text-lg text-muted">[Describe the business problem: what was manual, slow or disconnected before this integration existed, who the users are, and the requirements it had to meet.]</p>
          </Block>
          <Block label="My responsibilities">
            <p className="text-lg text-muted">[What you personally designed, built and maintained. Be specific about your part versus the rest of the team.]</p>
          </Block>
          <Block label="Architecture">
            <div className="mb-4 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {[
                ["SalesRabbit", "Field sales events and webhooks"],
                ["Cloudflare Worker", "Authentication, event processing, orchestration"],
                ["GoHighLevel", "CRM contacts and workflows"],
              ].flatMap(([t, d], i) => [
                ...(i ? [<span key={`a${i}`} className="flex justify-center self-center text-muted"><span className="inline-flex rotate-45"><ExternalArrow /></span></span>] : []),
                <div key={t} className="border border-line bg-soft p-5">
                  <p className="display mb-1 text-lg">{t}</p>
                  <p className="text-sm text-muted">{d}</p>
                </div>,
              ])}
            </div>
            <p className="text-muted">[Replace with the real architecture: queues, retries, error handling, logging.]</p>
          </Block>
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
          <Block label="Engineering challenges">
            <p className="mb-3 text-lg">Authentication troubleshooting, event processing and keeping two systems in step were central to this work.</p>
            <p className="text-muted">[Add one or two concrete problems: what went wrong, how you diagnosed it, and what you changed.]</p>
          </Block>
          <Block label="Lessons learned">
            <p className="text-muted">[Two or three things you would do differently or now do by default.]</p>
          </Block>
          <Block label="Timeline">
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
            <Tags items={["Cloudflare Workers", "JavaScript", "REST APIs", "Webhooks", "GoHighLevel", "SalesRabbit"]} />
          </div>
          <div className="border border-line p-6">
            <p className="label mb-4">Links</p>
            <div className="flex gap-4">
              <a href="#">Live demo</a>
              <a href="#">Source code</a>
            </div>
            <p className="mt-3 text-sm text-muted">[Leave out for private client work.]</p>
          </div>
          <div className="flex justify-between gap-4 border border-line p-6 text-sm">
            <Link href="/#work">All projects</Link>
            <span className="text-muted">Next: [Converge AI]</span>
          </div>
        </aside>
      </Container>
      <CTA />
    </main>
  );
}
