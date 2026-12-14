import type { Metadata } from "next";
import { CTA } from "@/components/Footer";
import WritingArchive from "@/components/WritingArchive";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Writing" };

export default function Writing() {
  return (
    <main>
      <PageHero crumb="Writing" title="Writing" text="Engineering notes on integrations, production systems and enterprise AI." />
      <Container className="pb-24 pt-14">
        <WritingArchive />
      </Container>
      <CTA />
    </main>
  );
}
