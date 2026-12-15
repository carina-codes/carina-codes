import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/Footer";
import { Container, RowArrow, Tags } from "@/components/ui";
import { posts } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post ? post.title : "Writing", robots: { index: false } };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="display mb-4 text-[clamp(1.5rem,3vw,2rem)] !font-medium">{title}</h2>
      {children}
    </section>
  );
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i];
  const next = posts[(i + 1) % posts.length];

  return (
    <main>
      <Container className="pb-8 pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/writing">Writing</Link>
          <span>/</span>
          <span className="text-ink">{post.title}</span>
        </nav>
        <div className="mb-6 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="label border border-line px-2.5 py-1">{t}</span>
          ))}
        </div>
        <h1 className="display mb-6 max-w-4xl text-[46px] md:text-[clamp(34px,5.7vw,78px)] !font-medium !leading-none">{post.title}</h1>
        <p className="mb-6 max-w-2xl text-lg text-muted">{post.summary}</p>
        <p className="label">{post.date} · Planned · {post.readTime}</p>
      </Container>

      <Container className="grid gap-14 pb-24 pt-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="mb-10 border border-line bg-soft p-6 text-muted">
            This post is planned and has not been written yet. The outline below is a template to fill in.
          </div>
          <Section title="Introduction">
            <p className="text-lg text-muted">[Set up the problem in two or three sentences: what you were building, what went wrong or what surprised you, and why it matters.]</p>
          </Section>
          <Section title="[Main point or section heading]">
            <p className="mb-4 text-lg text-muted">[Explain the idea with a concrete example from real work.]</p>
            <div className="border border-line bg-soft p-5 font-mono text-sm text-muted">[Code snippet, diagram or log excerpt]</div>
          </Section>
          <Section title="[Second point or section heading]">
            <p className="text-lg text-muted">[What you tried, what failed, and what you changed.]</p>
          </Section>
          <Section title="Takeaways">
            <ul className="space-y-3 text-muted">
              {["[First takeaway]", "[Second takeaway]", "[Third takeaway]"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2.5 size-[7px] shrink-0 bg-pink" />
                  {t}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line p-6">
            <p className="label mb-4">Post details</p>
            <dl>
              {[
                ["Status", "Planned"],
                ["Author", "Carina Rivera"],
                ["Published", post.date],
                ["Reading time", post.readTime],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-t border-line py-3 first:border-t-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border border-line p-6">
            <p className="label mb-4">Topics</p>
            <Tags items={post.tags} />
          </div>
          <div className="border border-line p-6">
            <p className="label mb-4">Related</p>
            <p className="text-muted">[Link to a related project or repository.]</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border border-line p-6 text-sm">
            <Link href="/writing">All writing</Link>
            <Link href={`/writing/${next.slug}`} className="inline-flex items-center gap-2 text-muted">
              Next: {next.title}
              <RowArrow />
            </Link>
          </div>
        </aside>
      </Container>
      <CTA />
    </main>
  );
}
