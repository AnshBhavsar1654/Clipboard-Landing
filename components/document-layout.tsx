import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

export function DocumentLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="wrap document">
        <Link href="/" className="text-link">ClipBoardSync home</Link>
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
    </>
  );
}
