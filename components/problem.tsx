import { Check, X } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/anim";
import { SectionHeading } from "@/components/section-heading";

const BEFORE = [
  "Email yourself a link, then dig it out of your inbox",
  "Message yourself in a chat app and lose it in the thread",
  "Upload a photo to the cloud only to download it again",
  "Hunt for a USB cable to move one PDF",
];

const AFTER = [
  "Copy on one device and it is already on the other",
  "Photos and files go straight across your WiFi, up to 2 GB each",
  "Everything you shared stays in a searchable history on your PC",
  "Works on any phone with a browser, nothing to install",
];

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="problem-title"
          eyebrow="Why it exists"
          title="Moving one link should not take four steps"
          body="Most of us send things to ourselves several times a day, and every workaround drags in an inbox, a chat or a cloud drive."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="title-2 text-text-secondary">The usual workaround</h3>
              <ul className="mt-6 flex flex-col gap-4">
                {BEFORE.map((item) => (
                  <li key={item} className="body-3 flex gap-3 text-text-secondary">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface-raised text-text-faint">
                      <X size={12} weight="bold" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-primary bg-surface p-6 shadow-card sm:p-8">
              <h3 className="title-2 text-text">With ClipBoardSync</h3>
              <ul className="mt-6 flex flex-col gap-4">
                {AFTER.map((item) => (
                  <li key={item} className="body-3 flex gap-3 text-text">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-primary-ink">
                      <Check size={12} weight="bold" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
