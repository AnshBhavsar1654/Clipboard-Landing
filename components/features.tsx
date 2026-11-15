import type { Icon } from "@phosphor-icons/react";
import {
  ArrowsLeftRight,
  ClockCounterClockwise,
  Command,
  FolderSimple,
  Globe,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/anim";
import { SectionHeading } from "@/components/section-heading";

const FEATURES: { icon: Icon; title: string; text: string; span?: string; keys?: string[] }[] = [
  {
    icon: ArrowsLeftRight,
    title: "Works in both directions",
    text: "Copy on the PC and it shows up on your phone. Share from the phone and it lands on the PC clipboard, ready for Ctrl+V. Files can be pasted straight into Explorer.",
    span: "lg:col-span-2",
    keys: ["Ctrl", "V"],
  },
  {
    icon: Globe,
    title: "Nothing to install on the phone",
    text: "Your phone uses its browser. iPhone, Android, a tablet or another laptop all work.",
  },
  {
    icon: ClockCounterClockwise,
    title: "Find yesterday's link in seconds",
    text: "Your last 200 clips stay searchable with Ctrl+K. Pin what you reuse, delete what you don't.",
    keys: ["Ctrl", "K"],
  },
  {
    icon: Command,
    title: "Paste old clips into any app",
    text: "Press Ctrl+Shift+V anywhere to open a small picker. Choose a clip and it is pasted for you.",
    keys: ["Ctrl", "Shift", "V"],
  },
  {
    icon: FolderSimple,
    title: "Photos, files and whole folders",
    text: "Drop files on the window to send them. Single files up to 2 GB, folders up to 1 GB, with progress and cancel.",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="features-title"
          eyebrow="Features"
          title="A small app for the things you move every day"
          body="Links, screenshots, PDFs, addresses and codes. ClipBoardSync handles the daily jobs and stays out of the way in your tray."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05} className={f.span}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-8">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-tint text-primary transition-transform duration-500 group-hover:-translate-y-0.5">
                  <f.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="heading-6 mt-6 text-text">{f.title}</h3>
                <p className="body-3 mt-2 text-text-secondary">{f.text}</p>
                {f.keys && (
                  <div className="mt-auto flex gap-1 pt-6" aria-hidden="true">
                    {f.keys.map((k) => (
                      <kbd
                        key={k}
                        className="caption-4 rounded-md border border-border bg-surface-raised px-2 py-1 font-mono text-text-secondary"
                      >
                        {k}
                      </kbd>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
