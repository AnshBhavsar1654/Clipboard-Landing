"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/anim";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
];

/** Tracks which section is in the middle band of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    // Clear the highlight when scrolled back into the hero
    const top = document.getElementById("top");
    const topObserver = top
      ? new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
          rootMargin: "0px 0px -60% 0px",
        })
      : null;
    if (top && topObserver) topObserver.observe(top);

    return () => {
      observer.disconnect();
      topObserver?.disconnect();
    };
  }, [ids]);

  return active;
}

const IDS = LINKS.map((l) => l.href.slice(1));

function MenuIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-current transition-transform duration-500 ease-base";
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      <span className={cn(line, open ? "-translate-y-1/2 rotate-45" : "-translate-y-1")} />
      <span className={cn(line, open ? "-translate-y-1/2 -rotate-45" : "translate-y-0.5")} />
    </span>
  );
}

export function Nav({ downloadUrl }: { downloadUrl: string | null }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  const reduced = useReducedMotion();
  const download = downloadUrl ?? "#download";

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const mobileItems = [...LINKS, { href: download, label: "Download for Windows" }];

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Main"
        className="shadow-card relative z-10 flex w-full max-w-3xl items-center justify-between gap-4 rounded-2xl border border-border bg-surface/75 py-2 pl-4 pr-2 backdrop-blur-xl"
      >
        <a href="#top" aria-label="ClipBoardSync home" className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const current = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    "title-4 rounded-lg px-3 py-2 transition-colors",
                    current
                      ? "bg-surface-raised text-text"
                      : "text-text-secondary hover:bg-surface-raised hover:text-text",
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a href={download} className="btn btn-primary button-sm hidden sm:inline-flex">
            <DownloadSimple size={16} weight="bold" aria-hidden="true" />
            Download
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-text transition-colors hover:bg-surface-raised active:scale-[0.98] md:hidden"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 h-dvh bg-bg/95 px-6 pt-24 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {mobileItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4), ease: EASE }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.href.slice(1) ? "location" : undefined}
                    className={cn(
                      "heading-5 block rounded-xl px-3 py-3 transition-colors hover:bg-surface-raised",
                      i === mobileItems.length - 1
                        ? "mt-6 bg-primary text-center text-primary-ink hover:bg-primary-hover"
                        : active === item.href.slice(1)
                          ? "text-text"
                          : "text-text-secondary",
                    )}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
