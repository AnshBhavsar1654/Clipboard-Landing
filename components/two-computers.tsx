import { Check, Desktop, Laptop } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/anim";

const POINTS = [
  "Both computers run ClipBoardSync. Nothing else to set up.",
  "Open Connect device, choose Another computer and pick the other PC from the nearby list.",
  "Enter the pairing code shown on the other PC. You only do this once.",
  "Text, images and files then flow both ways, and each PC's phones see everything too.",
];

export function TwoComputers() {
  return (
    <section id="two-computers" aria-labelledby="two-title" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="caption-1 text-primary">Two computers</span>
          <h2 id="two-title" className="heading-4 mt-3 text-text sm:heading-3">
            Home PC and work laptop?
            <br />
            Link them too.
          </h2>
          <p className="body-3 mt-4 text-text-secondary">
            Two Windows computers on the same network can share one clipboard, so you can copy on one and paste
            on the other without emailing yourself.
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {POINTS.map((p) => (
              <li key={p} className="body-3 flex gap-3 text-text-secondary">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success-tint text-success">
                  <Check size={12} weight="bold" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          {/* Mirrors the app's Connect dialog, Another computer tab */}
          <div
            role="img"
            aria-label="The Connect a device dialog with a nearby computer named WORK LAPTOP selected and connected"
            className="shadow-card rounded-2xl border border-border bg-surface p-6"
          >
            <p className="title-3 text-text">Connect a device</p>
            {/* outer rounded-xl (12) with 4px gap gives tabs rounded-lg (8) */}
            <div className="button-sm mt-4 grid grid-cols-2 gap-1 rounded-xl bg-surface-raised p-1">
              <span className="rounded-lg py-2 text-center text-text-secondary">Phone</span>
              <span className="rounded-lg bg-surface py-2 text-center text-text shadow-card">Another computer</span>
            </div>

            <p className="caption-3 mt-6 text-text-faint">Nearby computers</p>
            {/* outer rounded-xl (12) with 12px gap: formula gives 0, keep inner radius unchanged */}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-primary bg-primary-tint p-3">
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-surface text-primary">
                  <Laptop size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="body-4 block text-text">WORK LAPTOP</span>
                  <span className="caption-5 block font-mono text-text-faint">192.168.1.24:8000</span>
                </span>
              </span>
              <Desktop size={16} className="text-primary" aria-hidden="true" />
            </div>

            <div className="mt-4 grid grid-cols-[1fr_96px] gap-3">
              <div>
                <p className="caption-5 text-text-secondary">Address</p>
                <p className="body-6 mt-1 rounded-lg border border-border bg-surface-raised px-3 py-2 font-mono text-text">
                  192.168.1.24
                </p>
              </div>
              <div>
                <p className="caption-5 text-text-secondary">Code</p>
                <p className="body-6 mt-1 rounded-lg border border-border bg-surface-raised px-3 py-2 tracking-widest text-text">
                  ••••••
                </p>
              </div>
            </div>

            <p className="body-5 mt-6 flex items-center gap-2 text-success">
              <span className="h-2 w-2 rounded-full bg-success" />
              Connected. Clips sync both ways.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
