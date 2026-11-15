import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Page not found · ClipBoardSync",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <Link href="/" aria-label="ClipBoardSync home" className="rounded-lg">
        <Logo />
      </Link>
      <p className="caption-3 mt-12 font-mono text-text-faint">Error 404</p>
      <h1 className="heading-4 text-hero-gradient mt-3 max-w-[680px] sm:heading-2">
        This page never made it
        <br />
        to the clipboard
      </h1>
      <p className="body-3 mt-4 max-w-md text-text-secondary">
        The link may be old or mistyped. Everything about ClipBoardSync lives on the home page.
      </p>
      <Link href="/" className="btn btn-primary button-md mt-8">
        <ArrowLeft size={18} weight="bold" aria-hidden="true" />
        Back to the home page
      </Link>
    </main>
  );
}
