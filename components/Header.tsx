"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BtnArrow, RowArrow } from "@/components/ui";
import { useEffect, useState } from "react";
import { STORAGE_KEY, Settings, applySettings, settingRows } from "@/lib/settings";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/resume", label: "Résumé" },
];

const mobileNav = [
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

const defaults: Settings = { dark: false, large: false, contrast: false, motion: false, links: false };

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [settings, setSettings] = useState<Settings>(defaults);

  useEffect(() => {
    const d = document.documentElement.dataset;
    setSettings({
      dark: d.theme === "dark",
      large: d.large === "true",
      contrast: d.contrast === "true",
      motion: d.motion === "reduce",
      links: d.links === "true",
    });
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu && !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const prev = document.body.style.overflow;
    if (mobile) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menu, open]);

  function update(next: Settings) {
    setSettings(next);
    applySettings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function reset() {
    update({ ...defaults, dark: window.matchMedia("(prefers-color-scheme: dark)").matches });
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        <Link href="/" className="flex-1 text-2xl font-bold tracking-[-0.035em] no-underline md:flex-none lg:flex-1">
          carina<span className="accent !font-sans !not-italic">.</span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {nav.map((item) => {
            const active = item.href === pathname || (item.href === "/work" && pathname.startsWith("/work"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3 no-underline ${active ? "accent !font-sans !font-medium !not-italic" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="md:relative">
            <button
              type="button"
              aria-label="Settings"
              aria-expanded={open}
              onClick={() => {
                setOpen(!open);
                setMenu(false);
              }}
              className="group flex size-[46px] cursor-pointer items-center justify-center rounded max-md:border max-md:border-line"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
                <circle cx="15" cy="6" r="2" fill="var(--bg)" className="transition-transform duration-300 ease-out group-hover:-translate-x-[7px] group-focus-visible:-translate-x-[7px]" />
                <circle cx="9" cy="12" r="2" fill="var(--bg)" className="transition-transform duration-300 ease-out group-hover:translate-x-[7px] group-focus-visible:translate-x-[7px]" />
                <circle cx="17" cy="18" r="2" fill="var(--bg)" className="transition-transform duration-300 ease-out group-hover:-translate-x-[9px] group-focus-visible:-translate-x-[9px]" />
              </svg>
            </button>
            {open && (
              <div
                role="dialog"
                aria-label="Settings"
                className="absolute right-0 top-[calc(100%+8px)] z-40 w-80 max-w-[calc(100vw-3rem)] rounded-[10px] border border-line bg-bg p-5 shadow-[0_12px_40px_rgba(20,20,40,0.18)] max-md:left-3 max-md:right-3 max-md:w-auto max-md:max-w-none max-md:overflow-y-auto max-md:max-h-[calc(100dvh-96px)]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="label">Settings</span>
                  <button type="button" aria-label="Close settings" onClick={() => setOpen(false)} className="flex size-10 cursor-pointer items-center justify-center text-2xl leading-none text-muted">
                    ×
                  </button>
                </div>
                {settingRows.map((row) => {
                  const on = settings[row.key];
                  return (
                    <div key={row.key} className="flex items-center justify-between gap-4 border-t border-line py-4 md:py-3">
                      <div>
                        <div className="text-[15px] font-medium">{row.label}</div>
                        <div className="text-[13px] leading-snug text-muted">{row.desc}</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={on}
                        aria-label={row.label}
                        onClick={() => update({ ...settings, [row.key]: !on })}
                        className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full md:h-6 md:w-11 ${on ? "bg-ink" : "bg-line"}`}
                      >
                        <span className={`absolute top-0.5 size-6 rounded-full bg-bg transition-[left] md:size-5 ${on ? "left-[22px] md:left-5" : "left-0.5"}`} />
                      </button>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between border-t border-line pt-3.5">
                  <button type="button" onClick={reset} className="min-h-11 cursor-pointer text-sm text-muted underline">
                    Reset to default
                  </button>
                  <button type="button" onClick={() => setOpen(false)} className="min-h-11 cursor-pointer rounded bg-ink px-6 text-sm font-medium text-bg md:min-h-9 md:px-4">
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
          <span className="hidden md:block">
            <Link href="/contact" className="btn btn-solid">
              Let’s talk<BtnArrow />
            </Link>
          </span>
          <button
            type="button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => {
              setMenu(!menu);
              setOpen(false);
            }}
            className="flex size-[46px] cursor-pointer items-center justify-center rounded bg-ink text-bg md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {menu ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {menu && (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-line bg-bg md:hidden">
          <ul className="mx-auto max-w-[1120px] px-6 pb-4 pt-2">
            {mobileNav.map((item, i) => (
              <li key={item.href} className="border-b border-line last:border-b-0">
                <Link href={item.href} onClick={() => setMenu(false)} className="flex items-center gap-6 py-5 no-underline hover:!opacity-100">
                  <span className="label w-6 flex-none">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 text-[26px] tracking-[-0.02em] ${item.href === pathname || (item.href === "/work" && pathname.startsWith("/work")) ? "accent !font-sans !not-italic" : ""}`}>{item.label}</span>
                  <RowArrow />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-[1120px] px-6 pb-6">
            <Link href="/contact" onClick={() => setMenu(false)} className="btn btn-solid w-full justify-center">
              Let’s talk<BtnArrow />
            </Link>
          </div>
        </nav>
      )}
      {(menu || open) && (
        <button
          type="button"
          aria-label="Close"
          tabIndex={-1}
          onClick={() => {
            setMenu(false);
            setOpen(false);
          }}
          className="absolute inset-x-0 top-full -z-10 h-[100dvh] cursor-default bg-black/30 md:hidden"
        />
      )}
    </header>
  );
}
