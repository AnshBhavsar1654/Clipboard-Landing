import type { Metadata } from "next";
import { DocumentLayout } from "@/components/document-layout";

export const metadata: Metadata = {
  title: "Terms of use",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms" },
};

export default function TermsPage() {
  return (
    <DocumentLayout title="Terms of use">
      <h2>Using ClipBoardSync</h2>
      <p>ClipBoardSync is free to use. By downloading or running it you agree to these terms. Use it on devices and networks you own or are allowed to use.</p>
      <h2>Keep your network safe</h2>
      <p>Sharing happens over your local network. You are responsible for who can join that network and for keeping your pairing code private. Remove any device you no longer trust from Settings.</p>
      <h2>No warranty</h2>
      <p>THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. THE AUTHORS ARE NOT LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY ARISING FROM THE USE OF THE SOFTWARE.</p>
    </DocumentLayout>
  );
}
