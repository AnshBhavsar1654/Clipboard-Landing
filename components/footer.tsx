"use client";

import { GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { LegalModal, type LegalModalType } from "@/components/legal-modal";

interface FooterProps {
  githubRepo?: string;
}

const LINK = "caption-2 rounded-sm text-text-secondary transition-colors hover:text-text";

export function Footer({ githubRepo }: FooterProps) {
  const [modalType, setModalType] = useState<LegalModalType>(null);

  return (
    <>
      <footer className="border-t border-border bg-bg-subtle px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 py-10 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <Logo />
            <span className="caption-2 text-text-faint">Copy on one device. Paste on the other.</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a href="#features" className={LINK}>Features</a>
            <a href="#how-it-works" className={LINK}>How it works</a>
            <a href="#faq" className={LINK}>FAQ</a>
            {githubRepo && (
              <a
                href={`https://github.com/${githubRepo}`}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 ${LINK}`}
              >
                <GithubLogo size={14} aria-hidden="true" />
                GitHub
              </a>
            )}
            <button type="button" onClick={() => setModalType("privacy")} className={`cursor-pointer ${LINK}`}>
              Privacy policy
            </button>
            <button type="button" onClick={() => setModalType("terms")} className={`cursor-pointer ${LINK}`}>
              Terms
            </button>
          </nav>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-border py-4 sm:flex-row">
          <span className="caption-5 text-text-faint">ClipBoardSync. Free to use.</span>
          <span className="caption-4 flex items-center gap-2 text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Stays on your WiFi
          </span>
        </div>
      </footer>

      <LegalModal type={modalType} onClose={() => setModalType(null)} />
    </>
  );
}
