import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/Footer";
import { BtnArrow, Container, PageHero, Tags } from "@/components/ui";
import { jobs, skillGroups } from "@/lib/data";

export const metadata: Metadata = { title: "Résumé" };

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 gap-4 border-t border-line py-10 md:grid-cols-4 md:gap-10">
      <h2 className="label">{title}</h2>
      <div className="min-w-0 md:col-span-3">{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <main>
      <PageHero crumb="Résumé" title="Résumé" text="A one-page summary of my experience, skills and recognition.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/carina-rivera-resume.pdf" download="Carina-Rivera-Resume.pdf" className="inline-flex min-h-[52px] items-center rounded bg-ink px-7 font-bold text-bg no-underline">Download PDF<BtnArrow /></a>
          <Link href="/contact" className="inline-flex min-h-[52px] items-center rounded border border-line bg-bg px-7 font-bold no-underline">Get in touch<BtnArrow /></Link>
        </div>
      </PageHero>
      <div className="bg-soft">
        <Container className="py-[72px]">
          <div className="mx-auto max-w-[880px] border border-line bg-bg p-6 shadow-[0_1px_3px_rgba(20,20,40,0.06)] md:p-12">
            <div className="pb-10">
              <h2 className="display text-[clamp(2rem,5vw,2.75rem)] !leading-[1.1]">Carina Rivera</h2>
              <p className="mb-4 text-lg text-muted">Senior Software Engineer · Applied &amp; Enterprise AI</p>
              <p className="text-[15px] text-muted">carinarivera888@gmail.com · Las Vegas, NV</p>
              <p className="text-[15px] text-muted">carinarivera.com · github.com/carina-codes · linkedin.com/in/carina-rivera</p>
            </div>
            <Row title="Summary">
              <p className="text-[19px] leading-relaxed">
                Self-taught software engineer who started coding at 15, with ten years of experience in fast-paced digital marketing agencies, where I earned the title of Senior Web Developer. I also spent two years at a data-focused startup, joining as a software engineer and being promoted to lead engineer within a year. I build applications, integrations and automation for real businesses, and I am now focusing on forward deployed, applied and enterprise AI roles. I am organized, detail-oriented and enjoy solving problems.
              </p>
            </Row>
            <Row title="Experience">
              {jobs.map((j) => (
                <div key={j.company} className="mb-10 last:mb-0">
                  <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
                    <h3 className="display text-xl">{j.role}</h3>
                    <span className="text-[15px] text-muted">{j.dates}</span>
                  </div>
                  <p className="mb-3.5 text-pink">{j.company}</p>
                  <ul className="mb-4 list-disc pl-5 leading-relaxed">
                    {j.bullets.map((b) => (
                      <li key={b} className={`mb-2 ${b.startsWith("[") ? "text-muted" : ""}`}>{b}</li>
                    ))}
                  </ul>
                  <Tags items={j.tech} />
                </div>
              ))}
            </Row>
            <Row title="Selected projects">
              <div className="mb-6">
                <h3 className="display text-lg">Mailshake to GoHighLevel integration</h3>
                <p className="text-muted">Cloudflare Worker that syncs cold-email leads, replies and unsubscribes from Mailshake into GoHighLevel every five minutes, applying per-campaign lead rules.</p>
              </div>
              <div>
                <h3 className="display text-lg">
                  AI Observability <span className="text-sm font-normal text-muted">· frontend complete</span>
                </h3>
                <p className="text-muted">A dashboard for seeing who is using AI, which models they call and what it costs, built with Next.js, TypeScript and Recharts on demo data. The backend is planned.</p>
              </div>
            </Row>
            <Row title="Skills">
              {skillGroups.map((g) => (
                <div key={g.name} className="mb-3 flex flex-wrap gap-x-4 gap-y-2">
                  <span className="basis-40 text-[15px] text-muted">{g.name}</span>
                  <span className="min-w-60 flex-1">{g.items.join(", ")}</span>
                </div>
              ))}
            </Row>
            <Row title="Certifications">
              <ul className="list-disc pl-5 leading-relaxed text-muted">
                <li>One Million Prompters, Dubai Future Foundation</li>
              </ul>
            </Row>
            <Row title="Awards">
              <ul className="list-disc pl-5 leading-relaxed text-muted">
                <li>
                  Contributor,{" "}
                  <a href="https://assignmentcenter.uspto.gov/search/patent/reelFrameDetail?reelFrame=70651-773" target="_blank" rel="noreferrer">U.S. Patent No. 12,298,995</a>, Nom Nom Data
                </li>
                <li>99designs Web Design Award for Premium Outlets Mall, 2020</li>
              </ul>
            </Row>
          </div>
        </Container>
      </div>
      <CTA />
    </main>
  );
}
