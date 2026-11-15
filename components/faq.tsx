"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { FAQS } from "@/lib/faqs";
import { EASE, Reveal } from "@/components/anim";
import { SectionHeading } from "@/components/section-heading";

function FaqItem({
  item,
  index,
  open,
  onToggle,
}: {
  item: (typeof FAQS)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const reduced = useReducedMotion();

  return (
    <li className="rounded-xl border border-border bg-surface transition-colors hover:border-border-strong">
      <h3>
        <button
          type="button"
          id={`faq-q-${index}`}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-a-${index}`}
          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl p-4 text-left sm:px-6"
        >
          <span className="title-3 text-text">{item.q}</span>
          <Plus
            size={18}
            weight="bold"
            className={cn(
              "shrink-0 text-text-faint transition-transform duration-500 ease-base",
              open && "rotate-45 text-primary",
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-a-${index}`}
            role="region"
            aria-labelledby={`faq-q-${index}`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <p className="body-3 px-4 pb-4 pr-12 text-text-secondary sm:px-6 sm:pb-6">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions people ask" />
        <Reveal delay={0.05}>
          <ul className="mt-12 flex flex-col gap-2">
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex((c) => (c === i ? null : i))}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
