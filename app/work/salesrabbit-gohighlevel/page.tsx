import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { work } from "@/lib/work";

const w = work["salesrabbit-gohighlevel"];

export const metadata: Metadata = { title: w.crumb };

export default function Page() {
  return <CaseStudy w={w} />;
}
