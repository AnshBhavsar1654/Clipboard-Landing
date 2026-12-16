import type { Metadata } from "next";
import Link from "next/link";
import { DocumentLayout } from "@/components/document-layout";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <DocumentLayout title="Page not found">
      <p>The link may be old or mistyped.</p>
      <p><Link href="/#download" className="text-link">Download ClipBoardSync</Link></p>
    </DocumentLayout>
  );
}
