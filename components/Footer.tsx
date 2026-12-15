import Link from "next/link";
import { BtnArrow, Container, ExternalArrow } from "./ui";
import { social } from "@/lib/data";

function SiteFooter() {
  return (
    <div className="border-t border-[#2F2E36] pt-12">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <p className="text-2xl font-bold tracking-[-0.035em]">carina<span>.</span></p>
          <p className="mt-2 text-[#A9A7B3]">Senior software engineer.</p>
          <p className="text-[#A9A7B3]">Full-stack · Integrations · Enterprise AI</p>
          <p className="label mt-4 !text-[#A9A7B3]">Las Vegas, NV</p>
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
            <li><Link href="/#now">Now</Link></li>
            <li><Link href="/resume">Résumé</Link></li>
          </ul>
        </div>
      </div>
      <div className="label mt-12 flex flex-wrap justify-between gap-4 border-t border-[#2F2E36] py-6 !text-[#A9A7B3]">
        <span>© {new Date().getFullYear()} Carina Rivera</span>
        <span>Senior software engineer</span>
        <Link href="/#top" className="inline-flex items-center gap-1.5 max-md:w-full max-md:justify-center">Back to top <span className="inline-flex -rotate-45"><ExternalArrow /></span></Link>
      </div>
    </div>
  );
}

export function CTA() {
  return (
    <section className="bg-[#0A0A0B] text-[#F5F4F8]">
      <Container className="pt-24">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-8">
          <h2 className="display max-w-[720px] text-[clamp(38px,4.5vw,56px)] !leading-none">
            Let’s build something <span className="accent !bg-[linear-gradient(90deg,#8CE8FA,#96B9FA,#B9A6F5,#F7B8DD)]">meaningful.</span>
          </h2>
          <Link href="/contact" className="inline-flex min-h-[52px] items-center rounded bg-[#F5F4F8] px-7 font-bold text-[#0A0A0B] no-underline">
            Get in touch<BtnArrow />
          </Link>
        </div>
        <SiteFooter />
      </Container>
    </section>
  );
}

export function SimpleFooter() {
  return (
    <section className="bg-[#0A0A0B] text-[#F5F4F8]">
      <Container>
        <SiteFooter />
      </Container>
    </section>
  );
}
