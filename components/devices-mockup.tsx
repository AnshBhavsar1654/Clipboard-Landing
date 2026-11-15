"use client";

import type { Icon } from "@phosphor-icons/react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Copy,
  File as FileIcon,
  Files,
  Gear,
  Image as ImageIcon,
  LinkSimple,
  ListBullets,
  MagnifyingGlass,
  Minus,
  PushPin,
  Square,
  TextT,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/anim";

const NAV: { label: string; icon: Icon; count?: string; active?: boolean }[] = [
  { label: "All", icon: ListBullets, count: "5", active: true },
  { label: "Text and links", icon: TextT, count: "3" },
  { label: "Images", icon: ImageIcon, count: "1" },
  { label: "Files", icon: Files, count: "1" },
  { label: "Pinned", icon: PushPin },
];

type Kind = "link" | "text" | "image" | "file";

const TILE: Record<Kind, { icon: Icon; className: string }> = {
  link: { icon: LinkSimple, className: "bg-primary-tint text-primary" },
  text: { icon: TextT, className: "bg-surface-raised text-text-secondary" },
  image: { icon: ImageIcon, className: "bg-success-tint text-success" },
  file: { icon: FileIcon, className: "bg-warn-tint text-warn" },
};

function Clip({
  kind,
  title,
  meta,
  selected,
  pinned,
}: {
  kind: Kind;
  title: React.ReactNode;
  meta: string;
  selected?: boolean;
  pinned?: boolean;
}) {
  const tile = TILE[kind];
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border bg-surface p-2 transition-colors duration-500",
        selected ? "border-primary" : "border-border",
      )}
    >
      {/* outer rounded-xl (12) minus 8px padding gives rounded-sm (4) */}
      <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-sm", tile.className)}>
        <tile.icon size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 text-left">
        <p className="body-5 truncate text-text">{title}</p>
        <p className="caption-5 mt-0.5 flex items-center gap-1 truncate text-text-faint">
          {pinned && <PushPin size={12} weight="fill" className="text-primary" aria-hidden="true" />}
          {meta}
        </p>
      </div>
      <span
        className={cn(
          "button-xsm hidden items-center gap-1 rounded-sm bg-primary px-2 py-1 text-primary-ink transition-opacity duration-300 sm:inline-flex",
          selected ? "opacity-100" : "opacity-0",
        )}
        aria-hidden={!selected}
      >
        <Copy size={12} weight="bold" aria-hidden="true" /> Copy
      </span>
    </div>
  );
}

export function DevicesMockup() {
  const reduced = useReducedMotion();
  const [fromPhone, setFromPhone] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setFromPhone((v) => !v), 3600);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      role="img"
      aria-label="The ClipBoardSync window on a PC showing recent clips, next to a phone showing the same clips in its browser"
      className="relative mx-auto w-full max-w-4xl pb-16 sm:pb-0 sm:pr-24"
    >
      {/* Windows app window */}
      <div className="shadow-card relative overflow-hidden rounded-2xl border border-border bg-bg text-left">
        <div className="flex h-10 items-center justify-between border-b border-border bg-surface pl-4 text-text-faint select-none">
          <span className="caption-4 text-text-secondary">ClipBoardSync</span>
          <div className="flex items-center" aria-hidden="true">
            <span className="grid h-10 w-12 place-items-center"><Minus size={12} /></span>
            <span className="grid h-10 w-12 place-items-center"><Square size={12} /></span>
            <span className="grid h-10 w-12 place-items-center"><X size={14} /></span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[192px_1fr]">
          <aside className="hidden flex-col gap-4 border-r border-border bg-bg-subtle p-3 sm:flex">
            <div className="flex flex-col gap-0.5">
              {NAV.map((n) => (
                <span
                  key={n.label}
                  className={cn(
                    "caption-4 flex items-center gap-2 rounded-lg px-2 py-2",
                    n.active ? "bg-surface text-text shadow-card" : "text-text-secondary",
                  )}
                >
                  <n.icon size={16} className={cn(n.active && "text-primary")} aria-hidden="true" />
                  {n.label}
                  {n.count && <span className="caption-5 ml-auto text-text-faint">{n.count}</span>}
                </span>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-border bg-surface p-3">
              <p className="caption-3 flex items-center gap-2 text-text">
                <span className="h-2 w-2 rounded-full bg-success" />
                Sharing on
              </p>
              <p className="caption-5 mt-1 text-text-secondary">Your phone is connected.</p>
              {/* gap equals the outer radius, so the formula gives 0: keep the button radius unchanged */}
              <span className="button-xsm mt-3 flex items-center justify-center rounded-sm bg-primary py-2 text-primary-ink">
                Connect device
              </span>
            </div>
            <span className="caption-4 flex items-center gap-2 px-2 text-text-secondary">
              <Gear size={16} aria-hidden="true" /> Settings
            </span>
          </aside>

          <div className="min-w-0 p-3 sm:p-4">
            <div className="caption-5 mb-3 flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-text-faint">
              <MagnifyingGlass size={16} aria-hidden="true" />
              Search your clips
              <kbd className="caption-4 ml-auto rounded-md border border-border bg-surface-raised px-2 font-mono">
                Ctrl K
              </kbd>
            </div>
            <p className="caption-3 px-1 pb-2 text-text-faint">Today</p>
            <div className="flex flex-col gap-2">
              <Clip
                kind="link"
                title={
                  <>
                    <span className="font-semibold">docs.google.com</span>
                    <span className="text-text-secondary">/spreadsheets/budget</span>
                  </>
                }
                meta="Link · Phone · just now"
                selected={fromPhone}
              />
              <Clip kind="text" title="Flight AI 2147 lands 18:35, terminal 2" meta="Text · This computer · 1 min ago" pinned selected={!fromPhone} />
              <Clip kind="image" title="IMG_4182.jpg" meta="Image · Phone · 8 min ago · 2.4 MB" />
              <Clip kind="file" title="Rental agreement.pdf" meta="File · This computer · 14 min ago · 332 KB" />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {fromPhone && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute bottom-4 left-0 right-0 z-10 flex justify-center sm:left-48"
            >
              <span className="caption-4 inline-flex items-center gap-2 rounded-xl bg-text px-3 py-2 text-bg shadow-card">
                <Check size={14} weight="bold" className="text-success" aria-hidden="true" />
                Received from your phone
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phone: outer rounded-3xl (24) with 8px gap gives inner rounded-2xl (16) */}
      <div className="shadow-card absolute -bottom-4 right-4 w-48 rounded-3xl border border-border-strong bg-surface p-2 text-left sm:-bottom-12 sm:right-0 sm:w-56">
        <div className="overflow-hidden rounded-2xl border border-border bg-bg">
          <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-border-strong" />
          <div className="p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="caption-3 truncate text-text">ClipBoardSync</span>
              <span className="caption-4 flex items-center gap-1 text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Connected
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <div
                className={cn(
                  "rounded-lg border p-2 transition-colors duration-500",
                  !fromPhone ? "border-primary bg-primary-tint" : "border-border bg-surface",
                )}
              >
                <p className="caption-4 truncate text-text">Flight AI 2147 lands 18:35</p>
                <p className="caption-5 text-text-faint">{!fromPhone ? "Just now from your PC" : "From your PC"}</p>
              </div>
              <div className="rounded-lg border border-border bg-surface p-2">
                <p className="caption-4 truncate text-text">docs.google.com/spread…</p>
                <p className="caption-5 text-text-faint">Sent from this phone</p>
              </div>
            </div>
            <div className="button-xsm mt-3 grid place-items-center rounded-lg bg-primary py-2 text-primary-ink">
              Send a file
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
