import type { Icon } from "@phosphor-icons/react";
import { ClipboardText, DownloadSimple, QrCode } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/anim";
import { SectionHeading } from "@/components/section-heading";
import { QrMark } from "@/components/qr-mark";

const STEPS: { icon: Icon; title: string; text: string }[] = [
  {
    icon: DownloadSimple,
    title: "Install and open it",
    text: "Run the installer or the portable version. The app opens with a status card that says sharing is on.",
  },
  {
    icon: QrCode,
    title: "Scan the code once",
    text: "Click Connect device and point your phone camera at the QR code. Your phone opens ClipBoardSync in its browser and pairs on its own.",
  },
  {
    icon: ClipboardText,
    title: "Copy and paste",
    text: "Copy on your PC and it appears on your phone. Share from your phone and it lands on your PC, ready for Ctrl+V.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Set up once, then just copy"
          body="After the first scan your phone reconnects by itself whenever it is on the same WiFi."
        />

        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-tint text-primary">
                      <step.icon size={20} aria-hidden="true" />
                    </span>
                    <span className="caption-3 font-mono text-text-faint">Step {i + 1}</span>
                  </div>
                  <h3 className="heading-6 mt-6 text-text">{step.title}</h3>
                  <p className="body-3 mt-2 text-text-secondary">{step.text}</p>
                  {i === 1 && (
                    // outer rounded-xl (12) with 8px gap gives the code rounded-sm (4)
                    <div className="mt-6 self-start rounded-xl border border-border bg-white p-2">
                      <QrMark className="h-20 w-20 rounded-sm" />
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
