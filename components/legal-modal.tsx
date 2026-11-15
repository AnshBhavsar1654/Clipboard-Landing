"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, ShieldCheck, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef } from "react";
import { EASE } from "@/components/anim";

export type LegalModalType = "privacy" | "terms" | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

const H = "title-3 text-text";

function PrivacyBody() {
  return (
    <>
      <h3 className={H}>We collect nothing</h3>
      <p>
        ClipBoardSync runs on your own devices. There is no ClipBoardSync server, no account, no analytics and no
        tracking. Your clips, file names and device names are never sent to us or to anyone else.
      </p>
      <h3 className={H}>How your devices talk</h3>
      <p>
        Your PC and your phones, or a second PC, connect directly over your local network, by default on port
        8000. Traffic on a local network is not encrypted, so please use ClipBoardSync only on networks you trust.
      </p>
      <h3 className={H}>What is stored, and where</h3>
      <p>
        Recent clips, pinned items, shared files and your paired devices are stored on your Windows PC only. You
        can delete a clip, remove a paired device or clear all history from the app at any time. Clips that
        password managers mark as private are skipped by default.
      </p>
      <h3 className={H}>No outside requests</h3>
      <p>
        The app does not contact outside servers. To update, download the new version from the releases page
        yourself.
      </p>
    </>
  );
}

function TermsBody() {
  return (
    <>
      <h3 className={H}>Using ClipBoardSync</h3>
      <p>
        ClipBoardSync is free to use. By downloading or running it you agree to these terms. Use it on devices and
        networks you own or are allowed to use.
      </p>
      <h3 className={H}>Keep your network safe</h3>
      <p>
        Sharing happens over your local network. You are responsible for who can join that network and for keeping
        your pairing code private. Remove any device you no longer trust from Settings.
      </p>
      <h3 className={H}>No warranty</h3>
      <p className="caption-5 rounded-xl border border-border bg-surface-raised p-3">
        THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
        NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. THE AUTHORS ARE NOT
        LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY ARISING FROM THE USE OF THE SOFTWARE.
      </p>
    </>
  );
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!type) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [type, onClose]);

  const isPrivacy = type === "privacy";
  const title = isPrivacy ? "Privacy policy" : "Terms of use";

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-title"
            initial={reduced ? undefined : { y: 24 }}
            animate={reduced ? undefined : { y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="shadow-card relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                {isPrivacy ? (
                  <ShieldCheck size={20} className="text-primary" aria-hidden="true" />
                ) : (
                  <FileText size={20} className="text-primary" aria-hidden="true" />
                )}
                <h2 id="legal-title" className="heading-6 text-text">
                  {title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-text-faint transition-colors hover:bg-surface-raised hover:text-text active:scale-[0.98]"
                aria-label="Close"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="body-6 flex flex-col gap-4 overflow-y-auto px-6 py-6 text-text-secondary">
              {isPrivacy ? <PrivacyBody /> : <TermsBody />}
            </div>

            <div className="flex justify-end border-t border-border px-6 py-3">
              <button type="button" onClick={onClose} className="btn btn-primary button-sm">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
