import type { Metadata } from "next";
import { DocumentLayout } from "@/components/document-layout";

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <DocumentLayout title="Privacy policy">
      <h2>How your devices connect</h2>
      <p>ClipBoardSync has no account, analytics or intermediary cloud server. Your phone or second PC connects directly to your Windows PC over your local network, by default on port 8000. That traffic is unencrypted. Use ClipBoardSync only on trusted private networks.</p>
      <h2>What the app stores</h2>
      <p>ClipBoardSync stores recent clips, pinned items, shared files and paired-device records on the Windows PC. From the app you can delete clips, clear history and remove paired devices. The app skips clips that supported applications mark as private by default.</p>
      <h2>Updates and the website demo</h2>
      <p>The app does not contact outside servers for sharing. Download updates manually from Releases. The website’s transfer demo uses local sample files and temporary browser state. The Copy text action writes the selected demo result to your clipboard when you click it.</p>
    </DocumentLayout>
  );
}
