import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { SimpleFooter } from "@/components/Footer";
import { Card, Chip, Container, ExternalArrow, SectionHead, Tags } from "@/components/ui";
import { faqs, jobs, pillars, posts, projects, skillGroups, social } from "@/lib/data";

const stats = [
  ["9+", "Years of Creating", "Building production websites, applications, and business systems."],
  ["50+", "Projects Delivered", "End-to-end solutions across web, integrations, and automation."],
  ["Full Stack", "End-to-End Delivery", "From architecture and APIs to deployment and production."],
  ["AI", "Enterprise Focus", "Building toward intelligent workflows, RAG, and AI-powered systems."],
];

export default function Home() {
  return (
    <main id="top">
      <Container className="pb-10 pt-[72px]">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <p className="label mb-6">■ Senior software engineer</p>
            <h1 className="display mb-7 text-[clamp(2.75rem,6.4vw,5.125rem)] !leading-[1.02]">
              Engineering intelligent systems for <span className="accent">real-world problems.</span>
            </h1>
            <p className="mb-8 max-w-[520px] text-muted">
              I’m <strong className="text-ink">Carina Rivera</strong>. I build full-stack applications and integrations, and I’m bringing that experience to enterprise AI.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/#work" className="btn btn-solid">View my work ↓</Link>
              <Link href="/about" className="btn">More about me ↗</Link>
            </div>
          </div>
          <div className="w-full max-w-[400px] justify-self-end rounded-md border border-line bg-bg p-2">
            <div className="flex aspect-[4/5] w-full items-center justify-center bg-soft text-muted">Your photo</div>
            <p className="mx-2 mb-1.5 mt-3.5 font-bold">Carina Rivera</p>
            <p className="label mx-2 mb-2">Now building: Veetrix</p>
          </div>
        </div>
      </Container>

      <Container>
        <p className="label flex flex-wrap justify-between gap-3 border-y border-line py-5">
          <span>Open to Forward Deployed Engineering &amp; Enterprise AI roles</span>
          <span className="flex gap-6">
            <a href={social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </span>
        </p>
        <div className="overflow-hidden border-b border-line">
          <div className="-ml-8 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))]">
            {stats.map(([n, title, text]) => (
              <div key={n} className="border-l border-line px-8 py-10">
                <div className="display mb-3 text-5xl !leading-[1.1]">{n}</div>
                <div className="text-[15px] text-muted">
                  <b>{title}</b>
                  <br />
                  {text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <section id="work" className="scroll-mt-20 py-24">
        <Container>
          <SectionHead label="01 / Selected work" title="Ideas made" accent="real." sub="Integrations and AI projects, each labeled with where it stands." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-10">
            {projects.map((p) => {
              const external = p.href.startsWith("http");
              return (
                <article key={p.title}>
                  <div className="relative flex h-[340px] items-center justify-center rounded-md border border-line bg-soft">
                    <span className="label absolute left-4 top-4">
                      {p.n} / {p.kind}
                    </span>
                    <span className="absolute right-3 top-3 rounded bg-panel px-2.5 py-[3px] text-xs">{p.status}</span>
                    {p.slot ? (
                      <div className="flex aspect-[16/10] w-4/5 items-center justify-center bg-panel text-muted">{p.slot}</div>
                    ) : (
                      <div className="flex w-[70%] flex-col items-center gap-2.5">
                        {p.flow.map((f) => (
                          <div key={f} className="w-full rounded-md border border-line bg-panel p-3 text-center">
                            {f}
                          </div>
                        ))}
                      </div>
                    )}
                    <Link
                      href={p.href}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                      aria-label={`Open ${p.title}`}
                      className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-panel no-underline"
                    >
                      ↗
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
            })}
          </div>
        </Container>
      </section>

      <section id="experience" className="scroll-mt-20 border-y border-line bg-soft py-24">
        <Container>
          <SectionHead label="02 / Experience" title="From the business problem to the" accent="working system." sub="Requirements, design, implementation, troubleshooting and delivery." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {pillars.map((p) => (
              <div key={p.n} className="rounded-md border border-line bg-panel p-7">
                <p className="label mb-5">[{p.n}]</p>
                <h3 className="display mb-2 text-[21px] !leading-snug">{p.title}</h3>
                <p className="mb-5 text-[15px] text-muted">{p.text}</p>
                <p className="label !text-pink">{p.stack}</p>
              </div>
            ))}
          </div>
          <p className="label mb-3 mt-14">Where I’ve worked</p>
          <div className="border-b border-line">
            {jobs.map((j) => (
              <Link
                key={j.company}
                href="/experience"
                aria-label={`${j.company}, see experience`}
                className="flex flex-wrap items-center justify-between gap-x-12 gap-y-2 border-t border-line py-11 no-underline"
              >
                <strong className="min-w-[220px] flex-1">{j.company}</strong>
                <span className="min-w-[180px] flex-1 text-muted">{j.role}</span>
                <span className="label inline-flex items-center gap-1.5">
                  {j.duration} <ExternalArrow />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="scroll-mt-20 py-24">
        <Container>
          <div className="grid gap-14 md:grid-cols-2">
            <div>
              <p className="label mb-4">03 / About</p>
              <h2 className="display mb-6 text-[clamp(2.25rem,5vw,3.5rem)]">
                Engineer first, <span className="accent">AI next.</span>
              </h2>
              <p className="max-w-md text-lg text-muted">
                I enjoy turning ambiguous business problems into practical software. Enterprise AI is a natural next step.
              </p>
            </div>
            <div className="space-y-5">
              {skillGroups.map((g) => (
                <div key={g.name}>
                  <p className="label mb-2">{g.name === "Enterprise AI" ? "Currently developing" : g.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="writing" className="scroll-mt-20 border-y border-line bg-soft py-24">
        <Container>
          <SectionHead label="04 / Writing" title="Notes from the" accent="work." sub="Engineering notes in the pipeline." />
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.title} href="/writing" className="block border border-line bg-bg p-8 no-underline">
                <h3 className="display mb-3 text-xl">{p.title}</h3>
                <p className="mb-6 text-muted">{p.summary}</p>
                <p className="label">Planned</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="testimonials" className="scroll-mt-20 py-24">
        <Container>
          <SectionHead label="05 / Good company" title="Built on" accent="trust." sub="What it’s like to work with me." />
          <div className="grid gap-6 md:grid-cols-2">
            {[0, 1].map((i) => (
              <Card key={i} className="bg-soft">
                <p className="mb-6 text-lg">[Testimonial from a real client or colleague, with permission]</p>
                <p className="label">[Name], [Role and company]</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-20 border-y border-line bg-soft py-24">
        <Container>
          <SectionHead label="06 / FAQs" title="Before you" accent="reach out." sub="Role, stack and availability." />
          <div className="border-t border-line">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer items-center gap-6 py-6">
                  <span className="label w-8">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label hidden w-28 sm:block">{f.tag}</span>
                  <span className="display flex-1 text-xl">{f.q}</span>
                  <span className="transition-transform group-open:rotate-90">→</span>
                </summary>
                <p className="pb-6 pl-14 text-muted sm:pl-[14.5rem]">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section id="now" className="scroll-mt-20 py-24">
        <Container>
          <SectionHead label="07 / In progress" title="Always" accent="building." sub="What I’m working on next." />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <p className="label mb-3">Building</p>
              <h3 className="display mb-2 text-2xl">Veetrix</h3>
              <p className="text-muted">Enterprise document retrieval with evaluation.</p>
            </Card>
            <Card>
              <p className="label mb-3">Planned</p>
              <h3 className="display mb-2 text-2xl">Agent gateway</h3>
              <p className="text-muted">Secure, logged tool execution for AI agents.</p>
            </Card>
          </div>
        </Container>
      </section>

      <section id="contact" className="scroll-mt-20 bg-[#0A0A0B] text-[#F5F4F8]">
        <Container className="grid gap-14 py-24 md:grid-cols-2">
          <div>
            <p className="label mb-4 !text-[#A9A7B3]">Open to roles and collaborations</p>
            <h2 className="display mb-6 text-[clamp(2.5rem,6vw,4.5rem)] !leading-none">
              Let’s build something <span className="accent">meaningful.</span>
            </h2>
            <p className="mb-6 text-[#A9A7B3]">Open to Forward Deployed Engineering roles, enterprise AI opportunities and selective technical collaborations.</p>
            <Link href="/contact" className="text-xl no-underline">[Email address]</Link>
          </div>
          <div className="rounded-xl border border-[#2F2E36] bg-[#18181D] p-7 [--bg:#111114] [--ink:#F5F4F8] [--line:#2F2E36] [--muted:#A9A7B3]">
            <ContactForm showCompany={false} />
          </div>
        </Container>
      </section>

      <SimpleFooter />
    </main>
  );
}
