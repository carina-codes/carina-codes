import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/Footer";
import { BtnArrow, Chip, Container, ExternalArrow, PageHero } from "@/components/ui";
import { awards, certifications, skillGroups, steps } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

type Credential = { org: string; year: string; title: string; text: string };

function CredentialCard({ c }: { c: Credential }) {
  return (
    <div className="flex flex-col border border-line bg-bg p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.3)]">
      <div className="label mb-4 flex justify-between">
        <span>{c.org}</span>
        <span>{c.year}</span>
      </div>
      <h4 className="display mb-2 text-xl">{c.title}</h4>
      <p className="mb-4 flex-1 text-muted">{c.text}</p>
      <a href="#" className="inline-flex items-center gap-1.5 text-sm">View credential <ExternalArrow /></a>
    </div>
  );
}

export default function About() {
  return (
    <main>
      <PageHero crumb="About" title="About" text="An engineer who turns ambiguous business problems into software that works in production." />
      <Container className="py-24">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <p className="label mb-4">About me</p>
            <p className="display mb-6 text-[clamp(1.75rem,3vw,2.5rem)] !font-medium">
              I’m <span className="accent">Carina Rivera</span>, a software engineer based in Las Vegas, NV.
            </p>
            <p className="mb-4 text-lg text-muted">
              I taught myself to code at 15 and grew from front-end web development into full-stack engineering. I have spent ten years in fast-paced digital marketing agencies, earning the title of Senior Web Developer, and two years at a data-focused startup, where I joined as a software engineer and was promoted to lead engineer within a year. I build applications, integrations and automation for real businesses, and I like the part where the problem is still unclear and turning it into something reliable.
            </p>
            <p className="mb-4 text-lg text-muted">
              Enterprise AI is a natural next step: clear requirements, careful error handling and ownership after launch are what make integrations dependable, and AI systems trustworthy.
            </p>
            <p className="mb-8 text-lg text-muted">I am organized, detail-oriented and good at managing several workstreams at once. Outside of work, I keep learning new technology by building with it.</p>
            <ul className="mb-8 space-y-2">
              <li>Las Vegas, NV</li>
              <li>Contract Senior Web Developer, MGL Agency, 2016–2026</li>
              <li>Building Veetrix (in development)</li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link href="/#work" className="btn btn-solid">View work<BtnArrow /></Link>
              <Link href="/contact" className="btn">Get in touch<BtnArrow /></Link>
            </div>
          </div>
          <div>
            <p className="label mb-4">Skills &amp; technologies</p>
            <div className="space-y-6">
              {skillGroups.map((g) => (
                <div key={g.name}>
                  <p className="mb-2 font-medium">{g.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-y border-line bg-soft">
        <Container className="py-24">
          <p className="label mb-4">How I work</p>
          <h2 className="display mb-12 text-[clamp(38px,4.5vw,56px)] !font-medium">
            From problem to <span className="accent">working software.</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="border border-line bg-bg p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_28px_-14px_rgba(0,0,0,0.14)] [[data-theme=dark]_&]:shadow-none">
                <p className="label mb-4">{s.n}</p>
                <h3 className="display mb-2 text-xl">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-24">
        <p className="label mb-4">Recognition</p>
        <h2 className="display mb-4 text-[clamp(38px,4.5vw,56px)] !font-medium">
          Certifications &amp; <span className="accent">awards.</span>
        </h2>
        <p className="mb-12 text-lg text-muted">Recognition and credentials earned along the way.</p>
        <div className="mb-14">
          <p className="label mb-4">Awards &amp; honors · {String(awards.length).padStart(2, "0")}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {awards.map((c) => (
              <CredentialCard key={c.title} c={c} />
            ))}
          </div>
        </div>
        <div>
          <p className="label mb-4">Certifications · {String(certifications.length).padStart(2, "0")}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {certifications.map((c, i) => (
              <CredentialCard key={i} c={c} />
            ))}
          </div>
        </div>
      </Container>
      <CTA />
    </main>
  );
}
