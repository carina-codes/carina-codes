import Link from "next/link";
import { CTA } from "@/components/Footer";
import { BtnArrow, Card, Chip, Container, ExternalArrow, RowArrow, SectionHead, Tags } from "@/components/ui";
import { homeDeveloping, homeSkills, jobs, pillars, posts, projects, social } from "@/lib/data";

const stats = [
  ["10+", "Years of Creating", "Building production websites, applications, and business systems."],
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
            <p className="label mb-6">■ Senior software engineer · Applied &amp; enterprise AI</p>
            <h1 className="display mb-7 text-[46px] md:text-[clamp(34px,5.7vw,78px)] !font-medium !leading-[1.02]">
              Engineering intelligent systems for <span className="accent">real-world problems.</span>
            </h1>
            <p className="mb-8 max-w-[520px] text-muted">
              I’m <strong className="text-ink">Carina Rivera</strong>. I build full-stack applications and integrations for real business systems, and I’m focused on forward deployed, applied and enterprise AI work.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/#work" className="btn btn-solid">View my work<BtnArrow /></Link>
              <Link href="/about" className="btn">More about me<BtnArrow /></Link>
            </div>
          </div>
          <div className="w-full max-w-[400px] justify-self-end rounded-md border border-line bg-bg p-2">
            <img src="/carina.jpg" alt="Portrait of Carina Rivera" width={900} height={1265} className="aspect-[4/5] w-full object-cover object-top" />
            <p className="mx-2 mb-1.5 mt-3.5 font-bold">Carina Rivera</p>
            <p className="label mx-2 mb-2">Now building: Veetrix</p>
          </div>
        </div>
      </Container>

      <Container>
        <p className="label flex flex-wrap justify-between gap-3 border-y border-line py-5">
          <span>Open to Forward Deployed Engineer, Applied AI Engineer &amp; Enterprise AI roles</span>
          <span className="flex gap-6">
            <a href={social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5">GitHub <ExternalArrow /></a>
            <a href={social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5">LinkedIn <ExternalArrow /></a>
          </span>
        </p>
        <div className="overflow-hidden border-b border-line">
          <div className="-ml-8 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))]">
            {stats.map(([n, title, text]) => (
              <div key={n} className="border-l border-line px-8 py-6 md:py-10">
                <div className="display mb-2 text-[clamp(38px,4vw,46px)] !font-medium !leading-[1.1] md:mb-3">{n}</div>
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
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-10 gap-y-16">
            {projects.map((p) => {
              const external = p.href.startsWith("http");
              return (
                <article key={p.title} className="group">
                  <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-md border border-line bg-soft transition-shadow duration-300 group-hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.3)]">
                    <span className="label absolute left-4 top-4 z-10">
                      {p.n} / {p.kind}
                    </span>
                    <span className="absolute right-3 top-3 z-10 rounded bg-panel px-2.5 py-[3px] text-xs">{p.status}</span>
                    <div className="flex aspect-[16/10] w-[80%] md:w-[70%] items-center justify-center overflow-hidden rounded bg-panel text-muted transition-transform duration-500 group-hover:scale-[1.04]">
                      {p.image ? <img src={p.image} alt={`${p.title} screenshot`} className="size-full object-cover" /> : `[${p.title} screenshot]`}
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
            })}
          </div>
        </Container>
      </section>

      <section id="experience" className="scroll-mt-20 border-y border-line bg-soft py-24">
        <Container>
          <SectionHead label="02 / Experience" title="From the business problem to the" accent="working system." sub="Requirements, design, implementation, troubleshooting and delivery." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {pillars.map((p) => (
              <div key={p.n} className="rounded-md border border-line bg-panel p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_28px_-14px_rgba(0,0,0,0.14)] [[data-theme=dark]_&]:shadow-none">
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
                className="flex flex-wrap items-center justify-between gap-x-12 gap-y-2 border-t border-line py-11 no-underline max-md:grid max-md:py-7 max-md:grid-cols-[1fr_auto_auto] max-md:gap-x-4"
              >
                <strong className="min-w-[220px] flex-1 max-md:col-span-3 max-md:min-w-0">{j.company}</strong>
                <span className="min-w-[180px] flex-1 text-muted max-md:min-w-0">{j.role}</span>
                <span className="label">{j.duration}</span>
                <RowArrow />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="scroll-mt-20 pb-0 pt-24">
        <Container>
          <SectionHead label="03 / About" title="Engineer first," accent="AI next." sub="Self-taught since 15, I enjoy turning ambiguous business problems into practical software. Enterprise AI is a natural next step." />
          <div className="flex flex-wrap gap-2">
            {homeSkills.map((t) => (
              <span key={t} className="rounded bg-soft px-2.5 py-1 font-mono text-xs">
                {t}
              </span>
            ))}
          </div>
          <p className="label mb-2.5 mt-6">Expanding into applied &amp; enterprise AI</p>
          <div className="flex flex-wrap gap-2">
            {homeDeveloping.map((t) => (
              <span key={t} className="rounded bg-soft px-2.5 py-1 font-mono text-xs">
                {t}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section id="writing" className="scroll-mt-20 pb-0 pt-24">
        <Container>
          <SectionHead label="04 / Writing" title="Notes from the" accent="work." sub="Engineering notes in the pipeline." />
          <div className="border-b border-line">
            {posts.map((p) => (
              <Link key={p.title} href={`/writing/${p.slug}`} className="flex flex-wrap items-center justify-between gap-x-12 gap-y-2 border-t border-line py-11 no-underline max-md:grid max-md:py-7 max-md:grid-cols-[1fr_auto_auto] max-md:gap-x-4">
                <strong className="min-w-[220px] flex-1 max-md:col-span-3 max-md:min-w-0">{p.title}</strong>
                <span className="min-w-[180px] flex-1 text-muted max-md:min-w-0">{p.summary}</span>
                <span className="label">Planned</span>
                <RowArrow />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="testimonials" className="scroll-mt-20 border-b border-line py-24">
        <Container>
          <SectionHead label="05 / Good company" title="Built on" accent="trust." sub="What it’s like to work with me." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-12">
            {[0, 1].map((i) => (
              <figure key={i} className="border-t border-line pt-7">
                <blockquote className="mb-5 text-xl">[Testimonial from a real client or colleague, with permission]</blockquote>
                <figcaption className="text-muted">[Name], [Role and company]</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section id="now" className="scroll-mt-20 py-24">
        <Container>
          <SectionHead label="06 / In progress" title="Always" accent="building." sub="What I’m working on next." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-12">
            {[
              ["Building", "Veetrix", "Enterprise document retrieval with evaluation."],
              ["Planned", "Agent gateway", "Secure, logged tool execution for AI agents."],
            ].map(([tag, title, text]) => (
              <Link key={title} href="/#work" aria-label={`${title}, see work`} className="flex items-start justify-between gap-6 border-t border-line pt-7 no-underline">
                <div>
                  <p className="label mb-2 !text-pink">{tag}</p>
                  <h3 className="display mb-1.5 text-xl">{title}</h3>
                  <p className="text-[15px] text-muted">{text}</p>
                </div>
                <RowArrow />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </main>
  );
}
