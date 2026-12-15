import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { work } from "@/lib/work";

const w = work["secure-ai-agent-gateway"];

export const metadata: Metadata = { title: w.crumb };

export default function Page() {
  return <CaseStudy w={w} />;
}
