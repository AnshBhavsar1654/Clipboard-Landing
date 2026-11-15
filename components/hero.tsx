"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { EASE } from "@/components/anim";
import { DevicesMockup } from "@/components/devices-mockup";

const PROOF = ["Free, no account", "Works without internet", "Windows 10 and 11"];

export function Hero({ downloadUrl }: { downloadUrl: string | null }) {
  const reduced = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: reduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-x-clip px-4 pb-20 pt-24 sm:px-6 lg:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center pt-8 text-center sm:pt-16">
        <motion.h1
          {...fade(0)}
          id="hero-title"
          className="heading-4 text-hero-gradient max-w-[680px] pb-1 min-[400px]:heading-3 sm:heading-2 lg:heading-1"
        >
          Copy on your PC.
          <br />
          Paste on your phone.
        </motion.h1>

        <motion.p {...fade(0.08)} className="body-3 mt-6 max-w-[680px] text-text-secondary sm:body-7">
          ClipBoardSync moves text, links, photos and files between your Windows computer and any phone
          over your own WiFi. Scan one QR code and you are connected. No phone app, no cloud, no account.
        </motion.p>

        <motion.div {...fade(0.16)} className="mt-8 flex flex-col items-center gap-4">
          <a href={downloadUrl ?? "#download"} className="btn btn-primary button-md shadow-card">
            <DownloadSimple size={18} weight="bold" aria-hidden="true" />
            Download for Windows
          </a>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2" aria-label="At a glance">
            {PROOF.map((p) => (
              <li key={p} className="caption-2 flex items-center gap-1 text-text-faint">
                <Check size={14} weight="bold" className="text-success" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fade(0.24)} className="mt-16 w-full sm:mt-20">
          <DevicesMockup />
        </motion.div>
      </div>
    </section>
  );
}
