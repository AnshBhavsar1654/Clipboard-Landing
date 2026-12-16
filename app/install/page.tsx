import type { Metadata } from "next";
import Link from "next/link";
import { DocumentLayout } from "@/components/document-layout";
import { GITHUB_URL, ISSUES_URL, RELEASES_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Installation and troubleshooting",
  description: "Install ClipBoardSync on Windows, pair a phone and troubleshoot local connections.",
  alternates: { canonical: "/install" },
  openGraph: { url: "/install" },
};

export default function InstallPage() {
  return (
    <DocumentLayout title="Installation and troubleshooting">
      <h2>System requirements</h2>
      <p>You need Windows 10 or 11 with Microsoft Edge WebView2. Your phone or second Windows PC must be able to reach the Windows PC on the local network.</p>
      <h2>Install or run the app</h2>
      <ol>
        <li>Choose a build from the <Link className="text-link" href="/#download">Windows downloads</Link>. Run the setup executable if available, or launch the portable <code>ClipBoardSync.exe</code> directly.</li>
        <li>If Windows Firewall asks whether to permit access, allow ClipBoardSync on private networks you trust.</li>
        <li>In ClipBoardSync, choose <strong>Connect device</strong> and scan the QR code. For another PC, select <strong>Another computer</strong> and use the code from the first PC’s Phone tab.</li>
      </ol>
      <h2>Troubleshooting</h2>
      <h3>The phone can’t open the link</h3>
      <p>Check that both devices are on the same network and that Windows Firewall allows the app on private networks. Guest networks can isolate devices from each other. Scan the current QR code if the PC changes networks or the app switches ports. You can check the address under <strong>Settings → Check connection</strong>.</p>
      <h3>The app is already running</h3>
      <p>Open ClipBoardSync from the Windows system tray. Closing the main window leaves sharing running. Use the tray menu to quit.</p>
      <h3>Windows shows a SmartScreen warning</h3>
      <p>Verify the file came from the <a className="text-link" href={RELEASES_URL}>official releases page</a>. To check a published SHA-256 in PowerShell, run <code>Get-FileHash -Algorithm SHA256 .\ClipBoardSync.exe</code> from the download folder and compare the output. Substitute the actual filename if you downloaded an installer.</p>
      <h3>A pairing code expired or was rejected</h3>
      <p>Pairing codes are single-use. Open the pairing dialog and choose <strong>New code</strong>. If several attempts failed, wait a few minutes before trying again.</p>
      <p><a className="text-link" href={`${GITHUB_URL}#troubleshooting`}>Troubleshooting in the app README</a> · <a className="text-link" href={ISSUES_URL}>Report a problem</a></p>
    </DocumentLayout>
  );
}
