import Link from "next/link";
import ContactForm from "@/components/ContactForm";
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
    <main>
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
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => {
              const external = p.href.startsWith("http");
              return (
                <Card key={p.title} className="flex flex-col bg-soft">
                  <div className="label mb-5 flex justify-between">
                    <span>
                      {p.n} / {p.kind}
                    </span>
                    <span>{p.status}</span>
                  </div>
                  <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
                    {p.flow.map((f, i) => (
                      <span key={f} className="flex items-center gap-2">
                        <span className="border border-line bg-bg px-2.5 py-1">{f}</span>
                        {i < p.flow.length - 1 && <span>→</span>}
                      </span>
                    ))}
                  </div>
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <h3 className="display text-2xl">{p.title}</h3>
                    <Link href={p.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} aria-label={`Open ${p.title}`} className="text-xl no-underline">
                      ↗
                    </Link>
                  </div>
                  <p className="mb-6 flex-1 text-muted">{p.text}</p>
                  <Tags items={p.tags} />
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="experience" className="scroll-mt-20 border-y border-line bg-soft py-24">
        <Container>
          <SectionHead label="02 / Experience" title="From the business problem to the" accent="working system." sub="Requirements, design, implementation, troubleshooting and delivery." />
          <div className="mb-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <Card key={p.n} className="bg-bg">
                <p className="label mb-4">[{p.n}]</p>
                <h3 className="display mb-2 text-xl">{p.title}</h3>
                <p className="mb-4 text-muted">{p.text}</p>
                <p className="label">{p.stack}</p>
              </Card>
            ))}
          </div>
          <p className="label mb-4">Where I’ve worked</p>
          <div className="border-t border-line">
            {jobs.map((j) => (
              <Link key={j.company} href="/experience" className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-6 no-underline">
                <div>
                  <div className="display text-2xl">{j.company}</div>
                  <div className="text-muted">{j.role}</div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-pink">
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

      <footer className="bg-[#0A0A0B] text-[#F5F4F8]">
        <Container className="border-t border-[#2F2E36] py-12">
          <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <p className="text-2xl font-bold tracking-[-0.035em]">carina<span>.</span></p>
              <p className="mt-2 text-[#A9A7B3]">Senior software engineer.</p>
              <p className="text-[#A9A7B3]">Full-stack · Integrations · Enterprise AI</p>
              <p className="label mt-4 !text-[#A9A7B3]">[City, State]</p>
              <p className="mt-2 flex gap-4 text-[#A9A7B3]">
                <a href={social.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </p>
            </div>
            <div>
              <p className="label mb-3 !text-[#A9A7B3]">Explore</p>
              <ul className="space-y-1.5">
                <li><Link href="/#work">Work</Link></li>
                <li><Link href="/experience">Experience</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/writing">Writing</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="label mb-3 !text-[#A9A7B3]">The rest</p>
              <ul className="space-y-1.5">
                <li><Link href="/#testimonials">Testimonials</Link></li>
                <li><Link href="/#faq">FAQs</Link></li>
                <li><Link href="/#now">Now</Link></li>
                <li><Link href="/resume">Résumé</Link></li>
              </ul>
            </div>
          </div>
          <div className="label mt-12 flex flex-wrap justify-between gap-4 border-t border-[#2F2E36] pt-6 !text-[#A9A7B3]">
            <span>© {new Date().getFullYear()} Carina Rivera</span>
            <span>Senior software engineer</span>
            <Link href="/#top">Back to top ↑</Link>
          </div>
        </Container>
      </footer>
    </main>
  );
}
