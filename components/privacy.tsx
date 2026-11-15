import type { Icon } from "@phosphor-icons/react";
import { CloudSlash, EyeSlash, HardDrives, Info, Key } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/anim";
import { SectionHeading } from "@/components/section-heading";

const ITEMS: { icon: Icon; title: string; text: string }[] = [
  {
    icon: CloudSlash,
    title: "No cloud, no account",
    text: "Clips go straight from one device to the other through your router. There is no ClipBoardSync server to send them to and nothing to sign up for.",
  },
  {
    icon: Key,
    title: "Only devices you pair",
    text: "A new phone or computer needs your QR code or pairing code. Wrong codes lock out after five tries, and you can remove any paired device in Settings.",
  },
  {
    icon: EyeSlash,
    title: "Passwords stay put",
    text: "Clips that password managers mark as private are skipped by default, so they are never sent or saved to history.",
  },
  {
    icon: HardDrives,
    title: "You own the history",
    text: "History and shared files live on your PC. Delete one clip or clear everything at any time, and removed files are deleted too.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-24 bg-bg-subtle px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="privacy-title"
          eyebrow="Privacy"
          title="Your clipboard holds passwords, links and notes"
          body="So ClipBoardSync keeps all of it between your own devices. The app makes no internet requests at all."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <article className="flex h-full gap-4 rounded-2xl border border-border bg-surface p-6 sm:gap-6 sm:p-8">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-success-tint text-success">
                  <item.icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="heading-6 text-text">{item.title}</h3>
                  <p className="body-3 mt-2 text-text-secondary">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="body-6 mx-auto mt-6 flex max-w-3xl gap-3 rounded-xl border border-border bg-surface p-4 text-text-secondary">
            <Info size={20} className="shrink-0 text-text-faint" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-text">Good to know:</strong> traffic on your local network is
              not encrypted. Use ClipBoardSync on networks you trust, like your home or office WiFi, rather than
              public hotspots.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
