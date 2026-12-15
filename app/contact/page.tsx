import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SimpleFooter } from "@/components/Footer";
import { Container, PageHero } from "@/components/ui";
import { contactRows } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main>
      <PageHero crumb="Contact" title="Contact" text="Open to Forward Deployed Engineering and enterprise AI roles, and to selective collaborations." />
      <Container className="py-24">
        <div className="flex flex-wrap justify-between gap-14">
          <div className="min-w-0 flex-1 basis-[340px]">
            <p className="label mb-4">Get in touch</p>
            <h2 className="display mb-5 text-[clamp(2.25rem,5vw,3.5rem)] !font-medium">
              Let’s talk about <span className="accent">your project.</span>
            </h2>
            <p className="mb-10 max-w-md text-lg text-muted">Send a note about the role or problem you have in mind and I will reply as soon as I can.</p>
            <ul className="border-t border-line">
              {contactRows.map((r) => (
                <li key={r.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <span className="label">{r.label}</span>
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noreferrer">
                      {r.value}
                    </a>
                  ) : (
                    <span>{r.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 max-w-[460px] flex-1 basis-[340px]">
            <div className="rounded-xl border border-line bg-soft p-7">
              <h3 className="display mb-1 text-[22px]">Send a message</h3>
              <p className="mb-6 text-[15px] text-muted">Tell me a little about what you need.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
      <SimpleFooter />
    </main>
  );
}
