"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const LINES = ["Copy it on one screen.", "Paste it on the next.", "Nothing leaves your WiFi."];
const WORDS = LINES.map((line) => line.split(" "));
const TOTAL = WORDS.flat().length;

/**
 * Large tagline whose words light up one at a time, in reading order,
 * as the block scrolls past a trigger line. The scroll handler only runs
 * while the section is on screen and is throttled through rAF.
 */
export function TaglineReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (start - end + rect.height);
      const count = Math.round(Math.min(1, Math.max(0, progress)) * TOTAL);
      setLit((prev) => (prev === count ? prev : count));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
      } else {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        measure();
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  let index = 0;

  return (
    <section aria-label="ClipBoardSync in one line" className="px-4 py-20 sm:px-6 sm:py-24">
      <div ref={ref} className="mx-auto max-w-[680px] text-center lg:max-w-4xl">
        <p className="heading-4 text-text sm:heading-2 lg:heading-1">
          {WORDS.map((words, li) => (
            <span key={li} className="block">
              {words.map((word, wi) => {
                const on = reduced || index++ < lit;
                return [
                  wi > 0 ? " " : null,
                  <span
                    key={wi}
                    className={cn(
                      "inline-block transition-opacity duration-500 ease-base",
                      on ? "opacity-100" : "opacity-30",
                    )}
                  >
                    {word}
                  </span>,
                ];
              })}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
