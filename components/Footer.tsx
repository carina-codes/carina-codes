import Link from "next/link";
import { Container } from "./ui";

export function CTA() {
  return (
    <section className="bg-[#0A0A0B] text-[#F5F4F8]">
      <Container className="pb-8 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="display max-w-[720px] text-[clamp(2.5rem,6vw,5rem)] !leading-none">
            Let’s build something <span className="accent !bg-[linear-gradient(90deg,#8CE8FA,#96B9FA,#B9A6F5,#F7B8DD)]">meaningful.</span>
          </h2>
          <Link href="/contact" className="inline-flex min-h-[52px] items-center rounded bg-[#F5F4F8] px-7 font-bold text-[#0A0A0B] no-underline">
            Get in touch ↗
          </Link>
        </div>
        <div className="label mt-20 flex flex-wrap justify-between gap-4 border-t border-[#2F2E36] pt-8 !text-[#A9A7B3]">
          <span>© {new Date().getFullYear()} Carina Rivera</span>
          <Link href="/" className="no-underline">
            Back to home ↑
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function SimpleFooter() {
  return (
    <section className="bg-[#0A0A0B] text-[#F5F4F8]">
      <Container className="py-8">
        <div className="label flex flex-wrap justify-between gap-4 !text-[#A9A7B3]">
          <span>© {new Date().getFullYear()} Carina Rivera</span>
          <Link href="/" className="no-underline">
            Back to home ↑
          </Link>
        </div>
      </Container>
    </section>
  );
}
