"use client";

import { useState } from "react";
import { BtnArrow } from "@/components/ui";

const field = "w-full rounded-lg border border-line bg-bg px-3.5 py-3 text-[15px] text-ink outline-none focus:border-ink";

export default function ContactForm({ showCompany = true }: { showCompany?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "https://formspree.io/f/mpprreev";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const label = (text: string, optional = false) => (
    <span className="label mb-1.5 block">
      {text}
      {optional && <span className="ml-1 normal-case tracking-normal">(optional)</span>}
    </span>
  );

  return (
    <form onSubmit={onSubmit}>
      <label className="mb-4 block">
        {label("Name")}
        <input name="name" type="text" required placeholder="Your name" className={field} />
      </label>
      <label className="mb-4 block">
        {label("Email")}
        <input name="email" type="email" required placeholder="you@company.com" className={field} />
      </label>
      {showCompany && (
        <label className="mb-4 block">
          {label("Company", true)}
          <input name="company" type="text" placeholder="Your company" className={field} />
        </label>
      )}
      <label className="mb-4 block">
        {label("Message")}
        <textarea name="message" required rows={4} placeholder="How can I help?" className={`${field} resize-y`} />
      </label>
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-lg bg-ink px-5 text-[15px] font-bold text-bg disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}<BtnArrow />
      </button>
      <p role="status" className="mt-3.5 text-[13px] text-muted">
        {status === "sent" && "Thanks, your message was sent."}
        {status === "error" && "Something went wrong. Please email me directly at carinarivera888@gmail.com."}
        {status === "idle" && "I read everything personally."}
      </p>
    </form>
  );
}
